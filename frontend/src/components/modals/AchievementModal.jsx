/**
 * Achievement Unlocked Modal
 * 
 * Celebratory modal for new achievements with confetti effect
 */

import React from 'react';
import { motion } from 'framer-motion';
import { useModal, MODAL_TYPES } from '../../context/ModalContext';
import ModalBase from './ModalBase';
import { FiAward, FiStar } from 'react-icons/fi';

const AchievementModal = () => {
  const { activeModal, closeModal } = useModal();
  
  const isOpen = activeModal?.type === MODAL_TYPES.ACHIEVEMENT;
  const achievement = activeModal?.data;

  const confettiColors = ['#14b8a6', '#f59e0b', '#ec4899', '#8b5cf6', '#10b981'];

  return (
    <ModalBase
      isOpen={isOpen}
      onClose={closeModal}
      showCloseButton={false}
      size="sm"
    >
      <div className="text-center py-6 relative overflow-hidden">
        {/* Confetti */}
        {isOpen && [...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              y: -20, 
              x: Math.random() * 300 - 150,
              rotate: 0,
              opacity: 1,
            }}
            animate={{ 
              y: 400, 
              rotate: Math.random() * 360,
              opacity: 0,
            }}
            transition={{ 
              duration: 2 + Math.random(),
              delay: Math.random() * 0.5,
            }}
            className="absolute top-0 w-3 h-3 rounded-sm"
            style={{ 
              backgroundColor: confettiColors[i % confettiColors.length],
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}

        {/* Badge */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', damping: 10, stiffness: 100 }}
          className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/30"
        >
          <FiAward className="w-12 h-12 text-white" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-center gap-1 mb-2">
            <FiStar className="w-4 h-4 text-amber-500" />
            <span className="text-sm font-medium text-amber-500 uppercase tracking-wider">
              Achievement Unlocked
            </span>
            <FiStar className="w-4 h-4 text-amber-500" />
          </div>

          <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
            {achievement?.title || 'New Achievement!'}
          </h3>
          
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            {achievement?.description || 'You\'ve unlocked a new achievement!'}
          </p>

          {achievement?.xp && (
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-100 dark:bg-teal-900/30 rounded-full mb-6">
              <span className="text-teal-600 dark:text-teal-400 font-semibold">
                +{achievement.xp} XP
              </span>
            </div>
          )}

          <button
            onClick={closeModal}
            className="w-full py-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-medium rounded-xl hover:from-teal-600 hover:to-emerald-600 transition-all"
          >
            Awesome!
          </button>
        </motion.div>
      </div>
    </ModalBase>
  );
};

export default AchievementModal;
