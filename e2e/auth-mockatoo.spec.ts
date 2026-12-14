import { expect, test } from "@playwright/test";

const mockatooEmail = process.env.MOCKATOO_TEST_EMAIL;
const mockatooPassword = process.env.MOCKATOO_TEST_PASSWORD;

test("[Auth E2E] reaches Mockatoo for GitHub sign-in", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("link", { name: /sign in with github/i })
    .first()
    .click();
  await expect(page).toHaveURL(/app\.mockatoo\.globalunderdog\.com\/login/);
});

test("[Auth E2E] completes GitHub sign-in with Mockatoo", async ({ page }) => {
  test.skip(
    !mockatooEmail || !mockatooPassword,
    "MOCKATOO_TEST_EMAIL and MOCKATOO_TEST_PASSWORD are not set"
  );

  await page.goto("/");
  await page
    .getByRole("link", { name: /sign in with github/i })
    .first()
    .click();
  await expect(page).toHaveURL(/app\.mockatoo\.globalunderdog\.com\/login/);
  await page.locator("#email").fill(mockatooEmail as string);
  await page.locator("#password").fill(mockatooPassword as string);
  await page.getByRole("button", { name: "Log in with password" }).click();
  await page.getByRole("button", { name: "Authorize" }).click();
  await expect(page).toHaveURL(/\/dashboard(?:$|\?)/);
});
