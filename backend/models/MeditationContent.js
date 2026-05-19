/**
 * Meditation Content Model (Admin managed)
 */

const mongoose = require('mongoose');

const meditationContentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title'],
    maxlength: [100, 'Title cannot exceed 100 characters'],
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
    maxlength: [500, 'Description cannot exceed 500 characters'],
  },
  duration: {
    type: Number, // in minutes
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['Beginners', 'Stress', 'Focus', 'Sleep', 'Gratitude', 'Relaxation', 'Anxiety'],
  },
  audioUrl: {
    type: String,
  },
  imageUrl: {
    type: String,
  },
  instructions: [{
    type: String,
  }],
  isActive: {
    type: Boolean,
    default: true,
  },
  order: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('MeditationContent', meditationContentSchema);
