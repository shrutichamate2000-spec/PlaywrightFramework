    

const ROUTES = {

    LOGIN: "/",
    INVENTRY: "/inventory.html",

};

const MESSAGES = {

    USERNAME_REQUIRED: "Epic sadface: Username is required",
    PASSWORD_REQUIRED: "Epic sadface: Password is required",
    LOCKED_OUT: "Epic sadface: Sorry, this user has been locked out.",
    ORDER_COMPLETE_TEXT: "Thank you for your order!"
}

const TITLES = {
    PRODUCTS: 'Products',
    YOUR_CART: 'Your Cart',
    CHECKOUT_INFO: "Checkout: Your Information",
    CHECKOUT_OVERVIEW: "Checkout: Overview",
    CHECKOUT_COMPLETE: "Checkout: Complete!"
}

const SORT_OPTIONS = {
  NAME_A_TO_Z: "az",
  NAME_Z_TO_A: "za",
  PRICE_LOW_TO_HIGH: "lohi",
  PRICE_HIGH_TO_LOW: "hilo",
};

const EXPECTED_PRODCUT_COUNT = 6;

export { ROUTES, MESSAGES, TITLES, SORT_OPTIONS, EXPECTED_PRODCUT_COUNT };
