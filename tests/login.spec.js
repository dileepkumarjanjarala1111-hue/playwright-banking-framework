const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/Loginpage');

test.describe('SCRUM-4: ParaBank Customer Login', () => {
  test('Verify error message for invalid login credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('invalid_user_999', 'wrong_pass');

    await expect(loginPage.errorMessage).toContainText(
      'The username and password could not be verified.'
    );
  });
});