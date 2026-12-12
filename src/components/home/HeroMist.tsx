"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

type MistPhase = "boot" | "opening" | "hold" | "content";

type Particle = {
  id: number;
  left: string;
  size: number;
  blur: number;
  delay: number;
  duration: number;
  opacity: number;
  drift: number;
};

function buildParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => {
    const near = i % 3 === 0;
    return {
      id: i,
      left: `${(i * 13.7) % 100}%`,
      size: near ? 4 + (i % 6) : 8 + (i % 12),
      blur: near ? 0.4 : 2.5 + (i % 5),
      delay: (i % 14) * 0.1,
      duration: near ? 1.2 + (i % 5) * 0.12 : 1.9 + (i % 7) * 0.18,
      opacity: near ? 0.65 : 0.26 + (i % 5) * 0.07,
      drift: ((i % 9) - 4) * 12,
    };
  });
}

export function HeroMist({ phase }: { phase: MistPhase }) {
  const particles = useMemo(() => buildParticles(28), []);
  const active = phase === "opening" || phase === "hold" || phase === "content";
  const impact = phase === "hold";
  const settle = phase === "content";

  const layerOpacity = !active ? 0 : impact ? 0.95 : settle ? 0.35 : 0.8;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      aria-hidden
    >
      {/* Brume qui monte avec le paysage (bas → haut) */}
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{
          opacity: layerOpacity,
          background: impact
            ? "linear-gradient(to top, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.28) 40%, rgba(255,255,255,0.06) 100%)"
            : "linear-gradient(to top, rgba(255,255,255,0.36) 0%, rgba(255,255,255,0.14) 45%, rgba(255,255,255,0.02) 100%)",
        }}
        transition={{ duration: impact ? 0.3 : 0.85, ease: [0.16, 1, 0.3, 1] }}
      />

      <motion.div
        className="absolute inset-0 bg-white"
        initial={false}
        animate={{ opacity: impact ? 0.22 : 0 }}
        transition={{ duration: impact ? 0.15 : 0.7, ease: "easeOut" }}
      />

      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute bottom-0 rounded-full bg-white"
          style={{
            left: p.left,
            width: p.size,
            height: p.size * (1.8 + (p.id % 3) * 0.5),
            filter: `blur(${p.blur}px)`,
            willChange: "transform, opacity",
          }}
          initial={{ y: "15%", opacity: 0, x: 0, scale: 0.8 }}
          animate={
            active
              ? {
                  y: ["15%", "-125%"],
                  x: [0, p.drift],
                  scale: [0.85, 1.15, 1],
                  opacity: settle
                    ? [0, p.opacity * 0.4, 0]
                    : impact
                      ? [0, Math.min(1, p.opacity * 1.4), p.opacity * 0.65, 0]
                      : [0, p.opacity, p.opacity * 0.7, 0],
                }
              : { y: "15%", opacity: 0, x: 0, scale: 0.8 }
          }
          transition={{
            duration: impact ? p.duration * 0.55 : p.duration,
            delay: p.delay,
            ease: [0.28, 0.05, 0.25, 1],
            repeat: settle ? 0 : active ? Infinity : 0,
            repeatDelay: settle ? 0 : 0.02,
          }}
        />
      ))}
    </div>
  );
}
