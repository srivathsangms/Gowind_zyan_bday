'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

const backgroundImages = [
  '/images/photo1.jpg',
  '/images/photo2.jpg',
  '/images/photo3.jpg',
  '/images/photo4.jpg',
  '/images/photo5.jpg',
  '/images/photo6.jpg',
  '/images/photo7.jpg',
  '/images/photo8.jpg',
];

export const BackgroundPhotos: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;

      const progress = Math.min(1, Math.max(0, scrollPos / docHeight));
      const newIdx = Math.min(
        backgroundImages.length - 1,
        Math.floor(progress * backgroundImages.length)
      );

      if (newIdx !== currentIdx) {
        setCurrentIdx(newIdx);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentIdx]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 w-full h-full overflow-hidden bg-slate-950">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIdx}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 0.35, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src={backgroundImages[currentIdx]}
            alt="Janani Background Backdrop"
            fill
            priority
            className="object-cover animate-ken-burns"
          />
        </motion.div>
      </AnimatePresence>

      {/* Luxury Vignette & Dark Overlay gradient for crisp text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#05030A]/90 via-[#0A0314]/80 to-[#05030A]/95 backdrop-blur-[3px]" />
    </div>
  );
};
