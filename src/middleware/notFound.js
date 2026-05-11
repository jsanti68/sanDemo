const { error } = require('../utils/response');

module.exports = (req, res) =>
  error(res, `Route ${req.method} ${req.originalUrl} not found`, 404);
