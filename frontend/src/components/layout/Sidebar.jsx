/**
 * Sidebar Navigation Component
 */

import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useMindfulness } from '../../context/MindfulnessContext';
import {
  FiHome,
  FiHeart,
  FiWind,
  FiBook,
  FiSmile,
  FiAward,
  FiSettings,
} from 'react-icons/fi';

const navItems = [
  { path: '/dashboard', icon: FiHome, label: 'Dashboard' },
  { path: '/meditate', icon: FiHeart, label: 'Meditate' },
  { path: '/breathe', icon: FiWind, label: 'Breathe' },
  { path: '/journal', icon: FiBook, label: 'Journal' },
  { path: '/mood-history', icon: FiSmile, label: 'Mood History' },
  { path: '/achievements', icon: FiAward, label: 'Achievements' },
];

const Sidebar = () => {
  const { isAdmin } = useAuth();
  const { streak, level, xp, xpForNextLevel } = useMindfulness();

  return (
    <aside className="hidden lg:flex flex-col fixed left-0 top-16 bottom-0 w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700">
      {/* User Stats */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-slate-500 dark:text-slate-400">Level {level}</span>
          <span className="text-sm font-medium text-teal-600 dark:text-teal-400">
            🔥 {streak} day streak
          </span>
        </div>
        <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(xp / xpForNextLevel) * 100}%` }}
            className="h-full bg-gradient-to-r from-teal-500 to-emerald-500"
          />
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          {xp} / {xpForNextLevel} XP
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-xl transition-all
              ${isActive
                ? 'bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
              }
            `}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}

        {isAdmin && (
          <NavLink
            to="/admin"
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-xl transition-all
              ${isActive
                ? 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
              }
            `}
          >
            <FiSettings className="w-5 h-5" />
            <span className="font-medium">Admin Panel</span>
          </NavLink>
        )}
      </nav>
    </aside>
  );
};

export default Sidebar;
