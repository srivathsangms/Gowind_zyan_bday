'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CONTENT } from '@/data/content';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] },
});

interface Props {
  setActiveBg: (bg: string) => void;
}

export const EndCredits: React.FC<Props> = ({ setActiveBg }) => (
  <motion.section 
    onViewportEnter={() => setActiveBg('/images/zayn3_cinematic.png')}
    viewport={{ amount: 0.5 }}
    className="relative min-h-[90vh] flex flex-col items-center justify-center py-12 px-4 z-20"
  >
    <div className="relative z-10 max-w-2xl mx-auto w-full text-center bg-black/60 backdrop-blur-md border border-white/5 rounded-3xl p-10 sm:p-16 shadow-2xl">
      {/* Poetic closing lines */}
      <motion.div {...fadeUp(0)} className="space-y-4 mb-10">
        <p className="text-lg sm:text-xl text-[#C5BFD4] leading-relaxed drop-shadow-sm">
          {CONTENT.credits.line1}
        </p>
        <p className="text-lg sm:text-xl text-[#C5BFD4] leading-relaxed drop-shadow-sm">
          {CONTENT.credits.line2}
        </p>
      </motion.div>

      <motion.p {...fadeUp(0.6)} className="text-base sm:text-lg text-white font-light leading-relaxed max-w-md mx-auto mb-16 drop-shadow-md">
        {CONTENT.credits.line3}
      </motion.p>

      {/* Happy Birthday */}
      <motion.h3 {...fadeUp(1.2)} className="text-3xl sm:text-5xl font-display text-glow mb-12">
        {CONTENT.credits.title}
      </motion.h3>

      {/* Made by Annan */}
      <motion.div {...fadeUp(1.8)}>
        <div className="w-16 h-[1px] bg-gold/30 mx-auto mb-8" />
        <p className="text-sm text-gold/80 tracking-wide uppercase">
          {CONTENT.credits.sign}
        </p>
      </motion.div>
    </div>
  </motion.section>
);
