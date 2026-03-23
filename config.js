module.exports = {
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  SECURITY: {
    BCRYPT_SALT_ROUNDS: 10,
    AES_KEY: process.env.AES_KEY || 'your-super-secret-aes-key-32-chars',
  },
  BLOCKCHAINS: {
    ETHEREUM: {
      RPC_URL: process.env.ETHEREUM_RPC_URL || 'http://localhost:8545',
    },
    SOLANA: {
      RPC_URL: process.env.SOLANA_RPC_URL || 'http://localhost:8899',
    },
    BITCOIN: {
      RPC_URL: process.env.BITCOIN_RPC_URL || 'http://localhost:8332',
    },
  },
  TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN || 'YOUR_TELEGRAM_BOT_TOKEN',
  // Конфигурации сервиса обхода
  CLOUDFLARE_BYPASS: {
    PUPPETEER_HEADLESS: true, // Установите значение false для отладки
    PROXY_SERVER: process.env.PROXY_SERVER || '', // Формат: user:password@host:port
  },
  CAPTCHA_SOLVER: {
    TWO_CAPTCHA_API_KEY: process.env.TWO_CAPTCHA_API_KEY || '',
  },
  BROWSER_EMULATOR: {
    PUPPETEER_HEADLESS: true, // Установите значение false для отладки
    USER_AGENT: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    BROWSER_ARGS: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-infobars',
      '--window-position=0,0',
      '--ignore-certifcate-errors',
      '--ignore-certifcate-errors-spki-list',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--disable-accelerated-2d-canvas',
      '--no-first-run',
      '--no-zygote',
      '--single-process',
      '--disable-extensions',
    ],
  },
};