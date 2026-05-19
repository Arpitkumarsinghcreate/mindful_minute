/**
 * Achievements Page
 * 
 * Display user achievements and progress
 */

import React from 'react';
import { motion } from 'framer-motion';
import { useMindfulness } from '../context/MindfulnessContext';
import Card from '../components/ui/Card';
import { FiAward, FiLock, FiStar } from 'react-icons/fi';

const ALL_ACHIEVEMENTS = [
  {
    id: 'first_meditation',
    title: 'First Steps',
    description: 'Complete your first meditation session',
    icon: '🧘',
    xp: 50,
  },
  {
    id: 'streak_7',
    title: 'Week Warrior',
    description: 'Maintain a 7-day streak',
    icon: '🔥',
    xp: 100,
  },
  {
    id: 'streak_30',
    title: 'Monthly Master',
    description: 'Maintain a 30-day streak',
    icon: '🏆',
    xp: 500,
  },
  {
    id: 'mood_tracker',
    title: 'Mood Maven',
    description: 'Log your mood 10 times',
    icon: '😊',
    xp: 75,
  },
  {
    id: 'journal_writer',
    title: 'Reflective Writer',
    description: 'Write 5 journal entries',
    icon: '📝',
    xp: 75,
  },
  {
    id: 'breath_master',
    title: 'Breath Master',
    description: 'Complete 20 breathing sessions',
    icon: '💨',
    xp: 150,
  },
  {
    id: 'early_bird',
    title: 'Early Bird',
    description: 'Meditate before 7 AM',
    icon: '🌅',
    xp: 50,
  },
  {
    id: 'night_owl',
    title: 'Night Owl',
    description: 'Meditate after 10 PM',
    icon: '🦉',
    xp: 50,
  },
  {
    id: 'hour_total',
    title: 'Hour of Peace',
    description: 'Accumulate 1 hour of meditation',
    icon: '⏰',
    xp: 200,
  },
];

const AchievementsPage = () => {
  const { achievements, level, xp, xpForNextLevel, streak } = useMindfulness();

  const unlockedIds = achievements.map(a => a.id);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 },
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
          Achievements
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Track your mindfulness milestones
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="text-center">
          <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 flex items-center justify-center">
            <FiStar className="w-8 h-8 text-amber-500" />
          </div>
          <p className="text-3xl font-bold text-slate-800 dark:text-white">Level {level}</p>
          <div className="mt-2 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(xp / xpForNextLevel) * 100}%` }}
              className="h-full bg-gradient-to-r from-amber-500 to-orange-500"
            />
          </div>
          <p className="text-sm text-slate-500 mt-1">{xp} / {xpForNextLevel} XP</p>
        </Card>

        <Card className="text-center">
          <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br from-red-100 to-orange-100 dark:from-red-900/30 dark:to-orange-900/30 flex items-center justify-center">
            <span className="text-3xl">🔥</span>
          </div>
          <p className="text-3xl font-bold text-slate-800 dark:text-white">{streak}</p>
          <p className="text-slate-500">Day Streak</p>
        </Card>

        <Card className="text-center">
          <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/30 dark:to-emerald-900/30 flex items-center justify-center">
            <FiAward className="w-8 h-8 text-teal-500" />
          </div>
          <p className="text-3xl font-bold text-slate-800 dark:text-white">
            {achievements.length}/{ALL_ACHIEVEMENTS.length}
          </p>
          <p className="text-slate-500">Unlocked</p>
        </Card>
      </motion.div>

      {/* Achievement Grid */}
      <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ALL_ACHIEVEMENTS.map((achievement) => {
          const isUnlocked = unlockedIds.includes(achievement.id);
          
          return (
            <motion.div key={achievement.id} variants={itemVariants}>
              <Card className={`relative ${!isUnlocked ? 'opacity-60' : ''}`}>
                {!isUnlocked && (
                  <div className="absolute top-4 right-4">
                    <FiLock className="w-5 h-5 text-slate-400" />
                  </div>
                )}
                
                <div className="flex items-start gap-4">
                  <div className={`
                    w-14 h-14 rounded-2xl flex items-center justify-center text-2xl
                    ${isUnlocked 
                      ? 'bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30' 
                      : 'bg-slate-100 dark:bg-slate-700 grayscale'
                    }
                  `}>
                    {achievement.icon}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-800 dark:text-white">
                      {achievement.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {achievement.description}
                    </p>
                    <p className="text-sm font-medium text-teal-600 dark:text-teal-400 mt-1">
                      +{achievement.xp} XP
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
};

export default AchievementsPage;
