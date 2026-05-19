/**
 * Journal Entry Modal
 * 
 * Create/edit journal entries with prompts
 * Fixed: Validation, states, auto-refresh, auto-close
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useModal, MODAL_TYPES } from '../../context/ModalContext';
import { useAuth } from '../../context/AuthContext';
import { useMindfulness } from '../../context/MindfulnessContext';
import ModalBase from './ModalBase';
import journalService from '../../services/journalService';
import { FiEdit3, FiSave, FiTrash2, FiCheckCircle } from 'react-icons/fi';

const PROMPTS = [
  "What are you grateful for today?",
  "What's one thing you'd like to let go of?",
  "Describe a moment that brought you peace today.",
  "What intention do you want to set for tomorrow?",
  "How did you practice self-care today?",
];

const JournalEntryModal = () => {
  const { activeModal, closeModal } = useModal();
  const { token } = useAuth();
  const { refreshData } = useMindfulness();
  
  const isOpen = activeModal?.type === MODAL_TYPES.JOURNAL_ENTRY;
  const existingEntry = activeModal?.data?.entry;
  const isEditing = !!existingEntry;

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [prompt, setPrompt] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (existingEntry) {
        setTitle(existingEntry.title || '');
        setContent(existingEntry.content || '');
      } else {
        setTitle('');
        setContent('');
        setPrompt(PROMPTS[Math.floor(Math.random() * PROMPTS.length)]);
      }
      setError(null);
      setSuccess(false);
    }
  }, [isOpen, existingEntry]);

  const handleSave = async () => {
    if (!content.trim()) {
      setError('Please enter some content for your journal entry.');
      return;
    }
    
    setLoading(true);
    setError(null);
    setSuccess(false);
    
    try {
      if (isEditing) {
        await journalService.updateEntry(token, existingEntry._id, { title, content });
      } else {
        await journalService.createEntry(token, { title, content });
        // Update daily stats
        refreshData();
      }
      
      setSuccess(true);
      
      // Trigger refresh event
      window.dispatchEvent(new CustomEvent('journal-refresh'));
      
      // Close modal after short delay to show success
      setTimeout(() => {
        closeModal();
        refreshData(); // Refresh dashboard stats
      }, 800);
    } catch (err) {
      setError(err.message || 'Failed to save journal entry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!existingEntry) return;
    
    if (!window.confirm('Are you sure you want to delete this entry?')) {
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      await journalService.deleteEntry(token, existingEntry._id);
      window.dispatchEvent(new CustomEvent('journal-refresh'));
      refreshData();
      closeModal();
    } catch (err) {
      setError(err.message || 'Failed to delete journal entry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModalBase
      isOpen={isOpen}
      onClose={closeModal}
      title={isEditing ? 'Edit Journal Entry' : 'New Journal Entry'}
      size="lg"
    >
      <div className="space-y-4">
        {/* Success Message */}
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg flex items-center gap-2"
          >
            <FiCheckCircle />
            <span>Entry saved successfully!</span>
          </motion.div>
        )}

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg text-sm"
          >
            {error}
          </motion.div>
        )}

        {/* Prompt suggestion */}
        {!isEditing && prompt && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-teal-50 dark:bg-teal-900/20 rounded-xl border border-teal-200 dark:border-teal-800"
          >
            <p className="text-sm text-teal-700 dark:text-teal-300 flex items-center gap-2">
              <FiEdit3 className="flex-shrink-0" />
              <span className="italic">"{prompt}"</span>
            </p>
          </motion.div>
        )}

        {/* Title */}
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Entry title (optional)"
          disabled={loading || success}
          className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none disabled:opacity-50"
        />

        {/* Content */}
        <textarea
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            setError(null);
          }}
          placeholder="Write your thoughts..."
          disabled={loading || success}
          className="w-full p-4 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl resize-none h-64 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none disabled:opacity-50"
        />

        {!content.trim() && (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            * Content is required
          </p>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          {isEditing && (
            <button
              onClick={handleDelete}
              disabled={loading || success}
              className="flex items-center gap-2 px-4 py-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 font-medium rounded-xl hover:bg-red-200 dark:hover:bg-red-900/50 transition-all disabled:opacity-50"
            >
              <FiTrash2 /> Delete
            </button>
          )}
          
          <button
            onClick={handleSave}
            disabled={loading || success || !content.trim()}
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-medium rounded-xl hover:from-teal-600 hover:to-emerald-600 transition-all disabled:opacity-50"
          >
            {loading ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                />
                Saving...
              </>
            ) : success ? (
              <>
                <FiCheckCircle /> Saved!
              </>
            ) : (
              <>
                <FiSave /> Save Entry
              </>
            )}
          </button>
        </div>
      </div>
    </ModalBase>
  );
};

export default JournalEntryModal;
