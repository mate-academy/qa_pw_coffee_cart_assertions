import { test, expect } from '@playwright/test';


test('Cappuccino correctly added to the Cart', async ({ page }) => {
  await page.goto('https://coffee-cart.app/');
  await page.getByTestId('Cappuccino').click();
  await page.getByLabel('Cart page').click();
  await page.waitForURL('https://coffee-cart.app/cart');

  const cappuccinoTable= page.getByRole('list').nth(1);
  const cappuccinoFirstItem = cappuccinoTable.getByRole('listitem').nth(1);
  const cappuccinoFirstItemName = cappuccinoFirstItem.locator('div').nth(0);
  const cappuccinoFirstItemUnit = cappuccinoFirstItem.locator('div').nth(1);
  const cappuccinoFirstItemTotal = cappuccinoFirstItem.locator('div').nth(3); 
  
  await expect(cappuccinoFirstItemName).toContainText('Cappuccino');
  await expect(cappuccinoFirstItemUnit).toContainText('$19.00 x 1');
  await expect(cappuccinoFirstItemTotal).toContainText('$19.00');
  // ToDo: Assert that the 'Cappuccino' text is visible in the Item column
  // ToDo: Assert that the '$19.00 x 1' text is present in the Unit column
  // ToDo: Assert that the '$19.00' text is present in the Total column
  // Tip: Use nth locator and locator('div')
});
