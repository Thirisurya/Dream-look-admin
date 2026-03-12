import { test, expect } from '@playwright/test';

test('capture console logs', async ({ page }) => {
  page.on('console', msg => console.log(`BROWSER LOG: ${msg.text()}`));
  page.on('pageerror', err => console.log(`BROWSER ERROR: ${err.message}`));
  
  await page.goto('http://127.0.0.1:5174');
  await page.waitForTimeout(3000);
});
