// pages/BasePage.js - VERSION 1 (just shared waits, no logging yet)
import { ROUTES } from '../utils/Constants/Constant.js';

export class BasePage {
    constructor(page) {
        this.page = page;
    }

    async goto() {
        await this.page.goto(ROUTES.LOGIN);
        await this.page.goto(ROUTES.INVENTRY);
    }

    // Safe click: wait until visible, THEN click
    async click(locator) {
        await locator.waitFor({ state: "visible" });
        await locator.click();
    }

    // Safe fill: wait until visible, THEN type
    async fill(locator, text) {
        await locator.waitFor({ state: "visible" });
        await locator.fill(text);
    }

    async getText(locator) {
        await locator.waitFor({ state: "visible" });
        return (await locator.innerText()).trim();
    }
}

// class BasePage {
//   async goto(path = "/") {
//     logger.info(`Navigating to: ${path}`);
//     await this.page.goto(path);
//   }

//   async click(locator) {
//     const element = this._resolve(locator);
//     await element.waitFor({ state: "visible" });
//     await element.click();
//     logger.info(`Clicked element: ${this._describe(locator)}`);
//   }

//   async fill(locator, text) {
//     const element = this._resolve(locator);
//     await element.waitFor({ state: "visible" });
//     await element.fill(text);
//     logger.info(`Filled "${text}" into: ${this._describe(locator)}`);
//   }
// }


