import { test, expect } from "../../fixtures/BaseFixture.js";
import { CartPage } from "../../Pages/CartPage.js";
import { TITLES } from "../../utils/Constants/Constant.js";
import { logger } from "../../utils/logging/logger.js";
import { readJSON } from "../../utils/data/datareader.js";
import { Checkoutpage } from "../../Pages/Checkoutpage.js";

const products = readJSON("products.json");

test ("TC Cart-01: Cart badge reflects number of added items",async ({loggedInPage,inventoryPage ,CartPage})=>{
    const products=["Sauce Labs Backpack","Sauce Labs Bike Light"];
    await inventoryPage.addMultipleProducts(products);
    await inventoryPage.goToCart();
    await expect(loggedInPage).toHaveURL(/cart\.html$/);
  await expect(CartPage.CartItem).toHaveCount(products.length);
  await expect(CartPage.ItemName).toHaveText(products);
    expect(await CartPage.getCartCount()).toBe(products.length);
    logger.info("Verified Number of added item in cart badge");
})
 
test("TC Cart-02: Added items appear in the cart Steps",async ({loggedInPage,inventoryPage,CartPage})=>{
    await inventoryPage.addMultipleProducts(["Sauce Labs Backpack",
      "Sauce Labs Bike Light",]);
      await inventoryPage.goToCart();
      await expect(loggedInPage).toHaveURL(/cart\.html$/);
      const names= await CartPage.getProductsName();
      await expect(names).toContain("Sauce Labs Backpack");
       await expect(names).toContain("Sauce Labs Bike Light");
      expect(await CartPage.getCartCount()).toBe(2);
})

test("TC Cart-03: Cart page title is correct",async ({loggedInPage,inventoryPage,CartPage})=>{
    await inventoryPage.goToCart();
    await expect (CartPage.Title).toHaveText(TITLES.YOUR_CART);
})

test("TC-04 Remove items from the cart page",async ({loggedInPage,inventoryPage,CartPage})=>{
    await inventoryPage.addProductToCart("Sauce Labs Backpack");
    await inventoryPage.goToCart();
    await expect(CartPage.ItemName).toHaveCount(1);
    await CartPage.removeItem("Sauce Labs Backpack");
    await expect(CartPage.CartItem).toHaveCount(0);
})

test("TC-05: Product price is correct in cart",async ({loggedInPage,inventoryPage,CartPage})=>{
    await inventoryPage.addProductToCart("Sauce Labs Backpack");
    await inventoryPage.goToCart();
    const Prices= await CartPage.getCartItemPrices();
    await expect(Prices).toContain(29.99);
})

test("Tc-06: Continue shopping returns to inventory",async ({loggedInPage,inventoryPage,CartPage})=>{
    await inventoryPage.goToCart();
    await CartPage.clickContinueShopping();
    await expect(inventoryPage.isLoaded()).toBeTruthy();
})

test("Tc-07: items persists after continue shopping",async ({loggedInPage,inventoryPage,CartPage})=>{
    await inventoryPage.addProductToCart("Sauce Labs Backpack");
    await inventoryPage.goToCart();
    await CartPage.clickContinueShopping();
     expect(await inventoryPage.getCartCount()).toBe(1);
})

test("Tc-08:checkout button navigates to checkout step one",async ({loggedInPage,inventoryPage,CartPage,Checkoutpage})=>{
    await inventoryPage.addProductToCart(products.singleProductName);
    await  inventoryPage.goToCart();
    await CartPage.clickCheckout();
    await expect (Checkoutpage.title).toHaveText(TITLES.CHECKOUT_INFO);
})


//same Tc
test("Tc-09: Checkout button navigates to checkout step one",async ({loggedInPage,inventoryPage,CartPage,Checkoutpage})=>{
     await inventoryPage.addProductToCart(products.singleProductName);
     await  inventoryPage.goToCart();
     await CartPage.clickCheckout();
     await expect (Checkoutpage.title).toHaveText(TITLES.CHECKOUT_INFO);
     
})