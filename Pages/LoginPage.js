import { BasePage } from "./BasePage.js";
import env from "../config/Environments/env.config.js";
import { logger } from "../utils/logging/logger.js";

// pages/LoginPage.js  — VERSION 1 (basic)
export class LoginPage extends BasePage {
    constructor(page) {
        super(page);
        this.page = page;
        // Locators live HERE, not in the test
        this.usernameInput = page.getByPlaceholder("Username");
        this.passwordInput = page.locator("#password");
        this.loginButton = page.getByRole("button", { name: "Login" });
        this.errorMessage = page.locator('[data-test="error"]');
         this.errorButton = page.locator("//button[@class='error-button']");
        // XPath locator for the logo
        this.loginLogo = page.locator("//div[@class='login_logo']");

    }

    async open(path = '/') {
        await this.page.goto(new URL(path, env.baseURL).toString());
    }

    async login(username, password) {
        await this.fill(this.usernameInput, username); // 👈 reused, with wait built in
        await this.fill(this.passwordInput, password);
        await this.click(this.loginButton);
    }
     async getErrorMessage() {
        const message = await this.getText(this.errorMessage);
        logger.debug(`Login error displayed: ${message}`);
        return message;
    }
    async hasError() {
        const visible = await this.isVisible(this.errorMessage);
        logger.debug(`Login error visible: ${visible}`);
        return visible;
    }
     async dismissError() {
        await this.click(this.errorButton);
        logger.info("Dismissed login error message");
        console.log("Dismissed login error message");
    }
}
export default LoginPage;