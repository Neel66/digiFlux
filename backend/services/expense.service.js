const mongoose = require('mongoose');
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

const getTop3DaysByExpenditure = async (user) => {
  try {
    const pipeline = [
      { $match: { userId: new mongoose.Types.ObjectId(user.userId) } },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$date" }
          },
          totalExpenditure: { $sum: "$amount" }
        }
      },
      { $sort: { totalExpenditure: -1 } },
      { $limit: 3 }
    ];

    const result = await Expense.aggregate(pipeline);
    if (result.length === 0) {
      return [];
    }
    return result.map(item => ({
      date: item._id,
      totalExpenditure: item.totalExpenditure
    }));
  } catch (error) {
    throw new Error(MESSAGES.INTERNAL_SERVER_ERROR);
  }
};

const getMonthlyExpenditureChange = async (user) => {
  try {
    const now = new Date();
    const currentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const previousMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    const pipeline = [
      { $match: { userId: new mongoose.Types.ObjectId(user.userId), date: { $gte: previousMonth } } },
      {
        $group: {
          _id: {
            year: { $year: "$date" },
            month: { $month: "$date" }
          },
          totalExpenditure: { $sum: "$amount" }
        }
      },
      { $sort: { "_id.year": -1, "_id.month": -1 } },
      { $limit: 2 }
    ];

    const result = await Expense.aggregate(pipeline);
    if (result.length < 2) {
      return { percentageChange: null, message: MESSAGES.NOT_ENOUGH_DATA_FOR_COMPARISON };
    }

    const current = result[0].totalExpenditure;
    const previous = result[1].totalExpenditure;
    const percentageChange = ((current - previous) / previous) * 100;

    return { percentageChange: parseFloat(percentageChange.toFixed(2)) };
  } catch (error) {
    throw new Error(MESSAGES.INTERNAL_SERVER_ERROR);
  }
};

const getPredictedNextMonthExpenditure = async (user) => {
  try {
    const now = new Date();
    const threeMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 3, 1);
    const pipeline = [
      { $match: { userId: new mongoose.Types.ObjectId(user.userId), date: { $gte: threeMonthsAgo } } },
      {
        $group: {
          _id: {
            year: { $year: "$date" },
            month: { $month: "$date" }
          },
          totalExpenditure: { $sum: "$amount" }
        }
      },
      { $sort: { "_id.year": -1, "_id.month": -1 } },
      { $limit: 3 }
    ];

    const result = await Expense.aggregate(pipeline);
    if (result.length === 0) {
      return { predictedExpenditure: 0, message: MESSAGES.NO_DATA_AVAILABLE };
    }

    const average = result.reduce((sum, item) => sum + item.totalExpenditure, 0) / result.length;
    return { predictedExpenditure: parseFloat(average.toFixed(2)) };
  } catch (error) {
    throw new Error(MESSAGES.INTERNAL_SERVER_ERROR);
  }
};

module.exports = {
  getExpenses,
  createExpense,
  updateExpense,
  deleteExpense,
  getTop3DaysByExpenditure,
  getMonthlyExpenditureChange,
  getPredictedNextMonthExpenditure,
};
