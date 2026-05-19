/**
 * Dashboard Page
 * 
 * User's main dashboard with daily summary and quick actions
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useMindfulness } from '../context/MindfulnessContext';
import { useModal, MODAL_TYPES } from '../context/ModalContext';
import Card from '../components/ui/Card';
import {
  FiHeart,
  FiWind,
  FiBook,
  FiSmile,
  FiTrendingUp,
  FiClock,
  FiStar,
} from 'react-icons/fi';
import { RiRobot2Line } from 'react-icons/ri';

const Dashboard = () => {
  const { user } = useAuth();
  const { dailyStats, streak, currentMood, moodHistory } = useMindfulness();
  const { openModal } = useModal();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const quickActions = [
    {
      icon: FiHeart,
      label: 'Meditate',
      path: '/meditate',
      color: 'from-rose-400 to-pink-500',
    },
    {
      icon: FiWind,
      label: 'Breathe',
      path: '/breathe',
      color: 'from-cyan-400 to-teal-500',
    },
    {
      icon: FiBook,
      label: 'Journal',
      action: () => openModal(MODAL_TYPES.JOURNAL_ENTRY),
      color: 'from-amber-400 to-orange-500',
    },
    {
      icon: FiSmile,
      label: 'Log Mood',
      action: () => openModal(MODAL_TYPES.MOOD_SELECTION),
      color: 'from-violet-400 to-purple-500',
    },
  ];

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
          {getGreeting()}, {user?.name?.split(' ')[0]}! 👋
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          {currentMood
            ? `You're feeling ${currentMood.mood} today`
            : 'How are you feeling today?'}
        </p>
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants}>
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            action.path ? (
              <Link key={action.label} to={action.path}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-6 rounded-2xl bg-gradient-to-br ${action.color} text-white text-center shadow-lg`}
                >
                  <action.icon className="w-8 h-8 mx-auto mb-2" />
                  <span className="font-medium">{action.label}</span>
                </motion.div>
              </Link>
            ) : (
              <motion.button
                key={action.label}
                onClick={action.action}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`p-6 rounded-2xl bg-gradient-to-br ${action.color} text-white text-center shadow-lg w-full`}
              >
                <action.icon className="w-8 h-8 mx-auto mb-2" />
                <span className="font-medium">{action.label}</span>
              </motion.button>
            )
          ))}
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Streak Card */}
        <Card className="relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-500/10 to-amber-500/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-100 to-amber-100 dark:from-orange-900/30 dark:to-amber-900/30 flex items-center justify-center">
              <span className="text-2xl">🔥</span>
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-800 dark:text-white">{streak}</p>
              <p className="text-slate-500 dark:text-slate-400">Day Streak</p>
            </div>
          </div>
        </Card>

        {/* Today's Progress */}
        <Card>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/30 dark:to-emerald-900/30 flex items-center justify-center">
              <FiClock className="w-6 h-6 text-teal-600 dark:text-teal-400" />
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-800 dark:text-white">
                {dailyStats.meditationMinutes}
              </p>
              <p className="text-slate-500 dark:text-slate-400">Minutes Today</p>
            </div>
          </div>
        </Card>

        {/* Sessions */}
        <Card>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900/30 dark:to-purple-900/30 flex items-center justify-center">
              <FiStar className="w-6 h-6 text-violet-600 dark:text-violet-400" />
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-800 dark:text-white">
                {dailyStats.breathingSessions}
              </p>
              <p className="text-slate-500 dark:text-slate-400">Sessions Today</p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* AI Suggestion Card */}
      <motion.div variants={itemVariants}>
        <Card
          hover
          onClick={() => openModal(MODAL_TYPES.AI_SUGGESTION, { type: 'meditation' })}
          className="cursor-pointer"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white">
              <RiRobot2Line className="w-7 h-7" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-slate-800 dark:text-white">
                AI Mindfulness Assistant
              </h3>
              <p className="text-slate-500 dark:text-slate-400">
                Get personalized meditation suggestions based on your mood
              </p>
            </div>
            <FiTrendingUp className="w-5 h-5 text-slate-400" />
          </div>
        </Card>
      </motion.div>

      {/* Recent Mood History */}
      {moodHistory.length > 0 && (
        <motion.div variants={itemVariants}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
              Recent Moods
            </h2>
            <Link to="/mood-history" className="text-teal-600 dark:text-teal-400 text-sm hover:underline">
              View All
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {moodHistory.slice(0, 7).map((mood, index) => (
              <motion.div
                key={mood._id || index}
                whileHover={{ scale: 1.1 }}
                className="flex-shrink-0 w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200/50 dark:border-slate-700/50 flex items-center justify-center text-2xl"
              >
                {mood.mood === 'happy' && '😊'}
                {mood.mood === 'calm' && '😌'}
                {mood.mood === 'neutral' && '😐'}
                {mood.mood === 'sad' && '😔'}
                {mood.mood === 'stressed' && '😤'}
                {mood.mood === 'tired' && '😴'}
                {mood.mood === 'grateful' && '🥰'}
                {mood.mood === 'anxious' && '😰'}
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Dashboard;
