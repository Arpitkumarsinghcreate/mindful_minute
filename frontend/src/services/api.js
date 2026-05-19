/**
 * API Configuration
 * 
 * Centralized axios instance with interceptors
 */

import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 second timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('mindful_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log request for debugging
    console.log('[API] Request:', {
      method: config.method?.toUpperCase(),
      url: config.url,
      baseURL: config.baseURL,
      hasToken: !!token,
    });
    
    return config;
  },
  (error) => {
    console.error('[API] Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || '';
    const isAuthEndpoint = url.includes('/auth/login') || url.includes('/auth/register');
    
    console.error('[API] Request error:', {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status,
      url: url,
      isAuthEndpoint: isAuthEndpoint,
    });

    // Handle 401 - only redirect for non-auth endpoints
    // Login/register 401s should NOT redirect (they're expected for wrong credentials)
    if (error.response?.status === 401 && !isAuthEndpoint) {
      const token = localStorage.getItem('mindful_token');
      if (token) {
        localStorage.removeItem('mindful_token');
        // Only redirect if not already on landing page
        if (window.location.pathname !== '/') {
          window.location.href = '/';
        }
      }
    }
    
    // Extract error message properly
    const errorMessage = error.response?.data?.message 
      || error.response?.data?.error 
      || error.message 
      || 'An error occurred';
    
    const errorObj = {
      message: errorMessage,
      status: error.response?.status,
      data: error.response?.data,
      response: error.response,
      config: error.config,
    };
    
    return Promise.reject(errorObj);
  }
);

export default api;
