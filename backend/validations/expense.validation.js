const Joi = require('joi');

const createExpenseSchema = Joi.object({
  category: Joi.string()
    .required()
    .messages({
      'string.empty': 'Category is required',
      'any.required': 'Category is required',
    }),
  amount: Joi.number()
    .positive()
    .required()
    .messages({
      'number.base': 'Amount must be a number',
      'number.positive': 'Amount must be positive',
      'any.required': 'Amount is required',
    }),
  date: Joi.date()
    .required()
    .messages({
      'date.base': 'Date must be a valid date',
      'any.required': 'Date is required',
    }),
  description: Joi.string()
    .trim()
    .optional()
    .messages({
      'string.base': 'Description must be a string',
    }),
});

const updateExpenseSchema = Joi.object({
  category: Joi.string()
    .optional()
    .messages({
      'string.empty': 'Category cannot be empty',
    }),
  amount: Joi.number()
    .positive()
    .optional()
    .messages({
      'number.base': 'Amount must be a number',
      'number.positive': 'Amount must be positive',
    }),
  date: Joi.date()
    .optional()
    .messages({
      'date.base': 'Date must be a valid date',
    }),
  description: Joi.string()
    .trim()
    .optional()
    .messages({
      'string.base': 'Description must be a string',
    }),
});

const validateCreateExpense = (req, res, next) => {
  const { error, value } = createExpenseSchema.validate(req.body, { abortEarly: false });

  if (error) {
    const errors = error.details.map(detail => ({
      field: detail.path.join('.'),
      message: detail.message,
    }));

    return res.status(400).json({
      message: 'Validation failed',
      errors,
    });
  }

  req.body = value;
  next();
};

const validateUpdateExpense = (req, res, next) => {
  const { error, value } = updateExpenseSchema.validate(req.body, { abortEarly: false });

  if (error) {
    const errors = error.details.map(detail => ({
      field: detail.path.join('.'),
      message: detail.message,
    }));

    return res.status(400).json({
      message: 'Validation failed',
      errors,
    });
  }

  req.body = value;
  next();
};

module.exports = {
  validateCreateExpense,
  validateUpdateExpense,
};
