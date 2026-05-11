const User = require('../models/user');
const { sign } = require('../utils/jwt');
const { success, error } = require('../utils/response');

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (User.findByEmail(email)) {
      return error(res, 'Email already in use', 409);
    }

    const user = await User.create({ name, email, password });
    const token = sign({ id: user.id, role: user.role });

    return success(res, { user, token }, 201);
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = User.findByEmail(email);
    if (!user || !(await user.verifyPassword(password))) {
      return error(res, 'Invalid credentials', 401);
    }

    const token = sign({ id: user.id, role: user.role });
    return success(res, { user: user.toPublic(), token });
  } catch (err) {
    next(err);
  }
};

const me = (req, res) => success(res, { user: req.user });

module.exports = { register, login, me };
