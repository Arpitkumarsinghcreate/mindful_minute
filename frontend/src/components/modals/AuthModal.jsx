/**
 * Authentication Modal
 * 
 * Handles login, signup, and forgot password flows
 * with animated tab transitions
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useModal, MODAL_TYPES } from '../../context/ModalContext';
import { useAuth } from '../../context/AuthContext';
import ModalBase from './ModalBase';
import { FiMail, FiLock, FiUser, FiEye, FiEyeOff } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';

const AuthModal = () => {
  const { activeModal, closeModal } = useModal();
  const { login, register, forgotPassword, error: contextError, clearError } = useAuth();
  
  const isOpen = activeModal?.type === MODAL_TYPES.AUTH;
  const initialTab = activeModal?.data?.tab || 'login';
  
  // AuthModal ONLY collects credentials and calls login()/register()
  // Navigation and lifecycle are handled elsewhere (App/ProtectedRoute)
  
  const [activeTab, setActiveTab] = useState(initialTab);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [localError, setLocalError] = useState('');
  
  // Combine context error and local error - local takes priority
  const displayError = localError || contextError;
  
  // Form state - reset when modal opens/closes
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  // Reset form when modal opens or closes
  useEffect(() => {
    if (isOpen) {
      // Reset form when modal opens (for fresh login after logout)
      setFormData({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
      });
      setShowPassword(false);
      setSuccessMessage('');
      setLoading(false);
      setLocalError('');
      clearError();
    } else {
      // Reset form when modal closes
      setFormData({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
      });
      setShowPassword(false);
      setSuccessMessage('');
      setLoading(false);
      setLocalError('');
      clearError();
    }
  }, [isOpen, clearError]);

  // Reset form when tab changes
  useEffect(() => {
    if (isOpen) {
      setFormData(prev => ({
        ...prev,
        password: '',
        confirmPassword: '',
      }));
      setSuccessMessage('');
      setLoading(false);
      setLocalError('');
      clearError();
    }
  }, [activeTab, isOpen, clearError]);

  const handleChange = (e) => {
    // Don't clear error immediately on input change
    // Error will persist until user starts a new login attempt
    // This allows user to see the error message while typing
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    // Clear previous errors
    setLocalError('');
    clearError();
    
    // Client-side validation
    if (!formData.email || !formData.password) {
      setLocalError('Please enter both email and password');
      return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setLocalError('Please enter a valid email address');
      return;
    }
    
    setLoading(true);
    
    try {
      console.log('[AuthModal] Attempting login...');
      const result = await login(formData.email, formData.password);
      
      if (result && result.token) {
        console.log('[AuthModal] Login successful, closing modal');
        // Clear any errors
        setLocalError('');
        clearError();
        
        // Reset form on success
        setFormData({ name: '', email: '', password: '', confirmPassword: '' });
        setLoading(false);
        
        // Close modal - navigation will be handled by LandingPage/ProtectedRoute
        closeModal();
      } else {
        throw new Error('Login succeeded but no token received. Please try again.');
      }
    } catch (err) {
      // Error is already set in context by AuthContext, but ensure it's displayed
      console.error('[AuthModal] Login failed:', err);
      
      // Ensure error is visible - context error should be set, but use local as fallback
      const errorMsg = err?.message || 'Login failed. Please check your credentials and try again.';
      
      // Wait a moment to see if context error gets set
      setTimeout(() => {
        if (!contextError) {
          setLocalError(errorMsg);
        }
      }, 100);
      
      // Ensure loading state is reset so user can try again
      setLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return;
    }
    setLoading(true);
    clearError();
    try {
      const result = await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });
      if (result && result.token) {
        // Reset form on success
        setFormData({ name: '', email: '', password: '', confirmPassword: '' });
        setLoading(false);
        
        // Close modal - navigation will be handled by ProtectedRoute/App
        closeModal();
      }
    } catch (err) {
      // Error handled by context
      setLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    clearError();
    try {
      await forgotPassword(formData.email);
      setSuccessMessage('Password reset link sent to your email!');
    } catch (err) {
      // Error handled by context
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    // Placeholder for OAuth - show message for now
    alert('Google OAuth integration coming soon! Please use email/password for now.');
  };

  const switchTab = (tab) => {
    clearError();
    setSuccessMessage('');
    setActiveTab(tab);
  };

  const tabVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  return (
    <ModalBase
      isOpen={isOpen}
      onClose={closeModal}
      title={activeTab === 'forgot' ? 'Reset Password' : 'Welcome to Mindful Minute'}
      size="sm"
    >
      {/* Tab Switcher */}
      {activeTab !== 'forgot' && (
        <div className="flex mb-6 bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
          {['login', 'signup'].map((tab) => (
            <button
              key={tab}
              onClick={() => switchTab(tab)}
              className={`
                flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all
                ${activeTab === tab 
                  ? 'bg-white dark:bg-slate-600 text-teal-600 dark:text-teal-400 shadow-sm' 
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                }
              `}
            >
              {tab === 'login' ? 'Sign In' : 'Sign Up'}
            </button>
          ))}
        </div>
      )}

      {/* Error/Success Messages */}
      {displayError && (
        <motion.div
          key="error-message"
          initial={{ opacity: 0, y: -10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.95 }}
          transition={{ duration: 0.3, type: 'spring' }}
          className="mb-4 p-4 bg-red-50 dark:bg-red-900/40 border-l-4 border-red-500 rounded-lg"
        >
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0">
              <svg className="w-5 h-5 text-red-500 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-red-800 dark:text-red-200">
                {displayError}
              </p>
            </div>
          </div>
        </motion.div>
      )}
      {successMessage && (
        <div className="mb-4 p-3 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg text-sm">
          {successMessage}
        </div>
      )}

      <AnimatePresence mode="wait">
        {/* Login Form */}
        {activeTab === 'login' && (
          <motion.form
            key="login"
            variants={tabVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onSubmit={handleLogin}
            className="space-y-4"
          >
            <div className="relative">
              <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            
            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
                autoComplete="current-password"
                className="w-full pl-10 pr-12 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            <button
              type="button"
              onClick={() => switchTab('forgot')}
              className="text-sm text-teal-600 dark:text-teal-400 hover:underline"
            >
              Forgot password?
            </button>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-medium rounded-xl hover:from-teal-600 hover:to-emerald-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200 dark:border-slate-600" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white dark:bg-slate-800 text-slate-500">or continue with</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full py-3 border border-slate-200 dark:border-slate-600 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
            >
              <FcGoogle className="w-5 h-5" />
              <span className="text-slate-700 dark:text-slate-300">Google</span>
            </button>
          </motion.form>
        )}

        {/* Signup Form */}
        {activeTab === 'signup' && (
          <motion.form
            key="signup"
            variants={tabVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onSubmit={handleSignup}
            className="space-y-4"
          >
            <div className="relative">
              <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                name="name"
                placeholder="Full name"
                value={formData.name}
                onChange={handleChange}
                required
                autoComplete="name"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            <div className="relative">
              <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            
            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
                autoComplete="new-password"
                className="w-full pl-10 pr-12 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>

            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                autoComplete="new-password"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            {formData.password !== formData.confirmPassword && formData.confirmPassword && (
              <p className="text-sm text-red-500">Passwords do not match</p>
            )}

            <button
              type="submit"
              disabled={loading || formData.password !== formData.confirmPassword}
              className="w-full py-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-medium rounded-xl hover:from-teal-600 hover:to-emerald-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </motion.form>
        )}

        {/* Forgot Password Form */}
        {activeTab === 'forgot' && (
          <motion.form
            key="forgot"
            variants={tabVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onSubmit={handleForgotPassword}
            className="space-y-4"
          >
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
              Enter your email and we'll send you a link to reset your password.
            </p>

            <div className="relative">
              <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-medium rounded-xl hover:from-teal-600 hover:to-emerald-600 transition-all disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>

            <button
              type="button"
              onClick={() => switchTab('login')}
              className="w-full text-sm text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400"
            >
              Back to Sign In
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </ModalBase>
  );
};

export default AuthModal;
