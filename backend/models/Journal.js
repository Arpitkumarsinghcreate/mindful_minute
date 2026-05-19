/**
 * Journal Model
 */

const mongoose = require('mongoose');

const journalSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    maxlength: [100, 'Title cannot exceed 100 characters'],
    default: '',
  },
  content: {
    type: String,
    required: [true, 'Please provide content'],
    maxlength: [5000, 'Content cannot exceed 5000 characters'],
  },
  mood: {
    type: String,
    enum: ['happy', 'calm', 'neutral', 'sad', 'stressed', 'tired', 'grateful', 'anxious', ''],
  },
  tags: [{
    type: String,
    maxlength: 20,
  }],
  isPrivate: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

// Index for efficient queries
journalSchema.index({ user: 1, createdAt: -1 });
journalSchema.index({ user: 1, tags: 1 });

module.exports = mongoose.model('Journal', journalSchema);
