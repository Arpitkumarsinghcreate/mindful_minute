/**
 * Landing Page
 * 
 * Beautiful hero section with CTA for authentication
 */

import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useModal, MODAL_TYPES } from '../context/ModalContext';
import { useTheme } from '../context/ThemeContext';
import { GiLotus, GiMeditation, GiHealing } from 'react-icons/gi';
import { FiWind, FiBook, FiAward, FiSun, FiMoon } from 'react-icons/fi';

const features = [
  { icon: GiMeditation, title: 'Guided Meditation', desc: 'Find peace with curated sessions' },
  { icon: FiWind, title: 'Breathing Exercises', desc: 'Calm your mind with breathing techniques' },
  { icon: FiBook, title: 'Journaling', desc: 'Reflect and grow with daily entries' },
  { icon: GiHealing, title: 'Mood Tracking', desc: 'Understand your emotional patterns' },
  { icon: FiAward, title: 'Achievements', desc: 'Stay motivated with gamification' },
];

const LandingPage = () => {
  const { isAuthenticated } = useAuth();
  const { openModal } = useModal();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-emerald-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 overflow-hidden">
      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="fixed top-6 right-6 z-50 p-3 rounded-full bg-white dark:bg-slate-800 shadow-lg hover:shadow-xl transition-all"
      >
        {theme === 'dark' ? (
          <FiSun className="w-5 h-5 text-amber-500" />
        ) : (
          <FiMoon className="w-5 h-5 text-slate-600" />
        )}
      </button>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-teal-300/20 dark:bg-teal-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-300/20 dark:bg-emerald-500/10 rounded-full blur-3xl" />

      {/* Hero Section */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Logo */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center mb-8"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="relative"
            >
              <GiLotus className="w-24 h-24 text-teal-500" />
              <div className="absolute inset-0 w-24 h-24 bg-teal-500/20 rounded-full blur-xl" />
            </motion.div>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            <span className="text-slate-800 dark:text-white">Find Your </span>
            <span className="gradient-text">Inner Peace</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10"
          >
            Transform your daily routine with guided meditation, breathing exercises, 
            and mindful journaling. Start your wellness journey today.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => openModal(MODAL_TYPES.AUTH, { tab: 'signup' })}
              className="px-8 py-4 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold rounded-2xl shadow-lg shadow-teal-500/30 hover:shadow-xl hover:shadow-teal-500/40 transition-all"
            >
              Start Free Today
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => openModal(MODAL_TYPES.AUTH, { tab: 'login' })}
              className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all border border-slate-200 dark:border-slate-700"
            >
              Sign In
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mt-32 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-slate-200/50 dark:border-slate-700/50 text-center"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-teal-100 to-emerald-100 dark:from-teal-900/30 dark:to-emerald-900/30 flex items-center justify-center">
                <feature.icon className="w-7 h-7 text-teal-600 dark:text-teal-400" />
              </div>
              <h3 className="font-semibold text-slate-800 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-20 flex flex-wrap justify-center gap-12"
        >
          {[
            { value: '10K+', label: 'Active Users' },
            { value: '500+', label: 'Meditation Sessions' },
            { value: '4.9', label: 'App Rating' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl font-bold gradient-text">{stat.value}</p>
              <p className="text-slate-600 dark:text-slate-400">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-8">
        <p className="text-center text-slate-500 dark:text-slate-400">
          © 2026 Mindful Minute. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;
