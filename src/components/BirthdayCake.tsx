"use client";

import React, { useState, useRef, useEffect, useCallback, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { birthdayData } from "@/data/birthday";

interface CandleProps {
  index: number;
  isBlown: boolean;
  extinguishDelay: number;
  windTilt: number;
  isNearCursor: boolean;
  isTapped: boolean;
  onCandleClick: (index: number) => void;
  onHoverChange: (index: number | null) => void;
  tier: 1 | 2 | 3;
}

const RealisticCandle = memo<CandleProps>(function RealisticCandle({
  index,
  isBlown,
  extinguishDelay,
  windTilt,
  isNearCursor,
  isTapped,
  onCandleClick,
  onHoverChange,
  tier,
}) {
  const flickerDuration = 1.3 + ((index * 3) % 7) * 0.14;
  const flickerDelay = ((index * 0.23) % 1.5).toFixed(2);

  const totalTilt = isBlown
    ? windTilt * 1.5 + (index % 2 === 0 ? 8 : -8)
    : windTilt +
      (isNearCursor ? (windTilt !== 0 ? windTilt * 0.5 : index % 2 === 0 ? 3 : -3) : 0);

  const candleHeight =
    tier === 1 ? "h-6 sm:h-8" : tier === 2 ? "h-5 sm:h-7" : "h-5 sm:h-7";

  return (
    <div
      onClick={() => onCandleClick(index)}
      onMouseEnter={() => onHoverChange(index)}
      onMouseLeave={() => onHoverChange(null)}
      className="group relative flex flex-col items-center w-[9px] sm:w-[13px] shrink-0 cursor-pointer select-none transition-transform duration-300 hover:scale-105"
      style={{ touchAction: "manipulation" }}
      title="Tap to make candle sparkle"
    >
      {/* 1. Wispy Smoke on Extinguish */}
      <AnimatePresence>
        {isBlown && (
          <motion.div
            className="absolute -top-7 pointer-events-none z-30"
            initial={{ opacity: 0.85, y: 0, scale: 0.7, x: 0 }}
            animate={{
              opacity: 0,
              y: -36,
              scale: [0.7, 1.4, 2.4],
              x: (index % 2 === 0 ? 1 : -1) * (5 + (index % 4) * 2.5),
            }}
            transition={{
              duration: 2.2,
              delay: extinguishDelay,
              ease: "easeOut",
            }}
          >
            <svg width="20" height="38" viewBox="0 0 20 38" fill="none" className="opacity-70">
              <path
                d="M10,36 C13,28 7,22 12,15 C15,9 9,4 12,0"
                stroke="rgba(237, 228, 220, 0.45)"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Ambient Warm Halo Glow (soft radial gradient, closest-side, zero blur filter) */}
      <div
        className={`absolute -top-4 left-1/2 rounded-full pointer-events-none transition-all duration-300 ${
          isBlown ? "opacity-0 scale-0" : "opacity-85"
        }`}
        style={{
          width: `${26 + (isNearCursor ? 10 : 0)}px`,
          height: `${30 + (isNearCursor ? 10 : 0)}px`,
          background:
            "radial-gradient(closest-side, rgba(251,191,36,0.52) 0%, rgba(245,158,11,0.22) 45%, rgba(220,38,38,0.05) 75%, rgba(0,0,0,0) 100%)",
          transform: `translate(-50%, -22%) scale(${isTapped ? 1.45 : 1})`,
        }}
      />

      {/* 3. The Teardrop Realistic Flame */}
      <div
        className="relative origin-bottom"
        style={{
          transform: isBlown
            ? "scale(0) translateY(-10px) rotate(12deg)"
            : `rotate(${totalTilt}deg) scale(${isTapped ? 1.3 : isNearCursor ? 1.15 : 1})`,
          opacity: isBlown ? 0 : 1,
          transition: isBlown
            ? `transform 0.35s ease-out ${extinguishDelay}s, opacity 0.35s ease-out ${extinguishDelay}s`
            : "transform 0.16s cubic-bezier(0.2, 0, 0.2, 1)",
        }}
      >
        <div
          className="relative w-2.5 h-4.5 sm:w-3.5 sm:h-6 origin-bottom"
          style={{
            animation: isBlown
              ? "none"
              : `flameOrganicFlicker ${flickerDuration}s ease-in-out ${flickerDelay}s infinite alternate`,
            willChange: isBlown ? "auto" : "transform",
          }}
        >
          <svg viewBox="0 0 24 40" className="w-full h-full overflow-visible">
            <path
              d="M 12,2 C 14.8,9.5 20.5,18.5 20.5,27 C 20.5,33.5 16.7,37.5 12,37.5 C 7.3,37.5 3.5,33.5 3.5,27 C 3.5,18.5 9.2,9.5 12,2 Z"
              fill="url(#shared-flame-grad)"
            />
            <path
              d="M 12,13 C 13.5,17.5 16.5,22 16.5,27.5 C 16.5,32 14.5,34.5 12,34.5 C 9.5,34.5 7.5,32 7.5,27.5 C 7.5,22 10.5,17.5 12,13 Z"
              fill="url(#shared-core-grad)"
            />
            <ellipse cx="12" cy="35.5" rx="3.8" ry="1.8" fill="url(#shared-blue-base)" />
          </svg>
        </div>
      </div>

      {/* 4. Carbon Wick with Incandescent Ember */}
      <div className="relative flex flex-col items-center">
        <div
          className={`w-[2px] h-[2px] rounded-full -mb-[1px] z-10 transition-colors duration-1000 ${
            isBlown ? "bg-[#ff4500] opacity-80" : "bg-[#fff7ed] opacity-100"
          }`}
          style={{
            transitionDelay: isBlown ? `${extinguishDelay}s` : "0s",
          }}
        />
        <div className="w-[1.2px] h-1.5 sm:h-2 bg-stone-700" />
      </div>

      {/* 5. Candle Stick Body */}
      <div
        className={`w-[5px] sm:w-[7px] ${candleHeight} rounded-t-xs shadow-sm relative overflow-hidden bg-gradient-to-r from-[#dcd3cb] via-[#f5efe8] to-[#ab988a]`}
      >
        <div className="absolute top-0 left-0 w-0.5 h-full bg-white/40" />
        <div className="absolute bottom-0 inset-x-0 h-1.5 bg-gradient-to-t from-burgundy/80 to-transparent" />
      </div>

      {/* 6. Melted Wax Pool at Base */}
      <div className="w-[8px] sm:w-[11px] h-1 -mt-0.5 rounded-full bg-antique-gold/35" />
    </div>
  );
});

const pearlTrimStyle: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(circle at 4px 3.5px, #fff7ed 0%, #c9ad93 52%, #4a232e 90%, transparent 100%)",
  backgroundSize: "9px 7px",
  backgroundRepeat: "repeat-x",
};

const GoldLeafFlake: React.FC<{ className?: string }> = ({ className = "" }) => (
  <svg
    viewBox="0 0 16 12"
    className={`pointer-events-none fill-current text-antique-gold/75 ${className}`}
    aria-hidden="true"
  >
    <path d="M2,7 C1,4 4,1 8,2 C11,3 14,1 15,4 C16,7 12,11 8,10 C5,9 3,10 2,7 Z" />
  </svg>
);

export const BirthdayCake: React.FC = () => {
  const [candlesBlown, setCandlesBlown] = useState<boolean>(false);
  const [isWishing, setIsWishing] = useState<boolean>(false);
  const [windTilt, setWindTilt] = useState<number>(0);
  const [hoveredCandleIndex, setHoveredCandleIndex] = useState<number | null>(null);
  const [tappedCandles, setTappedCandles] = useState<Record<number, boolean>>({});
  const cakeContainerRef = useRef<HTMLDivElement>(null);
  const windTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastWindUpdateRef = useRef<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const { cake } = birthdayData;

  const getAudioContext = useCallback((): AudioContext | null => {
    try {
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        if (audioCtxRef.current.state === "suspended") {
          audioCtxRef.current.resume().catch(() => {});
        }
        return audioCtxRef.current;
      }
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
        return audioCtxRef.current;
      }
    } catch {
      // Silent fallback
    }
    return null;
  }, []);

  useEffect(() => {
    return () => {
      if (windTimerRef.current) clearTimeout(windTimerRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const playPopperAudio = useCallback(() => {
    try {
      const popperAudio = document.getElementById("popper-sfx") as HTMLAudioElement | null;
      if (popperAudio) {
        popperAudio.currentTime = 0;
        popperAudio.volume = 0.95;
        popperAudio.play().catch((err) => {
          console.warn("Popper audio play error:", err);
        });
      }
    } catch (e) {
      console.warn("Audio element error:", e);
    }

    const ctx = getAudioContext();
    if (ctx) {
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(35, ctx.currentTime + 0.16);
        gain.gain.setValueAtTime(0.45, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
      } catch {
        // Audio fallback silent
      }
    }
  }, [getAudioContext]);

  const playCandleChime = useCallback(
    (index: number) => {
      const ctx = getAudioContext();
      if (!ctx) return;
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const notes = [523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77, 1046.5];
        const freq = notes[index % notes.length];
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.38);
      } catch {
        // Chime fallback silent
      }
    },
    [getAudioContext]
  );

  const handleCandleClick = useCallback(
    (index: number) => {
      if (candlesBlown) return;
      playCandleChime(index);
      setTappedCandles((prev) => ({ ...prev, [index]: true }));
      setTimeout(() => {
        setTappedCandles((prev) => ({ ...prev, [index]: false }));
      }, 600);
    },
    [candlesBlown, playCandleChime]
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (candlesBlown || e.pointerType === "touch") return;
    const now = performance.now();
    if (now - lastWindUpdateRef.current < 80) return;

    const movementX = e.movementX || 0;
    if (Math.abs(movementX) >= 2) {
      lastWindUpdateRef.current = now;
      const tilt = Math.max(-14, Math.min(14, movementX * 0.55));
      setWindTilt(tilt);

      if (windTimerRef.current) clearTimeout(windTimerRef.current);
      windTimerRef.current = setTimeout(() => {
        setWindTilt(0);
      }, 240);
    }
  };

  const handlePointerLeave = () => {
    setWindTilt(0);
    setHoveredCandleIndex(null);
  };

  const handleMakeWish = () => {
    if (candlesBlown || isWishing) return;
    setIsWishing(true);

    const ctx = getAudioContext();
    if (ctx) {
      try {
        const bufferSize = Math.floor(ctx.sampleRate * 0.75);
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * 0.08 * (1 - i / bufferSize);
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(450, ctx.currentTime);
        filter.frequency.linearRampToValueAtTime(120, ctx.currentTime + 0.75);

        noise.connect(filter);
        filter.connect(ctx.destination);
        noise.start();
      } catch {
        // Silent fallback
      }
    }

    setWindTilt(12);

    setTimeout(() => {
      setCandlesBlown(true);
      setIsWishing(false);
      setWindTilt(0);

      playPopperAudio();

      const isMobile = typeof window !== "undefined" && window.innerWidth < 640;
      const particleScale = isMobile ? 0.55 : 1;
      const luxuryColors = ["#B99A80", "#EDE4DC", "#781E30", "#4A101D", "#D4AF37", "#FFFFFF"];

      confetti({
        particleCount: Math.round(90 * particleScale),
        spread: 85,
        origin: { y: 0.65 },
        colors: luxuryColors,
        ticks: isMobile ? 150 : 200,
        gravity: 0.85,
        scalar: isMobile ? 1 : 1.15,
        disableForReducedMotion: true,
      });

      setTimeout(() => {
        playPopperAudio();
        confetti({
          particleCount: Math.round(50 * particleScale),
          angle: 60,
          spread: 60,
          origin: { x: 0.15, y: 0.7 },
          colors: luxuryColors,
          disableForReducedMotion: true,
        });
        confetti({
          particleCount: Math.round(50 * particleScale),
          angle: 120,
          spread: 60,
          origin: { x: 0.85, y: 0.7 },
          colors: luxuryColors,
          disableForReducedMotion: true,
        });
      }, 320);

      setTimeout(() => {
        confetti({
          particleCount: Math.round(40 * particleScale),
          spread: 95,
          origin: { y: 0.4 },
          colors: ["#B99A80", "#D4AF37", "#EDE4DC"],
          gravity: 0.65,
          scalar: 0.9,
          disableForReducedMotion: true,
        });
      }, 700);
    }, 750);
  };

  // 22 Candles placed symmetrically on exposed cake surfaces (all 22 100% unclipped):
  // - Tier 1 Top Deck: 10 candles (0..9)
  // - Tier 2 Left Ledge: 3 candles (10..12) | Right Ledge: 3 candles (13..15)
  // - Tier 3 Left Ledge: 3 candles (16..18) | Right Ledge: 3 candles (19..21)
  // Sum = 10 + 3 + 3 + 3 + 3 = 22 candles
  const renderCandle = (candleIndex: number, tier: 1 | 2 | 3, extinguishDelay: number) => (
    <RealisticCandle
      key={`candle-${candleIndex}`}
      index={candleIndex}
      tier={tier}
      isBlown={candlesBlown}
      extinguishDelay={extinguishDelay}
      windTilt={windTilt}
      isNearCursor={hoveredCandleIndex === candleIndex}
      isTapped={!!tappedCandles[candleIndex]}
      onCandleClick={handleCandleClick}
      onHoverChange={setHoveredCandleIndex}
    />
  );

  return (
    <section
      id="birthday-cake"
      className="relative min-h-screen py-24 sm:py-36 px-4 sm:px-6 flex flex-col items-center justify-center text-center z-10 scroll-mt-12"
    >
      {/* Shared SVG Gradients for all 22 Candle Flames */}
      <svg className="absolute w-0 h-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <defs>
          <linearGradient id="shared-flame-grad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#dc2626" />
            <stop offset="22%" stopColor="#ea580c" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="82%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
          <linearGradient id="shared-core-grad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
          <radialGradient id="shared-blue-base" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.9" />
            <stop offset="65%" stopColor="#1d4ed8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
      </svg>

      {/* Embedded Audio Element for Party Popper SFX */}
      <audio id="popper-sfx" preload="metadata">
        <source src="/music/popper.mp3" type="audio/mpeg" />
        <source src="/music/popper.m4a" type="audio/mp4" />
      </audio>

      {/* Ambient background candle glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110vw] sm:w-[760px] h-[520px] sm:h-[760px] pointer-events-none"
        style={{
          background:
            "radial-gradient(closest-side, rgba(74, 16, 29, 0.34) 0%, rgba(38, 9, 15, 0.14) 48%, rgba(9, 8, 9, 0) 100%)",
        }}
      />

      <motion.div
        className="max-w-2xl mx-auto w-full flex flex-col items-center relative z-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Title & Instructions */}
        <div className="mb-14 sm:mb-16">
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-ivory tracking-wide mb-3 font-normal">
            {cake.title}
          </h2>
          <p className="font-serif italic text-sm sm:text-base text-ivory/65 max-w-md mx-auto">
            {cake.instructions}
          </p>
        </div>

        {/* REALISTIC SEAMLESSLY STACKED 3-TIER CAKE WITH 22 CANDLES */}
        <div
          ref={cakeContainerRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative mb-14 flex flex-col items-center select-none w-full max-w-[500px] pt-10"
        >
          {/* ===================== TIER 1 (TOP TIER + 10 TOP CANDLES) ===================== */}
          <div className="relative flex flex-col items-center z-30">
            {/* 10 Candles standing flush on Tier 1 top deck */}
            <div className="flex justify-center items-end gap-[5px] sm:gap-[6px] -mb-0.5 z-30">
              {Array.from({ length: 10 }).map((_, i) =>
                renderCandle(i, 1, 0.32 + i * 0.035)
              )}
            </div>

            {/* Tier 1 Frosting Top Lip */}
            <div
              className="w-[168px] sm:w-[224px] h-2.5 sm:h-3 rounded-t-[50%] border-t border-[#5a2b3b]/70 relative z-10 -mb-1.5"
              style={{
                background:
                  "linear-gradient(90deg, #1d0c13 0%, #3d1b27 32%, #522434 50%, #371824 72%, #1a0a10 100%)",
              }}
            />

            {/* Tier 1 Cake Body (clean, realistic dark velvet ganache, zero text) */}
            <div
              className="relative w-[172px] sm:w-[228px] h-[64px] sm:h-[78px] shadow-[0_8px_18px_rgba(0,0,0,0.65)] flex flex-col items-center justify-center border-x border-antique-gold/20 overflow-hidden rounded-b-[4px]"
              style={{
                background:
                  "linear-gradient(90deg, #10060a 0%, #261018 18%, #3c1926 36%, #2c121b 65%, #16090e 86%, #0d0508 100%)",
              }}
            >
              {/* Soft vertical cylindrical lighting shade */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, transparent 30%, rgba(0,0,0,0.38) 100%)",
                }}
              />

              {/* Glossy Dark Chocolate Ganache Drips */}
              <svg
                className="absolute top-0 inset-x-0 w-full h-5 sm:h-6 text-[#17090f] fill-current"
                viewBox="0 0 100 26"
                preserveAspectRatio="none"
              >
                <path d="M 0,0 L 100,0 L 100,6 C 95,12 93,20 89,20 C 85,20 83,8 79,7 C 75,7 73,23 69,23 C 65,23 63,8 59,7 C 55,7 53,16 49,16 C 45,16 43,7 39,7 C 35,7 33,24 29,24 C 25,24 23,8 19,7 C 15,7 13,18 9,18 C 5,18 3,7 0,6 Z" />
              </svg>

              {/* Delicate Gold Leaf Flake */}
              <GoldLeafFlake className="absolute top-7 left-5 w-2.5 h-2 rotate-12 opacity-75" />
              <GoldLeafFlake className="absolute bottom-4 right-5 w-2 h-1.5 -rotate-45 opacity-70" />

              {/* Buttercream Pearl Rim resting on Tier 2 */}
              <div className="absolute bottom-0 inset-x-0.5 h-[7px]" style={pearlTrimStyle} />
            </div>
          </div>

          {/* ===================== TIER 2 (MIDDLE TIER + 6 SHOULDER CANDLES) ===================== */}
          <div className="relative flex flex-col items-center z-20 -mt-[2px]">
            {/* Tier 2 Left Ledge Candles (3) centered inside the 41px/58px exposed shoulder */}
            <div className="absolute bottom-full left-0 w-[41px] sm:w-[58px] flex justify-center items-end gap-[3px] sm:gap-[5px] -mb-1 z-30">
              {Array.from({ length: 3 }).map((_, i) =>
                renderCandle(10 + i, 2, 0.2 + i * 0.04)
              )}
            </div>

            {/* Tier 2 Right Ledge Candles (3) centered inside the 41px/58px exposed shoulder */}
            <div className="absolute bottom-full right-0 w-[41px] sm:w-[58px] flex justify-center items-end gap-[3px] sm:gap-[5px] -mb-1 z-30">
              {Array.from({ length: 3 }).map((_, i) =>
                renderCandle(13 + i, 2, 0.2 + (2 - i) * 0.04)
              )}
            </div>

            {/* Tier 2 Frosting Top Lip */}
            <div
              className="w-[250px] sm:w-[338px] h-2.5 sm:h-3 rounded-t-[50%] border-t border-[#522434]/65 relative z-10 -mb-1.5"
              style={{
                background:
                  "linear-gradient(90deg, #18090f 0%, #341621 32%, #481f2e 50%, #30141e 72%, #15080d 100%)",
              }}
            >
              {/* Realistic Contact Shadow under Tier 1 */}
              <div
                className="mx-auto w-[180px] sm:w-[238px] h-full"
                style={{
                  background:
                    "radial-gradient(closest-side, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0) 100%)",
                }}
              />
            </div>

            {/* Tier 2 Cake Body */}
            <div
              className="relative w-[254px] sm:w-[344px] h-[72px] sm:h-[88px] shadow-[0_10px_22px_rgba(0,0,0,0.7)] flex flex-col items-center justify-center border-x border-antique-gold/18 overflow-hidden rounded-b-[4px]"
              style={{
                background:
                  "linear-gradient(90deg, #0d0508 0%, #210d14 18%, #361622 36%, #261018 65%, #13070c 86%, #0b0407 100%)",
              }}
            >
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0.22) 0%, transparent 28%, rgba(0,0,0,0.4) 100%)",
                }}
              />

              {/* Glossy Dark Chocolate Ganache Drips */}
              <svg
                className="absolute top-0 inset-x-0 w-full h-5 sm:h-6 text-[#14070d] fill-current"
                viewBox="0 0 100 26"
                preserveAspectRatio="none"
              >
                <path d="M 0,0 L 100,0 L 100,6 C 96,14 94,21 90,21 C 86,21 84,8 80,7 C 76,7 74,22 70,22 C 66,22 64,8 60,7 C 56,7 54,17 50,17 C 46,17 44,8 40,7 C 36,7 34,23 30,23 C 26,23 24,8 20,7 C 16,7 14,18 10,18 C 6,18 4,7 0,6 Z" />
              </svg>

              {/* Subtle Gold Ribbon Band Accent (purely ornamental, zero text) */}
              <div className="relative z-10 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-antique-gold/25 to-transparent mt-2" />

              {/* Delicate Gold Leaf Flakes */}
              <GoldLeafFlake className="absolute top-8 right-7 w-2.5 h-2 rotate-45 opacity-70" />
              <GoldLeafFlake className="absolute bottom-5 left-8 w-2 h-1.5 -rotate-12 opacity-75" />

              {/* Buttercream Pearl Rim resting on Tier 3 */}
              <div className="absolute bottom-0 inset-x-0.5 h-[7px]" style={pearlTrimStyle} />
            </div>
          </div>

          {/* ===================== TIER 3 (BOTTOM TIER + 6 SHOULDER CANDLES) ===================== */}
          <div className="relative flex flex-col items-center z-10 -mt-[2px]">
            {/* Tier 3 Left Ledge Candles (3) centered inside the 41px/58px exposed shoulder */}
            <div className="absolute bottom-full left-0 w-[41px] sm:w-[58px] flex justify-center items-end gap-[3px] sm:gap-[5px] -mb-1 z-20">
              {Array.from({ length: 3 }).map((_, i) =>
                renderCandle(16 + i, 3, 0.08 + i * 0.04)
              )}
            </div>

            {/* Tier 3 Right Ledge Candles (3) centered inside the 41px/58px exposed shoulder */}
            <div className="absolute bottom-full right-0 w-[41px] sm:w-[58px] flex justify-center items-end gap-[3px] sm:gap-[5px] -mb-1 z-20">
              {Array.from({ length: 3 }).map((_, i) =>
                renderCandle(19 + i, 3, 0.08 + (2 - i) * 0.04)
              )}
            </div>

            {/* Tier 3 Frosting Top Lip */}
            <div
              className="w-[332px] sm:w-[454px] h-2.5 sm:h-3 rounded-t-[50%] border-t border-[#4b2030]/60 relative z-10 -mb-1.5"
              style={{
                background:
                  "linear-gradient(90deg, #13060c 0%, #2c111b 32%, #3e1927 50%, #281018 72%, #11060a 100%)",
              }}
            >
              {/* Realistic Contact Shadow under Tier 2 */}
              <div
                className="mx-auto w-[262px] sm:w-[354px] h-full"
                style={{
                  background:
                    "radial-gradient(closest-side, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0) 100%)",
                }}
              />
            </div>

            {/* Tier 3 Cake Body */}
            <div
              className="relative w-[336px] sm:w-[460px] h-[80px] sm:h-[98px] shadow-[0_14px_28px_rgba(0,0,0,0.75)] flex flex-col items-center justify-center border-x border-antique-gold/18 overflow-hidden rounded-b-[6px]"
              style={{
                background:
                  "linear-gradient(90deg, #0b0407 0%, #1c0b11 18%, #2e121c 36%, #200d14 65%, #11060a 86%, #090305 100%)",
              }}
            >
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0.24) 0%, transparent 25%, rgba(0,0,0,0.45) 100%)",
                }}
              />

              {/* Glossy Dark Chocolate Ganache Drips */}
              <svg
                className="absolute top-0 inset-x-0 w-full h-5 sm:h-6 text-[#11050a] fill-current"
                viewBox="0 0 100 26"
                preserveAspectRatio="none"
              >
                <path d="M 0,0 L 100,0 L 100,6 C 97,13 95,21 92,21 C 89,21 87,8 84,7 C 81,7 79,22 76,22 C 73,22 71,8 68,7 C 65,7 63,17 60,17 C 57,17 55,8 52,7 C 49,7 47,23 44,23 C 41,23 39,8 36,7 C 33,7 31,18 28,18 C 25,18 23,8 20,7 C 17,7 15,21 12,21 C 9,21 7,8 4,7 C 2,7 1,7 0,6 Z" />
              </svg>

              {/* Subtle Gold Leaf Flakes */}
              <GoldLeafFlake className="absolute top-8 left-12 w-2.5 h-2 -rotate-12 opacity-70" />
              <GoldLeafFlake className="absolute top-9 right-14 w-3 h-2 rotate-45 opacity-70" />
              <GoldLeafFlake className="absolute bottom-5 left-1/3 w-2 h-1.5 rotate-12 opacity-75" />

              {/* Buttercream Pearl Rim resting on Platter */}
              <div className="absolute bottom-0 inset-x-1 h-[7px]" style={pearlTrimStyle} />
            </div>
          </div>

          {/* ===================== CAKE STAND & PEDESTAL ===================== */}
          <div
            className="relative w-[354px] sm:w-[488px] max-w-[calc(100vw-20px)] h-4 sm:h-5 rounded-full shadow-[0_12px_24px_rgba(0,0,0,0.85)] border-t border-white/40 flex items-center justify-center -mt-[2px] z-20"
            style={{
              background:
                "linear-gradient(90deg, #8c6d48 0%, #d4b896 25%, #f7ebd4 50%, #d4b896 75%, #8c6d48 100%)",
            }}
          >
            <div className="w-[94%] h-[60%] rounded-full bg-gradient-to-b from-[#1c1216] to-[#0a0508] opacity-90 border-t border-antique-gold/40" />
          </div>

          <div
            className="w-24 sm:w-36 h-5 sm:h-7 shadow-lg clip-pedestal border-x border-antique-gold/30"
            style={{
              background:
                "linear-gradient(90deg, #20140e 0%, #947659 25%, #d4b896 50%, #947659 75%, #20140e 100%)",
            }}
          />

          <div
            className="w-36 sm:w-52 h-3.5 sm:h-4 rounded-b-xl shadow-2xl border-t border-antique-gold/50"
            style={{
              background:
                "linear-gradient(90deg, #170e0a 0%, #8c6d48 25%, #d4b896 50%, #8c6d48 75%, #170e0a 100%)",
            }}
          />

          {/* Table Ambient Floor Drop Shadow */}
          <div
            className="w-[300px] sm:w-[480px] h-7 -mt-1 pointer-events-none"
            style={{
              background:
                "radial-gradient(closest-side, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0) 100%)",
            }}
          />
        </div>

        {/* Action Button & Post-Wish Celebration Section */}
        {!candlesBlown ? (
          <button
            onClick={handleMakeWish}
            disabled={isWishing}
            type="button"
            className="group relative inline-flex items-center justify-center px-9 sm:px-12 py-4 bg-surface-dark border border-antique-gold/40 text-ivory font-sans text-xs sm:text-sm tracking-[0.3em] uppercase font-medium hover:bg-burgundy hover:border-antique-gold/70 transition-colors duration-300 shadow-xl shadow-black/60 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
          >
            <span>{isWishing ? "Blowing out..." : cake.buttonText}</span>
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4 max-w-lg mx-auto py-6"
          >
            <span className="font-serif italic text-sm tracking-[0.25em] uppercase text-antique-gold/80 block">
              {cake.afterWishMessage}
            </span>
            <p className="font-serif italic text-lg sm:text-2xl text-ivory/90 leading-relaxed font-light">
              “{cake.quote}”
            </p>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
};
