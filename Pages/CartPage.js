import { BasePage } from "./BasePage";
import { logger } from "../utils/logging/logger";
import { parsePrice } from "../utils/strings/stringUtils.js";
export class CartPage extends BasePage{
   constructor(page) {
    super(page);
    this.page=page;
    this.Title=page.locator(".title");
    this.CartItem=page.locator(".cart_item");
    this.CartQuantityLabel=page.locator(".cart_quantity_label");
     this.ItemName = page.locator(".inventory_item_name");
    this.itemPricebar=page.locator(".item_pricebar");
    this.cartItemPrices = this.CartItem.locator(".inventory_item_price");
    this.removeButton=page.locator(".cart_item button");
    this.checkoutbutton=page.locator("#checkout");
    this.continueShoppingbutton=page.locator("#continue-shopping");
    // Cart
    this.CartBadge = page.locator("//span[@class='shopping_cart_badge']");
    this.CartLink = page.locator(".shopping_cart_link");
   }

   async isloaded(){
    await this.title.isVisible()
   }
   async getCartProductCount(){
    return this.CartItem.count();
   }
   async getProductsName(){
    return this.ItemName.allTextContents();
   }
   async clickCheckout(){
    await this.checkoutbutton.click();
   }
   async clickContinueShopping() {
        await this.continueShoppingbutton.click();
    }
    async removeAllProducts(){
        const count=await this.removeButton.count();
        for (let i=0;i<count;i++){
            await this.removeButton.nth(0).click();
        }
    }
 /** Remove a specific product from the cart. */
  async removeItem(productName) {
    logger.info(`Removing item from cart: ${productName}`);
    const product = this.CartItem.filter({ hasText: productName });
    await this.click(product.getByRole("button", { name: "Remove" }));
  }

  /** All product prices in the cart as numbers. */
  async getCartItemPrices() {
    const priceStrings = await this.cartItemPrices.allTextContents();
    return priceStrings.map(parsePrice);
  }

    
  /** Get the cart badge count (0 if empty). */
  async getCartCount() {
    if (await this.CartBadge.isVisible()) {
      return parseInt(await this.getText(this.CartBadge), 10);
    }
    return 0;
  }
}