/**
 * Journal Routes
 */

const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const {
  createEntry,
  getEntries,
  getEntry,
  updateEntry,
  deleteEntry,
} = require('../controllers/journalController');

// Validation
const journalValidation = [
  body('content').notEmpty().withMessage('Content is required'),
];

// Routes
router.route('/')
  .get(protect, getEntries)
  .post(protect, journalValidation, validate, createEntry);

router.route('/:id')
  .get(protect, getEntry)
  .put(protect, updateEntry)
  .delete(protect, deleteEntry);

module.exports = router;
