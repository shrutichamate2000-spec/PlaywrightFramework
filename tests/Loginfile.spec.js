
import { ROUTES, TITLES } from '../utils/Constants/Constant.js';
import {test,expect} from "../fixtures/BaseFixture.js"
import LoginPage from "../Pages/LoginPage.js"
import { readJSON } from '../utils/data/datareader.js';
import env from '../config/Environments/env.config.js';


test('Login Functionality Test', async ({ page }) => {
    // Navigate to the login page
    await page.goto('https://www.saucedemo.com/');

    // Fill in the username and password fields
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");

    // Click the login button
    await page.click('#login-button');

    // Assert that the user is redirected to the dashboard
    await expect(page).toHaveURL(ROUTES.INVENTRY);

});

test('Login Functionality with POM', async ({ page }) => {

    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

});

test('Login Functionality with POM 1', async ({ page }) => {

    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page.locator('.title')).toHaveText(TITLES.PRODUCTS);

});

test('Valid user can login',async ({loginPage,inventoryPage})=>{
    await loginPage.open();
     await loginPage.login("standard_user", "secret_sauce");
     await expect(await inventoryPage.isLoaded()).toBeTruthy();
});

const users= readJSON("User.json");
for (const key in users){
const user= users[key];
if (user.canLogin==true){
    test(`Login test for ${key}`,async ({loginPage,inventoryPage})=>{
        await loginPage.open();
        await loginPage.login(user.username,env.password);
        expect(await inventoryPage.isLoaded()).toBeTruthy();

    })
}
}