import { test, expect } from "../fixtures/BaseFixture.js";
import { readJSON } from "../utils/data/datareader.js";
import env from "../config/Environments/env.config.js";

const users = readJSON("User.json");

// One test per valid user generated from data
for (const [key, user] of Object.entries(users)) {
    if (!user.canLogin) {
        continue;
    }
    test(`Valid user ${key} can log in`, async ({ loginPage, inventoryPage }) => {
        await loginPage.open();
        await loginPage.login(user.username, env.password);
        expect(await inventoryPage.isLoaded()).toBeTruthy();
    });
}