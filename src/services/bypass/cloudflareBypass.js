// src/services/bypass/cloudflareBypass.js
const puppeteer = require('puppeteer');
const config = require('../../../config');

class CloudflareBypass {
  async bypass(url) {
    const browser = await puppeteer.launch({ headless: config.CLOUDFLARE_BYPASS.PUPPETEER_HEADLESS });
    const page = await browser.newPage();

    if (config.CLOUDFLARE_BYPASS.PROXY_SERVER) {
      await page.setBypassCSP(true);
      await page.setExtraHTTPHeaders({
        'Proxy-Authorization': `Basic ${Buffer.from(config.CLOUDFLARE_BYPASS.PROXY_SERVER).toString('base64')}`,
      });
    }

    await page.goto(url);
    // Дополнительная логика для обхода Cloudflare, например, ожидание загрузки страницы
    await page.waitForTimeout(5000); // Пример: ожидание 5 секунд
    const content = await page.content();
    await browser.close();
    return content;
  }
}

module.exports = new CloudflareBypass();