/**
 * Journal Page
 * 
 * View and manage journal entries
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { useAuth } from '../context/AuthContext';
import { useModal, MODAL_TYPES } from '../context/ModalContext';
import journalService from '../services/journalService';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { FiPlus, FiEdit2, FiCalendar, FiSearch } from 'react-icons/fi';

const JournalPage = () => {
  const { token } = useAuth();
  const { openModal } = useModal();
  const { refreshData } = useMindfulness();
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadEntries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const loadEntries = async () => {
    try {
      const data = await journalService.getEntries(token);
      setEntries(data.entries || []);
    } catch (err) {
      console.error('Failed to load entries:', err);
    } finally {
      setLoading(false);
    }
  };

  // Listen for refresh events from modal
  useEffect(() => {
    const handleRefresh = () => {
      loadEntries();
    };
    window.addEventListener('journal-refresh', handleRefresh);
    return () => window.removeEventListener('journal-refresh', handleRefresh);
  }, []);

  const filteredEntries = entries.filter(entry =>
    entry.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.content?.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner />
      </div>
    );
  }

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
            My Journal
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Reflect on your thoughts and feelings
          </p>
        </div>
        <Button
          icon={FiPlus}
          onClick={() => openModal(MODAL_TYPES.JOURNAL_ENTRY)}
        >
          New Entry
        </Button>
      </motion.div>

      {/* Search */}
      <motion.div variants={itemVariants} className="relative">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search entries..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
        />
      </motion.div>

      {/* Entries */}
      {filteredEntries.length === 0 ? (
        <motion.div variants={itemVariants}>
          <Card className="text-center py-12">
            <FiEdit2 className="w-12 h-12 mx-auto text-slate-300 dark:text-slate-600 mb-4" />
            <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-2">
              {searchTerm ? 'No entries found' : 'No journal entries yet'}
            </h3>
            <p className="text-slate-500 dark:text-slate-400 mb-4">
              {searchTerm ? 'Try a different search term' : 'Start writing to capture your thoughts'}
            </p>
            {!searchTerm && (
              <Button
                icon={FiPlus}
                onClick={() => openModal(MODAL_TYPES.JOURNAL_ENTRY)}
              >
                Write First Entry
              </Button>
            )}
          </Card>
        </motion.div>
      ) : (
        <motion.div variants={containerVariants} className="space-y-4">
          {filteredEntries.map((entry) => (
            <motion.div key={entry._id} variants={itemVariants}>
              <Card
                hover
                onClick={() => openModal(MODAL_TYPES.JOURNAL_ENTRY, { entry })}
                className="cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-slate-800 dark:text-white mb-1 truncate">
                      {entry.title || 'Untitled Entry'}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2">
                      {entry.content}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 flex-shrink-0">
                    <FiCalendar className="w-4 h-4" />
                    {format(new Date(entry.createdAt), 'MMM d, yyyy')}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
};

export default JournalPage;
