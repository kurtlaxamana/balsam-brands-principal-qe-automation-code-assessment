import { waitForElement } from '../utils/helpers.js';

export class SearchResultsPage {
  constructor(page) {
    this.page = page;
    this.productCards = '.row .col-md-4.col-12';
  }

  async selectThirdResult() {
    await waitForElement(this.page, this.productCards);
    const products = await this.page.$$(this.productCards);
    await products[2].click();
  }

  async getThirdResultPrice() {
    await waitForElement(this.page, this.productCards);
    const products = await this.page.$$(this.productCards);
    const priceElement = await products[2].$("[data-testid='undefined-lbl-undefinedprice']");
    return priceElement ? await priceElement.textContent() : null;
  }
}
