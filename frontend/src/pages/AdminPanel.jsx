/**
 * Admin Panel
 * 
 * Manage meditation content and view analytics
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { FiUsers, FiActivity, FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('content');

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

  // Mock data
  const stats = [
    { label: 'Total Users', value: '1,234', icon: FiUsers, color: 'from-teal-400 to-emerald-500' },
    { label: 'Active Today', value: '156', icon: FiActivity, color: 'from-violet-400 to-purple-500' },
  ];

  const meditations = [
    { id: 1, title: 'Morning Calm', duration: 5, category: 'Beginners' },
    { id: 2, title: 'Stress Relief', duration: 10, category: 'Stress' },
    { id: 3, title: 'Deep Focus', duration: 15, category: 'Focus' },
  ];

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
          Admin Panel
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Manage content and view analytics
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-7 h-7 text-white" />
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-800 dark:text-white">{stat.value}</p>
                <p className="text-slate-500 dark:text-slate-400">{stat.label}</p>
              </div>
            </div>
          </Card>
        ))}
      </motion.div>

      {/* Tabs */}
      <motion.div variants={itemVariants} className="flex gap-2 border-b border-slate-200 dark:border-slate-700">
        {['content', 'users'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`
              px-4 py-2 font-medium capitalize transition-all border-b-2 -mb-px
              ${activeTab === tab
                ? 'text-teal-600 dark:text-teal-400 border-teal-500'
                : 'text-slate-500 border-transparent hover:text-slate-700 dark:hover:text-slate-300'
              }
            `}
          >
            {tab}
          </button>
        ))}
      </motion.div>

      {/* Content Management */}
      {activeTab === 'content' && (
        <motion.div variants={itemVariants} className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-slate-800 dark:text-white">
              Meditation Content
            </h2>
            <Button icon={FiPlus} size="sm">
              Add New
            </Button>
          </div>

          <Card padding="none">
            <table className="w-full">
              <thead className="bg-slate-50 dark:bg-slate-700/50">
                <tr>
                  <th className="text-left px-6 py-3 text-sm font-medium text-slate-500 dark:text-slate-400">Title</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-slate-500 dark:text-slate-400">Duration</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-slate-500 dark:text-slate-400">Category</th>
                  <th className="text-right px-6 py-3 text-sm font-medium text-slate-500 dark:text-slate-400">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {meditations.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30">
                    <td className="px-6 py-4 text-slate-800 dark:text-white">{item.title}</td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{item.duration} min</td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{item.category}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg mr-2">
                        <FiEdit2 className="w-4 h-4 text-slate-500" />
                      </button>
                      <button className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg">
                        <FiTrash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </motion.div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <motion.div variants={itemVariants}>
          <Card className="text-center py-12">
            <FiUsers className="w-12 h-12 mx-auto text-slate-300 dark:text-slate-600 mb-4" />
            <p className="text-slate-500 dark:text-slate-400">
              User management coming soon
            </p>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
};

export default AdminPanel;
