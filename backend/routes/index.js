const express = require('express');
const { authenticateToken, authorizeRole } = require('../middlewares/auth.middleware');
const { ROLES } = require('../constants/roles');

const router = express.Router();

router.use('/auth', require('./auth.route'));
router.use('/admin', authenticateToken, authorizeRole([ROLES.ADMIN]), require('./admin.route'));
router.use('/expenses', authenticateToken, authorizeRole([ROLES.ADMIN, ROLES.USER]), require('./expense.route'));

module.exports = router;
