/**
 * Global Modal Manager Context
 * 
 * Centralized modal management system that handles:
 * - Opening/closing modals with data passing
 * - Keyboard navigation (ESC to close)
 * - Backdrop click handling
 * - Modal stacking support
 * - Animation state management
 */

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

// Modal type constants for type safety
export const MODAL_TYPES = {
  AUTH: 'AUTH',
  PROFILE_SETTINGS: 'PROFILE_SETTINGS',
  MEDITATION_SESSION: 'MEDITATION_SESSION',
  BREATHING_PATTERN: 'BREATHING_PATTERN',
  MOOD_SELECTION: 'MOOD_SELECTION',
  JOURNAL_ENTRY: 'JOURNAL_ENTRY',
  AI_SUGGESTION: 'AI_SUGGESTION',
  ACHIEVEMENT: 'ACHIEVEMENT',
  SESSION_SUMMARY: 'SESSION_SUMMARY',
  NOTIFICATION_PERMISSION: 'NOTIFICATION_PERMISSION',
  ADMIN_CONTENT: 'ADMIN_CONTENT',
  CONFIRMATION: 'CONFIRMATION',
};

// Create the context
const ModalContext = createContext(null);

/**
 * Modal Provider Component
 * Wraps the application and provides modal management functionality
 */
export const ModalProvider = ({ children }) => {
  // Stack of open modals (supports multiple modals)
  const [modalStack, setModalStack] = useState([]);
  
  // Current active modal (top of stack)
  const activeModal = modalStack[modalStack.length - 1] || null;

  /**
   * Open a modal with optional data
   * @param {string} type - Modal type from MODAL_TYPES
   * @param {object} data - Data to pass to the modal
   * @param {object} options - Additional options (onClose callback, etc.)
   */
  const openModal = useCallback((type, data = {}, options = {}) => {
    setModalStack(prev => [
      ...prev,
      {
        type,
        data,
        options,
        id: Date.now(), // Unique ID for each modal instance
      }
    ]);
  }, []);

  /**
   * Close the current modal or a specific modal by ID
   * @param {number} modalId - Optional specific modal ID to close
   */
  const closeModal = useCallback((modalId = null) => {
    setModalStack(prev => {
      if (modalId) {
        // Close specific modal
        const modal = prev.find(m => m.id === modalId);
        if (modal?.options?.onClose) {
          modal.options.onClose();
        }
        return prev.filter(m => m.id !== modalId);
      }
      
      // Close top modal
      const topModal = prev[prev.length - 1];
      if (topModal?.options?.onClose) {
        topModal.options.onClose();
      }
      return prev.slice(0, -1);
    });
  }, []);

  /**
   * Close all open modals
   */
  const closeAllModals = useCallback(() => {
    modalStack.forEach(modal => {
      if (modal.options?.onClose) {
        modal.options.onClose();
      }
    });
    setModalStack([]);
  }, [modalStack]);

  /**
   * Update data for the current modal
   * @param {object} newData - Data to merge with existing modal data
   */
  const updateModalData = useCallback((newData) => {
    setModalStack(prev => {
      if (prev.length === 0) return prev;
      const updated = [...prev];
      const lastIndex = updated.length - 1;
      updated[lastIndex] = {
        ...updated[lastIndex],
        data: { ...updated[lastIndex].data, ...newData }
      };
      return updated;
    });
  }, []);

  // Handle ESC key to close modal
  // ALWAYS allow ESC to close unless explicitly disabled
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && modalStack.length > 0) {
        const topModal = modalStack[modalStack.length - 1];
        // Only block ESC if explicitly set to false
        if (topModal.options?.allowEscClose !== false) {
          closeModal();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalStack, closeModal]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (modalStack.length > 0) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [modalStack.length]);

  const value = {
    // State
    modalStack,
    activeModal,
    isModalOpen: modalStack.length > 0,
    
    // Actions
    openModal,
    closeModal,
    closeAllModals,
    updateModalData,
    
    // Helpers
    isOpen: (type) => modalStack.some(m => m.type === type),
    getModalData: (type) => modalStack.find(m => m.type === type)?.data || null,
  };

  return (
    <ModalContext.Provider value={value}>
      {children}
    </ModalContext.Provider>
  );
};

/**
 * Custom hook to access modal context
 * @returns {object} Modal context value
 */
export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
};

export default ModalContext;
