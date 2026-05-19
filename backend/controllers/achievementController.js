/**
 * Achievement Controller
 */

const Achievement = require('../models/Achievement');
const User = require('../models/User');

/**
 * @desc    Get user achievements
 * @route   GET /api/achievements
 * @access  Private
 */
const getAchievements = async (req, res, next) => {
  try {
    const achievements = await Achievement.find({ user: req.user.id });
    const user = await User.findById(req.user.id);

    res.json({
      achievements: achievements.map(a => ({
        id: a.achievementId,
        ...Achievement.ACHIEVEMENTS[a.achievementId],
        unlockedAt: a.unlockedAt,
      })),
      streak: user.stats.currentStreak,
      level: user.level,
      xp: user.xp,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Unlock achievement
 * @route   POST /api/achievements/:id/unlock
 * @access  Private
 */
const unlockAchievement = async (req, res, next) => {
  try {
    const achievementId = req.params.id;
    const achievementDef = Achievement.ACHIEVEMENTS[achievementId];

    if (!achievementDef) {
      return res.status(404).json({ message: 'Achievement not found' });
    }

    // Check if already unlocked
    const existing = await Achievement.findOne({
      user: req.user.id,
      achievementId,
    });

    if (existing) {
      return res.status(400).json({ message: 'Achievement already unlocked' });
    }

    // Create achievement
    const achievement = await Achievement.create({
      user: req.user.id,
      achievementId,
    });

    // Award XP
    const user = await User.findById(req.user.id);
    user.xp += achievementDef.xp;
    
    const xpForNextLevel = user.level * 100;
    if (user.xp >= xpForNextLevel) {
      user.level += 1;
      user.xp -= xpForNextLevel;
    }
    
    await user.save();

    res.status(201).json({
      id: achievementId,
      ...achievementDef,
      unlockedAt: achievement.unlockedAt,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get leaderboard
 * @route   GET /api/achievements/leaderboard
 * @access  Private
 */
const getLeaderboard = async (req, res, next) => {
  try {
    const users = await User.find()
      .select('name level xp stats.currentStreak')
      .sort({ level: -1, xp: -1 })
      .limit(10);

    res.json({
      leaderboard: users.map((u, i) => ({
        rank: i + 1,
        name: u.name,
        level: u.level,
        xp: u.xp,
        streak: u.stats.currentStreak,
      })),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAchievements,
  unlockAchievement,
  getLeaderboard,
};
