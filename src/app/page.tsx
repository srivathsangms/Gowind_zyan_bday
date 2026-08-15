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
  const [fireworks, setFireworks] = useState(false);
  const [activeBg, setActiveBg] = useState('/images/zayn1.png');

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
            {/* 1. Hero Reveal */}
            <CountdownHero setActiveBg={setActiveBg} />

            {/* 2. Who Is Zayn */}
            <AboutSection setActiveBg={setActiveBg} />

            {/* 3. The Journey + Positive Vibes */}
            <SmileAndStrength setActiveBg={setActiveBg} />

            {/* 4. Fan Letter */}
            <BrotherLetter setActiveBg={setActiveBg} />

            {/* 5. Birthday Gift Surprise */}
            <GiftUnboxing setActiveBg={setActiveBg} />

            {/* 6. Final Blessing & Portrait */}
            <FinalBlessing setActiveBg={setActiveBg} />

            {/* 7. Calm End Credits */}
            <EndCredits setActiveBg={setActiveBg} />
          </div>
        )}
      </main>
    </SmoothScroll>
  );
}
