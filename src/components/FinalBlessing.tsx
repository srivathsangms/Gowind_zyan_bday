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

export const FinalBlessing: React.FC<Props> = ({ setActiveBg }) => (
  <motion.section 
    onViewportEnter={() => setActiveBg('/images/zayn5_neon.png')}
    viewport={{ amount: 0.5 }}
    className="relative min-h-[90vh] flex flex-col items-center justify-center py-12 px-4"
  >
    <div className="relative z-10 text-center max-w-3xl mx-auto w-full bg-black/50 backdrop-blur-md border border-white/10 rounded-3xl p-8 sm:p-14 shadow-2xl">
      {/* Title */}
      <motion.h2 {...fadeUp(0.3)} className="text-4xl sm:text-5xl lg:text-6xl font-display text-glow mb-12 drop-shadow-lg">
        {CONTENT.blessing.title}
      </motion.h2>

      {/* Tamil Kavithai Blessing */}
      <div className="space-y-4 mb-14">
        {CONTENT.blessing.kavithai.map((line, i) => (
          <motion.p 
            key={i} 
            {...fadeUp(0.5 + i * 0.2)} 
            className="font-tamil text-xl sm:text-2xl font-medium leading-relaxed tracking-wide text-white drop-shadow-md"
          >
            {line}
          </motion.p>
        ))}
      </div>

      {/* Sign */}
      <motion.p {...fadeUp(1.6)} className="text-xl sm:text-2xl text-gold font-medium drop-shadow-md">
        {CONTENT.blessing.sign}
      </motion.p>
    </div>
  </motion.section>
);
