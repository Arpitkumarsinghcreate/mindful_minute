/**
 * Mood Controller
 */

const Mood = require('../models/Mood');
const User = require('../models/User');

/**
 * @desc    Log a mood
 * @route   POST /api/moods
 * @access  Private
 */
const logMood = async (req, res, next) => {
  try {
    const { mood, note, intensity } = req.body;

    const newMood = await Mood.create({
      user: req.user.id,
      mood,
      note,
      intensity,
    });

    // Update user streak
    const user = await User.findById(req.user.id);
    user.updateStreak();
    await user.save();

    res.status(201).json(newMood);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get mood history
 * @route   GET /api/moods
 * @access  Private
 */
const getMoodHistory = async (req, res, next) => {
  try {
    const { limit = 30, startDate, endDate } = req.query;

    const query = { user: req.user.id };

    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    const moods = await Mood.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    res.json({ moods });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single mood
 * @route   GET /api/moods/:id
 * @access  Private
 */
const getMood = async (req, res, next) => {
  try {
    const mood = await Mood.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!mood) {
      return res.status(404).json({ message: 'Mood not found' });
    }

    res.json(mood);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update mood
 * @route   PUT /api/moods/:id
 * @access  Private
 */
const updateMood = async (req, res, next) => {
  try {
    const { mood, note, intensity } = req.body;

    const updatedMood = await Mood.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { mood, note, intensity },
      { new: true, runValidators: true }
    );

    if (!updatedMood) {
      return res.status(404).json({ message: 'Mood not found' });
    }

    res.json(updatedMood);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete mood
 * @route   DELETE /api/moods/:id
 * @access  Private
 */
const deleteMood = async (req, res, next) => {
  try {
    const mood = await Mood.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!mood) {
      return res.status(404).json({ message: 'Mood not found' });
    }

    res.json({ message: 'Mood deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  logMood,
  getMoodHistory,
  getMood,
  updateMood,
  deleteMood,
};
