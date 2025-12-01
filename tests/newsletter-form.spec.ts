import { test, expect } from "@playwright/test";

test("User can subscribe to the newsletter", async ({ page }) => {
  // Открываем сайт
  await page.goto("http://localhost:5173");

  // Вводим email
  await page.getByPlaceholder("Your email").fill("test@example.com");

  // Активируем чекбокс
  await page.getByTestId("checkbox").check();

  // Нажимаем кнопку
  await page.getByTestId("submit-btn").click();

  // Проверяем сообщение
  await expect(page.getByTestId("success-message")).toHaveText(
    "Thank you! You are now subscribed."
  );
});
