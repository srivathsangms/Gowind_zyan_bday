'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CONTENT } from '@/data/content';
import { formatTimeLeft } from '@/lib/utils';

interface Props {
  onMidnight: () => void;
  reached: boolean;
  setReached: (v: boolean) => void;
  setActiveBg: (bg: string) => void;
}

export const CountdownHero: React.FC<Props> = ({ onMidnight, reached, setReached, setActiveBg }) => {
  const [time, setTime] = useState({ hours: 0, minutes: 0, seconds: 0, isMidnight: false });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    const tick = () => {
      const t = formatTimeLeft(); 
      setTime(t);
      if (t.isMidnight && !reached) { 
        setReached(true); 
        onMidnight(); 
      }
    };
    
    tick(); // initial call
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [reached, onMidnight, setReached]);

  if (!isClient) return null;

  if (reached) {
    // ── Birthday Reveal ──
    return (
      <motion.section 
        onViewportEnter={() => setActiveBg('/images/photo5.jpg')}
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
  }

  // ── Strict Countdown ──
  return (
    <motion.section 
      onViewportEnter={() => setActiveBg('/images/photo1.jpg')}
      className="relative min-h-[90vh] flex flex-col items-center justify-center p-4"
    >
      <div className="relative z-10 text-center max-w-2xl mx-auto w-full bg-black/60 backdrop-blur-xl border border-gold/20 rounded-3xl p-10 sm:p-16 shadow-2xl">
        <p className="text-sm tracking-[0.3em] uppercase text-gold/80 mb-6">
          {CONTENT.countdown.waiting}
        </p>

        <p className="text-base sm:text-lg text-[#C5BFD4] mb-12 leading-relaxed">
          {CONTENT.countdown.subtitle}
        </p>

        <div className="flex items-center justify-center gap-6 sm:gap-12">
          {[
            { v: time.hours, l: CONTENT.countdown.hours },
            { v: time.minutes, l: CONTENT.countdown.minutes },
            { v: time.seconds, l: CONTENT.countdown.seconds },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-5xl sm:text-7xl font-display text-glow tabular-nums mb-3">
                {String(item.v).padStart(2, '0')}
              </span>
              <span className="text-xs tracking-[0.2em] uppercase text-gold/60">
                {item.l}
              </span>
            </div>
          ))}
        </div>
        
        <div className="mt-14 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <p className="mt-6 text-xs text-[#A09AAF] tracking-wider uppercase">
          Wait for the magic
        </p>
      </div>
    </motion.section>
  );
};
