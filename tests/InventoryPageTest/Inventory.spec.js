import { test, expect } from "../../fixtures/BaseFixture.js";
import { CartPage } from "../../Pages/CartPage.js";
import { SORT_OPTIONS, TITLES } from "../../utils/Constants/Constant.js";
import { readJSON } from "../../utils/data/datareader.js";
import { logger } from "../../utils/logging/logger.js";

test.describe("Inventory/Product Module @regression", () => {
    const productsData = readJSON("products.json");

    test.beforeEach(async ({ loggedInPage }) => {
        await expect(loggedInPage).toHaveURL(/inventory\.html$/);
    });

    test("TC-01: Inventory page title and products count @smoke", async ({ inventoryPage }) => {
        const expectedProductCount = productsData.products.length;
        logger.info("Starting products count and inventory page title verification");
        await expect(inventoryPage.PageTitle).toHaveText(TITLES.PRODUCTS);
        await expect(inventoryPage.inventoryItem).toHaveCount(expectedProductCount);
        logger.info(
            `Verified inventory title "${TITLES.PRODUCTS}" and product count ${expectedProductCount}`
        );
    });

    test("TC_INV_02: every product has a name, price and image", async ({ inventoryPage }) => {
        logger.info("Starting inventory product elements verification");
        const count = await inventoryPage.getproductCount();
        await expect(inventoryPage.itemName).toHaveCount(count);
        await expect(inventoryPage.itemPrice).toHaveCount(count);
        await expect(inventoryPage.itemImage).toHaveCount(count);
        logger.info(`Verified names, prices, and images for ${count} products`);
    });
    test ("Tc-04: sort products Z to A sorting verification",async ({inventoryPage})=>{
        logger.info("Strating name Z to A sorting verification");
        await inventoryPage.sortBy("za");
        const Names= await inventoryPage.getProductNames();
        const sorted= [...Names].sort((a,b)=> b.localeCompare(a));
        expect (Names).toEqual(sorted);
        logger.info(`Verified name z to A sorting: ${Names.join(" ")}`)
    });
    test("TC-05: sort product Names A to Z",async ({inventoryPage})=>{
        logger.info("Starting name A to Z sorting verification");
        await inventoryPage.sortBy(SORT_OPTIONS.NAME_A_TO_Z);
        const names= await inventoryPage.getProductNames();
        const sorted=[...names].sort((a,b)=>a.localeCompare(b));
        expect (names).toEqual(sorted);
        logger.info(`Verified name A to Z sorting: ${names.join(" ")}`)
    });

    test("TC-06: sort products  price low to High",async ({inventoryPage})=>{
        logger.info("Starting price low to high sorting Verification");
        await inventoryPage.sortBy(SORT_OPTIONS.PRICE_LOW_TO_HIGH);
        const Prices= await inventoryPage.getProductPrices();
        const sorted= [...Prices].sort((a,b)=> a-b );
        expect (Prices).toEqual(sorted);
        logger.info(`Verified low to high price sorting: ${Prices.join(", ")}`);
    })

    test("Tc-07: sORT pRODUCTS PRICE High to low",async ({inventoryPage})=>{
        logger.info("Starting Price High to low sorting verification")
        await inventoryPage.sortBy(SORT_OPTIONS.PRICE_HIGH_TO_LOW);
        const Prices= await inventoryPage.getProductPrices();
        const sortValue=[...Prices].sort((a,b)=> b-a);
        expect(Prices).toEqual(sortValue);
        logger.info(`Verified High to low price sorting: ${Prices.join(", ")}`)
    })
    test ("Tc-08: add single product to cart verification",async ({inventoryPage})=>{
        logger.info("Starting  add single product for verification");
        const productName =productsData.singleProductName;
        await inventoryPage.addProductToCart (productName);
        expect (await inventoryPage.getCartCount()).toBe(1);
         logger.info(`Verified ${productName} increased cart badge count to 1`);
    })
  test("Tc-09: Add Multiple products to cart verification",async ({inventoryPage})=>{
     const ProductsName= productsData.multipleTestProducts;
      logger.info(`Starting add multiple products verification: ${ProductsName.join(", ")}`)
     await inventoryPage.addMultipleProducts(ProductsName);
     expect (await inventoryPage.getCartCount()).toBe(ProductsName.length);
     logger.info(`Verified cart badge count increased to ${ProductsName.length}`);
  })
 test("Tc-10:Remove product from inventory decreases badge",async ({inventoryPage})=>{
    const ProductsName= productsData.singleProductName;
    logger.info("Starting remove products from inventory");
    await inventoryPage.addProductToCart(ProductsName);
    expect(await inventoryPage.getCartCount()).toBe(1);
    await inventoryPage.removeProduct(ProductsName);
    expect(await inventoryPage.getCartCount()).toBe(0);
     logger.info(`Verified removing ${ProductsName} returned cart badge from 1 to 0`,);
 })

 test("TC-11:Open Products detail Page",async({inventoryPage,page})=>{
    const ProductName=productsData.singleProductName;
    logger.info("Starting page detail verification");
    await inventoryPage.openProductDetails(ProductName);
    expect (page.url()).toContain("inventory-item.html");
    await expect(page.locator(".inventory_details_name")).toHaveText(ProductName);
    logger.info(`Verified ${ProductName} product details page`);


});

test("Tc-12: Open sauce demo Bike light details",async ({inventoryPage,page})=>{
    const products= productsData.bikeLightDetails;
    logger.info("Starting detailed Sauce Labs Bike Light verification");
    await inventoryPage.openProductDetails(products.name);
    await expect (page.locator(".inventory_details_name")).toHaveText(products.name);
    await expect (page.locator(".inventory_details_desc")).toHaveText(products.description);
    await expect (page.locator(".inventory_details_price")).toHaveText(products.priceText);
     await expect(page.getByRole("button", { name: "Add to cart" })).toBeVisible();
    logger.info(`Verified ${products.name} name, description, price, and Add to cart button`,);

});

test("Tc-13 Multiple products  are added to the cart",async ({inventoryPage,CartPage})=>{
    logger.info(`Starting cart scenario with ${productsData.cartTestProducts.length} products`,);
    await inventoryPage.addMultipleProducts(productsData.cartTestProducts);
    expect (await inventoryPage.getCartCount()).toBe(productsData.cartTestProducts.length)
    logger.info(`Verified cart badge count: ${productsData.cartTestProducts.length}`);
    await inventoryPage.goToCart();
    const cartProductsNames=await CartPage.getProductsName()
    expect (cartProductsNames).toEqual(productsData.cartTestProducts);
    logger.info(`Verified cart contents: ${cartProductsNames.join(", ")}`);
})

// Data-Driven: every product shows its expected price

for (const Product of productsData.products){
test(`"Tc-14": ${Product.name} displays the correct price`,async ({inventoryPage})=>{
    logger.info(`Starting price verification for ${Product.name}`)
    await expect(await inventoryPage.getProductPrice(Product.name)).toBe(Product.price);
    logger.info(`Verified ${Product.name} displays price $${Product.price.toFixed(2)}`,);
})
}

test("TC:15 reset App state clears the cart badge",async ({inventoryPage})=>{
    logger.info("Starting reset app state verification");
    const ProductsName= productsData.resetTestProducts;
    await inventoryPage.addMultipleProducts(ProductsName);
    await expect(await inventoryPage.getCartCount()).toBe(ProductsName.length);
    await inventoryPage.resetAppState();
    expect(await inventoryPage.getCartCount()).toBe(0);
    logger.info("Verified reset app state cleared the cart badge");
})
});


