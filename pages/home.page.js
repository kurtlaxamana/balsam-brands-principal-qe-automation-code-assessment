export class HomePage {
  constructor(page) {
    this.page = page;
    this.searchBar = page.getByTestId('constructor-search-input');
    this.searchButton = page.getByTestId('constructor-search-submit');
  }

  async open(baseURL) {
    await this.page.goto(baseURL), { waitUntil: 'domcontentloaded' };
    await this.page.waitForSelector('header', { state: 'visible', timeout: 60000 });
  }

  async searchItem(itemName) {
    await this.searchBar.fill(itemName);
    await this.searchButton.click();
  }
}
