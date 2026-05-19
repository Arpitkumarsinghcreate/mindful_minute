/**
 * Modal Manager Component
 * 
 * Renders all modals based on the current modal state
 * Place this component once at the app root level
 */

import React from 'react';
import AuthModal from './AuthModal';
import MoodSelectionModal from './MoodSelectionModal';
import BreathingPatternModal from './BreathingPatternModal';
import AchievementModal from './AchievementModal';
import JournalEntryModal from './JournalEntryModal';
import AISuggestionModal from './AISuggestionModal';
import ProfileSettingsModal from './ProfileSettingsModal';
import SessionSummaryModal from './SessionSummaryModal';

const ModalManager = () => {
  return (
    <>
      <AuthModal />
      <MoodSelectionModal />
      <BreathingPatternModal />
      <AchievementModal />
      <JournalEntryModal />
      <AISuggestionModal />
      <ProfileSettingsModal />
      <SessionSummaryModal />
    </>
  );
};

export default ModalManager;
