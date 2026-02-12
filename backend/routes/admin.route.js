const express = require('express');
const adminController = require('../controllers/admin.controller');
const { validateCategory } = require('../validations/category.validation');

const router = express.Router();

router.post('/add-category', validateCategory, adminController.addCategory);

module.exports = router;
