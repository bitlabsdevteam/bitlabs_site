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

for (const [path, pause, play] of [
  ["/", "Pause the cloth animation", "Play the cloth animation"],
  ["/ja", "布の動きを止める", "布の動きを再生"],
]) {
  test(`${path} hero cloth moves, and the visitor can pause it`, async ({
    page,
  }) => {
    await setFrameTime(page, 16);
    await page.goto(path);
    const cloth = page.locator(".hero-cloth");
    await expect(cloth).toHaveAttribute("data-live", "true", {
      timeout: 15000,
    });
    await page.getByRole("button", { name: pause }).click();
    const button = page.getByRole("button", { name: play });
    await expect(button).toBeVisible();
    await button.click();
    await expect(page.getByRole("button", { name: pause })).toBeVisible();
    // The described image stays available to assistive technology.
    await expect(cloth.getByRole("img")).toHaveAttribute("alt", /.+/);
  });
}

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
