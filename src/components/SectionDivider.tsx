import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface SectionDividerProps {
  index: string;
  label: string;
  tone?: 'white' | 'surface' | 'obsidian' | 'paper' | 'dark';
}

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const SectionDivider: React.FC<SectionDividerProps> = ({
  index,
  label,
  tone = 'white',
}) => {
  const prefersReduced = useReducedMotion();

  const bgClass =
    tone === 'surface' || tone === 'paper'
      ? 'bg-[#F3F6FA] text-[#173F6B]'
      : 'bg-[#FFFFFF] text-[#173F6B]';

  return (
    <div className={bgClass} aria-hidden="true">
      <div className="scb-container pt-10 pb-5 md:pt-14 md:pb-7">
        <div className="flex items-center gap-4 md:gap-6">
          <div className="overflow-hidden shrink-0">
            <motion.span
              initial={prefersReduced ? false : { y: '110%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, ease: LUXURY_EASE }}
              className="block font-serif-editorial italic font-semibold text-[22px] leading-none text-[#C62935] tabular-nums"
            >
              {index}
            </motion.span>
          </div>

          <div className="relative h-px flex-1 overflow-hidden bg-[#173F6B]/15">
            <motion.div
              initial={prefersReduced ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.95, ease: LUXURY_EASE }}
              style={{ transformOrigin: 'left center' }}
              className="absolute inset-y-0 left-0 w-20 md:w-32 bg-gradient-to-r from-[#C62935] to-[#173F6B]"
            />
          </div>

          <div className="overflow-hidden shrink-0">
            <motion.span
              initial={prefersReduced ? false : { y: '110%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, delay: 0.08, ease: LUXURY_EASE }}
              className="block font-mono-label text-[10px] font-semibold tracking-[0.22em] uppercase whitespace-nowrap text-[#173F6B]"
            >
              {label}
            </motion.span>
          </div>
        </div>
      </div>
    </div>
  );
};
