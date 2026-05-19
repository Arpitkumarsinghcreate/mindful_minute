/**
 * Auth Controller
 */

const User = require('../models/User');
const mongoose = require('mongoose');

// Helper to check if database is connected
const isDbConnected = () => {
  return mongoose.connection.readyState === 1;
};

/**
 * @desc    Register user
 * @route   POST /api/auth/register
 * @access  Public
 */
const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = await User.create({ name, email, password });

    // Generate token
    const token = user.getSignedJwtToken();

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        preferences: user.preferences,
        stats: user.stats,
        level: user.level,
        xp: user.xp,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Login user
 * @route   POST /api/auth/login
 * @access  Public
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    console.log('[AuthController] Login attempt for:', email);
    
    // Check if database is connected
    if (!isDbConnected()) {
      console.error('[AuthController] Database not connected');
      return res.status(503).json({ 
        message: 'Database connection error. Please ensure MongoDB is running and MONGODB_URI is set.' 
      });
    }

    // Check if JWT_SECRET is set
    if (!process.env.JWT_SECRET) {
      console.error('[AuthController] JWT_SECRET not set');
      return res.status(500).json({ 
        message: 'Server configuration error. JWT_SECRET is missing.' 
      });
    }

    // Validate email & password
    if (!email || !password) {
      console.log('[AuthController] Missing email or password');
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Check for user
    console.log('[AuthController] Looking up user in database...');
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      console.log('[AuthController] User not found:', email);
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    console.log('[AuthController] User found, checking password...');
    // Check password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      console.log('[AuthController] Password mismatch');
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    console.log('[AuthController] Password matched, updating streak...');
    // Update streak
    try {
      user.updateStreak();
      await user.save();
    } catch (streakError) {
      console.error('[AuthController] Error updating streak:', streakError);
      // Continue anyway - streak update failure shouldn't block login
    }

    console.log('[AuthController] Generating token...');
    // Generate token
    let token;
    try {
      if (!process.env.JWT_SECRET) {
        throw new Error('JWT_SECRET is not set in environment variables');
      }
      token = user.getSignedJwtToken();
      console.log('[AuthController] Token generated successfully');
    } catch (tokenError) {
      console.error('[AuthController] Error generating token:', tokenError);
      return res.status(500).json({ 
        message: 'Authentication error. Please contact support if this persists.',
        error: process.env.NODE_ENV === 'development' ? tokenError.message : undefined
      });
    }

    console.log('[AuthController] Login successful, sending response');
    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        preferences: user.preferences,
        stats: user.stats,
        level: user.level,
        xp: user.xp,
      },
    });
  } catch (error) {
    console.error('[AuthController] Login error:', error);
    console.error('[AuthController] Error stack:', error.stack);
    next(error);
  }
};

/**
 * @desc    Get current user profile
 * @route   GET /api/auth/profile
 * @access  Private
 */
const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    
    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      preferences: user.preferences,
      stats: user.stats,
      level: user.level,
      xp: user.xp,
      createdAt: user.createdAt,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update user profile
 * @route   PUT /api/auth/profile
 * @access  Private
 */
const updateProfile = async (req, res, next) => {
  try {
    const { name, preferences } = req.body;

    const user = await User.findById(req.user.id);

    if (name) user.name = name;
    if (preferences) {
      user.preferences = { ...user.preferences, ...preferences };
    }

    await user.save();

    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      preferences: user.preferences,
      stats: user.stats,
      level: user.level,
      xp: user.xp,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Forgot password
 * @route   POST /api/auth/forgot-password
 * @access  Public
 */
const forgotPassword = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email });

    if (!user) {
      return res.status(404).json({ message: 'No user with that email' });
    }

    // In production, generate reset token and send email
    // For now, just return success
    res.json({ message: 'Password reset email sent' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
  forgotPassword,
};
