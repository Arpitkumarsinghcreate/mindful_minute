/**
 * Authentication Context
 * 
 * Manages user authentication state including:
 * - Login/Logout functionality
 * - JWT token management
 * - User profile data
 * - Protected route access
 */

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import authService from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const initRef = useRef(false); // Use ref instead of state to prevent re-renders

  // SINGLE initialization path: Read token ONCE on mount
  // Token presence is the ONLY source of truth
  useEffect(() => {
    // Prevent re-initialization - only run once on mount
    if (initRef.current) return;
    initRef.current = true;

    const initAuth = async () => {
      const storedToken = localStorage.getItem('mindful_token');
      
      // No token exists - stop immediately
      if (!storedToken) {
        setUser(null);
        setToken(null);
        setLoading(false);
        return;
      }

      // Token exists - fetch profile to verify
      try {
        const userData = await authService.getProfile(storedToken);
        if (userData) {
          setUser(userData);
          setToken(storedToken);
        } else {
          // Invalid user data - clear token
          localStorage.removeItem('mindful_token');
          setUser(null);
          setToken(null);
        }
      } catch (err) {
        // Token invalid or expired - clear token
        console.error('Auth init error:', err);
        localStorage.removeItem('mindful_token');
        setUser(null);
        setToken(null);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  /**
   * Login user with email and password
   * Clear previous auth state, save new token, fetch profile to ensure consistency
   */
  const login = useCallback(async (email, password) => {
    // Clear previous auth state first
    setError(null);
    setUser(null);
    setToken(null);
    setLoading(true);

    console.log('[AuthContext] Starting login process for:', email);

    try {
      // Step 1: Get token from login endpoint
      console.log('[AuthContext] Step 1: Calling login API...');
      const response = await authService.login(email, password);
      
      if (!response) {
        throw new Error('No response received from server');
      }
      
      if (!response.token) {
        throw new Error('No authentication token received. Please try again.');
      }
      
      console.log('[AuthContext] Step 2: Login successful, token received');

      // Step 2: Save token to localStorage immediately
      localStorage.setItem('mindful_token', response.token);
      console.log('[AuthContext] Step 3: Token saved to localStorage');
      
      // Step 3: If user data is already in response, use it
      // Otherwise, fetch profile with new token
      let userData;
      if (response.user && response.user.id) {
        console.log('[AuthContext] Step 4: Using user data from login response');
        userData = response.user;
      } else {
        console.log('[AuthContext] Step 4: Fetching profile with token...');
        userData = await authService.getProfile(response.token);
      }
      
      if (!userData || !userData.id) {
        // Profile fetch failed - clear token
        localStorage.removeItem('mindful_token');
        throw new Error('Failed to load user profile. Please try logging in again.');
      }
      
      console.log('[AuthContext] Step 5: Setting auth state');
      // Step 4: Set auth state
      setToken(response.token);
      setUser(userData);
      
      console.log('[AuthContext] Login completed successfully');
      return { token: response.token, user: userData };
      
    } catch (err) {
      console.error('[AuthContext] Login error:', err);
      
      // Clear any partial state on error
      localStorage.removeItem('mindful_token');
      setToken(null);
      setUser(null);
      
      // Use the error message from authService (already user-friendly)
      const errorMessage = err?.message || 'Login failed. Please check your email and password and try again.';
      setError(errorMessage);
      
      // Re-throw with user-friendly message
      const loginError = new Error(errorMessage);
      loginError.status = err?.status;
      throw loginError;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Register new user
   * Clear previous auth state, save new token, fetch profile to ensure consistency
   */
  const register = useCallback(async (userData) => {
    // Clear previous auth state first
    setError(null);
    setUser(null);
    setToken(null);
    setLoading(true);

    try {
      // Get token from register endpoint
      const response = await authService.register(userData);
      if (!response || !response.token) {
        throw new Error('Invalid response from server');
      }

      // Save token to localStorage
      localStorage.setItem('mindful_token', response.token);
      
      // Fetch profile with new token to ensure consistency
      const profileData = await authService.getProfile(response.token);
      
      if (profileData) {
        setToken(response.token);
        setUser(profileData);
        return { token: response.token, user: profileData };
      } else {
        // Profile fetch failed - clear token
        localStorage.removeItem('mindful_token');
        throw new Error('Failed to fetch user profile');
      }
    } catch (err) {
      // Clear any partial state on error
      localStorage.removeItem('mindful_token');
      setToken(null);
      setUser(null);
      
      const errorMessage = err?.message 
        || err?.response?.data?.message 
        || 'Registration failed. Please try again.';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Logout user - FINAL and UNCONDITIONAL
   * No API calls, no effects, no side effects
   * Reset init flag to allow re-initialization after logout
   */
  const logout = useCallback(() => {
    // Clear localStorage immediately
    localStorage.removeItem('mindful_token');
    
    // Reset all state immediately and unconditionally
    setToken(null);
    setUser(null);
    setError(null);
    setLoading(false);
    
    // Reset init flag to allow re-initialization if needed
    // (though we prefer single init, this ensures clean state)
    initRef.current = false;
    
    // Do NOT trigger any effects or API calls
    // Do NOT rely on any external state
  }, []);

  /**
   * Update user profile
   */
  const updateProfile = useCallback(async (updates) => {
    try {
      const updatedUser = await authService.updateProfile(token, updates);
      setUser(updatedUser);
      return updatedUser;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [token]);

  /**
   * Request password reset
   */
  const forgotPassword = useCallback(async (email) => {
    try {
      return await authService.forgotPassword(email);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, []);

  const value = {
    user,
    token,
    loading,
    error,
    isAuthenticated: !!user && !!token,
    isAdmin: user?.role === 'admin',
    login,
    register,
    logout,
    updateProfile,
    forgotPassword,
    clearError: () => setError(null),
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
