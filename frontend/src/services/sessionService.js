/**
 * Session Service (Meditation/Breathing)
 */

import api from './api';

const sessionService = {
  saveSession: async (token, sessionData) => {
    const response = await api.post('/sessions', sessionData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  getSessions: async (token, params = {}) => {
    const response = await api.get('/sessions', {
      headers: { Authorization: `Bearer ${token}` },
      params,
    });
    return response.data;
  },

  getSessionStats: async (token) => {
    const response = await api.get('/sessions/stats', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },
};

export default sessionService;
