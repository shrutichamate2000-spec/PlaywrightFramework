import { test, expect } from "../../fixtures/BaseFixture.js";
import { EXPECTED_PRODCUT_COUNT, TITLES, SORT_OPTIONS } from "../../utils/Constants/Constant.js";
import env from "../../config/Environments/env.config.js";

test("inventory page lists products and sorts by price", async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(env.users.standard, env.password);
    await expect(inventoryPage.PageTitle).toHaveText(TITLES.PRODUCTS);
    await expect(inventoryPage.inventoryItem).toHaveCount(EXPECTED_PRODCUT_COUNT);
    await inventoryPage.sortBy(SORT_OPTIONS.PRICE_LOW_TO_HIGH);
    const prices = (await inventoryPage.getAllTexts(inventoryPage.itemPrice))
        .map((price) => Number(price.replace("$", "")));

    expect(prices).toEqual([...prices].sort((a, b) => a - b));
});