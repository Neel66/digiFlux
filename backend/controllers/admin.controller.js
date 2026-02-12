const categoryService = require('../services/category.service');
const { MESSAGES } = require('../constants/messages');

const addCategory = async (req, res) => {
  try {
    const { name } = req.body;

    const category = await categoryService.addCategory({ name });

    res.status(201).json({
      message: MESSAGES.CATEGORY_CREATED_SUCCESSFULLY,
      category,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message || MESSAGES.INTERNAL_SERVER_ERROR,
    });
  }
};

const getCategories = async (req, res) => {
  try {
    const categories = await categoryService.getCategories();

    res.status(200).json({
      message: MESSAGES.CATEGORIES_FETCHED_SUCCESSFULLY,
      categories,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || MESSAGES.INTERNAL_SERVER_ERROR });
  }
};

module.exports = {
  addCategory,
  getCategories,
};
