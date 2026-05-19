/**
 * Authentication Service
 * Comprehensive error handling and user-friendly error messages
 */

import api from './api';

// Helper to extract meaningful error messages
const getErrorMessage = (error) => {
  console.error('[AuthService] Error details:', {
    message: error.message,
    response: error.response,
    code: error.code,
    config: error.config,
  });

  // Network errors (no response from server)
  if (!error.response) {
    if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
      return 'Unable to connect to server. Please ensure the backend server is running on port 5000.';
    }
    if (error.message === 'Network Error' || error.message.includes('Network')) {
      return 'Network error. Please check your connection and ensure the backend server is running.';
    }
    if (error.message) {
      return `Connection error: ${error.message}`;
    }
    return 'Unable to connect to server. Please check that the backend is running on http://localhost:5000';
  }

  // Backend error responses
  const status = error.response?.status;
  const message = error.response?.data?.message || error.response?.data?.error;
  
  // Specific status code messages
  switch (status) {
    case 400:
      return message || 'Invalid request. Please check your input.';
    case 401:
      return message || 'Invalid email or password. Please try again.';
    case 404:
      return message || 'Service not found. Please contact support.';
    case 500:
      return 'Server error. Please try again later.';
    default:
      return message || error.message || 'An unexpected error occurred. Please try again.';
  }
};

const authService = {
  /**
   * Login user with email and password
   */
  login: async (email, password) => {
    try {
      console.log('[AuthService] Attempting login for:', email);
      const response = await api.post('/auth/login', { email, password });
      
      if (!response.data) {
        throw new Error('Invalid response from server');
      }
      
      if (!response.data.token) {
        throw new Error('No token received from server');
      }
      
      console.log('[AuthService] Login successful, token received');
      return response.data;
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      console.error('[AuthService] Login error:', {
        message: errorMessage,
        status: error.response?.status,
        data: error.response?.data,
      });
      
      // Create error object with user-friendly message
      const authError = new Error(errorMessage);
      authError.status = error.response?.status;
      authError.originalError = error;
      throw authError;
    }
  },

  /**
   * Register new user
   */
  register: async (userData) => {
    try {
      console.log('[AuthService] Attempting registration for:', userData.email);
      const response = await api.post('/auth/register', userData);
      
      if (!response.data) {
        throw new Error('Invalid response from server');
      }
      
      if (!response.data.token) {
        throw new Error('No token received from server');
      }
      
      console.log('[AuthService] Registration successful, token received');
      return response.data;
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      console.error('[AuthService] Registration error:', {
        message: errorMessage,
        status: error.response?.status,
        data: error.response?.data,
      });
      
      const authError = new Error(errorMessage);
      authError.status = error.response?.status;
      authError.originalError = error;
      throw authError;
    }
  },

  /**
   * Get user profile with token
   */
  getProfile: async (token) => {
    try {
      console.log('[AuthService] Fetching profile...');
      const response = await api.get('/auth/profile', {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      if (!response.data) {
        throw new Error('Invalid response from server');
      }
      
      console.log('[AuthService] Profile fetched successfully');
      return response.data;
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      console.error('[AuthService] Profile fetch error:', {
        message: errorMessage,
        status: error.response?.status,
      });
      
      const authError = new Error(errorMessage);
      authError.status = error.response?.status;
      authError.originalError = error;
      throw authError;
    }
  },

  updateProfile: async (token, updates) => {
    try {
      const response = await api.put('/auth/profile', updates, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      const authError = new Error(errorMessage);
      authError.originalError = error;
      throw authError;
    }
  },

  forgotPassword: async (email) => {
    try {
      const response = await api.post('/auth/forgot-password', { email });
      return response.data;
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      const authError = new Error(errorMessage);
      authError.originalError = error;
      throw authError;
    }
  },

  resetPassword: async (token, password) => {
    try {
      const response = await api.post('/auth/reset-password', { token, password });
      return response.data;
    } catch (error) {
      const errorMessage = getErrorMessage(error);
      const authError = new Error(errorMessage);
      authError.originalError = error;
      throw authError;
    }
  },
};

export default authService;
