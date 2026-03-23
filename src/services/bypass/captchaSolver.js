// src/services/bypass/captchaSolver.js
const { Solver } = require('2captcha');
const config = require('../../../config');

class CaptchaSolver {
  constructor() {
    this.solver = new Solver(config.CAPTCHA_SOLVER.TWO_CAPTCHA_API_KEY);
  }

  async solveRecaptchaV2(sitekey, url) {
    try {
      const res = await this.solver.recaptchaV2({
        pageurl: url,
        sitekey: sitekey,
      });
      return res.data;
    } catch (error) {
      console.error('Error solving reCAPTCHA v2:', error);
      throw error;
    }
  }

  // Дополнительные методы для других типов капчи
}

module.exports = new CaptchaSolver();