/**
 * Mood Tracking Service
 */

import api from './api';

const moodService = {
  logMood: async (token, moodData) => {
    const response = await api.post('/moods', moodData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  getMoodHistory: async (token, params = {}) => {
    const response = await api.get('/moods', {
      headers: { Authorization: `Bearer ${token}` },
      params,
    });
    return response.data;
  },

  getMoodById: async (token, id) => {
    const response = await api.get(`/moods/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  updateMood: async (token, id, updates) => {
    const response = await api.put(`/moods/${id}`, updates, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  deleteMood: async (token, id) => {
    const response = await api.delete(`/moods/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },
};

export default moodService;
