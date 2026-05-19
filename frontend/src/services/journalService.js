/**
 * Journal Service
 */

import api from './api';

const journalService = {
  createEntry: async (token, entryData) => {
    const response = await api.post('/journals', entryData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  getEntries: async (token, params = {}) => {
    const response = await api.get('/journals', {
      headers: { Authorization: `Bearer ${token}` },
      params,
    });
    return response.data;
  },

  getEntryById: async (token, id) => {
    const response = await api.get(`/journals/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  updateEntry: async (token, id, updates) => {
    const response = await api.put(`/journals/${id}`, updates, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  deleteEntry: async (token, id) => {
    const response = await api.delete(`/journals/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },
};

export default journalService;
