import { getSystemErrorMessage } from "node:util";
import {test,expect} from "../../fixtures/BaseFixture.js";
import { InventoryPage } from "../../Pages/InventoryPage.js";
import LoginPage from "../../Pages/LoginPage.js";
import logindata from "../../test-data/login/logindata.json";
import user1 from "../../test-data/user1.json";
import { logger } from "../../utils/logging/logger.js";

const invalidCredentials = logindata.invalidCredentials.invalidUsernameAndPassword;
// Flow: open the login page and submit invalid credentials. Validates the visible error and its expected message.
test("Invalid Credentials display a login error",async({loginPage})=>{
    await loginPage.open();
    logger.info(`Opened login page: ${loginPage.page.url()}`);
    await loginPage.login(invalidCredentials.username,invalidCredentials.password);
    logger.info("Submitted Invalid credentials");
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText( invalidCredentials.expectedError,);
     logger.info(`Verified error message: ${invalidCredentials.expectedError}`);
})

// Flow: open the login page and sign in with the configured standard user. Validates navigation to inventory.
test("Standard user can login successfully",async({loginPage})=>{
 await loginPage.open();
 logger.info(`Open login page ${loginPage.page.url}`);
 await loginPage.login(user1.standard.username,user1.standard.password);
 logger.info(`Submitted credential for users: ${user1.standard.username}`);
 await expect(loginPage.page).toHaveURL(/inventory/);
 logger.info(`Verified successful navigation to inventory page: ${loginPage.page.url()}`,
  );
})