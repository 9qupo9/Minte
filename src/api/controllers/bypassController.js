const cloudflareBypass = require('../../services/bypass/cloudflareBypass');
const captchaSolver = require('../../services/bypass/captchaSolver');
const logger = require('../../utils/logger');

exports.bypassCloudflare = async (req, res) => {
  try {
    const { url } = req.body;
    const page = await cloudflareBypass.initBrowser();
    const content = await cloudflareBypass.bypass(page, url);
    await cloudflareBypass.closeBrowser(page);
    res.status(200).json({ content });
  } catch (error) {
    logger.error('Error bypassing Cloudflare:', error);
    res.status(500).json({ error: error.message });
  }
};

exports.solveCaptcha = async (req, res) => {
  try {
    const { imageUrl } = req.body;
    const solution = await captchaSolver.solveCaptcha(imageUrl);
    res.status(200).json({ solution });
  } catch (error) {
    logger.error('Error solving captcha:', error);
    res.status(500).json({ error: error.message });
  }
};