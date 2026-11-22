import { expect, test } from "@playwright/test";
import { newSignedInAccount } from "./helpers";

test.describe("a new account with nothing connected", () => {
  test("every data page explains what to do next", async ({ page }) => {
    await newSignedInAccount(page, "empty");

    await page.goto("/resources");
    await expect(page.getByText("No resources yet")).toBeVisible();

    await page.goto("/findings");
    await expect(page.getByText("No findings yet")).toBeVisible();
    // A new account must never be told its environment is clean.
    await expect(page.getByText("No security findings")).toHaveCount(0);

    await page.goto("/score");
    await expect(page.getByText("No security score yet")).toBeVisible();

    await page.goto("/remediation");
    await expect(page.getByText("No remediation suggestions yet")).toBeVisible();

    await page.goto("/assistant");
    await expect(page.getByText("Connect your AWS account first")).toBeVisible();
    await expect(
      page.getByPlaceholder("Connect AWS and run a scan to start chatting")
    ).toBeDisabled();
  });

  test("settings shows the real account and no connections", async ({ page }) => {
    const { email } = await newSignedInAccount(page, "settings");

    await page.goto("/settings");

    await expect(page.getByText(email)).toBeVisible();
    await expect(page.getByText("No AWS account connected").first()).toBeVisible();
    await expect(page.getByText("Viewer", { exact: true })).toBeVisible();
  });

  test("the audit log lists the account's own real events", async ({ page }) => {
    await newSignedInAccount(page, "audit");

    await page.goto("/audit-logs");

    await expect(page.getByText("Account created")).toBeVisible();
    await expect(page.getByText("Sign-in").first()).toBeVisible();

    // Filtering to blocked attempts shows nothing for a well-behaved account.
    await page.getByRole("button", { name: "Blocked" }).click();
    await expect(page.getByText("No events match these filters")).toBeVisible();
  });

  test("the connect page opens from the dashboard", async ({ page }) => {
    await newSignedInAccount(page, "connect");

    await page.getByRole("link", { name: "Connect AWS" }).first().click();

    await expect(page).toHaveURL(/\/connect$/);
  });
});
