"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { birthdayData } from "@/data/birthday";

interface BirthdayRevealProps {
  onScrollToLetter?: () => void;
}

const wordRevealVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export const BirthdayReveal: React.FC<BirthdayRevealProps> = ({ onScrollToLetter }) => {
  return (
    <section className="relative min-h-[100dvh] flex flex-col items-center justify-center px-6 sm:px-10 pt-20 pb-36 sm:py-24 sm:pb-32 z-10">
      {/* Dramatic Dark Red / Burgundy Atmosphere (closest-side cubic falloff, seamless with no clipping) */}
      <div
        className="absolute top-[46%] left-[55%] -translate-x-1/2 -translate-y-1/2 w-[115vw] sm:w-[820px] md:w-[980px] h-[640px] sm:h-[820px] md:h-[980px] pointer-events-none"
        style={{
          background:
            "radial-gradient(closest-side, rgba(74, 16, 29, 0.42) 0%, rgba(56, 12, 22, 0.26) 34%, rgba(38, 9, 15, 0.12) 62%, rgba(24, 6, 10, 0.03) 84%, rgba(9, 8, 9, 0) 100%)",
        }}
      />
      <div
        className="absolute top-[38%] left-[38%] -translate-x-1/2 -translate-y-1/2 w-[85vw] sm:w-[520px] h-[420px] sm:h-[520px] pointer-events-none"
        style={{
          background:
            "radial-gradient(closest-side, rgba(120, 30, 48, 0.18) 0%, rgba(74, 16, 29, 0.08) 48%, rgba(9, 8, 9, 0) 100%)",
        }}
      />

      {/* Centered Editorial Asymmetric Composition Container */}
      <div className="relative z-20 w-full max-w-[420px] sm:max-w-[560px] md:max-w-[680px] lg:max-w-[780px] mx-auto text-left">
        {/* 1. Sculptural Overlapping Serif Display Headline */}
        <h1 className="flex flex-col select-none m-0 p-0">
          {/* Line 1: Happy */}
          <motion.span
            custom={0.15}
            variants={wordRevealVariants}
            initial="hidden"
            animate="visible"
            className="font-serif font-normal text-[clamp(4.35rem,18.5vw,5.75rem)] sm:text-[6.25rem] md:text-[8rem] lg:text-[9.25rem] leading-[0.94] sm:leading-[0.88] tracking-[-0.025em] text-ivory block whitespace-nowrap"
            style={{ textShadow: "0 4px 20px rgba(0, 0, 0, 0.75)" }}
          >
            Happy
          </motion.span>

          {/* Line 2: Birthday, (Italic, muted rose-crimson, sweeping right across container) */}
          <motion.span
            custom={0.35}
            variants={wordRevealVariants}
            initial="hidden"
            animate="visible"
            className="font-serif italic font-normal text-[clamp(4.35rem,18.5vw,5.75rem)] sm:text-[6.25rem] md:text-[8rem] lg:text-[9.25rem] leading-[0.94] sm:leading-[0.88] tracking-[-0.015em] text-[#A8405A] self-end sm:self-start sm:pl-[20%] md:pl-[22%] -mt-[0.06em] sm:-mt-[0.13em] pr-1 sm:pr-0 block whitespace-nowrap relative z-10"
            style={{ textShadow: "0 6px 24px rgba(74, 16, 29, 0.55)" }}
          >
            Birthday,
          </motion.span>

          {/* Line 3: Bella. */}
          <motion.span
            custom={0.55}
            variants={wordRevealVariants}
            initial="hidden"
            animate="visible"
            className="font-serif font-normal text-[clamp(4.35rem,18.5vw,5.75rem)] sm:text-[6.25rem] md:text-[8rem] lg:text-[9.25rem] leading-[0.94] sm:leading-[0.88] tracking-[-0.025em] text-ivory -mt-[0.04em] sm:-mt-[0.08em] block whitespace-nowrap"
            style={{ textShadow: "0 6px 28px rgba(0, 0, 0, 0.85)" }}
          >
            Bella.
          </motion.span>
        </h1>

        {/* Subtle Editorial Hairline Rule */}
        <motion.div
          custom={0.7}
          variants={wordRevealVariants}
          initial="hidden"
          animate="visible"
          className="w-20 sm:w-24 h-[1px] bg-gradient-to-r from-antique-gold/55 via-antique-gold/25 to-transparent mt-8 mb-6 sm:mt-11 sm:mb-8"
        />

        {/* 2. Bottom Editorial Numeral & Motto */}
        <motion.div
          custom={0.85}
          variants={wordRevealVariants}
          initial="hidden"
          animate="visible"
          className="flex items-center gap-4 sm:gap-5"
        >
          <span className="font-serif font-normal text-[2.5rem] sm:text-[2.6rem] md:text-[2.85rem] leading-none text-antique-gold tracking-tight select-none">
            {birthdayData.revealAge}
          </span>

          <div className="w-[1px] h-8 sm:h-9 bg-antique-gold/30 shrink-0" />

          <div className="flex flex-col font-sans text-[10px] sm:text-[10.5px] md:text-[11px] tracking-[0.22em] sm:tracking-[0.28em] uppercase text-ivory/75 leading-[1.8] font-normal">
            <span>{birthdayData.revealBottomLines[0]}</span>
            <span>{birthdayData.revealBottomLines[1]}</span>
          </div>
        </motion.div>
      </div>

      {/* 3. Minimalist Editorial Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 cursor-pointer z-30 group"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.35, duration: 0.8 }}
        onClick={onScrollToLetter}
        role="button"
        tabIndex={0}
        aria-label="Scroll down to read the letter"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            onScrollToLetter?.();
          }
        }}
      >
        <span className="text-[10px] tracking-[0.35em] uppercase text-antique-gold/75 font-sans group-hover:text-antique-gold transition-colors">
          Scroll to Read
        </span>
        <div className="w-[1px] h-11 sm:h-9 bg-gradient-to-b from-antique-gold/70 via-antique-gold/30 to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
};
