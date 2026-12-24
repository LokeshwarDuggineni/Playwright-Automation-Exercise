const { expect } = require("@playwright/test");
const { timeout } = require("../playwright.config");

class ProductsPage {
  constructor(page) {
    this.page = page;
    this.productsList = page.locator(".product-image-wrapper");
    this.productInfo = page.locator(".product-information");
    this.productName = this.productInfo.locator("h2");
    this.productCategory = this.productInfo
      .locator("p")
      .filter({ hasText: "Category" });
    // this.productPrice = this.productInfo.locator("span").filter({hasText:"Rs."});
    this.productAvailability = this.productInfo
      .locator("p")
      .filter({ hasText: "Availability:" });
    this.productCondition = this.productInfo
      .locator("p")
      .filter({ hasText: "Condition:" });
    this.productBrand = this.productInfo
      .locator("p")
      .filter({ hasText: "Brand:" });
    this.productPrice = this.productInfo
      .locator("span")
      .filter({ hasText: /^Rs\./ });
    this.searchField = page.getByPlaceholder("Search Product");
    this.searchIcon = page.locator("#submit_search:visible");
    this.continueShoppingBtn = page.getByText("Continue Shopping");
    // this.viewCartBtn = page.getByText("View Cart", { exact: true });
    this.cartModal = page.locator("#cartModal");
    this.viewCartBtn = this.cartModal.getByRole("link", {
      name: "View Cart",
      exact: true,
    });
    this.cartTable = page.locator("#cart_info_table");
    this.quantityField = page.locator("#quantity");
    this.addToCartBtn = page.getByRole("button", { name: "Add to cart" });
    this.headers = this.cartTable.locator(".cart_menu td");
    this.proceedToCheckout = page.getByText("Proceed To Checkout", {
      exact: true,
    });
    this.registerLoginBtn = page.getByRole("link", {
      name: "Register / Login",
    });
    this.deliveryAddress = page.locator("#address_delivery");
    this.addressName = this.deliveryAddress.locator(".address_firstname");
    this.addressCity = this.deliveryAddress.locator(".address_city");
    this.addressCountry = this.deliveryAddress.locator(".address_country_name");
    this.addressPhone = this.deliveryAddress.locator(".address_phone");
    this.message = page.locator("[name='message']");
    this.placeOrder = page.getByRole("link", { name: "Place Order" });
    this.nameOnCard = page.locator("[name='name_on_card']");
    this.cardNumber = page.locator("[name='card_number']");
    this.cvc = page.locator("[name='cvc']");
    this.expiry_month = page.locator("[name='expiry_month']");
    this.expiry_year = page.locator("[name='expiry_year']");
    this.payConfirm = page.getByRole("button", {
      name: "Pay and Confirm Order",
    });
    this.searchedProductsHeading = page.getByRole("heading", {
      name: "SEARCHED PRODUCTS",
    });
    this.reviewName=page.locator("//input[@id='name']");
    this.reviewEmail=page.locator("//input[@id='email']");
    this.reviewMsg=page.locator("//textarea[@id='review']");
    this.submitReview=page.locator("//button[@id='button-review']");

    //recomended
    this.recommendedHeader=page.getByRole('heading',{name:'recommended items'});
    this.recommendedProducts=page.locator("//div[@id='recommended-item-carousel']//div[@class='single-products']");

    //billing
    this.billingAddress=page.locator('//ul[contains(@class,"alternate_item box")]');
    this.billingAddressName = this.billingAddress.locator(".address_firstname");
    this.billingAddressCity = this.billingAddress.locator(".address_city");
    this.billingAddressCountry = this.billingAddress.locator(".address_country_name");
    this.billingAddressPhone = this.billingAddress.locator(".address_phone");

    this.invoiceDownload=page.getByRole('link',{name:'Download Invoice'});

  }

  async verifyProducts() {
    await expect(this.productsList.first()).toBeVisible();
    console.log(`Total products = ${await this.productsList.count()}`);
  }

  async selectProduct(productIndex) {
    await this.productsList
      .nth(productIndex)
      .getByRole("link", { name: "View Product" })
      .click();
  }

  async verifyProductInfo() {
    await expect(this.productName).toBeVisible();
    await expect(this.productCategory).toBeVisible();
    await expect(this.productPrice.first()).toBeVisible();
    await expect(this.productAvailability).toBeVisible();
    await expect(this.productCondition).toBeVisible();
    await expect(this.productBrand).toBeVisible();
  }
  async getProductDetails() {
    const name = await this.productName.innerText();
    const category = (await this.productCategory.innerText())
      .replace("Category:", "")
      .trim();
    const price = await this.productPrice.first().innerText();
    const availability = (await this.productAvailability.innerText())
      .replace("Availability:", "")
      .trim();
    const condition = (await this.productCondition.innerText())
      .replace("Condition:", "")
      .trim();
    const brand = (await this.productBrand.innerText())
      .replace("Brand:", "")
      .trim();

    const productDetails = {
      name,
      category,
      price,
      availability,
      condition,
      brand,
    };

    console.log(productDetails);
    return productDetails;
  }
  async searchProduct(product) {
    await this.page.waitForLoadState();
    await this.searchField.fill(product);

    await this.searchIcon.click();
    await expect(this.searchedProductsHeading).toBeVisible();
  }

  async verifyProductSearch(product) {
    await expect(this.searchedProductsHeading).toBeVisible();
    await this.productsList.first().waitFor();
    const count = await this.productsList.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      await expect(
        this.productsList.nth(i).locator(".productinfo"),
      ).toContainText(new RegExp(product, "i"));
    }
  }

  async addProductToCart(productIndex) {
    const product = await this.productsList.nth(productIndex);
    await product.hover();
    await product.getByText("Add to cart").last().click();
  }

  async continueShopping() {
    await this.continueShoppingBtn.click();
  }

  async clickViewCart() {
    await expect(this.cartModal).toBeVisible();
    await expect(this.viewCartBtn).toBeVisible();
    await this.viewCartBtn.click();
  }

  async verifyCart(products) {
    await this.page.waitForLoadState();
    await expect(this.cartTable).toBeVisible();

    for (const p of products) {
      await expect(
        this.cartTable.getByRole("row").filter({ hasText: p }),
      ).toBeVisible();
    }

    // await expect(this.cartTable.getByRole("row").filter({hasText:"Blue Top"})).toBeVisible();
    // await expect(this.cartTable.getByRole("row").filter({hasText:"Men Tshirt"})).toBeVisible();
  }

  async getProductPriceQuantity(product) {
    const row = this.cartTable.getByRole("row").filter({ hasText: product });

    const headers = await this.headers.allInnerTexts();
    const priceHeader = headers.findIndex(
      (header) => header.trim() === "Price",
    );
    const quantityHeader = headers.findIndex(
      (header) => header.trim() === "Quantity",
    );
    const totalHeader = headers.findIndex(
      (header) => header.trim() === "Total",
    );

    const cells = row.getByRole("cell");

    const price = await cells.nth(priceHeader).innerText();
    const quantity = await cells.nth(quantityHeader).innerText();
    const total = await cells.nth(totalHeader).innerText();

    return {
      price,
      quantity,
      total,
    };
  }

  async addProductWithQuantity(productIndex, quantity) {
    await this.selectProduct(productIndex);
    await this.quantityField.fill(String(quantity));
    await this.page.waitForLoadState();
    await this.addToCartBtn.click();
  }

  async verifyProductQuantity(quantity) {
    const row = await this.cartTable.getByRole("row").last();
    const headers = await this.headers.allInnerTexts();
    const quantityHeader = headers.findIndex(
      (header) => header.trim() === "Quantity",
    );
    await expect(row.getByRole("cell").nth(quantityHeader)).toHaveText(
      String(quantity),
    );
  }

  async clickProceedToCheckOut() {
    await this.page.waitForLoadState();
    await this.proceedToCheckout.click();
        await expect(this.deliveryAddress).toBeVisible({
        timeout: 15000
    });
  }

  async clickRegisterLogin() {
    await this.registerLoginBtn.click();
  }

  async verifyDeliveryAddress(data) {
    await expect(this.page.getByText("Your delivery address")).toBeVisible();
    await expect(this.addressName).toHaveText(
      `Mr. ${data.firstName} ${data.lastName}`,
    );
    await expect(this.addressCity).toContainText(data.city);
    await expect(this.addressPhone).toHaveText(data.mobileNumber);
  }
    async verifyBillingAddress(data) {
    await expect(this.page.getByText("Your billing address")).toBeVisible();
    await expect(this.billingAddressName).toHaveText(
      `Mr. ${data.firstName} ${data.lastName}`,
    );
    await expect(this.billingAddressCity).toContainText(data.city);
    await expect(this.billingAddressPhone).toHaveText(data.mobileNumber);
  }

  async fillMessage() {
    await this.message.fill("Temp");
  }

  async fillCardDetails(data) {
    await this.nameOnCard.fill(data.nameOnCard);
    await this.cardNumber.fill(data.cardNumber);
    await this.cvc.fill(data.cvc);
    await this.expiry_month.fill(data.expiryMonth);
    await this.expiry_year.fill(data.expiryYear);
  }
  async clickPlaceOrder() {
    await this.placeOrder.click();
  }

  async payConfirmOrder() {
    await this.payConfirm.click();
    await expect(
      this.page.getByText("Congratulations! Your order has been confirmed!"),
    ).toBeVisible();
  }

  async verifyRemoveProduct(name) {
    await this.page.waitForLoadState();
    const row = this.cartTable.getByRole("row").filter({ hasText: name });
    await expect(row).toBeVisible();
    await row.locator(".cart_quantity_delete").click();
    await expect(row).toBeHidden();

  }


  async selectCategory(category, subCategory) {
    const categoryPanel = this.page.locator(".panel-default").filter({
      has: this.page.locator(`a[href="#${category}"]`),
    });

    const categoryLink = categoryPanel.locator(`a[href="#${category}"]`);

    const subCategoryPanel = categoryPanel.locator(`#${category}`);

    // Expand category only when collapsed
    if (!(await subCategoryPanel.isVisible())) {
      await categoryLink.click();
    }

    await expect(subCategoryPanel).toBeVisible();

    const subCategoryLink = subCategoryPanel.getByRole("link", {
      name: new RegExp(`^${subCategory}$`, "i"),
    });

    await expect(subCategoryLink).toBeVisible();
    await subCategoryLink.click();

    await expect(this.page).toHaveURL(/\/category_products\/\d+/);
  }

  async selectBrandAndVerify(brand) {
    await this.page.getByRole("link", { name: brand }).click();
    await expect(this.page.locator(".title")).toContainText(brand);
  }
    async review(name,email,msg){
    await this.page.waitForLoadState();
    await expect(this.page.getByText("WRITE YOUR REVIEW")).toBeVisible();
    await this.reviewName.fill(name);
    await this.reviewEmail.fill(email);
    await this.reviewMsg.fill(msg);
    await this.submitReview.click();
    await expect(this.page.getByText("Thank you for your review.")).toBeVisible();

    }

    async addRecommendedProduct(){
      await this.page.waitForLoadState();
      await expect(this.recommendedHeader).toBeVisible();
      let product=this.recommendedProducts.first();
      await product.hover();
      const productName = await product.locator(".productinfo p").innerText();

    const addToCart = product.locator(".productinfo a.add-to-cart");

    await expect(addToCart).toBeVisible();
    await addToCart.click();

    await expect(this.cartModal).toBeVisible();

    return productName.trim();
  }

  async downloadInvoice(){
    const downloadpromise=this.page.waitForEvent("download",{timeout:10000});

    await this.invoiceDownload.click();

    const download=await downloadpromise;

    expect(download.suggestedFilename()).toContain("invoice.txt");

    expect(await download.failure()).toBeNull();

    console.log("Invoice downloaded: "+download.suggestedFilename());
  }
}

module.exports = { ProductsPage };
