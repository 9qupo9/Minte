// src/services/bypass/browserEmulator.js
const puppeteer = require('puppeteer');
const config = require('../../../config');

class BrowserEmulator {
  async launchBrowser() {
    const browser = await puppeteer.launch({
      headless: config.BROWSER_EMULATOR.PUPPETEER_HEADLESS,
      args: config.BROWSER_EMULATOR.BROWSER_ARGS,
    });
    return browser;
  }

  async newPage(browser) {
    const page = await browser.newPage();
    await page.setUserAgent(config.BROWSER_EMULATOR.USER_AGENT);
    await page.setViewport({ width: 1920, height: 1080 });
    return page;
  }

  async closeBrowser(browser) {
    await browser.close();
  }
}

module.exports = new BrowserEmulator();