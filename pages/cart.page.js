import { waitForElement } from '../utils/helpers.js';

export class CartPage {
  constructor(page) {
    this.page = page;
    this.cartIcon = 'span.headerIcons_custom-badge__Gv9jW';
    this.itemPrice = '.cartProductDetailItem_new_price__3YLJa';
    this.itemName = 'a.cart-order-entry-product-name';
    this.removeButton = 'span.cartProductDetailItem_delete-icon__8MHyf';
    this.removeConfirmation = 'ul.cartProductDetailItem_removed-product-list__RRZrK';
  }

  async getCartPrice() {
    await waitForElement(this.page, this.itemPrice);
    return await this.page.textContent(this.itemPrice);
  }

  async getItemName() {
    await waitForElement(this.page, this.itemName);
    return await this.page.textContent(this.itemName);
  }

  async getCartItemCount() {
    await waitForElement(this.page, this.cartIcon);
    return await this.page.textContent(this.cartIcon);
  }

  async removeItem() {
    await waitForElement(this.page, this.removeButton);
    await this.page.click(this.removeButton);
  }

  async getRemovalConfirmation() {
    await waitForElement(this.page, this.removeConfirmation);
    return await this.page.textContent(this.removeConfirmation);
  }
}
