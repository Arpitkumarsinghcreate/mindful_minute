/**
 * Reusable Card Component
 */

import React from 'react';
import { motion } from 'framer-motion';

const Card = ({
  children,
  className = '',
  hover = false,
  onClick,
  padding = 'md',
}) => {
  const paddingSizes = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <motion.div
      whileHover={hover ? { y: -4, shadow: 'lg' } : {}}
      onClick={onClick}
      className={`
        bg-white dark:bg-slate-800 rounded-2xl shadow-sm
        border border-slate-200/50 dark:border-slate-700/50
        ${paddingSizes[padding]}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};

export default Card;
