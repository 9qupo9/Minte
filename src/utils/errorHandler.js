const logger = require('./logger');

function errorHandler(err, req, res, next) {
  logger.error(`Error: ${err.message}, Stack: ${err.stack}`);

  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json({
    status: 'error',
    statusCode,
    message,
  });
}

module.exports = errorHandler;