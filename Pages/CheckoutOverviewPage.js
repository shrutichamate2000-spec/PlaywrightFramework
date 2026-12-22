import { BasePage } from "./BasePage";
import { parsePrice } from "../utils/strings/stringUtils.js";
export class CheckoutOverviewPage extends BasePage{
    constructor(page){
        super(page);
            this.page=page
           this.title=page.locator(".title");
           // Product details
        this.cartItems = page.locator(".cart_item");
        this.itemName = page.locator(".inventory_item_name");
        this.itemPrice = page.locator(".inventory_item_price");
        this.itemQuantity = page.locator(".cart_quantity");
        //
        this.PaymentInfo =page.locator("//div[contains(text(),'Payment Information:')]");
        this.shippingInfor=page.locator("Shipping Information:");
        this.priceTotal=page.locator("//div[contains(text(),'Price Total')]");
        this.itemTotal=page.locator(".summary_subtotal_label");
        this.tax=page.locator(".summary_tax_label");
        this.TotalItemPrice=page.locator(".summary_total_label");
         this.cancelButton=page.locator("#cancel");
         this.finishButton=page.locator("#finish");
        }
         async isLoaded() {
        await this.title.isVisible();
    }
         async getProductCount() {
        return await this.cartItems.count();
    }

    async getProductNames() {
        return await this.itemName.allTextContents();
    }

    async getSubTotal() {
        return parsePrice(await this.itemTotal.innerText());
    }

    async getTax() {
        return parsePrice(await this.tax.innerText());
    }

    async getTotal() {
        return parsePrice(await this.TotalItemPrice.innerText());
    }

    async getTotalPrice() {
        return await this.TotalPrice.textContent();
    }

    async clickFinish() {
        await this.finishButton.click();
    }

    async clickCancel() {
        await this.cancelButton.click();
    }
}
    
