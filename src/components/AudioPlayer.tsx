'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CONTENT } from '@/data/content';

interface AudioPlayerProps {
  onStart: () => void;
  started: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ onStart, started }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  // Create the audio element once and persist across all re-renders
  useEffect(() => {
    if (!audioRef.current) {
      const a = new Audio('/audio/bgm.mp3');
      a.loop = true;
      a.volume = 0;
      a.preload = 'auto';
      audioRef.current = a;
    }
  }, []);

  const begin = () => {
    onStart();
    const a = audioRef.current;
    if (!a) return;
    a.play().then(() => {
      setPlaying(true);
      // Gentle fade to 35%
      let v = 0;
      const id = setInterval(() => {
        v = Math.min(v + 0.015, 0.35);
        if (a) a.volume = v;
        if (v >= 0.35) clearInterval(id);
      }, 80);
    }).catch(() => {});
  };

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) { a.pause(); setPlaying(false); }
    else { a.play(); setPlaying(true); }
  };

  const toggleMute = () => {
    const a = audioRef.current;
    if (!a) return;
    a.muted = !muted;
    setMuted(!muted);
  };

  return (
    <>
      {/* ── Gate Screen ── */}
      <AnimatePresence>
        {!started && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.5 } }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#08060E] px-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1.2 }}
              className="max-w-md w-full text-center"
            >
              {/* Subtle decorative dot */}
              <div className="w-2 h-2 rounded-full bg-gold/40 mx-auto mb-10" />

              <p className="text-sm tracking-[0.3em] uppercase text-gold/60 mb-8">
                {CONTENT.gate.line1}
              </p>

              <h1 className="text-2xl sm:text-3xl font-display text-[#E8E4EF] leading-relaxed mb-4">
                {CONTENT.gate.line2}
              </h1>

              <p className="text-base text-[#A09AAF] mb-14 leading-relaxed">
                {CONTENT.gate.line3}
              </p>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={begin}
                className="group relative px-10 py-4 rounded-full border border-gold/30 text-gold font-medium text-sm tracking-wide transition-all duration-500 hover:border-gold/60 hover:shadow-[0_0_40px_rgba(212,168,83,0.15)]"
              >
                <span className="flex items-center justify-center gap-3">
                  <Play className="w-4 h-4 fill-gold/70 text-gold/70 group-hover:fill-gold group-hover:text-gold transition-colors" />
                  {CONTENT.gate.cta}
                </span>
              </motion.button>

              <div className="w-2 h-2 rounded-full bg-gold/20 mx-auto mt-12" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Floating Music Pill ── */}
      {started && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2 glass px-3.5 py-2.5 rounded-full"
        >
          {/* Mini equalizer */}
          <div className="flex items-end gap-[3px] h-3.5 cursor-pointer" onClick={toggle}>
            {[0.5, 0.9, 0.6, 0.8].map((h, i) => (
              <motion.span
                key={i}
                animate={{ scaleY: playing ? [0.25, h, 0.25] : 0.15 }}
                transition={{ repeat: Infinity, duration: 0.7, delay: i * 0.12, ease: 'easeInOut' }}
                className="w-[3px] h-full bg-gold/70 rounded-full origin-bottom"
              />
            ))}
          </div>

          <button onClick={toggleMute} className="text-gold/50 hover:text-gold transition-colors">
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        </motion.div>
      )}
    </>
  );
};
