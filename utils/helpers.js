export async function waitForElement(page, selector) {
  await page.waitForSelector(selector, { state: 'visible' });
}

export async function getText(page, selector) {
  await waitForElement(page, selector);
  return page.textContent(selector);
}
