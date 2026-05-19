/**
 * Journal Controller
 */

const Journal = require('../models/Journal');

/**
 * @desc    Create journal entry
 * @route   POST /api/journals
 * @access  Private
 */
const createEntry = async (req, res, next) => {
  try {
    const { title, content, mood, tags } = req.body;

    const entry = await Journal.create({
      user: req.user.id,
      title,
      content,
      mood,
      tags,
    });

    res.status(201).json(entry);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all journal entries
 * @route   GET /api/journals
 * @access  Private
 */
const getEntries = async (req, res, next) => {
  try {
    const { limit = 20, page = 1, search } = req.query;

    const query = { user: req.user.id };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
      ];
    }

    const entries = await Journal.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));

    const total = await Journal.countDocuments(query);

    res.json({
      entries,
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
 * @desc    Get single journal entry
 * @route   GET /api/journals/:id
 * @access  Private
 */
const getEntry = async (req, res, next) => {
  try {
    const entry = await Journal.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!entry) {
      return res.status(404).json({ message: 'Entry not found' });
    }

    res.json(entry);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update journal entry
 * @route   PUT /api/journals/:id
 * @access  Private
 */
const updateEntry = async (req, res, next) => {
  try {
    const { title, content, mood, tags } = req.body;

    const entry = await Journal.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { title, content, mood, tags },
      { new: true, runValidators: true }
    );

    if (!entry) {
      return res.status(404).json({ message: 'Entry not found' });
    }

    res.json(entry);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete journal entry
 * @route   DELETE /api/journals/:id
 * @access  Private
 */
const deleteEntry = async (req, res, next) => {
  try {
    const entry = await Journal.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!entry) {
      return res.status(404).json({ message: 'Entry not found' });
    }

    res.json({ message: 'Entry deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createEntry,
  getEntries,
  getEntry,
  updateEntry,
  deleteEntry,
};
