'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CONTENT } from '@/data/content';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 1, delay, ease: [0.16, 1, 0.3, 1] },
});

interface Props {
  setActiveBg: (bg: string) => void;
}

export const AboutSection: React.FC<Props> = ({ setActiveBg }) => (
  <motion.section 
    onViewportEnter={() => setActiveBg('/images/photo1.jpg')}
    viewport={{ amount: 0.5 }}
    className="relative min-h-[90vh] flex flex-col items-center justify-center py-12 px-4"
  >
    {/* Glassmorphism Panel */}
    <div className="relative z-10 max-w-3xl mx-auto w-full text-center bg-black/50 backdrop-blur-md border border-white/10 rounded-3xl p-8 sm:p-14 shadow-2xl">
      <motion.p {...fadeUp(0)} className="text-xs sm:text-sm tracking-[0.3em] uppercase text-gold/80 mb-6">
        {CONTENT.whoIsJanani.tag}
      </motion.p>

      <motion.h2 {...fadeUp(0.2)} className="text-4xl sm:text-6xl font-display text-glow mb-10">
        {CONTENT.whoIsJanani.title}
      </motion.h2>

      <div className="space-y-5 max-w-xl mx-auto">
        {CONTENT.whoIsJanani.lines.map((line, i) => (
          <motion.p
            key={i}
            {...fadeUp(0.4 + i * 0.15)}
            className="text-base sm:text-lg text-white font-light leading-relaxed drop-shadow-md"
          >
            {line}
          </motion.p>
        ))}
      </div>
    </div>
  </motion.section>
);
