/**
 * Validation Middleware
 * Express-validator wrapper
 */

const { validationResult } = require('express-validator');

const validate = (req, res, next) => {
  try {
    const errors = validationResult(req);
    
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: errors.array()[0].msg || 'Validation failed',
        errors: errors.array().map(err => ({
          field: err.path || err.param,
          message: err.msg,
        })),
      });
    }
    
    if (typeof next === 'function') {
      next();
    }
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: 'Validation error',
    });
  }
};

module.exports = validate;
