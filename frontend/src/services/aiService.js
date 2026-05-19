/**
 * AI Service
 * 
 * Handles AI-powered suggestions using OpenAI/Gemini
 * Abstracts prompt engineering from components
 */

import api from './api';

const aiService = {
  /**
   * Get personalized meditation suggestion based on mood
   */
  getMeditationSuggestion: async (token, mood) => {
    const response = await api.post('/ai/meditation-suggestion', { mood }, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  /**
   * Get daily affirmation based on mood
   */
  getAffirmation: async (token, mood) => {
    const response = await api.post('/ai/affirmation', { mood }, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  /**
   * Get stress relief suggestions based on stress level (1-10)
   */
  getStressRelief: async (token, stressLevel) => {
    const response = await api.post('/ai/stress-relief', { stressLevel }, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  /**
   * Get journal prompt based on mood
   */
  getJournalPrompt: async (token, mood) => {
    const response = await api.post('/ai/journal-prompt', { mood }, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  /**
   * Analyze journal entry for insights
   */
  analyzeJournalEntry: async (token, content) => {
    const response = await api.post('/ai/analyze-journal', { content }, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },
};

export default aiService;
