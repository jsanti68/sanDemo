const User = require('../models/user');
const { success, paginated, error } = require('../utils/response');

const getAll = (req, res) => {
  const page = parseInt(req.query.page || '1', 10);
  const limit = parseInt(req.query.limit || '10', 10);
  const all = User.findAll();
  const start = (page - 1) * limit;
  const data = all.slice(start, start + limit);

  return paginated(res, data, {
    total: all.length,
    page,
    limit,
    pages: Math.ceil(all.length / limit),
  });
};

const getOne = (req, res) => {
  const user = User.findById(req.params.id);
  if (!user) return error(res, 'User not found', 404);
  return success(res, { user: user.toPublic() });
};

const update = (req, res) => {
  const updated = User.update(req.params.id, req.body);
  if (!updated) return error(res, 'User not found', 404);
  return success(res, { user: updated });
};

const remove = (req, res) => {
  const deleted = User.delete(req.params.id);
  if (!deleted) return error(res, 'User not found', 404);
  return success(res, { message: 'User deleted' });
};

module.exports = { getAll, getOne, update, remove };
