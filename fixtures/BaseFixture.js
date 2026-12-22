import { test as base, expect } from "@playwright/test";
import LoginPage from "../Pages/LoginPage.js";
import { InventoryPage } from "../Pages/InventoryPage.js";
import { CartPage } from "../Pages/CartPage.js";
import { Checkoutpage } from "../Pages/Checkoutpage.js";
import { CheckoutOverviewPage } from "../Pages/CheckoutOverviewPage.js";
import env from "../config/Environments/env.config.js";
export const test= base.extend({
    loginPage: async ({page},use)=>{
        const loginpage=new LoginPage(page);
        await use(loginpage);
       },
       inventoryPage:async({page},use)=>{
         const inventoryPage=new InventoryPage(page);
         await use(inventoryPage);
       },
       CartPage:async({page},use)=>{
        const cartPage = new CartPage(page);
        await use(cartPage);
       },
       // Checkout Page Fixture
       Checkoutpage:async({page},use)=>{
         const checkoutPage = new Checkoutpage(page);
        await use(checkoutPage);
       },
     // Checkout Overview Fixture
      checkoutOverviewPage: async ({ page }, use) => {
        const checkoutOverviewPage = new CheckoutOverviewPage(page);
        await use(checkoutOverviewPage);
    },
     loggedInPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(env.users.standard, env.password);
    await page.waitForURL(/inventory/);
    await use(page);
  },
  
});
 
test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    // i.e. the test failed
    const screenshot = await page.screenshot({ fullPage: true });
    await testInfo.attach("failure-screenshot", {
      body: screenshot,
      contentType: "image/png",
    });
  }
});

     
export { expect };
