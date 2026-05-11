const { verify } = require('../utils/jwt');
const User = require('../models/user');
const { error } = require('../utils/response');

module.exports = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    return error(res, 'Missing or invalid Authorization header', 401);
  }

  try {
    const payload = verify(auth.slice(7));
    const user = User.findById(payload.id);
    if (!user) return error(res, 'User not found', 401);
    req.user = user.toPublic();
    next();
  } catch {
    return error(res, 'Invalid or expired token', 401);
  }
};
