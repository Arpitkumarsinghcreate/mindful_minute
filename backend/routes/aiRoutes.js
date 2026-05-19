/**
 * AI Routes
 */

const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getMeditationSuggestion,
  getAffirmation,
  getStressRelief,
  getJournalPrompt,
  analyzeJournal,
} = require('../controllers/aiController');

// Routes
router.post('/meditation-suggestion', protect, getMeditationSuggestion);
router.post('/affirmation', protect, getAffirmation);
router.post('/stress-relief', protect, getStressRelief);
router.post('/journal-prompt', protect, getJournalPrompt);
router.post('/analyze-journal', protect, analyzeJournal);

module.exports = router;
