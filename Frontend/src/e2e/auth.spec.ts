import { expect, test } from "@playwright/test";
import {
  PASSWORD,
  newSignedInAccount,
  register,
  signIn,
  uniqueEmail,
} from "./helpers";

const APP_PAGES = [
  "/dashboard",
  "/resources",
  "/findings",
  "/score",
  "/assistant",
  "/remediation",
  "/audit-logs",
  "/settings",
  "/connect",
];

test.describe("public pages", () => {
  test("a visitor can browse the public pages", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Secure your cloud"
    );

    const menu = page.getByRole("navigation", { name: "Main" });

    await menu.getByRole("link", { name: "Platform" }).click();
    await expect(page).toHaveURL(/\/platform$/);

    await menu.getByRole("link", { name: "Security" }).click();
    await expect(page).toHaveURL(/\/security$/);

    await menu.getByRole("link", { name: "Documentation" }).click();
    await expect(page).toHaveURL(/\/docs$/);
  });

  test("an unknown address goes to the landing page", async ({ page }) => {
    await page.goto("/this-page-does-not-exist");

    await expect(page).toHaveURL(/\/$/);
  });
});

test.describe("signed-out visitors", () => {
  for (const path of APP_PAGES) {
    test(`are sent from ${path} to the login page`, async ({ page }) => {
      await page.goto(path);

      await expect(page).toHaveURL(/\/login$/);
    });
  }
});

test.describe("registering and signing in", () => {
  test("a new account lands on an honest, empty dashboard", async ({ page }) => {
    const { name } = await newSignedInAccount(page, "dashboard");

    await expect(page.getByText("Connect your AWS account")).toBeVisible();
    await expect(page.getByText("No AWS account connected").first()).toBeVisible();

    // The header shows the real name and the real role, and nothing invented.
    await expect(page.getByText(name)).toBeVisible();
    await expect(page.getByText("Viewer", { exact: true })).toBeVisible();
    await expect(page.getByText("Administrator")).toHaveCount(0);

    for (const invented of [
      /systems operational/i,
      /\+8%/,
      /auto remediation/i,
      /protected environment/i,
      /system protected/i,
    ]) {
      await expect(page.getByText(invented)).toHaveCount(0);
    }
  });

  test("registering twice with the same email is refused", async ({ page }) => {
    const email = uniqueEmail("duplicate");

    await register(page, "First Account", email);
    await expect(page).toHaveURL(/\/login$/);

    await register(page, "Second Account", email);

    await expect(
      page.getByText("User with this email already exists")
    ).toBeVisible();
    await expect(page).toHaveURL(/\/register$/);
  });

  test("a wrong password is refused and the attempt is recorded", async ({
    page,
  }) => {
    const email = uniqueEmail("wrongpass");

    await register(page, "Wrong Password", email);
    await expect(page).toHaveURL(/\/login$/);

    await signIn(page, email, "not-the-right-password");

    await expect(page.getByText("Invalid email or password")).toBeVisible();
    await expect(page).toHaveURL(/\/login$/);

    // The real password works, and the failed attempt shows in the audit log.
    await signIn(page, email, PASSWORD);
    await expect(page).toHaveURL(/\/dashboard$/);

    await page.goto("/audit-logs");
    await page.getByRole("button", { name: "Failed" }).click();

    await expect(page.getByText("Reason: Wrong password")).toBeVisible();
  });
});

test.describe("ending a session", () => {
  test("signing out removes access to the app", async ({ page }) => {
    await newSignedInAccount(page, "signout");

    await page.getByRole("button", { name: "Sign out" }).click();
    await expect(page).toHaveURL(/\/login$/);

    expect(
      await page.evaluate(() => localStorage.getItem("cloudshield_token"))
    ).toBeNull();

    await page.goto("/dashboard");
    await expect(page).toHaveURL(/\/login$/);

    // Going back must not bring the dashboard back either.
    await page.goBack();
    await expect(page).toHaveURL(/\/login$/);
  });

  test("an invalid session is cleared and explained", async ({ page }) => {
    await newSignedInAccount(page, "expired");

    await page.evaluate(() =>
      localStorage.setItem("cloudshield_token", "this-is-not-a-real-token")
    );

    await page.goto("/dashboard");

    await expect(page).toHaveURL(/\/login$/);
    await expect(
      page.getByText("Your session expired. Please sign in again.")
    ).toBeVisible();

    expect(
      await page.evaluate(() => localStorage.getItem("cloudshield_token"))
    ).toBeNull();
  });
});
