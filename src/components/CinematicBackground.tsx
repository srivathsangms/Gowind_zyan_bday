'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

interface Props {
  currentImage: string;
}

export const CinematicBackground: React.FC<Props> = ({ currentImage }) => {
  return (
    <div className="fixed inset-0 z-0 bg-bg overflow-hidden pointer-events-none">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={currentImage}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.9, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={currentImage}
            alt="Cinematic Background"
            fill
            className="object-cover object-[50%_30%]"
            priority
          />
        </motion.div>
      </AnimatePresence>
      
      {/* Global dark gradient overlay to keep text readable */}
      <div className="absolute inset-0 bg-black/40 z-10" />
      
      {/* Vignette effect for movie feel */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60 z-10" />
    </div>
  );
};
