"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Envelope } from "./Envelope";
import { OpeningAnimation } from "./OpeningAnimation";
import { BirthdayReveal } from "./BirthdayReveal";
import { BirthdayLetter } from "./BirthdayLetter";
import { BirthdayCake } from "./BirthdayCake";
import { FloatingParticles } from "./FloatingParticles";
import { MusicPlayer } from "./MusicPlayer";
import { birthdayData } from "@/data/birthday";
import { fadeInMusic } from "@/lib/musicFade";

export const EnvelopeExperience: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [hasEnteredExperience, setHasEnteredExperience] = useState<boolean>(false);

  // Strictly ensure music is stopped on page load
  useEffect(() => {
    const bgMusic = document.getElementById("bg-music") as HTMLAudioElement | null;
    if (bgMusic) {
      bgMusic.pause();
      bgMusic.currentTime = 0;
    }
  }, []);

  const handleOpenEnvelope = () => {
    if (isOpen) return;
    setIsOpen(true);

    // Fallback trigger only if Envelope click didn't already start playback
    try {
      const bgMusic = document.getElementById("bg-music") as HTMLAudioElement | null;
      if (bgMusic && bgMusic.paused) {
        fadeInMusic(bgMusic, 1800, true).catch((err) => {
          console.warn("Audio play on envelope open:", err);
        });
      }
    } catch (e) {
      console.warn("Audio trigger error:", e);
    }

    // After the envelope flap opens and the letter card glides up, transition into the grand reveal
    setTimeout(() => {
      setHasEnteredExperience(true);
    }, 2100);
  };

  const handleScrollToLetter = () => {
    const letterEl = document.getElementById("birthday-letter");
    if (letterEl) {
      letterEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="relative min-h-screen bg-obsidian text-ivory overflow-x-clip">
      {/* Floating warm golden glowing embers & bokeh lights */}
      <FloatingParticles count={85} />

      {/* Opening cinematic radial glow layer */}
      <OpeningAnimation isOpening={isOpen && !hasEnteredExperience} />

      {/* Music Player Controller - only shown once envelope is opened */}
      <MusicPlayer showButton={isOpen} />

      <AnimatePresence mode="wait">
        {!hasEnteredExperience ? (
          /* SECTION 1: THE INVITATION (LOCKED ENVELOPE) - COMPLETELY SILENT */
          <motion.div
            key="envelope-stage"
            className="min-h-screen flex flex-col items-center justify-center px-4 relative z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 1.04,
              transition: { duration: 0.75, ease: [0.4, 0, 0.2, 1] },
            }}
          >
            {/* Ambient lighting behind envelope (closest-side seamless radial gradient) */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[105vw] sm:w-[680px] h-[460px] sm:h-[680px] pointer-events-none"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(74, 16, 29, 0.42) 0%, rgba(38, 9, 15, 0.18) 48%, rgba(9, 8, 9, 0) 100%)",
              }}
            />

            {/* Editorial Title - Fades gently when envelope opens to allow letter card to take center stage */}
            <motion.div
              className="text-center mb-8 sm:mb-12"
              animate={{
                opacity: isOpen ? 0 : 1,
                y: isOpen ? -18 : 0,
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <motion.h1
                className="font-serif text-2xl sm:text-4xl text-ivory tracking-wider font-light"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                A Letter for Bella
              </motion.h1>
            </motion.div>

            {/* 3D Envelope Component */}
            <Envelope
              isOpen={isOpen}
              onOpen={handleOpenEnvelope}
              waxSealText={birthdayData.waxSealText}
              hintText={birthdayData.envelopeHint}
            />
          </motion.div>
        ) : (
          /* SECTION 2-4: GRAND REVEAL, LETTER & CAKE */
          <motion.div
            key="grand-experience"
            className="relative z-10 w-full"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Phase 2: Grand Reveal */}
            <BirthdayReveal onScrollToLetter={handleScrollToLetter} />

            {/* Phase 3: The Personal Letter */}
            <BirthdayLetter />

            {/* Phase 4: Interactive Birthday Cake & Wish */}
            <BirthdayCake />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};
