import { test, expect } from "@playwright/test";


const BASE_URL = "http://localhost:5173";

test("shows success message for valid username and email", async ({ page }) => {
  await page.goto(BASE_URL);

  await page.getByTestId("username-input").fill("Nataly");
  await page.getByTestId("email-input").fill("test@example.com");
  await page.getByTestId("submit-btn").click();

  await expect(page.getByTestId("success-message")).toHaveText(
    "Form submitted successfully!"
  );
  await expect(page.getByTestId("error-message")).toBeHidden();
});

test("shows error when username is too short", async ({ page }) => {
  await page.goto(BASE_URL);

  await page.getByTestId("username-input").fill("Na"); // 2 символа
  await page.getByTestId("email-input").fill("test@example.com");
  await page.getByTestId("submit-btn").click();

  await expect(page.getByTestId("error-message")).toHaveText(
    "Username must be at least 3 characters."
  );
});

test("shows error when email is invalid", async ({ page }) => {
  await page.goto(BASE_URL);

  await page.getByTestId("username-input").fill("Nataly");
  await page.getByTestId("email-input").fill("not-an-email");
  await page.getByTestId("submit-btn").click();

  await expect(page.getByTestId("error-message")).toHaveText(
    "Please enter a valid email address."
  );
});

test("shows error when both fields are invalid", async ({ page }) => {
  await page.goto(BASE_URL);

  await page.getByTestId("username-input").fill("Na"); 
  await page.getByTestId("email-input").fill("wrong-email");
  await page.getByTestId("submit-btn").click();


  await expect(page.getByTestId("error-message")).toBeVisible();
});
