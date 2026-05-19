/**
 * Mood Selection Modal
 * 
 * Emoji-based mood picker with optional note
 * Fixed: Confirmation feedback, auto-close, instant dashboard update
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useModal, MODAL_TYPES } from '../../context/ModalContext';
import { useMindfulness } from '../../context/MindfulnessContext';
import ModalBase from './ModalBase';
import { FiCheckCircle } from 'react-icons/fi';

const MOODS = [
  { emoji: '😊', label: 'Happy', value: 'happy', color: 'bg-yellow-100 dark:bg-yellow-900/30' },
  { emoji: '😌', label: 'Calm', value: 'calm', color: 'bg-teal-100 dark:bg-teal-900/30' },
  { emoji: '😐', label: 'Neutral', value: 'neutral', color: 'bg-slate-100 dark:bg-slate-700' },
  { emoji: '😔', label: 'Sad', value: 'sad', color: 'bg-blue-100 dark:bg-blue-900/30' },
  { emoji: '😤', label: 'Stressed', value: 'stressed', color: 'bg-red-100 dark:bg-red-900/30' },
  { emoji: '😴', label: 'Tired', value: 'tired', color: 'bg-purple-100 dark:bg-purple-900/30' },
  { emoji: '🥰', label: 'Grateful', value: 'grateful', color: 'bg-pink-100 dark:bg-pink-900/30' },
  { emoji: '😰', label: 'Anxious', value: 'anxious', color: 'bg-orange-100 dark:bg-orange-900/30' },
];

const MoodSelectionModal = () => {
  const { activeModal, closeModal } = useModal();
  const { logMood, refreshData } = useMindfulness();
  
  const isOpen = activeModal?.type === MODAL_TYPES.MOOD_SELECTION;
  
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setSelectedMood(null);
      setNote('');
      setLoading(false);
      setSuccess(false);
      setError(null);
    }
  }, [isOpen]);

  const handleSubmit = async () => {
    if (!selectedMood) return;
    
    setLoading(true);
    setError(null);
    
    try {
      await logMood(selectedMood.value, note);
      
      // Refresh dashboard data
      await refreshData();
      
      setSuccess(true);
      
      // Auto-close after showing success
      setTimeout(() => {
        closeModal();
        setSelectedMood(null);
        setNote('');
        setSuccess(false);
      }, 1500);
    } catch (err) {
      // Handle error properly
      const errorMessage = err?.message 
        || err?.response?.data?.message 
        || 'Failed to log mood. Please try again.';
      setError(errorMessage);
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <ModalBase
      isOpen={isOpen}
      onClose={closeModal}
      title="How are you feeling?"
      size="md"
    >
      {/* Success Message */}
      {success && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-4 p-4 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl flex items-center gap-2"
        >
          <FiCheckCircle className="w-5 h-5" />
          <span className="font-medium">Mood logged successfully! ✨</span>
        </motion.div>
      )}

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg text-sm"
        >
          {error}
        </motion.div>
      )}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-4 gap-3 mb-6"
      >
        {MOODS.map((mood) => (
          <motion.button
            key={mood.value}
            variants={itemVariants}
            onClick={() => {
              if (!loading && !success) {
                setSelectedMood(mood);
                setError(null);
              }
            }}
            whileHover={{ scale: loading || success ? 1 : 1.1 }}
            whileTap={{ scale: loading || success ? 1 : 0.95 }}
            disabled={loading || success}
            className={`
              p-4 rounded-2xl flex flex-col items-center gap-2 transition-all
              ${mood.color}
              ${selectedMood?.value === mood.value 
                ? 'ring-2 ring-teal-500 ring-offset-2 dark:ring-offset-slate-800' 
                : 'hover:shadow-md'
              }
              ${loading || success ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            `}
          >
            <span className="text-3xl">{mood.emoji}</span>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
              {mood.label}
            </span>
          </motion.button>
        ))}
      </motion.div>

      {selectedMood && !success && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="space-y-4"
        >
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a note about how you're feeling... (optional)"
            disabled={loading}
            className="w-full p-4 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl resize-none h-24 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none disabled:opacity-50"
          />

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-medium rounded-xl hover:from-teal-600 hover:to-emerald-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                />
                Saving...
              </>
            ) : (
              `Log ${selectedMood.label} Mood`
            )}
          </button>
        </motion.div>
      )}
    </ModalBase>
  );
};

export default MoodSelectionModal;
