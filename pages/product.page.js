import { waitForElement } from '../utils/helpers.js';

export class ProductPage {
  constructor(page) {
    this.page = page;
    this.addToCartButton = '[data-testid="pdc-btn-addtocart"]';
    this.viewCartButton = '[data-testid="pdc-add-to-cart-modal-btn-viewcart"]';
    this.priceLabel = 'span.product-price';
    this.customizeProductOption = '[data-testid="pdgf-div-Height-2"]';
  }

  async getProductPrice() {
    await waitForElement(this.page, this.addToCartButton);
    return await this.page.textContent(this.priceLabel);
  }

  async customizeProduct() {
    await waitForElement(this.page, this.customizeProductOption);
    const customizeButton = await this.page.$(this.customizeProductOption);
    await customizeButton.click();
  }

  async addToCart() {
    await waitForElement(this.page, this.addToCartButton);
    const button = await this.page.$(this.addToCartButton);
    await button.click();
  }

  async viewCart() {
    await waitForElement(this.page, this.viewCartButton);
    await this.page.click(this.viewCartButton);
  }
}