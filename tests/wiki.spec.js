const { test, expect } = require('@playwright/test');



test('на главной есть текст Wikipedia!!!', async ({ page }) => {
  await page.goto('https://en.wikipedia.org/'); 
  await expect(page.locator('body')).toContainText('Wikipedia'); 
}); // смотрим что главная открылась ну и там есть слово Wikipedia

// так ищем Moscow через поиск должна открыться статья
test('поиск вроде работает', async ({ page }) => {
  await page.goto('https://en.wikipedia.org/');
  await page.locator('input[name="search"]').first().fill('Moscow');
  await page.keyboard.press('Enter');
  await expect(page.locator('#firstHeading')).toContainText('Moscow');
});


test('переход на страницу обсуждения', async ({ page }) => {
  await page.goto('https://en.wikipedia.org/wiki/Moscow');
  await page.getByRole('link', { name: 'Talk', exact: true }).first().click();
  await expect(page).toHaveURL(/Talk:Moscow/);
});

// жмем на Talk и проверяем что перекинуло на обсуждение 