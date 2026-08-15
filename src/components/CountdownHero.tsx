'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CONTENT } from '@/data/content';

interface Props {
  onMidnight?: () => void;
  reached?: boolean;
  setReached?: (v: boolean) => void;
  setActiveBg: (bg: string) => void;
}

export const CountdownHero: React.FC<Props> = ({ setActiveBg }) => {
  // ── Birthday Reveal ──
  return (
    <motion.section 
      onViewportEnter={() => setActiveBg('/images/zayn3_cinematic.png')}
      className="relative min-h-[90vh] flex flex-col items-center justify-center py-16 px-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative z-10 text-center max-w-4xl mx-auto w-full bg-black/50 backdrop-blur-md border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-xs sm:text-sm tracking-[0.35em] uppercase text-gold/80 mb-6 drop-shadow-md"
        >
          {CONTENT.reveal.badge}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1.2 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-display text-glow mb-10 leading-tight"
        >
          {CONTENT.reveal.title}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1.5 }}
          className="space-y-3"
        >
          {CONTENT.reveal.kavithai.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8 + i * 0.4, duration: 0.8 }}
              className="font-tamil text-xl sm:text-2xl font-medium leading-relaxed tracking-wide text-white drop-shadow-md"
            >
              {line}
            </motion.p>
          ))}
        </motion.div>
      </motion.div>
    </motion.section>
  );
};
