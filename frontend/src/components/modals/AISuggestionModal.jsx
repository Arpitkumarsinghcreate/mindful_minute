/**
 * AI Suggestion Modal
 * 
 * Displays AI-powered mindfulness suggestions based on mood/stress
 * Fixed: Loading states, typing animation, expandable explanation
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useModal, MODAL_TYPES } from '../../context/ModalContext';
import { useAuth } from '../../context/AuthContext';
import { useMindfulness } from '../../context/MindfulnessContext';
import ModalBase from './ModalBase';
import aiService from '../../services/aiService';
import { FiRefreshCw, FiHeart, FiSun, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { RiRobot2Line } from 'react-icons/ri';

const AISuggestionModal = () => {
  const { activeModal, closeModal } = useModal();
  const { token } = useAuth();
  const { currentMood } = useMindfulness();
  
  const isOpen = activeModal?.type === MODAL_TYPES.AI_SUGGESTION;
  const suggestionType = activeModal?.data?.type || 'meditation';

  const [suggestion, setSuggestion] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const fetchSuggestion = async () => {
    setLoading(true);
    setError(null);
    setSuggestion(null);
    setDisplayedText('');
    setIsTyping(false);
    setShowExplanation(false);
    
    try {
      // Add artificial delay for better UX
      await new Promise(resolve => setTimeout(resolve, 800));
      
      let result;
      switch (suggestionType) {
        case 'affirmation':
          result = await aiService.getAffirmation(token, currentMood?.value);
          break;
        case 'meditation':
          result = await aiService.getMeditationSuggestion(token, currentMood?.value);
          break;
        case 'stress':
          result = await aiService.getStressRelief(token, activeModal?.data?.stressLevel);
          break;
        default:
          result = await aiService.getMeditationSuggestion(token, currentMood?.value);
      }
      
      setSuggestion(result);
      
      // Type out the content
      const content = result.content || result.message || '';
      setIsTyping(true);
      let index = 0;
      const typingInterval = setInterval(() => {
        if (index < content.length) {
          setDisplayedText(content.substring(0, index + 1));
          index++;
        } else {
          clearInterval(typingInterval);
          setIsTyping(false);
        }
      }, 20); // 20ms per character for smooth typing
      
    } catch (err) {
      setError('Failed to get suggestion. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchSuggestion();
    } else {
      // Reset when modal closes
      setSuggestion(null);
      setDisplayedText('');
      setIsTyping(false);
      setShowExplanation(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const getIcon = () => {
    switch (suggestionType) {
      case 'affirmation':
        return <FiHeart className="w-8 h-8" />;
      case 'stress':
        return <FiSun className="w-8 h-8" />;
      default:
        return <RiRobot2Line className="w-8 h-8" />;
    }
  };

  const getTitle = () => {
    switch (suggestionType) {
      case 'affirmation':
        return 'Daily Affirmation';
      case 'stress':
        return 'Stress Relief';
      default:
        return 'AI Meditation Suggestion';
    }
  };

  const getExplanation = () => {
    if (suggestionType === 'meditation' && currentMood) {
      return `This meditation is personalized based on your current mood (${currentMood.mood}). Different moods benefit from different meditation techniques.`;
    }
    if (suggestionType === 'affirmation') {
      return 'Affirmations help reframe your mindset and reinforce positive beliefs about yourself. Repeat this throughout the day for maximum benefit.';
    }
    if (suggestionType === 'stress') {
      return 'These techniques are specifically chosen to help reduce stress and promote relaxation. Practice regularly for best results.';
    }
    return 'This suggestion is tailored to help you achieve your mindfulness goals based on your current state.';
  };

  return (
    <ModalBase
      isOpen={isOpen}
      onClose={closeModal}
      title={getTitle()}
      size="md"
    >
      <div className="text-center">
        {/* Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-violet-500/30"
        >
          {getIcon()}
        </motion.div>

        {/* Content */}
        {loading ? (
          <div className="py-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-8 h-8 mx-auto border-2 border-teal-500 border-t-transparent rounded-full"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-4 text-slate-500 dark:text-slate-400"
            >
              Generating personalized suggestion...
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="mt-2 text-xs text-slate-400 dark:text-slate-500"
            >
              Analyzing your mood and preferences
            </motion.p>
          </div>
        ) : error ? (
          <div className="py-8">
            <p className="text-red-500 mb-4">{error}</p>
            <button
              onClick={fetchSuggestion}
              className="text-teal-600 dark:text-teal-400 hover:underline"
            >
              Try again
            </button>
          </div>
        ) : suggestion && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {suggestion.title && (
              <h3 className="text-xl font-semibold text-slate-800 dark:text-white">
                {suggestion.title}
              </h3>
            )}
            
            <div className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed min-h-[60px]">
              {isTyping ? (
                <span>{displayedText}<motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.8, repeat: Infinity }}>|</motion.span></span>
              ) : (
                <p>{suggestion.content || suggestion.message || displayedText}</p>
              )}
            </div>

            {suggestion.duration && (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Suggested duration: {suggestion.duration} minutes
              </p>
            )}

            {suggestion.tips && (
              <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-700 rounded-xl text-left">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Tips:
                </p>
                <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
                  {suggestion.tips.map((tip, i) => (
                    <li key={i}>• {tip}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Why this suggestion? */}
            <button
              onClick={() => setShowExplanation(!showExplanation)}
              className="w-full mt-4 flex items-center justify-center gap-2 text-sm text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300"
            >
              Why this suggestion?
              {showExplanation ? <FiChevronUp /> : <FiChevronDown />}
            </button>
            
            <AnimatePresence>
              {showExplanation && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-3 bg-teal-50 dark:bg-teal-900/20 rounded-lg text-sm text-slate-600 dark:text-slate-400 text-left">
                    {getExplanation()}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Actions */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={fetchSuggestion}
            disabled={loading}
            className="flex items-center justify-center gap-2 px-4 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium rounded-xl hover:bg-slate-200 dark:hover:bg-slate-600 transition-all disabled:opacity-50"
          >
            <FiRefreshCw className={loading ? 'animate-spin' : ''} />
            New Suggestion
          </button>
          
          <button
            onClick={closeModal}
            className="flex-1 py-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-medium rounded-xl hover:from-teal-600 hover:to-emerald-600 transition-all"
          >
            Got it!
          </button>
        </div>
      </div>
    </ModalBase>
  );
};

export default AISuggestionModal;
