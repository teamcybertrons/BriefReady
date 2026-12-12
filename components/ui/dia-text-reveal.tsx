"use client";

import { useEffect } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";

// Adapted from Magic UI Dia Text Reveal (MIT). See THIRD_PARTY_NOTICES.md.
const BAND_HALF = 17;
const START = -BAND_HALF;
const END = 100 + BAND_HALF;
const COLORS = ["#3060f8", "#5c87ff", "#a9d4ff", "#e0efff", "#346dfd"];
const TEXT = "var(--ink)";
const sweepEase = (t: number) => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;

function gradient(position: number) {
  const start = position - BAND_HALF;
  const end = position + BAND_HALF;
  if (start >= 100) return `linear-gradient(90deg, ${TEXT}, ${TEXT})`;

  const stops = start > 0 ? [`${TEXT} 0%`, `${TEXT} ${start.toFixed(2)}%`] : [];
  COLORS.forEach((color, index) => {
    const stop = start + index * 2 * BAND_HALF / (COLORS.length - 1);
    stops.push(`${color} ${stop.toFixed(2)}%`);
  });
  if (end < 100) stops.push(`transparent ${end.toFixed(2)}%`, "transparent 100%");
  return `linear-gradient(90deg, ${stops.join(", ")})`;
}

export function DiaTextReveal({ text, onComplete }: { text: string; onComplete: () => void }) {
  const reducedMotion = useReducedMotion();
  const sweep = useMotionValue(START);
  const backgroundImage = useTransform(sweep, gradient);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }
    sweep.set(START);
    const animation = animate(sweep, END, { duration: 1.35, delay: .1, ease: sweepEase, onComplete });
    return () => animation.stop();
  }, [onComplete, reducedMotion, sweep]);

  return (
    <motion.span
      className="dia-text-reveal"
      data-dia-reveal=""
      style={{ backgroundImage, color: "transparent", backgroundClip: "text", WebkitBackgroundClip: "text" }}
    >
      {text}
    </motion.span>
  );
}
