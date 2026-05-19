/**
 * Meditation Page
 * 
 * Browse and start meditation sessions
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { FiPlay, FiClock, FiHeart } from 'react-icons/fi';

const meditations = [
  {
    id: 1,
    title: 'Morning Calm',
    duration: 5,
    category: 'Beginners',
    description: 'Start your day with clarity and peace',
    color: 'from-amber-400 to-orange-500',
  },
  {
    id: 2,
    title: 'Stress Relief',
    duration: 10,
    category: 'Stress',
    description: 'Release tension and find tranquility',
    color: 'from-teal-400 to-emerald-500',
  },
  {
    id: 3,
    title: 'Deep Focus',
    duration: 15,
    category: 'Focus',
    description: 'Enhance concentration and mental clarity',
    color: 'from-violet-400 to-purple-500',
  },
  {
    id: 4,
    title: 'Sleep Well',
    duration: 20,
    category: 'Sleep',
    description: 'Drift into peaceful, restful sleep',
    color: 'from-indigo-400 to-blue-500',
  },
  {
    id: 5,
    title: 'Gratitude Practice',
    duration: 10,
    category: 'Gratitude',
    description: 'Cultivate appreciation and joy',
    color: 'from-pink-400 to-rose-500',
  },
  {
    id: 6,
    title: 'Body Scan',
    duration: 15,
    category: 'Relaxation',
    description: 'Release physical tension mindfully',
    color: 'from-cyan-400 to-teal-500',
  },
];

const categories = ['All', 'Beginners', 'Stress', 'Focus', 'Sleep', 'Gratitude', 'Relaxation'];

const MeditationPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  // eslint-disable-next-line no-unused-vars
const [activeSession, setActiveSession] = useState(null);

  const filteredMeditations = selectedCategory === 'All'
    ? meditations
    : meditations.filter(m => m.category === selectedCategory);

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
          Guided Meditation
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Choose a session and find your inner peace
        </p>
      </motion.div>

      {/* Category Filter */}
      <motion.div variants={itemVariants} className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`
              px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all
              ${selectedCategory === category
                ? 'bg-teal-500 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }
            `}
          >
            {category}
          </button>
        ))}
      </motion.div>

      {/* Meditation Grid */}
      <motion.div
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredMeditations.map((meditation) => (
          <motion.div key={meditation.id} variants={itemVariants}>
            <Card hover className="h-full">
              <div className={`h-32 rounded-xl bg-gradient-to-br ${meditation.color} mb-4 flex items-center justify-center`}>
                <FiHeart className="w-12 h-12 text-white/80" />
              </div>
              
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded-full text-xs font-medium text-slate-600 dark:text-slate-400">
                  {meditation.category}
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                  <FiClock className="w-3 h-3" />
                  {meditation.duration} min
                </span>
              </div>

              <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-1">
                {meditation.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                {meditation.description}
              </p>

              <Button
                icon={FiPlay}
                onClick={() => setActiveSession(meditation)}
                className="w-full"
              >
                Start Session
              </Button>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default MeditationPage;
