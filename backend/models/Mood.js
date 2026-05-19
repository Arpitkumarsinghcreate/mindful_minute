/**
 * Mood Model
 */

const mongoose = require('mongoose');

const moodSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  mood: {
    type: String,
    required: [true, 'Please select a mood'],
    enum: ['happy', 'calm', 'neutral', 'sad', 'stressed', 'tired', 'grateful', 'anxious'],
  },
  note: {
    type: String,
    maxlength: [500, 'Note cannot exceed 500 characters'],
  },
  intensity: {
    type: Number,
    min: 1,
    max: 5,
    default: 3,
  },
}, {
  timestamps: true,
});

// Index for efficient queries
moodSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Mood', moodSchema);
