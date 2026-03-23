const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const config = require('./config');
const logger = require('./utils/logger');
const errorHandler = require('./utils/errorHandler');

// Импорт маршрутов
const mintingRoutes = require('./api/routes/mintingRoutes');
const bypassRoutes = require('./api/routes/bypassRoutes');
const walletRoutes = require('./api/routes/walletRoutes');

const app = express();

// Middleware
app.use(helmet()); // Защищает Express-приложение, устанавливая различные HTTP-заголовки
app.use(cors()); // Включает CORS для всех маршрутов
app.use(express.json()); // Разбирает тела запросов в формате JSON
app.use(express.urlencoded({ extended: true })); // Разбирает тела запросов в формате URL-encoded

// Middleware логгера Pino
app.use((req, res, next) => {
  logger.info(`HTTP-запрос: ${req.method} ${req.url}`);
  next();
});

// Маршруты
app.use('/api/minting', mintingRoutes);
app.use('/api/bypass', bypassRoutes);
app.use('/api/wallet', walletRoutes);

// Эндпоинт для проверки состояния сервера
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

// Middleware обработки ошибок
app.use(errorHandler);

// Запуск сервера
const server = app.listen(config.port, () => {
  logger.info(`Сервер запущен на порту ${config.port} в окружении ${config.environment}`);
});

module.exports = app; // Экспорт приложения для тестирования или дальнейшего использования
