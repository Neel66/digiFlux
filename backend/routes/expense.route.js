const express = require('express');
const { validateCreateExpense, validateUpdateExpense } = require('../validations/expense.validation');
const expenseController = require('../controllers/expense.controller');
const adminController = require('../controllers/admin.controller');

const router = express.Router();

router.get('/', expenseController.getExpenses);
router.post('/', validateCreateExpense, expenseController.createExpense);
router.put('/:id', validateUpdateExpense, expenseController.updateExpense);
router.delete('/:id', expenseController.deleteExpense);
router.get('/top-days', expenseController.getTop3DaysByExpenditure);
router.get('/monthly-change', expenseController.getMonthlyExpenditureChange);
router.get('/predicted-expenditure', expenseController.getPredictedNextMonthExpenditure);
router.get('/categories', adminController.getCategories);

module.exports = router;
