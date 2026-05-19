/**
 * Admin Controller
 */

const User = require('../models/User');
const MeditationContent = require('../models/MeditationContent');
const Session = require('../models/Session');

/**
 * @desc    Get dashboard stats
 * @route   GET /api/admin/stats
 * @access  Private/Admin
 */
const getStats = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const activeToday = await User.countDocuments({
      'stats.lastActiveDate': { $gte: today },
    });

    const totalSessions = await Session.countDocuments();
    const totalMeditations = await MeditationContent.countDocuments({ isActive: true });

    res.json({
      totalUsers,
      activeToday,
      totalSessions,
      totalMeditations,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all users
 * @route   GET /api/admin/users
 * @access  Private/Admin
 */
const getUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;

    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));

    const total = await User.countDocuments();

    res.json({
      users,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all meditation content
 * @route   GET /api/admin/content
 * @access  Private/Admin
 */
const getContent = async (req, res, next) => {
  try {
    const content = await MeditationContent.find().sort({ order: 1 });
    res.json({ content });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create meditation content
 * @route   POST /api/admin/content
 * @access  Private/Admin
 */
const createContent = async (req, res, next) => {
  try {
    const content = await MeditationContent.create(req.body);
    res.status(201).json(content);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update meditation content
 * @route   PUT /api/admin/content/:id
 * @access  Private/Admin
 */
const updateContent = async (req, res, next) => {
  try {
    const content = await MeditationContent.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!content) {
      return res.status(404).json({ message: 'Content not found' });
    }

    res.json(content);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete meditation content
 * @route   DELETE /api/admin/content/:id
 * @access  Private/Admin
 */
const deleteContent = async (req, res, next) => {
  try {
    const content = await MeditationContent.findByIdAndDelete(req.params.id);

    if (!content) {
      return res.status(404).json({ message: 'Content not found' });
    }

    res.json({ message: 'Content deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStats,
  getUsers,
  getContent,
  createContent,
  updateContent,
  deleteContent,
};
