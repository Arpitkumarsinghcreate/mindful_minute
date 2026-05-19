/**
 * Achievement Listener Component
 * 
 * Listens for achievement unlocks and shows modal
 */

import { useEffect } from 'react';
import { useModal, MODAL_TYPES } from '../../context/ModalContext';

const AchievementListener = () => {
  const { openModal } = useModal();

  useEffect(() => {
    const handleAchievement = (event) => {
      const achievement = event.detail;
      if (achievement) {
        openModal(MODAL_TYPES.ACHIEVEMENT, {
          title: achievement.title,
          description: achievement.description,
          xp: achievement.xp,
        });
      }
    };

    window.addEventListener('achievement-unlocked', handleAchievement);
    return () => window.removeEventListener('achievement-unlocked', handleAchievement);
  }, [openModal]);

  return null;
};

export default AchievementListener;
