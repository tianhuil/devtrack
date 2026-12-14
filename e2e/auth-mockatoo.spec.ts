import { expect, test } from "@playwright/test";

const mockatooEmail = process.env.MOCKATOO_TEST_EMAIL;
const mockatooPassword = process.env.MOCKATOO_TEST_PASSWORD;

test("[Auth E2E] reaches Mockatoo for GitHub sign-in", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("link", { name: /sign in with github/i })
    .first()
    .click();
  await expect(page).toHaveURL(/\/auth\/signin/);
  await page.getByRole("button", { name: /sign in with github/i }).click();
  await expect(page).toHaveURL(
    /app\.mockatoo\.globalunderdog\.com\/github\/login\/oauth\/authorize/
  );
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
  await expect(page).toHaveURL(/\/auth\/signin/);
  await page.getByRole("button", { name: /sign in with github/i }).click();
  await expect(page).toHaveURL(
    /app\.mockatoo\.globalunderdog\.com\/github\/login\/oauth\/authorize/
  );
  const emailInput = page.locator("#email");
  if (await emailInput.isVisible({ timeout: 5000 }).catch(() => false)) {
    await emailInput.fill(mockatooEmail as string);
    await page.locator("#password").fill(mockatooPassword as string);
    await page.getByRole("button", { name: "Log in with password" }).click();
  }
  await page.getByRole("button", { name: "Authorize" }).click();
  await expect(page).toHaveURL(/\/dashboard(?:$|\?)/);
});
