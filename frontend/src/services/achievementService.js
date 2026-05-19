/**
 * Achievement & Gamification Service
 */

import api from './api';

const achievementService = {
  getAchievements: async (token) => {
    const response = await api.get('/achievements', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  unlock: async (token, achievementId) => {
    const response = await api.post(`/achievements/${achievementId}/unlock`, {}, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  getLeaderboard: async (token) => {
    const response = await api.get('/achievements/leaderboard', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },
};

export default achievementService;
