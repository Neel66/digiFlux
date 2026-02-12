const Expense = require('../models/Expense');
const { MESSAGES } = require('../constants/messages');
const { ROLES } = require('../constants/roles');

const getExpenses = async (user) => {
  try {
    let query = {};
    if (user.role === ROLES.USER) {
      query.userId = user.userId;
    }

    const expenses = await Expense.find(query).populate('userId', 'name email').populate('category', 'name');
    return expenses;
  } catch (error) {
    throw new Error(MESSAGES.INTERNAL_SERVER_ERROR);
  }
};

const createExpense = async (expenseData, user) => {
  try {
    const expense = new Expense({
      ...expenseData,
      userId: user.userId,
    });
    await expense.save();
    return expense;
  } catch (error) {
    console.log('error', error)
    throw new Error(MESSAGES.INTERNAL_SERVER_ERROR);
  }
};

const updateExpense = async (id, updateData, user) => {
  try {
    let query = { _id: id };
    if (user.role === ROLES.USER) {
      query.userId = user.userId; 
    }

    const expense = await Expense.findOneAndUpdate(query, updateData, { new: true });
    if (!expense) {
      throw new Error(MESSAGES.EXPENSE_NOT_FOUND);
    }
    return expense;
  } catch (error) {
    if (error.message === MESSAGES.EXPENSE_NOT_FOUND) {
      throw error;
    }
    throw new Error(MESSAGES.INTERNAL_SERVER_ERROR);
  }
};

const deleteExpense = async (id, user) => {
  try {
    let query = { _id: id };
    if (user.role === ROLES.USER) {
      query.userId = user.userId;
    }

    const expense = await Expense.findOneAndDelete(query);
    if (!expense) {
      throw new Error(MESSAGES.EXPENSE_NOT_FOUND);
    }
    return expense;
  } catch (error) {
    if (error.message === MESSAGES.EXPENSE_NOT_FOUND) {
      throw error;
    }
    throw new Error(MESSAGES.INTERNAL_SERVER_ERROR);
  }
};

module.exports = {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
};
