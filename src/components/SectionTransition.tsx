import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface SectionTransitionProps {
  children: React.ReactNode;
  className?: string;
}

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const SectionTransition: React.FC<SectionTransitionProps> = ({
  children,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={`relative ${className}`}
      initial={{ opacity: 0.35, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.85, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
};
