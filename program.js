const { chromium } = require('playwright');

(async () => {
  console.log("▶ Starting Playwright test...");
  const browser = await chromium.launch({
    args: ['--ignore-certificate-errors'] // bypass cert issues
  });
  const page = await browser.newPage();
  await page.goto('https://www.skyscanner.com.br/', { waitUntil: 'load' });

  const title = await page.title();
  console.log("✅ Page title is:", title);

  // Take a screenshot
  await page.screenshot({ path: 'screenshot.png', fullPage: true });
  console.log("📸 Screenshot saved as screenshot.png");

  await browser.close();
})();