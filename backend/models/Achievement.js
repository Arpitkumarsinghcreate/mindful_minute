/**
 * Achievement Model
 */

const mongoose = require('mongoose');

const achievementSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  achievementId: {
    type: String,
    required: true,
  },
  unlockedAt: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true,
});

// Compound index to prevent duplicate achievements
achievementSchema.index({ user: 1, achievementId: 1 }, { unique: true });

// Static achievement definitions
const ACHIEVEMENTS = {
  first_meditation: {
    title: 'First Steps',
    description: 'Complete your first meditation session',
    xp: 50,
  },
  streak_7: {
    title: 'Week Warrior',
    description: 'Maintain a 7-day streak',
    xp: 100,
  },
  streak_30: {
    title: 'Monthly Master',
    description: 'Maintain a 30-day streak',
    xp: 500,
  },
  mood_tracker: {
    title: 'Mood Maven',
    description: 'Log your mood 10 times',
    xp: 75,
  },
  journal_writer: {
    title: 'Reflective Writer',
    description: 'Write 5 journal entries',
    xp: 75,
  },
  breath_master: {
    title: 'Breath Master',
    description: 'Complete 20 breathing sessions',
    xp: 150,
  },
  early_bird: {
    title: 'Early Bird',
    description: 'Meditate before 7 AM',
    xp: 50,
  },
  night_owl: {
    title: 'Night Owl',
    description: 'Meditate after 10 PM',
    xp: 50,
  },
  hour_total: {
    title: 'Hour of Peace',
    description: 'Accumulate 1 hour of meditation',
    xp: 200,
  },
};

achievementSchema.statics.ACHIEVEMENTS = ACHIEVEMENTS;

module.exports = mongoose.model('Achievement', achievementSchema);
