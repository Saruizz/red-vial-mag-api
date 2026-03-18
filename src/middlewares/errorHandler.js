const logger = require('../utils/logger');

const errorHandler = (err, req, res, next) => {
  // Log specific technical details using Winston logger
  logger.error(
    `${err.status || 500} - ${err.message} - ${req.originalUrl} - ${req.method} - ${req.ip}`
  );

  // Return generic error message to the client, hiding internal details
  const status = err.status || 500;
  const message =
    Object.keys(err).length === 0 && err.message
      ? err.message
      : 'Hubo un problema al procesar su solicitud. Intente nuevamente más tarde.';

  res.status(status).json({
    success: false,
    error: {
      message: process.env.NODE_ENV === 'development' ? err.message : message,
      // Stack is only provided in dev environment
      stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    },
  });
};

module.exports = errorHandler;
