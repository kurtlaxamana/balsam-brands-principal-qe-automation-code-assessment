import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page.js';
import { SearchResultsPage } from '../pages/searchResults.page.js';
import { ProductPage } from '../pages/product.page.js';
import { CartPage } from '../pages/cart.page.js';
import testData from '../data/testData.json' assert { type: 'json' };
import config from '../utils/config.js';
import { logger } from '../utils/logger.js';

for (const data of testData) {
  test(`Search and customize product then validate price consistency across all pages | PRODUCT: ${data.searchTerm}`, async ({ page }) => {
    test.setTimeout(180000);  
    const home = new HomePage(page);
    const results = new SearchResultsPage(page);
    const product = new ProductPage(page);
    const cart = new CartPage(page);

    logger.info(`Navigating to ${config.BASE_URL}`);
    await home.open(config.BASE_URL);

    await home.searchItem(data.searchTerm);
    logger.info('Searched item successfully');

    const resultPrice = await results.getThirdResultPrice();
    await results.selectThirdResult();
    logger.info('Selected the third product from the searched item successfully');

    const productPrice = await product.getProductPrice();
    expect(productPrice).toContain(resultPrice);
    logger.info('Product price on the results page and product page are matching');

    await product.customizeProduct();
    logger.info('Product has been customized and price was updated');
    const customizedProductPrice = await product.getProductPrice();

    await product.addToCart();
    await product.viewCart();
    const cartPrice = await cart.getCartPrice();
    logger.info('Product added to cart successfully');
    expect(cartPrice).toContain(customizedProductPrice);
    logger.info('Product price on the product page and cart page are matching');

    const count = await cart.getCartItemCount();
    expect(count).toContain('1');
    logger.info('Item count is correct');

    const productName = await cart.getItemName();
    await cart.removeItem();
    const confirmation = await cart.getRemovalConfirmation();
    expect(confirmation).toContain(`${productName} has been removed`);
    logger.info('Correct item has been removed'); 
  });
}
