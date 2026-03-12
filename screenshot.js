import { chromium } from '@playwright/test';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'frontend-test.png' });
  
  await browser.close();
  console.log('Screenshot saved as frontend-test.png');
})();
