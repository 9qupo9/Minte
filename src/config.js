module.exports = {
  port: process.env.PORT || 3000,
  environment: process.env.NODE_ENV || 'development',
  logLevel: process.env.LOG_LEVEL || 'info',
  // Добавь другие переменные конфигурации здесь
  // Например, API-ключи, строки подключения к базе данных и т.д.
};
