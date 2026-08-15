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

export const SmileAndStrength: React.FC<Props> = ({ setActiveBg }) => (
  <>
    {/* ── Her Smile ── */}
    <motion.section 
      onViewportEnter={() => setActiveBg('/images/zayn4_golden.png')}
      viewport={{ amount: 0.5 }}
      className="relative min-h-[90vh] flex flex-col items-center justify-center py-12 px-4"
    >
      <div className="relative z-10 max-w-3xl mx-auto text-center w-full bg-black/50 backdrop-blur-md border border-white/10 rounded-3xl p-8 sm:p-14 shadow-2xl">
        <div className="space-y-4 mb-10">
          {CONTENT.herSmile.kavithai.map((line, i) => (
            <motion.p 
              key={i} 
              {...fadeUp(0.2 + i * 0.2)} 
              className="font-tamil text-xl sm:text-2xl font-medium leading-relaxed tracking-wide text-gold drop-shadow-md"
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.p 
          {...fadeUp(1.2)} 
          className="text-base sm:text-lg text-white font-light leading-relaxed max-w-xl mx-auto drop-shadow-md"
        >
          {CONTENT.herSmile.tanglish}
        </motion.p>
      </div>
    </motion.section>

    {/* ── Her Strength ── */}
    <motion.section 
      onViewportEnter={() => setActiveBg('/images/zayn5_neon.png')}
      viewport={{ amount: 0.5 }}
      className="relative min-h-[90vh] flex flex-col items-center justify-center py-12 px-4"
    >
      <div className="relative z-10 max-w-3xl mx-auto text-center w-full bg-black/50 backdrop-blur-md border border-white/10 rounded-3xl p-8 sm:p-14 shadow-2xl">
        <div className="space-y-4 mb-10">
          {CONTENT.herStrength.kavithai.map((line, i) => (
            <motion.p 
              key={i} 
              {...fadeUp(0.2 + i * 0.2)} 
              className="font-tamil text-xl sm:text-2xl font-medium leading-relaxed tracking-wide text-gold drop-shadow-md"
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.p 
          {...fadeUp(1.2)} 
          className="text-base sm:text-lg text-white font-light leading-relaxed max-w-xl mx-auto drop-shadow-md"
        >
          {CONTENT.herStrength.tanglish}
        </motion.p>
      </div>
    </motion.section>
  </>
);
