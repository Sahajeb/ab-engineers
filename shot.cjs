const puppeteer = require('puppeteer-core');
(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/home/claude/.cache/puppeteer/chrome/linux-131.0.6778.204/chrome-linux64/chrome',
    headless: 'new',
    args: ['--no-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0', timeout: 20000 });
  await page.screenshot({ path: '/tmp/nav_top.png' });
  await page.evaluate(() => window.scrollTo(0, 800));
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: '/tmp/nav_scrolled.png' });
  await browser.close();
})();
