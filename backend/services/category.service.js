const Category = require('../models/Category');
const { MESSAGES } = require('../constants/messages');

const addCategory = async (categoryData) => {
  const { name } = categoryData;

  const existingCategory = await Category.findOne({ name });
  if (existingCategory) {
    throw new Error(MESSAGES.CATEGORY_ALREADY_EXISTS);
  }

  const category = new Category({ name });
  await category.save();
  return category;
};

const getCategories = async () => {
  return await Category.find({}).sort({ createdAt: -1 });
};

module.exports = {
  addCategory,
  getCategories,
};
