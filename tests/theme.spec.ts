import { expect, test } from "@playwright/test";
const paper = { light: "rgb(247, 247, 246)", dark: "rgb(17, 18, 19)" };
for (const scheme of ["light", "dark"] as const) {
  const other = scheme === "light" ? "dark" : "light";
  test(`theme follows a ${scheme} device, and the visitor's choice persists`, async ({
    page,
  }, info) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto("/");
    const body = page.locator("body");
    await expect(body).toHaveCSS("background-color", paper[scheme]);
    if (info.project.name !== "desktop")
      await page.getByRole("button", { name: "Open menu" }).click();
    await page
      .getByRole("button", { name: "Switch light or dark theme" })
      .click();
    await expect(body).toHaveCSS("background-color", paper[other]);
    await page.goto("/ja/services");
    await expect(body).toHaveCSS("background-color", paper[other]);
  });
}
test("vermilion is reserved for the human decision", async ({ page }) => {
  const used = () =>
    page.evaluate(() =>
      [...document.querySelectorAll("body *")]
        .filter((el) => {
          const s = getComputedStyle(el);
          return [s.backgroundColor, s.color].includes("rgb(211, 52, 27)");
        })
        .map((el) => el.textContent),
    );
  await page.goto("/");
  expect(await used()).toEqual(["Human approval"]);
  await page.goto("/research/bounded-agent-workflow");
  expect(await used()).toEqual(["4"]);
  await page.goto("/services");
  expect(await used()).toEqual([]);
});
