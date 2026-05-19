/**
 * User Model
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    trim: true,
    maxlength: [50, 'Name cannot exceed 50 characters'],
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false,
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  },
  avatar: {
    type: String,
    default: '',
  },
  preferences: {
    notifications: { type: Boolean, default: true },
    reminderTime: { type: String, default: '09:00' },
    theme: { type: String, enum: ['light', 'dark', 'system'], default: 'system' },
  },
  stats: {
    totalSessions: { type: Number, default: 0 },
    totalMinutes: { type: Number, default: 0 },
    currentStreak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 },
    lastActiveDate: { type: Date },
  },
  level: { type: Number, default: 1 },
  xp: { type: Number, default: 0 },
  resetPasswordToken: String,
  resetPasswordExpire: Date,
}, {
  timestamps: true,
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Compare password method
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Generate JWT token
userSchema.methods.getSignedJwtToken = function() {
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

// Update streak
userSchema.methods.updateStreak = function() {
  try {
    // Ensure stats object exists
    if (!this.stats) {
      this.stats = {
        totalSessions: 0,
        totalMinutes: 0,
        currentStreak: 0,
        longestStreak: 0,
        lastActiveDate: null,
      };
    }

    const today = new Date().toDateString();
    const lastActive = this.stats.lastActiveDate?.toDateString();
    const yesterday = new Date(Date.now() - 86400000).toDateString();

    // Initialize currentStreak if not present
    if (typeof this.stats.currentStreak !== 'number') {
      this.stats.currentStreak = 0;
    }

    if (lastActive === today) {
      return; // Already active today
    } else if (lastActive === yesterday) {
      this.stats.currentStreak += 1;
    } else {
      this.stats.currentStreak = 1;
    }

    // Initialize longestStreak if not present
    if (typeof this.stats.longestStreak !== 'number') {
      this.stats.longestStreak = 0;
    }

    if (this.stats.currentStreak > this.stats.longestStreak) {
      this.stats.longestStreak = this.stats.currentStreak;
    }

    this.stats.lastActiveDate = new Date();
  } catch (error) {
    console.error('[User Model] Error in updateStreak:', error);
    // Don't throw - streak update failure shouldn't block login
  }
};

module.exports = mongoose.model('User', userSchema);
