const router = require('express').Router();
const { getAll, getOne, update, remove } = require('../controllers/userController');
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');
const validate = require('../middleware/validate');
const { updateRules } = require('../middleware/validators/userValidators');

router.use(authenticate);

router.get('/', authorize('admin'), getAll);
router.get('/:id', getOne);
router.patch('/:id', updateRules, validate, update);
router.delete('/:id', authorize('admin'), remove);

module.exports = router;
