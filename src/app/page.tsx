'use client';

import React, { useState } from 'react';
import { SmoothScroll } from '@/components/SmoothScroll';
import { StarField } from '@/components/FloatingParticles';
import { FireworksCanvas } from '@/components/FireworksCanvas';
import { AudioPlayer } from '@/components/AudioPlayer';
import { CountdownHero } from '@/components/CountdownHero';
import { AboutSection } from '@/components/AboutSection';
import { SmileAndStrength } from '@/components/SmileAndStrength';
import { BrotherLetter } from '@/components/BrotherLetter';
import { GiftUnboxing } from '@/components/GiftUnboxing';
import { FinalBlessing } from '@/components/FinalBlessing';
import { EndCredits } from '@/components/EndCredits';
import { CinematicBackground } from '@/components/CinematicBackground';

export default function Home() {
  const [started, setStarted] = useState(false);
  const [reached, setReached] = useState(false);
  const [fireworks, setFireworks] = useState(false);
  const [activeBg, setActiveBg] = useState('/images/photo5.jpg');

  const handleMidnight = () => {
    setFireworks(true);
    setTimeout(() => setFireworks(false), 8000);
  };

  return (
    <SmoothScroll>
      <main className="relative min-h-screen bg-bg text-[#E8E4EF]">
        {/* Global Cinematic Background */}
        <CinematicBackground currentImage={activeBg} />

        {/* Subtle ambient background glow */}
        <div className="ambient-glow z-0" />

        {/* Gentle starfield */}
        <StarField />

        {/* Fireworks on midnight */}
        <FireworksCanvas active={fireworks} />

        {/* Audio gate + floating music pill */}
        <AudioPlayer started={started} onStart={() => setStarted(true)} />

        {/* ── Story Flow ── */}
        {started && (
          <div className="relative z-10">
            {/* 1. Countdown → Birthday Reveal */}
            <CountdownHero
              onMidnight={handleMidnight}
              reached={reached}
              setReached={setReached}
              setActiveBg={setActiveBg}
            />

            {/* Everything below reveals after midnight / preview */}
            {reached && (
              <>
                {/* 2. Who Is Janani */}
                <AboutSection setActiveBg={setActiveBg} />

                {/* 3. Her Smile + Her Strength */}
                <SmileAndStrength setActiveBg={setActiveBg} />

                {/* 4. Annan's Letter */}
                <BrotherLetter setActiveBg={setActiveBg} />

                {/* 5. Birthday Gift Surprise */}
                <GiftUnboxing setActiveBg={setActiveBg} />

                {/* 6. Final Blessing & Portrait */}
                <FinalBlessing setActiveBg={setActiveBg} />

                {/* 7. Calm End Credits */}
                <EndCredits setActiveBg={setActiveBg} />
              </>
            )}
          </div>
        )}
      </main>
    </SmoothScroll>
  );
}
