import { expect, test } from "@playwright/test";
import { newSignedInAccount } from "./helpers";

const PAGES = [
  "/dashboard",
  "/resources",
  "/findings",
  "/score",
  "/assistant",
  "/remediation",
  "/audit-logs",
  "/settings",
];

test.use({ viewport: { width: 390, height: 844 } });

test.describe("on a phone", () => {
  test("the menu opens, navigates and closes", async ({ page }) => {
    await newSignedInAccount(page, "phone");

    await expect(page.getByRole("button", { name: "Open menu" })).toBeVisible();

    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.getByRole("button", { name: "Close menu" })).toBeVisible();

    await page.getByRole("link", { name: /Audit Logs/ }).click();

    await expect(page).toHaveURL(/\/audit-logs$/);
    // Choosing a page closes the menu again.
    await expect(page.locator("aside")).toHaveClass(/-translate-x-full/);
  });

  test("no page scrolls sideways", async ({ page }) => {
    await newSignedInAccount(page, "overflow");

    for (const path of PAGES) {
      await page.goto(path);
      await page.waitForLoadState("networkidle");

      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));

      expect(
        overflow.scrollWidth,
        `${path} is wider than the screen`
      ).toBeLessThanOrEqual(overflow.innerWidth);
    }
  });
});
