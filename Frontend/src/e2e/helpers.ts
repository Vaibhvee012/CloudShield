import { expect } from "@playwright/test";
import type { Page } from "@playwright/test";

export const PASSWORD = "E2ePassw0rd!";

export const uniqueEmail = (label: string) =>
  `e2e-${label}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@example.com`;

// Fills in the real registration form.
export async function register(
  page: Page,
  name: string,
  email: string,
  password: string = PASSWORD
) {
  await page.goto("/register");

  await page.getByPlaceholder("Enter your name").fill(name);
  await page.getByPlaceholder("you@company.com").fill(email);
  await page.getByPlaceholder(/Minimum \d characters/).fill(password);
  await page.getByRole("button", { name: "Create CloudShield account" }).click();
}

// Fills in the real sign-in form.
export async function signIn(
  page: Page,
  email: string,
  password: string = PASSWORD
) {
  await page.goto("/login");

  await page.getByPlaceholder("you@company.com").fill(email);
  await page.getByPlaceholder("Enter your password").fill(password);
  await page.getByRole("button", { name: "Sign in to CloudShield" }).click();
}

// A brand-new account that is signed in and sitting on the dashboard.
export async function newSignedInAccount(page: Page, label: string) {
  const name = `E2E ${label}`;
  const email = uniqueEmail(label);

  await register(page, name, email);
  await expect(page).toHaveURL(/\/login$/);

  await signIn(page, email);
  await expect(page).toHaveURL(/\/dashboard$/);

  return { name, email };
}
