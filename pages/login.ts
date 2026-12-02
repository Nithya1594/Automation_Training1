
import { Page, Locator } from '@playwright/test';

export class LoginPage {

    readonly page: Page;

    readonly url = 'https://ez-fleet-app-qa.azurewebsites.net/login';

    // User credentials
    readonly validUsername = '';
    readonly validPassword = '';

    readonly invalidUsername = 'invalid_user';
    readonly invalidPassword = 'wrong_password';

    // Locators
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;
    readonly logoutButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.username = page.locator("input[placeholder='Username']");
        this.password = page.locator("input[placeholder='Password']");
        this.loginButton = page.locator("button[type='submit']");

        this.errorMessage = page.getByText(
            'There has been a problem with the login credentials.',
            { exact: false }
        );

        // Assumption: Logout is directly visible as a button or link
        this.logoutButton = page.getByRole('button', {
            name: /logout|log out|sign out/i
        }).or(
            page.getByRole('link', {
                name: /logout|log out|sign out/i
            })
        );
    }

    async navigateToLoginPage() {

        await this.page.goto(this.url);
        await this.username.waitFor({ state: 'visible' });

    }

    async enterUsername(username: string) {

        await this.username.fill(username);

    }

    async enterPassword(password: string) {

        await this.password.fill(password);

    }

    async clickLoginButton() {

        await this.loginButton.click();

    }

    async login(username: string, password: string) {

        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLoginButton();

    }

    // Logout method
   
async logout() {

    console.log('Current URL:', this.page.url());

    // Print all visible buttons
    const buttons = await this.page.locator('button:visible').all();

    console.log('----- VISIBLE BUTTONS -----');

    for (const button of buttons) {
        console.log({
            text: await button.innerText().catch(() => ''),
            ariaLabel: await button.getAttribute('aria-label'),
            title: await button.getAttribute('title')
        });
    }

    // Print all visible links
    const links = await this.page.locator('a:visible').all();

    console.log('----- VISIBLE LINKS -----');

    for (const link of links) {
        console.log({
            text: await link.innerText().catch(() => ''),
            ariaLabel: await link.getAttribute('aria-label'),
            title: await link.getAttribute('title')
        });
    }

    // Capture Mapping page
    await this.page.screenshot({
        path: 'mapping-debug.png',
        fullPage: true
    });

}


}
