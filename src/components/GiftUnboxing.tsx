'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CONTENT } from '@/data/content';

interface Props {
  setActiveBg: (bg: string) => void;
}

export const GiftUnboxing: React.FC<Props> = ({ setActiveBg }) => {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    confetti({
      particleCount: 120,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#D4A853', '#C77D8A', '#9B8EC4', '#FFFFFF'],
      gravity: 0.8,
    });
  };

  return (
    <motion.section 
      onViewportEnter={() => setActiveBg('/images/photo3.jpg')}
      viewport={{ amount: 0.5 }}
      className="relative min-h-[90vh] flex flex-col items-center justify-center py-12 px-4"
    >
      <div className="relative z-10 text-center max-w-2xl mx-auto w-full bg-black/50 backdrop-blur-md border border-gold/20 rounded-3xl p-10 sm:p-16 shadow-2xl">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="box"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.4 } }}
              className="flex flex-col items-center"
            >
              <p className="text-sm sm:text-base text-gold/80 mb-10 tracking-wide uppercase">{CONTENT.surprise.title}</p>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpen}
                className="cursor-pointer group relative mb-8"
              >
                {/* Soft glow ring */}
                <div className="absolute -inset-4 rounded-3xl bg-gold/[0.1] blur-xl group-hover:bg-gold/[0.2] transition-colors" />

                <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-3xl border border-gold/40 flex items-center justify-center bg-black/60 group-hover:border-gold transition-all shadow-[0_0_40px_rgba(212,168,83,0.15)]">
                  <Gift className="w-14 h-14 text-gold group-hover:scale-110 transition-transform" />
                </div>
              </motion.div>

              <p className="text-sm text-gold/70 animate-pulse tracking-wider">{CONTENT.surprise.prompt}</p>
            </motion.div>
          ) : (
            <motion.div
              key="revealed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="flex flex-col items-center"
            >
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-4xl sm:text-5xl font-display text-glow mb-8"
              >
                {CONTENT.surprise.revealed}
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="text-lg sm:text-xl text-white font-light leading-relaxed max-w-md drop-shadow-md"
              >
                {CONTENT.surprise.wish}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
};
