/**
 * Profile Settings Modal
 * 
 * User profile management and preferences
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useModal, MODAL_TYPES } from '../../context/ModalContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import ModalBase from './ModalBase';
import { FiUser, FiMail, FiMoon, FiSun, FiBell, FiSave } from 'react-icons/fi';

const ProfileSettingsModal = () => {
  const { activeModal, closeModal } = useModal();
  const { user, updateProfile } = useAuth();
  const { theme, toggleTheme } = useTheme();
  
  const isOpen = activeModal?.type === MODAL_TYPES.PROFILE_SETTINGS;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    notifications: true,
    reminderTime: '09:00',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && isOpen) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        notifications: user.preferences?.notifications ?? true,
        reminderTime: user.preferences?.reminderTime || '09:00',
      });
    }
  }, [user, isOpen]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await updateProfile({
        name: formData.name,
        preferences: {
          notifications: formData.notifications,
          reminderTime: formData.reminderTime,
        },
      });
      closeModal();
    } catch (err) {
      console.error('Failed to update profile:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModalBase
      isOpen={isOpen}
      onClose={closeModal}
      title="Profile Settings"
      size="md"
    >
      <div className="space-y-6">
        {/* Profile Info */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Profile Information
          </h3>
          
          <div className="relative">
            <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full name"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
            />
          </div>

          <div className="relative">
            <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="email"
              name="email"
              value={formData.email}
              disabled
              className="w-full pl-10 pr-4 py-3 bg-slate-100 dark:bg-slate-600 border border-slate-200 dark:border-slate-600 rounded-xl text-slate-500 cursor-not-allowed"
            />
          </div>
        </div>

        {/* Preferences */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Preferences
          </h3>

          {/* Theme Toggle */}
          <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700 rounded-xl">
            <div className="flex items-center gap-3">
              {theme === 'dark' ? (
                <FiMoon className="w-5 h-5 text-slate-600 dark:text-slate-300" />
              ) : (
                <FiSun className="w-5 h-5 text-slate-600 dark:text-slate-300" />
              )}
              <span className="text-slate-700 dark:text-slate-300">Dark Mode</span>
            </div>
            <button
              onClick={toggleTheme}
              className={`
                w-12 h-6 rounded-full transition-colors relative
                ${theme === 'dark' ? 'bg-teal-500' : 'bg-slate-300'}
              `}
            >
              <motion.div
                animate={{ x: theme === 'dark' ? 24 : 0 }}
                className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow"
              />
            </button>
          </div>

          {/* Notifications */}
          <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700 rounded-xl">
            <div className="flex items-center gap-3">
              <FiBell className="w-5 h-5 text-slate-600 dark:text-slate-300" />
              <span className="text-slate-700 dark:text-slate-300">Daily Reminders</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                name="notifications"
                checked={formData.notifications}
                onChange={handleChange}
                className="sr-only peer"
              />
              <div className="w-12 h-6 bg-slate-300 peer-checked:bg-teal-500 rounded-full peer-focus:ring-2 peer-focus:ring-teal-500 transition-colors">
                <motion.div
                  animate={{ x: formData.notifications ? 24 : 0 }}
                  className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow"
                />
              </div>
            </label>
          </div>

          {/* Reminder Time */}
          {formData.notifications && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="p-4 bg-slate-50 dark:bg-slate-700 rounded-xl"
            >
              <label className="block text-sm text-slate-600 dark:text-slate-400 mb-2">
                Reminder Time
              </label>
              <input
                type="time"
                name="reminderTime"
                value={formData.reminderTime}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-white dark:bg-slate-600 border border-slate-200 dark:border-slate-500 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </motion.div>
          )}
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-medium rounded-xl hover:from-teal-600 hover:to-emerald-600 transition-all disabled:opacity-50"
        >
          <FiSave /> {loading ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </ModalBase>
  );
};

export default ProfileSettingsModal;
