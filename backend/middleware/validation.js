const { body, validationResult } = require('express-validator');

// Validation middleware for contact form
const validateContactForm = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters')
    .escape(),
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('message')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Message must be between 10 and 1000 characters')
    .escape(),
];

// Validation middleware for project data
const validateProjectData = [
  body('title')
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Title is required and must be less than 200 characters')
    .escape(),
  body('description')
    .trim()
    .isLength({ min: 1, max: 2000 })
    .withMessage('Description is required and must be less than 2000 characters')
    .escape(),
  body('technologies')
    .isArray()
    .withMessage('Technologies must be an array'),
  body('technologies.*')
    .trim()
    .isLength({ min: 1, max: 50 })
    .withMessage('Each technology must be between 1 and 50 characters')
    .escape(),
];

// Validation middleware for notifications
const validateNotification = [
  body('title')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Title is required and must be less than 100 characters')
    .escape(),
  body('body')
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('Body is required and must be less than 500 characters')
    .escape(),
  body('badge')
    .optional()
    .isInt({ min: 0, max: 99 })
    .withMessage('Badge must be a number between 0 and 99'),
];

// Error handling middleware
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

module.exports = {
  validateContactForm,
  validateProjectData,
  validateNotification,
  handleValidationErrors
};
