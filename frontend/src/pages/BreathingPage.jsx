/**
 * Breathing Exercises Page
 */

import React from 'react';
import { motion } from 'framer-motion';
import { useModal, MODAL_TYPES } from '../context/ModalContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { FiPlay, FiInfo } from 'react-icons/fi';

const breathingPatterns = [
  {
    id: 'box',
    name: 'Box Breathing',
    description: 'Equal counts for inhale, hold, exhale, hold. Great for focus and calm.',
    pattern: '4-4-4-4',
    benefits: ['Reduces stress', 'Improves focus', 'Calms the nervous system'],
    color: 'from-teal-400 to-emerald-500',
  },
  {
    id: 'relaxing',
    name: '4-7-8 Breathing',
    description: 'Powerful relaxation technique developed by Dr. Andrew Weil.',
    pattern: '4-7-8',
    benefits: ['Promotes sleep', 'Reduces anxiety', 'Manages cravings'],
    color: 'from-violet-400 to-purple-500',
  },
  {
    id: 'energizing',
    name: 'Energizing Breath',
    description: 'Quick, rhythmic breathing to boost energy and alertness.',
    pattern: '2-2',
    benefits: ['Increases energy', 'Improves alertness', 'Wakes up the mind'],
    color: 'from-amber-400 to-orange-500',
  },
];

const BreathingPage = () => {
  const { openModal } = useModal();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
          Breathing Exercises
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Calm your mind with guided breathing techniques
        </p>
      </motion.div>

      {/* Breathing Patterns */}
      <motion.div variants={containerVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {breathingPatterns.map((pattern) => (
          <motion.div key={pattern.id} variants={itemVariants}>
            <Card className="h-full flex flex-col">
              <div className={`h-40 rounded-xl bg-gradient-to-br ${pattern.color} mb-4 flex items-center justify-center relative overflow-hidden`}>
                {/* Animated breathing circle preview */}
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="w-20 h-20 rounded-full bg-white/30 backdrop-blur-sm"
                />
                <div className="absolute bottom-3 right-3 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium">
                  {pattern.pattern}
                </div>
              </div>

              <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-2">
                {pattern.name}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4 flex-grow">
                {pattern.description}
              </p>

              <div className="mb-4">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Benefits:
                </p>
                <ul className="space-y-1">
                  {pattern.benefits.map((benefit, i) => (
                    <li key={i} className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                icon={FiPlay}
                onClick={() => openModal(MODAL_TYPES.BREATHING_PATTERN, { pattern: pattern.id })}
                className="w-full"
              >
                Start Exercise
              </Button>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Tips Section */}
      <motion.div variants={itemVariants}>
        <Card className="bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-900/20 dark:to-emerald-900/20 border-teal-200 dark:border-teal-800">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-teal-100 dark:bg-teal-900/50 flex items-center justify-center flex-shrink-0">
              <FiInfo className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 dark:text-white mb-2">
                Tips for Effective Breathing
              </h3>
              <ul className="text-sm text-slate-600 dark:text-slate-400 space-y-1">
                <li>• Find a comfortable seated position</li>
                <li>• Breathe through your nose when possible</li>
                <li>• Focus on your breath, not on doing it "perfectly"</li>
                <li>• Start with shorter sessions and build up gradually</li>
              </ul>
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default BreathingPage;
