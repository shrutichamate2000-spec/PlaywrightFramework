import {test,expect} from "../../fixtures/BaseFixture.js";
import { logger } from "../../utils/logging/logger.js";
import  {readJSON} from "../../utils/data/datareader.js";
import {TITLES,MESSAGES }from "../../utils/Constants/Constant.js";
import { CheckoutOverviewPage } from "../../Pages/CheckoutOverviewPage.js";

const products = readJSON("products.json");

test ("Tc-01: Complete Order fo valid customers",async ({loggedInPage,inventoryPage,CartPage,Checkoutpage,checkoutOverviewPage})=>{
    await inventoryPage.addProductToCart(products.singleProductName);
    await inventoryPage.goToCart();
    await CartPage.clickCheckout();
    await expect(Checkoutpage.title).toHaveText(TITLES.CHECKOUT_INFO);

    await Checkoutpage.enterFirstName("John");
    await Checkoutpage.enterLastName("Doe");
    await Checkoutpage.enterPostalCode("12345");
    await expect(Checkoutpage.firstName).toHaveValue("John");
    await expect(Checkoutpage.lastName).toHaveValue("Doe");
    await expect(Checkoutpage.postalCode).toHaveValue("12345");

    await Checkoutpage.clickcontinue();
    await expect(checkoutOverviewPage.title).toHaveText(TITLES.CHECKOUT_OVERVIEW);
    await checkoutOverviewPage.clickFinish();

    await expect(checkoutOverviewPage.title).toHaveText(TITLES.CHECKOUT_COMPLETE);
    await expect(loggedInPage.getByText(MESSAGES.ORDER_COMPLETE_TEXT)).toBeVisible();
    await expect(loggedInPage).toHaveURL(/checkout-complete\.html$/);
});

test("TC-02:_SUMMARY — Order summary total = subtotal + tax",async({loggedInPage,
                                                                     inventoryPage,
                                                                     CartPage,
                                                                     Checkoutpage,
                                                                     checkoutOverviewPage})=>{
    await inventoryPage.addProductToCart(products.singleProductName);
    await inventoryPage.goToCart();
    await CartPage.clickCheckout();
    await expect(Checkoutpage.title).toHaveText(TITLES.CHECKOUT_INFO);

    await Checkoutpage.enterFirstName("John");
    await Checkoutpage.enterLastName("Doe");
    await Checkoutpage.enterPostalCode("12345");
    await expect(Checkoutpage.firstName).toHaveValue("John");
    await expect(Checkoutpage.lastName).toHaveValue("Doe");
    await expect(Checkoutpage.postalCode).toHaveValue("12345");
    await Checkoutpage.clickcontinue();
    
    const subtotal= await checkoutOverviewPage.getSubTotal()
    const Tax= await checkoutOverviewPage.getTax();
    const Total= await checkoutOverviewPage.getTotal();

    //Verification
    expect (Total).toBeCloseTo(subtotal+Tax,2);
});

test("TC-03: Cancel on checkout information returns to cart", async ({
    loggedInPage,
    inventoryPage,
    CartPage,
    Checkoutpage
}) => {
    await inventoryPage.addProductToCart(products.singleProductName);
    await inventoryPage.goToCart();
    await CartPage.clickCheckout();
    await expect(Checkoutpage.title).toHaveText(TITLES.CHECKOUT_INFO);

    await Checkoutpage.enterFirstName("Shrutika");
    await Checkoutpage.enterLastName("Chamate");
    await Checkoutpage.enterPostalCode("12345");
    await expect(Checkoutpage.firstName).toHaveValue("Shrutika");
    await expect(Checkoutpage.lastName).toHaveValue("Chamate");
    await expect(Checkoutpage.postalCode).toHaveValue("12345");

    await Checkoutpage.clickCancel();
    await expect(CartPage.Title).toHaveText(TITLES.YOUR_CART);
});

