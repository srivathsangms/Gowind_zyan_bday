'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CONTENT } from '@/data/content';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 1, delay, ease: [0.16, 1, 0.3, 1] },
});

interface Props {
  setActiveBg: (bg: string) => void;
}

export const BrotherLetter: React.FC<Props> = ({ setActiveBg }) => (
  <motion.section 
    onViewportEnter={() => setActiveBg('/images/zayn6_vintage.png')}
    viewport={{ amount: 0.5 }}
    className="relative min-h-[90vh] flex flex-col items-center justify-center py-12 px-4"
  >
    <motion.div
      {...fadeUp(0)}
      className="relative z-10 max-w-3xl mx-auto w-full bg-black/50 backdrop-blur-lg border border-gold/20 rounded-3xl p-8 sm:p-14 shadow-2xl overflow-hidden"
    >
      {/* Date */}
      <motion.p {...fadeUp(0.1)} className="text-xs text-gold/80 tracking-widest mb-8 text-center">
        {CONTENT.letter.date}
      </motion.p>

      {/* Salutation */}
      <motion.h2 {...fadeUp(0.2)} className="text-3xl sm:text-4xl font-display text-glow mb-10 text-center">
        {CONTENT.letter.salutation}
      </motion.h2>

      {/* Paragraphs */}
      <div className="space-y-6">
        {CONTENT.letter.paragraphs.map((p, i) => (
          <motion.p
            key={i}
            {...fadeUp(0.3 + i * 0.12)}
            className="text-[15px] sm:text-lg text-white font-light leading-[1.9] drop-shadow-sm text-center"
          >
            {p}
          </motion.p>
        ))}
      </div>

      {/* Tamil Kavithai inside letter */}
      <motion.div
        {...fadeUp(0.8)}
        className="my-10 py-8 border-y border-gold/20 relative"
      >
        <div className="absolute inset-0 bg-gold/10" />
        <div className="space-y-2 text-center relative z-10">
          {CONTENT.letter.kavithai.map((line, i) => (
            <p key={i} className="font-tamil text-lg sm:text-xl text-gold font-medium tracking-wide drop-shadow-md">
              {line}
            </p>
          ))}
        </div>
      </motion.div>

      {/* Sign-off */}
      <motion.div {...fadeUp(0.9)} className="text-right space-y-2 mt-8">
        <p className="text-base text-white/80 italic font-display">{CONTENT.letter.closing}</p>
        <p className="text-xl text-gold font-medium">{CONTENT.letter.sign}</p>
      </motion.div>
    </motion.div>
  </motion.section>
);
