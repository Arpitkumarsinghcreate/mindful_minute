/**
 * Mindfulness Context
 * 
 * Central state management for mindfulness features:
 * - Mood tracking
 * - Session history
 * - Streaks and achievements
 * - Daily progress
 */

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { useAuth } from './AuthContext';
import moodService from '../services/moodService';
import sessionService from '../services/sessionService';
import achievementService from '../services/achievementService';

const MindfulnessContext = createContext(null);

export const MindfulnessProvider = ({ children }) => {
  const { token, isAuthenticated } = useAuth();
  
  // Mood state
  const [currentMood, setCurrentMood] = useState(null);
  const [moodHistory, setMoodHistory] = useState([]);
  
  // Session state
  const [sessions, setSessions] = useState([]);
  const [activeSession, setActiveSession] = useState(null);
  
  // Gamification state
  const [streak, setStreak] = useState(0);
  const [achievements, setAchievements] = useState([]);
  const [level, setLevel] = useState(1);
  const [xp, setXp] = useState(0);
  
  // Daily stats
  const [dailyStats, setDailyStats] = useState({
    meditationMinutes: 0,
    breathingSessions: 0,
    journalEntries: 0,
    moodLogged: false,
  });

  // Load user data function
  const loadUserData = useCallback(async () => {
    if (!token) return;
    try {
      const [moodData, sessionData, achievementData] = await Promise.all([
        moodService.getMoodHistory(token),
        sessionService.getSessions(token),
        achievementService.getAchievements(token),
      ]);
      
      setMoodHistory(moodData.moods || []);
      setSessions(sessionData.sessions || []);
      setAchievements(achievementData.achievements || []);
      setStreak(achievementData.streak || 0);
      setLevel(achievementData.level || 1);
      setXp(achievementData.xp || 0);
      
      // Set current mood if logged today
      const today = new Date().toDateString();
      const todayMood = moodData.moods?.find(
        m => new Date(m.createdAt).toDateString() === today
      );
      if (todayMood) {
        setCurrentMood(todayMood);
        setDailyStats(prev => ({ ...prev, moodLogged: true }));
      }
    } catch (err) {
      console.error('Failed to load user data:', err);
    }
  }, [token]);

  // Load user data when authenticated
  useEffect(() => {
    if (isAuthenticated && token) {
      loadUserData();
    }
  }, [isAuthenticated, token, loadUserData]);

  /**
   * Unlock an achievement
   */
  const unlockAchievement = useCallback(async (achievementId) => {
    try {
      // Check if already unlocked
      const alreadyUnlocked = achievements.some(a => a.id === achievementId);
      if (alreadyUnlocked) return null;

      const achievement = await achievementService.unlock(token, achievementId);
      
      if (achievement) {
        setAchievements(prev => [...prev, achievement]);
        
        // Update XP from achievement
        if (achievement.xp) {
          setXp(prev => {
            const newXp = prev + achievement.xp;
            const xpForNextLevel = level * 100;
            if (newXp >= xpForNextLevel) {
              setLevel(l => l + 1);
              return newXp - xpForNextLevel;
            }
            return newXp;
          });
        }
        
        // Trigger achievement modal via custom event
        window.dispatchEvent(new CustomEvent('achievement-unlocked', { detail: achievement }));
        
        return achievement;
      }
    } catch (err) {
      console.error('Failed to unlock achievement:', err);
    }
    return null;
  }, [token, achievements, level]);

  /**
   * Log a new mood entry with optimistic updates
   */
  const logMood = useCallback(async (mood, note = '') => {
    // Optimistic update - update UI immediately
    const optimisticMood = {
      id: `temp-${Date.now()}`,
      mood,
      note,
      createdAt: new Date().toISOString(),
    };
    
    // Store previous state for rollback
    const prevMoodHistory = [...moodHistory];
    const prevMood = currentMood;
    
    setCurrentMood(optimisticMood);
    setMoodHistory(prev => [optimisticMood, ...prev]);
    setDailyStats(prev => ({ ...prev, moodLogged: true }));
    
    try {
      // Save to backend
      const newMood = await moodService.logMood(token, { mood, note });
      
      // Replace optimistic with real data
      setCurrentMood(newMood);
      setMoodHistory(prev => [newMood, ...prev.filter(m => m.id !== optimisticMood.id)]);
      
      // Refresh to get updated XP/level/achievements from backend
      await loadUserData();
      
      // Check for mood tracker achievement (10 total moods including this one)
      const updatedHistoryLength = prevMoodHistory.length + 1;
      if (updatedHistoryLength >= 10) {
        // Small delay to ensure loadUserData has updated achievements state
        setTimeout(() => {
          unlockAchievement('mood_tracker');
        }, 100);
      }
      
      return newMood;
    } catch (err) {
      // Revert optimistic update on error
      setCurrentMood(prevMood);
      setMoodHistory(prevMoodHistory);
      setDailyStats(prev => ({ ...prev, moodLogged: false }));
      console.error('Failed to log mood:', err);
      throw err;
    }
  }, [token, moodHistory, currentMood, loadUserData, unlockAchievement]);

  /**
   * Check and unlock achievements
   */
  const checkAchievements = useCallback(async (updatedSessions = null) => {
    try {
      // Use provided sessions or current state
      const sessionsToCheck = updatedSessions || sessions;
      const meditationSessions = sessionsToCheck.filter(s => s.type === 'meditation');
      const breathingSessions = sessionsToCheck.filter(s => s.type === 'breathing');
      
      // Check for first meditation
      if (meditationSessions.length === 1) {
        await unlockAchievement('first_meditation');
      }

      // Check for streak achievements
      if (streak === 7) {
        await unlockAchievement('streak_7');
      } else if (streak === 30) {
        await unlockAchievement('streak_30');
      }

      // Check for breath master (20 sessions)
      if (breathingSessions.length === 20) {
        await unlockAchievement('breath_master');
      }

      // Check for hour total (60 minutes)
      const totalMinutes = sessionsToCheck.reduce((acc, s) => acc + Math.floor((s.duration || 0) / 60), 0);
      if (totalMinutes >= 60) {
        await unlockAchievement('hour_total');
      }
    } catch (err) {
      console.error('Failed to check achievements:', err);
    }
  }, [sessions, streak, unlockAchievement]);

  /**
   * Start a meditation/breathing session
   */
  const startSession = useCallback((type, config) => {
    setActiveSession({
      type,
      config,
      startTime: new Date(),
      paused: false,
    });
  }, []);

  /**
   * End current session and save
   */
  const endSession = useCallback(async (completed = true, durationOverride = null) => {
    if (!activeSession) return null;
    
    const duration = durationOverride || Math.floor(
      (new Date() - new Date(activeSession.startTime)) / 1000
    );
    
    try {
      const response = await sessionService.saveSession(token, {
        type: activeSession.type,
        duration,
        completed,
        config: activeSession.config,
      });
      
      // Backend returns { session, xpEarned, newLevel, newXp }
      const sessionData = response.session || response;
      
      const updatedSessions = [sessionData, ...sessions];
      setSessions(updatedSessions);
      setActiveSession(null);
      
      // Update XP and level from backend response
      if (response.xpEarned !== undefined) {
        setXp(response.newXp || response.xp || 0);
      }
      if (response.newLevel !== undefined) {
        setLevel(response.newLevel || level);
      }
      
      // Update daily stats
      if (activeSession.type === 'meditation') {
        setDailyStats(prev => ({
          ...prev,
          meditationMinutes: prev.meditationMinutes + Math.floor(duration / 60),
        }));
      } else if (activeSession.type === 'breathing') {
        setDailyStats(prev => ({
          ...prev,
          breathingSessions: prev.breathingSessions + 1,
        }));
      }
      
      // Refresh user data to get updated XP/level/achievements
      await loadUserData();
      
      // Check for achievements with updated sessions (after loadUserData updates state)
      // Use a small delay to ensure state is updated
      setTimeout(() => {
        checkAchievements(updatedSessions);
      }, 100);
      
      return {
        session: sessionData,
        xpEarned: response.xpEarned || Math.floor(duration / 6),
        newLevel: response.newLevel,
        newXp: response.newXp,
      };
    } catch (err) {
      console.error('Failed to save session:', err);
      setActiveSession(null);
      throw err;
    }
  }, [activeSession, token, level, sessions, checkAchievements, loadUserData]);

  /**
   * Add XP manually (for cases where backend doesn't handle it)
   */
  const addXp = useCallback((amount) => {
    setXp(prev => {
      const newXp = prev + amount;
      const xpForNextLevel = level * 100;
      
      if (newXp >= xpForNextLevel) {
        setLevel(l => l + 1);
        return newXp - xpForNextLevel;
      }
      
      return newXp;
    });
  }, [level]);

  const value = {
    // Mood
    currentMood,
    moodHistory,
    logMood,
    
    // Sessions
    sessions,
    activeSession,
    startSession,
    endSession,
    
    // Gamification
    streak,
    achievements,
    level,
    xp,
    xpForNextLevel: level * 100,
    addXp,
    unlockAchievement,
    
    // Daily stats
    dailyStats,
    
    // Refresh
    refreshData: loadUserData,
  };

  return (
    <MindfulnessContext.Provider value={value}>
      {children}
    </MindfulnessContext.Provider>
  );
};

export const useMindfulness = () => {
  const context = useContext(MindfulnessContext);
  if (!context) {
    throw new Error('useMindfulness must be used within a MindfulnessProvider');
  }
  return context;
};

export default MindfulnessContext;
