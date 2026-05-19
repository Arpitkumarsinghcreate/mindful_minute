/**
 * Session Controller
 */

const Session = require('../models/Session');
const User = require('../models/User');

/**
 * @desc    Save a session
 * @route   POST /api/sessions
 * @access  Private
 */
const saveSession = async (req, res, next) => {
  try {
    const { type, duration, completed, config, moodBefore, moodAfter } = req.body;

    const session = await Session.create({
      user: req.user.id,
      type,
      duration,
      completed,
      config,
      moodBefore,
      moodAfter,
    });

    // Update user stats
    const user = await User.findById(req.user.id);
    user.stats.totalSessions += 1;
    user.stats.totalMinutes += Math.floor(duration / 60);
    user.updateStreak();
    
    // Add XP
    const xpEarned = Math.floor(duration / 6); // ~10 XP per minute
    user.xp += xpEarned;
    
    // Level up check
    const xpForNextLevel = user.level * 100;
    if (user.xp >= xpForNextLevel) {
      user.level += 1;
      user.xp -= xpForNextLevel;
    }
    
    await user.save();

    res.status(201).json({
      session,
      xpEarned,
      newLevel: user.level,
      newXp: user.xp,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get sessions
 * @route   GET /api/sessions
 * @access  Private
 */
const getSessions = async (req, res, next) => {
  try {
    const { limit = 20, type, startDate, endDate } = req.query;

    const query = { user: req.user.id };

    if (type) query.type = type;
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    const sessions = await Session.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    res.json({ sessions });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get session stats
 * @route   GET /api/sessions/stats
 * @access  Private
 */
const getStats = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    // Get weekly stats
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const weeklySessions = await Session.find({
      user: req.user.id,
      createdAt: { $gte: weekAgo },
    });

    const weeklyMinutes = weeklySessions.reduce(
      (acc, s) => acc + Math.floor(s.duration / 60),
      0
    );

    res.json({
      totalSessions: user.stats.totalSessions,
      totalMinutes: user.stats.totalMinutes,
      currentStreak: user.stats.currentStreak,
      longestStreak: user.stats.longestStreak,
      weeklyMinutes,
      weeklySessions: weeklySessions.length,
      level: user.level,
      xp: user.xp,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  saveSession,
  getSessions,
  getStats,
};
