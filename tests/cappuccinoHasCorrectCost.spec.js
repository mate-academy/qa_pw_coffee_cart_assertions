import { test, expect } from '@playwright/test';

test('Cappuccino cup has correct cost', async ({ page }) => {
  await page.goto('https://coffee-cart.app/');

  const cappuccinoCup = page.getByTestId('Cappuccino');
  const cappuccinoCost = cappuccinoCup.locator('div').nth(1);
  
  await expect(cappuccinoCost).toContainText('$19.00');

  // ToDo: Assert "Cappuccino" cup contains text '$19.00'
  // Tip: Use the .filter({ has: child })
});
