const { body } = require('express-validator');

const updateRules = [
  body('name').optional().trim().notEmpty().withMessage('Name cannot be empty'),
  body('email').optional().isEmail().normalizeEmail().withMessage('Must be a valid email'),
  body('role').optional().isIn(['user', 'admin']).withMessage('Role must be user or admin'),
];

module.exports = { updateRules };
