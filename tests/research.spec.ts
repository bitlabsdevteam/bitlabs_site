import { expect, test } from "@playwright/test";

for (const [prefix, action] of [
  ["", "Send your CV"],
  ["/ja", "履歴書を送る"],
]) {
  test(`${prefix || "/en"} research invites a CV through the application form`, async ({
    page,
  }) => {
    await page.goto(`${prefix}/research`);
    await expect(page.locator("#current-research")).toContainText("JEPA");
    await page.getByRole("link", { name: action }).click();
    await expect(page).toHaveURL(new RegExp(`${prefix}/career#apply$`));
    await expect(page.locator("#apply")).toBeInViewport();
    await expect(page.locator('#apply input[type="file"]')).toBeAttached();
  });
}
