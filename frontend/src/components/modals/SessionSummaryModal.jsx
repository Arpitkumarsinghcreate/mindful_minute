/**
 * Session Summary Modal
 * 
 * Shows summary after completing a session
 */

import React from 'react';
import { motion } from 'framer-motion';
import { useModal, MODAL_TYPES } from '../../context/ModalContext';
import ModalBase from './ModalBase';
import { FiClock, FiAward, FiTrendingUp } from 'react-icons/fi';

const SessionSummaryModal = () => {
  const { activeModal, closeModal } = useModal();
  
  const isOpen = activeModal?.type === MODAL_TYPES.SESSION_SUMMARY;
  const data = activeModal?.data || {};

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <ModalBase
      isOpen={isOpen}
      onClose={closeModal}
      title="Session Complete! 🎉"
      size="sm"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-6"
      >
        {/* Duration */}
        <div className="flex items-center justify-center gap-4 p-4 bg-teal-50 dark:bg-teal-900/20 rounded-xl">
          <FiClock className="w-6 h-6 text-teal-600 dark:text-teal-400" />
          <div>
            <p className="text-2xl font-bold text-slate-800 dark:text-white">
              {formatTime(data.duration || 0)}
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">Total Time</p>
          </div>
        </div>

        {/* Cycles (for breathing) */}
        {data.cycles !== undefined && (
          <div className="flex items-center justify-center gap-4 p-4 bg-violet-50 dark:bg-violet-900/20 rounded-xl">
            <FiTrendingUp className="w-6 h-6 text-violet-600 dark:text-violet-400" />
            <div>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">
                {data.cycles}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Breathing Cycles</p>
            </div>
          </div>
        )}

        {/* XP Earned */}
        {data.xpEarned > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="flex items-center justify-center gap-4 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl"
          >
            <FiAward className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            <div>
              <p className="text-2xl font-bold text-slate-800 dark:text-white">
                +{data.xpEarned} XP
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Experience Gained</p>
            </div>
          </motion.div>
        )}

        <button
          onClick={closeModal}
          className="w-full py-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-medium rounded-xl hover:from-teal-600 hover:to-emerald-600 transition-all"
        >
          Continue
        </button>
      </motion.div>
    </ModalBase>
  );
};

export default SessionSummaryModal;
