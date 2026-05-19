/**
 * Mood History Page
 * 
 * Visualize mood patterns over time
 */

import React from 'react';
import { motion } from 'framer-motion';
import { format, subDays } from 'date-fns';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useMindfulness } from '../context/MindfulnessContext';
import { useModal, MODAL_TYPES } from '../context/ModalContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { FiPlus, FiTrendingUp } from 'react-icons/fi';

const MOOD_VALUES = {
  happy: 5,
  grateful: 5,
  calm: 4,
  neutral: 3,
  tired: 2,
  sad: 2,
  anxious: 1,
  stressed: 1,
};

const MOOD_EMOJIS = {
  happy: '😊',
  calm: '😌',
  neutral: '😐',
  sad: '😔',
  stressed: '😤',
  tired: '😴',
  grateful: '🥰',
  anxious: '😰',
};

const MoodHistoryPage = () => {
  const { moodHistory } = useMindfulness();
  const { openModal } = useModal();

  // Process mood data for chart
  const chartData = React.useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = subDays(new Date(), 6 - i);
      const dateStr = format(date, 'yyyy-MM-dd');
      const mood = moodHistory.find(m => 
        format(new Date(m.createdAt), 'yyyy-MM-dd') === dateStr
      );
      
      return {
        date: format(date, 'EEE'),
        value: mood ? MOOD_VALUES[mood.mood] : null,
        mood: mood?.mood,
      };
    });
    return last7Days;
  }, [moodHistory]);

  // Calculate mood distribution
  const moodDistribution = React.useMemo(() => {
    const distribution = {};
    moodHistory.forEach(m => {
      distribution[m.mood] = (distribution[m.mood] || 0) + 1;
    });
    return Object.entries(distribution)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  }, [moodHistory]);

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
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
            Mood History
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Track your emotional patterns over time
          </p>
        </div>
        <Button
          icon={FiPlus}
          onClick={() => openModal(MODAL_TYPES.MOOD_SELECTION)}
        >
          Log Mood
        </Button>
      </motion.div>

      {/* Chart */}
      <motion.div variants={itemVariants}>
        <Card>
          <h3 className="font-semibold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
            <FiTrendingUp className="w-5 h-5 text-teal-500" />
            Last 7 Days
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <XAxis 
                  dataKey="date" 
                  stroke="#94a3b8"
                  fontSize={12}
                />
                <YAxis 
                  domain={[0, 5]}
                  ticks={[1, 2, 3, 4, 5]}
                  stroke="#94a3b8"
                  fontSize={12}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload?.[0]?.payload?.mood) {
                      return (
                        <div className="bg-white dark:bg-slate-800 px-3 py-2 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700">
                          <p className="text-2xl">{MOOD_EMOJIS[payload[0].payload.mood]}</p>
                          <p className="text-sm text-slate-600 dark:text-slate-400 capitalize">
                            {payload[0].payload.mood}
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#14b8a6"
                  strokeWidth={3}
                  dot={{ fill: '#14b8a6', strokeWidth: 2, r: 6 }}
                  connectNulls
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </motion.div>

      {/* Mood Distribution */}
      <motion.div variants={itemVariants}>
        <Card>
          <h3 className="font-semibold text-slate-800 dark:text-white mb-4">
            Most Frequent Moods
          </h3>
          <div className="space-y-3">
            {moodDistribution.map(([mood, count]) => (
              <div key={mood} className="flex items-center gap-3">
                <span className="text-2xl">{MOOD_EMOJIS[mood]}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300 capitalize">
                      {mood}
                    </span>
                    <span className="text-sm text-slate-500">{count} times</span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(count / moodHistory.length) * 100}%` }}
                      className="h-full bg-gradient-to-r from-teal-500 to-emerald-500"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Recent Entries */}
      <motion.div variants={itemVariants}>
        <h3 className="font-semibold text-slate-800 dark:text-white mb-4">
          Recent Entries
        </h3>
        <div className="space-y-3">
          {moodHistory.slice(0, 10).map((entry, index) => (
            <Card key={entry._id || index} padding="sm">
              <div className="flex items-center gap-4">
                <span className="text-3xl">{MOOD_EMOJIS[entry.mood]}</span>
                <div className="flex-1">
                  <p className="font-medium text-slate-800 dark:text-white capitalize">
                    {entry.mood}
                  </p>
                  {entry.note && (
                    <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-1">
                      {entry.note}
                    </p>
                  )}
                </div>
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  {format(new Date(entry.createdAt), 'MMM d, h:mm a')}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MoodHistoryPage;
