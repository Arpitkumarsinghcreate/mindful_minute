/**
 * Achievement Routes
 */

const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getAchievements,
  unlockAchievement,
  getLeaderboard,
} = require('../controllers/achievementController');

// Routes
router.get('/', protect, getAchievements);
router.get('/leaderboard', protect, getLeaderboard);
router.post('/:id/unlock', protect, unlockAchievement);

module.exports = router;
