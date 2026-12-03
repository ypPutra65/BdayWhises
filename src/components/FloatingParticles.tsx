"use client";

import React, { useEffect, useRef } from "react";

interface FloatingParticlesProps {
  count?: number;
}

interface Particle {
  x: number;
  y: number;
  z: number; // 3D depth simulation (0.15 = far, 1.0 = close)
  drawRadius: number;
  vx: number;
  vy: number;
  swaySpeed: number;
  swayAmount: number;
  swayAngle: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  spriteIndex: 0 | 1;
}

// Pre-bake warm golden bokeh glow onto a tiny offscreen canvas so each frame
// only calls fast GPU texture blits (drawImage) instead of slow radial gradients + shadowBlur.
function createBokehSprite(warmVariant: boolean): HTMLCanvasElement {
  const size = 96;
  const half = size / 2;
  const sprite = document.createElement("canvas");
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext("2d");
  if (!sctx) return sprite;

  const grad = sctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.11, "rgba(255, 251, 235, 0.96)");
  grad.addColorStop(
    0.24,
    warmVariant ? "rgba(254, 240, 138, 0.72)" : "rgba(253, 230, 138, 0.68)"
  );
  grad.addColorStop(
    0.48,
    warmVariant ? "rgba(245, 158, 11, 0.34)" : "rgba(234, 179, 8, 0.3)"
  );
  grad.addColorStop(0.76, "rgba(217, 119, 6, 0.1)");
  grad.addColorStop(1, "rgba(217, 119, 6, 0)");

  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, size, size);

  return sprite;
}

export const FloatingParticles: React.FC<FloatingParticlesProps> = ({ count = 75 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let isMobile = width < 768;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      isMobile = width < 768;
    };

    window.addEventListener("resize", handleResize, { passive: true });

    const sprites: [HTMLCanvasElement, HTMLCanvasElement] = [
      createBokehSprite(true),
      createBokehSprite(false),
    ];

    const areaCap = Math.floor((width * height) / 16000) + 28;
    const actualCount = isMobile
      ? Math.min(count, 32, areaCap)
      : Math.min(count, areaCap);

    const particles: Particle[] = [];
    for (let i = 0; i < actualCount; i++) {
      const z = Math.pow(Math.random(), 1.8) * 0.85 + 0.15;
      const coreRadius =
        z > 0.75 ? Math.random() * 1.5 + 2.2 : Math.random() * 1.0 + 0.85;
      const haloRadius =
        coreRadius * (z > 0.7 ? Math.random() * 4.5 + 4.5 : Math.random() * 3.8 + 3.2);

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        drawRadius: haloRadius,
        vx: (Math.random() - 0.5) * 0.25 * z,
        vy: (-Math.random() * 0.42 - 0.14) * z,
        swaySpeed: Math.random() * 0.015 + 0.006,
        swayAmount: (Math.random() * 1.2 + 0.4) * z,
        swayAngle: Math.random() * Math.PI * 2,
        baseAlpha: Math.random() * 0.35 + (z > 0.7 ? 0.65 : 0.45),
        twinkleSpeed: Math.random() * 0.025 + 0.01,
        twinklePhase: Math.random() * Math.PI * 2,
        spriteIndex: i % 2 === 0 ? 0 : 1,
      });
    }

    let lastTime = 0;
    const frameInterval = isMobile ? 33 : 16; // ~30fps smooth throttle on mobile, 60fps desktop

    const drawFrame = (dtScale: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "screen";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.swayAngle += p.swaySpeed * dtScale;
          p.x += (p.vx + Math.sin(p.swayAngle) * (p.swayAmount * 0.25)) * dtScale;
          p.y += p.vy * dtScale;
          p.twinklePhase += p.twinkleSpeed * dtScale;

          if (p.y < -p.drawRadius * 2) {
            p.y = height + p.drawRadius * 2;
            p.x = Math.random() * width;
          }
          if (p.x < -p.drawRadius * 2) p.x = width + p.drawRadius * 2;
          if (p.x > width + p.drawRadius * 2) p.x = -p.drawRadius * 2;
        }

        const twinkle = (Math.sin(p.twinklePhase) + 1) * 0.5;
        ctx.globalAlpha = p.baseAlpha * 0.65 + twinkle * (p.baseAlpha * 0.35);

        const diameter = p.drawRadius * 2;
        ctx.drawImage(
          sprites[p.spriteIndex],
          p.x - p.drawRadius,
          p.y - p.drawRadius,
          diameter,
          diameter
        );
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    if (prefersReducedMotion) {
      drawFrame(0);
      return () => {
        window.removeEventListener("resize", handleResize);
      };
    }

    const loop = (timestamp: number) => {
      animationFrameId = requestAnimationFrame(loop);

      if (document.hidden) return;

      if (!lastTime) {
        lastTime = timestamp;
        drawFrame(1);
        return;
      }

      const elapsed = timestamp - lastTime;
      if (elapsed < frameInterval) return;

      // Normalize movement speed to 60fps baseline so 30fps mobile moves at identical pace
      const dtScale = Math.min(elapsed / 16.667, 3);
      lastTime = timestamp;
      drawFrame(dtScale);
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [count]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden">
      {/* Subtle warm amber ambient vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(69, 26, 3, 0.14) 0%, rgba(69, 26, 3, 0) 58%, rgba(0, 0, 0, 0.48) 100%)",
        }}
      />

      {/* Floating Golden Light Canvas */}
      <canvas
        ref={canvasRef}
        className="h-full w-full opacity-90"
        aria-hidden="true"
      />
    </div>
  );
};
