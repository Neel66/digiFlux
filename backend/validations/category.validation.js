const Joi = require('joi');

const categorySchema = Joi.object({
  name: Joi.string()
    .min(1)
    .max(50)
    .trim()
    .required()
    .messages({
      'string.empty': 'Category name is required',
      'string.min': 'Category name must be at least 3 character long',
      'string.max': 'Category name must not exceed 50 characters',
      'any.required': 'Category name is required',
    }),
});

const validateCategory = (req, res, next) => {
  const { error, value } = categorySchema.validate(req.body, { abortEarly: false });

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
  validateCategory,
};
