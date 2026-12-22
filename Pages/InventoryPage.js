import { BasePage } from "../Pages/BasePage.js";
import { parsePrice } from "../utils/strings/stringUtils.js";
import { slugify } from "../utils/strings/stringUtils.js";
import { logger } from "../utils/logging/logger.js";

export class InventoryPage extends BasePage{
constructor(page){
    super(page)
    this.page=page;
    this.PageTitle=page.locator(".title");
    this.inventoryItem=page.locator(".inventory_item");
    this.itemName=page.locator(".inventory_item_name");
    this.itemPrice=page.locator(".inventory_item_price");
    this.itemImage=page.locator("//img[@class='inventory_item_img']");
    this.sortDropdown=page.locator(".product_sort_container");
    this.CartBadge = page.locator(".shopping_cart_badge");
    this.MenuButton=page.locator("#react-burger-menu-btn");
    this.LogoutButton=page.getByRole("button",{role:"button"});
    this.aboutPage= page.locator("#about_sidebar_link");
    this.resetAppStorePage=page.locator("#reset_sidebar_link");
    // XPath locator for the cart link
    this.cartLink = page.locator("//a[@class='shopping_cart_link']");

}
 async isLoaded(){
    await this.PageTitle.waitFor({ state: "visible" });
    return true;
}
addToCartButton(ProductName){
    return this.page.locator(`#add-to-cart-${slugify(ProductName)}`);
}
removeButton(ProductName){
    return this.page.locator(`#remove-${slugify(ProductName)}`);
}
async removeProduct(ProductName) {
    await this.click(this.removeButton(ProductName));
    logger.info(`Removed product from inventory: ${ProductName}`);
}
 async removeProductFromCart(productName) {
    await this.click(this.removeButton(productName));
    logger.info(`Removed product from cart: ${productName}`);
  }
async getproductCount(){
    const count=this.inventoryItem.count();
    return count;
}

//for slugifying the productname ex #add-to-cart-sauce-labs-backpack //like with dash 
async addProduct(productName) {
        let productId = slugify(productName);

        await this.page.locator(`#add-to-cart-${productId}`).click();
    }
     async getAllTexts(locator) {
       return locator.allTextContents();
     }
     async getProductNames() {
       return this.getAllTexts(this.itemName);
  }
  async sortBy(sortValue) {
       await this.sortDropdown.selectOption(sortValue);
  }
   async getCartCount() {
    if (await this.CartBadge.count()) {
      return parseInt(await this.CartBadge.innerText(), 10);
    }
    
    return 0;  
}
async goToCart() {
    await this.click(this.cartLink);
    logger.info("Opened the shopping cart");
  }
 
async openProductDetails(productName) {
    await this.click(this.itemName.filter({ hasText: productName }));
  }

  async getProductPrices() {
    const priceStrings = await this.getAllTexts(this.itemPrice);
    return priceStrings.map((p) => parsePrice(p));
 }

  async getProductPrice(productName) {
    const product = this.inventoryItem.filter({ hasText: productName });
    const priceText = await product.locator(".inventory_item_price").innerText();
    return parsePrice(priceText);
  }

  async addProductToCart(productName) {
    await this.click(this.addToCartButton(productName));
    logger.info(`Added product to cart: ${productName}`);
  }
   async addMultipleProducts(productNames = []) {
    for (const name of productNames) {
      await this.addProductToCart(name);
    }
  }
  
  /** Reset the application state via the burger menu (clears the cart). */
  async resetAppState() {
    await this.click(this.MenuButton);
    await this.click(this.resetAppStorePage);
  }

}
