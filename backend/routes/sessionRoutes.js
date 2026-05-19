/**
 * Session Routes
 */

const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const {
  saveSession,
  getSessions,
  getStats,
} = require('../controllers/sessionController');

// Validation
const sessionValidation = [
  body('type').isIn(['meditation', 'breathing']).withMessage('Invalid session type'),
  body('duration').isInt({ min: 0 }).withMessage('Duration must be a positive number'),
];

// Routes
router.get('/stats', protect, getStats);

router.route('/')
  .get(protect, getSessions)
  .post(protect, sessionValidation, validate, saveSession);

module.exports = router;
