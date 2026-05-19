/**
 * Session Model (Meditation/Breathing)
 */

const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  type: {
    type: String,
    required: true,
    enum: ['meditation', 'breathing'],
  },
  duration: {
    type: Number, // in seconds
    required: true,
    min: 0,
  },
  completed: {
    type: Boolean,
    default: true,
  },
  config: {
    // For meditation
    meditationType: String,
    // For breathing
    pattern: String,
    cycles: Number,
  },
  moodBefore: {
    type: String,
    enum: ['happy', 'calm', 'neutral', 'sad', 'stressed', 'tired', 'grateful', 'anxious', ''],
  },
  moodAfter: {
    type: String,
    enum: ['happy', 'calm', 'neutral', 'sad', 'stressed', 'tired', 'grateful', 'anxious', ''],
  },
}, {
  timestamps: true,
});

// Index for efficient queries
sessionSchema.index({ user: 1, createdAt: -1 });
sessionSchema.index({ user: 1, type: 1 });

module.exports = mongoose.model('Session', sessionSchema);
