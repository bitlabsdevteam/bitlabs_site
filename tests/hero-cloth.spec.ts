import { expect, test, type Page } from "@playwright/test";

/** Fixes the time between frames, so results do not depend on this machine. */
async function setFrameTime(page: Page, milliseconds: number) {
  await page.addInitScript((step) => {
    const request = window.requestAnimationFrame.bind(window);
    let frame = 0;
    let now = 0;
    window.requestAnimationFrame = (callback) =>
      request((real) => {
        if (real !== frame) {
          frame = real;
          now += step;
        }
        callback(now);
      });
  }, milliseconds);
}

test("hero cloth settles within five seconds, then moves only for the visitor", async ({
  page,
}) => {
  test.setTimeout(90000);
  await setFrameTime(page, 24);
  // Notes the page's own frame clock when the cloth starts and stops.
  await page.addInitScript(() => {
    const times: Record<string, number> = {};
    (window as unknown as { cloth: typeof times }).cloth = times;
    const watch = (now: number) => {
      const moving =
        document.querySelector<HTMLElement>(".hero-cloth canvas")?.dataset
          .moving;
      if (moving === "true") times.start ??= now;
      if (moving === "false") times.stop ??= now;
      if (times.stop === undefined) requestAnimationFrame(watch);
    };
    requestAnimationFrame(watch);
  });
  await page.goto("/");
  const canvas = page.locator(".hero-cloth canvas");
  await expect(canvas).toHaveAttribute("data-moving", "false", {
    timeout: 60000,
  });
  const { start, stop } = await page.evaluate(
    () =>
      (window as unknown as { cloth: { start: number; stop: number } }).cloth,
  );
  expect(stop - start).toBeGreaterThan(3000);
  expect(stop - start).toBeLessThanOrEqual(5000);
  await expect(page.locator(".hero-stage button")).toHaveCount(0);
  await page.evaluate(() => window.scrollBy(0, 40));
  await expect(canvas).toHaveAttribute("data-moving", "true");
});

test("a device that cannot keep up gets the still image", async ({ page }) => {
  await setFrameTime(page, 100);
  await page.goto("/");
  const cloth = page.locator(".hero-cloth");
  await expect(cloth).toHaveAttribute("data-live", "true", { timeout: 15000 });
  // In the first frame without the scene, the image is already fully there.
  const opacity = await page.evaluate(
    () =>
      new Promise<string>((resolve) => {
        const check = () => {
          const frame = document.querySelector(".hero-cloth")!;
          if (frame.querySelector("canvas")) requestAnimationFrame(check);
          else resolve(getComputedStyle(frame.querySelector("img")!).opacity);
        };
        check();
      }),
  );
  expect(opacity).toBe("1");
  await expect(cloth.locator("canvas")).toHaveCount(0);
});

test("reduced motion never downloads the 3D scene", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator(".hero-cloth img")).toHaveCSS("opacity", "1");
  await expect(page.locator(".hero-cloth canvas")).toHaveCount(0);
});
