/**
 * Mood Routes
 */

const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const {
  logMood,
  getMoodHistory,
  getMood,
  updateMood,
  deleteMood,
} = require('../controllers/moodController');

// Validation
const moodValidation = [
  body('mood')
    .isIn(['happy', 'calm', 'neutral', 'sad', 'stressed', 'tired', 'grateful', 'anxious'])
    .withMessage('Invalid mood'),
];

// Routes
router.route('/')
  .get(protect, getMoodHistory)
  .post(protect, moodValidation, validate, logMood);

router.route('/:id')
  .get(protect, getMood)
  .put(protect, updateMood)
  .delete(protect, deleteMood);

module.exports = router;
