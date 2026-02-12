const expenseService = require('../services/expense.service');
const { MESSAGES } = require('../constants/messages');

const getExpenses = async (req, res) => {
  try {
    const expenses = await expenseService.getExpenses(req.user);

    res.status(200).json({
      message: MESSAGES.EXPENSES_FETCHED_SUCCESSFULLY,
      expenses,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message || MESSAGES.INTERNAL_SERVER_ERROR,
    });
  }
};

const createExpense = async (req, res) => {
  try {
    const expense = await expenseService.createExpense(req.body, req.user);

    res.status(201).json({
      message: MESSAGES.EXPENSE_CREATED_SUCCESSFULLY,
      expense,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message || MESSAGES.INTERNAL_SERVER_ERROR,
    });
  }
};

const updateExpense = async (req, res) => {
  try {
    const expense = await expenseService.updateExpense(req.params.id, req.body, req.user);

    res.status(200).json({
      message: MESSAGES.EXPENSE_UPDATED_SUCCESSFULLY,
      expense,
    });
  } catch (error) {
    if (error.message === MESSAGES.EXPENSE_NOT_FOUND) {
      return res.status(404).json({
        message: error.message,
      });
    }
    res.status(500).json({
      message: error.message || MESSAGES.INTERNAL_SERVER_ERROR,
    });
  }
};

const deleteExpense = async (req, res) => {
  try {
    await expenseService.deleteExpense(req.params.id, req.user);

    res.status(200).json({
      message: MESSAGES.EXPENSE_DELETED_SUCCESSFULLY,
    });
  } catch (error) {
    if (error.message === MESSAGES.EXPENSE_NOT_FOUND) {
      return res.status(404).json({
        message: error.message,
      });
    }
    res.status(500).json({
      message: error.message || MESSAGES.INTERNAL_SERVER_ERROR,
    });
  }
};

module.exports = {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
};
