const config = require('../config');

// eslint-disable-next-line no-unused-vars
module.exports = (err, _req, res, _next) => {
  const statusCode = err.statusCode || 500;
  const message = statusCode === 500 && config.nodeEnv === 'production'
    ? 'Internal server error'
    : err.message;

  if (config.nodeEnv !== 'test') console.error(err);

  res.status(statusCode).json({ success: false, message });
};
