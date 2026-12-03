"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { birthdayData } from "@/data/birthday";

interface BirthdayRevealProps {
  onScrollToLetter?: () => void;
}

const wordRevealVariants: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(6px)" },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.95,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export const BirthdayReveal: React.FC<BirthdayRevealProps> = ({ onScrollToLetter }) => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 sm:px-10 py-24 pb-32 z-10 overflow-hidden">
      {/* Dramatic Dark Red / Burgundy Atmosphere (offset toward lower-right like editorial cover) */}
      <div className="absolute top-[55%] left-[60%] -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[680px] md:w-[900px] h-[340px] sm:h-[680px] md:h-[900px] bg-radial from-oxblood/75 via-burgundy/25 to-transparent blur-3xl pointer-events-none rounded-full" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] sm:w-[420px] h-[220px] sm:h-[420px] bg-deep-red/15 blur-3xl pointer-events-none rounded-full" />

      {/* Centered Editorial Asymmetric Composition Container */}
      <div className="relative z-20 w-full max-w-[330px] sm:max-w-[540px] md:max-w-[680px] lg:max-w-[780px] mx-auto text-left">
        {/* 1. Top Editorial Metadata */}
        <motion.div
          custom={0.15}
          variants={wordRevealVariants}
          initial="hidden"
          animate="visible"
          className="mb-8 sm:mb-10 md:mb-12 flex flex-col gap-1 font-sans text-[10px] sm:text-[11px] md:text-xs tracking-[0.26em] sm:tracking-[0.3em] uppercase text-antique-gold/90 font-normal"
        >
          <span>{birthdayData.revealTopLines[0]}</span>
          <span>{birthdayData.revealTopLines[1]}</span>
        </motion.div>

        {/* 2. Sculptural Overlapping Serif Display Headline */}
        <h1 className="flex flex-col select-none m-0 p-0">
          {/* Line 1: Happy */}
          <motion.span
            custom={0.35}
            variants={wordRevealVariants}
            initial="hidden"
            animate="visible"
            className="font-serif font-normal text-[3.5rem] sm:text-[6.25rem] md:text-[8rem] lg:text-[9.25rem] leading-[0.88] tracking-[-0.02em] text-ivory drop-shadow-[0_4px_20px_rgba(0,0,0,0.7)] block whitespace-nowrap"
          >
            Happy
          </motion.span>

          {/* Line 2: Birthday, (Italic, muted rose-crimson, offset right & tucked under) */}
          <motion.span
            custom={0.55}
            variants={wordRevealVariants}
            initial="hidden"
            animate="visible"
            className="font-serif italic font-normal text-[3.5rem] sm:text-[6.25rem] md:text-[8rem] lg:text-[9.25rem] leading-[0.88] tracking-[-0.015em] text-[#A8405A] pl-[13%] sm:pl-[20%] md:pl-[22%] -mt-[0.11em] sm:-mt-[0.13em] drop-shadow-[0_6px_24px_rgba(74,16,29,0.5)] block whitespace-nowrap relative z-10"
          >
            Birthday,
          </motion.span>

          {/* Line 3: Bella. */}
          <motion.span
            custom={0.75}
            variants={wordRevealVariants}
            initial="hidden"
            animate="visible"
            className="font-serif font-normal text-[3.5rem] sm:text-[6.25rem] md:text-[8rem] lg:text-[9.25rem] leading-[0.88] tracking-[-0.02em] text-ivory -mt-[0.06em] sm:-mt-[0.08em] drop-shadow-[0_6px_28px_rgba(0,0,0,0.8)] block whitespace-nowrap"
          >
            Bella.
          </motion.span>
        </h1>

        {/* 3. Bottom Editorial Numeral & Motto */}
        <motion.div
          custom={1.0}
          variants={wordRevealVariants}
          initial="hidden"
          animate="visible"
          className="mt-10 sm:mt-14 md:mt-16 flex items-center gap-4 sm:gap-5"
        >
          <span className="font-serif font-normal text-[2rem] sm:text-[2.5rem] md:text-[2.75rem] leading-none text-antique-gold tracking-tight select-none">
            {birthdayData.revealAge}
          </span>

          <div className="flex flex-col font-sans text-[9.5px] sm:text-[10.5px] md:text-[11px] tracking-[0.24em] sm:tracking-[0.28em] uppercase text-ivory/65 leading-[1.7] font-normal">
            <span>{birthdayData.revealBottomLines[0]}</span>
            <span>{birthdayData.revealBottomLines[1]}</span>
          </div>
        </motion.div>
      </div>

      {/* 4. Minimalist Editorial Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5 cursor-pointer z-30 group"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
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
        <span className="text-[10px] tracking-[0.35em] uppercase text-antique-gold/60 font-sans group-hover:text-antique-gold transition-colors">
          Scroll to Read
        </span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-antique-gold/60 via-antique-gold/30 to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
};
