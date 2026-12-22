import { BasePage } from "./BasePage";
export class Checkoutpage extends BasePage{
    constructor(page){
        super(page);
        this.page=page;
        this.title=page.locator(".title");
        this.firstName=page.locator("#first-name");
        this.lastName=page.locator("#last-name");
        this.postalCode=page.locator("#postal-code");
        this.cancelButton=page.locator("#cancel");
        this.continueButton=page.locator("#continue");
        //cartLink
        this.CartLink=page.locator(".shopping_cart_link");
         // Error message
        this.errorMessage = page.locator('[data-test="error"]');
        this.errorButton = page.locator(".error-button");
    }
     async isLoaded() {
        await this.title.isVisible();
    }
    async enterFirstName(firstName){
        await this.firstName.fill(firstName);
    }
    async enterLastName(lastName){
        await this.lastName.fill(lastName)
    }
    async enterPostalCode(postalcode){
        await this.postalCode.fill(postalcode);
    }
    async enterCheckoutdetails(firstName,lastName,postalcode){
        await this.enterFirstName(firstName);
        await this.enterLastName(lastName);
        await this.enterPostalCode(postalcode);
    }
    async clickcontinue(){
        await this.continueButton.click()
    }
    async clickCancel(){
        await this.cancelButton.click();
    }

}