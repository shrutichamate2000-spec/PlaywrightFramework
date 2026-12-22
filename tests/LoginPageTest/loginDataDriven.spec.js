import {test,expect} from "../../fixtures/BaseFixture.js";
import user1 from "../../test-data/user1.json";
import { logger } from "../../utils/logging/logger.js";
for (const[userType,user] of Object.entries(user1)){
    test(`Data driven test for${userType}`,async ({loginPage,inventoryPage})=>{
        await loginPage.open();
        await loginPage.login(user.username,user.password);
        if ("expectedError" in user  &&user.expectedError){
            await expect(loginPage.errorMessage).toHaveText(user.expectedError);
            logger.info(`Verified expected login error for ${userType}`)
        } else {
            await expect(loginPage.page).toHaveURL(/inventory\.html/);
          logger.info(`Verified successful navigation to inventory page: ${loginPage.page.url()}`,);
        }
    });
}