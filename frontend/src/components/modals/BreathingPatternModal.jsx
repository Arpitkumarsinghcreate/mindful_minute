/**
 * Breathing Pattern Modal
 * 
 * Animated breathing exercise with visual guidance
 * Supports: Box breathing, 4-7-8 technique, and custom patterns
 * Fixed: Timer, cycle count, phase transitions, session end
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useModal, MODAL_TYPES } from '../../context/ModalContext';
import { useMindfulness } from '../../context/MindfulnessContext';
import ModalBase from './ModalBase';
import { FiPlay, FiPause, FiX } from 'react-icons/fi';

const BREATHING_PATTERNS = {
  box: {
    name: 'Box Breathing',
    description: 'Equal counts for inhale, hold, exhale, hold',
    phases: [
      { name: 'Inhale', duration: 4 },
      { name: 'Hold', duration: 4 },
      { name: 'Exhale', duration: 4 },
      { name: 'Hold', duration: 4 },
    ],
  },
  relaxing: {
    name: '4-7-8 Breathing',
    description: 'Calming technique for stress relief',
    phases: [
      { name: 'Inhale', duration: 4 },
      { name: 'Hold', duration: 7 },
      { name: 'Exhale', duration: 8 },
    ],
  },
  energizing: {
    name: 'Energizing Breath',
    description: 'Quick breaths to boost energy',
    phases: [
      { name: 'Inhale', duration: 2 },
      { name: 'Exhale', duration: 2 },
    ],
  },
};

const BreathingPatternModal = () => {
  const { activeModal, closeModal, openModal } = useModal();
  const { startSession, endSession } = useMindfulness();
  
  const isOpen = activeModal?.type === MODAL_TYPES.BREATHING_PATTERN;
  const patternKey = activeModal?.data?.pattern || 'box';
  const pattern = BREATHING_PATTERNS[patternKey];

  const [isActive, setIsActive] = useState(false);
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [countdown, setCountdown] = useState(0);
  const [cycleCount, setCycleCount] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const [sessionStartTime, setSessionStartTime] = useState(null);
  
  const intervalRef = useRef(null);
  const pauseStartRef = useRef(null);
  const pausedTimeRef = useRef(0);

  const currentPhase = pattern?.phases[currentPhaseIndex];

  // Reset on modal open
  useEffect(() => {
    if (isOpen) {
      setIsActive(false);
      setCurrentPhaseIndex(0);
      setCountdown(0);
      setCycleCount(0);
      setTotalTime(0);
      setSessionStartTime(null);
      pausedTimeRef.current = 0;
    }

    // Cleanup on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isOpen]);

  // Breathing timer logic - clean state machine with proper cleanup
  useEffect(() => {
    // Cleanup function - always clear interval
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, []); // Only cleanup on unmount

  // Active timer effect - separate from cleanup
  useEffect(() => {
    if (!isActive || !pattern || !currentPhase) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    // Initialize countdown if needed
    if (countdown === 0 || countdown > currentPhase.duration) {
      setCountdown(currentPhase.duration);
    }

    // Create interval for countdown
    intervalRef.current = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          // Time to move to next phase
          const nextPhaseIndex = (currentPhaseIndex + 1) % pattern.phases.length;
          const nextPhase = pattern.phases[nextPhaseIndex];
          
          // Update phase index
          setCurrentPhaseIndex(nextPhaseIndex);
          
          // If back to first phase, increment cycle
          if (nextPhaseIndex === 0) {
            setCycleCount(c => c + 1);
          }
          
          // Return duration of next phase
          return nextPhase.duration;
        }
        
        return prev - 1;
      });
      
      // Increment total time
      setTotalTime(prev => prev + 1);
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isActive, pattern, currentPhaseIndex, currentPhase]);

  const handleStart = useCallback(() => {
    const now = Date.now();
    if (!sessionStartTime) {
      setSessionStartTime(now);
      startSession('breathing', { pattern: patternKey });
      // Initialize countdown on first start
      setCountdown(currentPhase.duration);
    } else if (pausedTimeRef.current > 0) {
      // Resume: adjust start time to account for paused duration
      setSessionStartTime(prev => prev + pausedTimeRef.current);
      pausedTimeRef.current = 0;
    }
    setIsActive(true);
  }, [sessionStartTime, currentPhase, startSession, patternKey]);

  const handlePause = useCallback(() => {
    setIsActive(false);
    pauseStartRef.current = Date.now();
  }, []);

  const handleEnd = useCallback(async () => {
    // Stop the session immediately
    setIsActive(false);
    
    // Clear any running intervals
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    // Capture values before reset
    const hadActiveSession = sessionStartTime && totalTime > 0;
    const sessionTotalTime = totalTime;
    const sessionCycleCount = cycleCount;

    // Reset state immediately (don't wait for save)
    setCurrentPhaseIndex(0);
    setCountdown(0);
    setCycleCount(0);
    setTotalTime(0);
    setSessionStartTime(null);
    pausedTimeRef.current = 0;
    
    // Close breathing modal first
    closeModal();

    // Save session and show summary if there was an active session
    if (hadActiveSession) {
      try {
        const result = await endSession(true, sessionTotalTime);
        
        // Show session summary after a brief delay to allow modal to close
        if (result) {
          setTimeout(() => {
            openModal(MODAL_TYPES.SESSION_SUMMARY, {
              duration: sessionTotalTime,
              type: 'breathing',
              cycles: sessionCycleCount, // Match prop name expected by SessionSummaryModal
              xpEarned: result.xpEarned || Math.floor(sessionTotalTime / 6),
              newLevel: result.newLevel,
            });
          }, 150);
        }
      } catch (err) {
        console.error('Failed to save session:', err);
      }
    }
  }, [sessionStartTime, totalTime, endSession, cycleCount, openModal, closeModal]);

  // Circle animation based on phase
  const getCircleScale = () => {
    if (!isActive) return 1;
    if (currentPhase?.name === 'Inhale') return 1.5;
    if (currentPhase?.name === 'Exhale') return 1;
    return 1.25; // Hold
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Handle modal close - decouple from session state
  // Always allow closing - end session if active
  const handleModalClose = useCallback(() => {
    // If session is active or has time, end it (which will close modal)
    if (isActive || totalTime > 0) {
      handleEnd();
    } else {
      // No active session, just close
      closeModal();
    }
  }, [isActive, totalTime, handleEnd, closeModal]);

  return (
    <ModalBase
      isOpen={isOpen}
      onClose={handleModalClose}
      title={pattern?.name}
      size="md"
      closeOnBackdrop={true} // Always allow backdrop close
    >
      <div className="text-center">
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          {pattern?.description}
        </p>

        {/* Breathing Circle */}
        <div className="relative flex items-center justify-center h-64 mb-8">
          <motion.div
            animate={{ scale: getCircleScale() }}
            transition={{ 
              duration: isActive && currentPhase ? currentPhase.duration : 1, 
              ease: 'easeInOut' 
            }}
            className="w-40 h-40 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center shadow-lg shadow-teal-500/30"
          >
            <div className="text-center text-white">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${currentPhase?.name}-${currentPhaseIndex}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <p className="text-lg font-medium">{currentPhase?.name || 'Ready'}</p>
                  {isActive && (
                    <p className="text-4xl font-bold">{countdown || currentPhase?.duration || 0}</p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Ripple effect */}
          {isActive && currentPhase?.name === 'Inhale' && (
            <motion.div
              animate={{ scale: [1, 1.8], opacity: [0.5, 0] }}
              transition={{ duration: currentPhase.duration, repeat: Infinity }}
              className="absolute w-40 h-40 rounded-full border-2 border-teal-400"
            />
          )}
        </div>

        {/* Stats */}
        <div className="flex justify-center gap-8 mb-6 text-sm">
          <div>
            <p className="text-slate-500 dark:text-slate-400">Cycles</p>
            <p className="text-xl font-semibold text-slate-800 dark:text-white">{cycleCount}</p>
          </div>
          <div>
            <p className="text-slate-500 dark:text-slate-400">Time</p>
            <p className="text-xl font-semibold text-slate-800 dark:text-white">{formatTime(totalTime)}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4">
          {!isActive ? (
            <button
              onClick={handleStart}
              className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-medium rounded-xl hover:from-teal-600 hover:to-emerald-600 transition-all"
            >
              <FiPlay /> {totalTime > 0 ? 'Resume' : 'Start'}
            </button>
          ) : (
            <button
              onClick={handlePause}
              className="flex items-center gap-2 px-8 py-3 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-xl hover:bg-slate-300 dark:hover:bg-slate-600 transition-all"
            >
              <FiPause /> Pause
            </button>
          )}
          
          {totalTime > 0 && (
            <button
              onClick={handleEnd}
              className="flex items-center gap-2 px-8 py-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 font-medium rounded-xl hover:bg-red-200 dark:hover:bg-red-900/50 transition-all"
            >
              <FiX /> End Session
            </button>
          )}
        </div>
      </div>
    </ModalBase>
  );
};

export default BreathingPatternModal;
