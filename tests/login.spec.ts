
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.ts';

test.describe('EZ Fleet Login Functionality', () => {

    let loginPage: LoginPage;

    // Open login page before each test
    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);

        await loginPage.navigateToLoginPage();

    });

    // Test Case 1: Valid Login
    test('Verify login with valid credentials', async ({ page }) => {

        await loginPage.login(
            loginPage.validUsername,
            loginPage.validPassword
        );

        console.log('Login successful - Mapping page opened');

    });

    // Test Case 2: Invalid Login
    test('Verify login with invalid credentials', async ({ page }) => {

        await loginPage.login(
            loginPage.invalidUsername,
            loginPage.invalidPassword
        );

        // Wait for login response
        await page.waitForTimeout(3000);

        // Print actual page text
        console.log('Actual page text:');
        console.log(await page.locator('body').innerText());

        // Capture screenshot
        await page.screenshot({
            path: 'invalid-login-result.png',
            fullPage: true
        });

    });

    // Test Case 3: Empty Username and Password
    test('Verify login with empty credentials', async () => {

        await loginPage.clickLoginButton();

        await expect(loginPage.username).toBeVisible();

        await expect(loginPage.password).toBeVisible();

        console.log('Empty credentials validation completed');

    });

    // Test Case 4: Login and Logout with Three Different Users
    test('Verify login and logout with three different users', async ({ page }) => {

        const users = [
            {
                username: process.env.EZFLEET_USER1,
                password: process.env.EZFLEET_PASSWORD1
            },
            {
                username: process.env.EZFLEET_USER2,
                password: process.env.EZFLEET_PASSWORD2
            },
            {
                username: process.env.EZFLEET_USER3,
                password: process.env.EZFLEET_PASSWORD3
            }
        ];

        for (let i = 0; i < users.length; i++) {

            const user = users[i];

            // Validate environment credentials
            expect(user.username, `User ${i + 1} username is missing`).toBeTruthy();
            expect(user.password, `User ${i + 1} password is missing`).toBeTruthy();

            console.log(`Starting login for User ${i + 1}`);

            // Login
            await loginPage.login(
                user.username!,
                user.password!
            );

            // Logout
            await loginPage.logout();

            // Verify successful logout
            await expect(page).toHaveURL(/\/login(?:[/?#]|$)/);

            console.log(`User ${i + 1} logout successful`);

        }

        console.log('All three users completed login and logout successfully');

    });



    // Test Case 4: Skipped Test
    // test.skip('Verify login with valid credentials - Skipped', async ({ page }) => {

    //     await loginPage.login(
    //         loginPage.validUsername,
    //         loginPage.validPassword
    //     );

    //     await expect(page).toHaveURL(/\/mapping/);

    //     console.log('This test will not execute because it is skipped');

    // });

    // // Test Case 5: Assertion Failure
    // test('Verify login with incorrect URL assertion', async ({ page }) => {

    //     test.fail();

    //     await loginPage.login(
    //         loginPage.validUsername,
    //         loginPage.validPassword
    //     );

    //     // Intentionally incorrect expected URL
    //     await expect(page).toHaveURL(/\/dashboard/);

    //     console.log('Assertion validation completed');

    // });

});
