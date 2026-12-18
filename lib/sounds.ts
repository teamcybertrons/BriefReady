"use client";

export type SoundKind = "click" | "toggle" | "analyse" | "success" | "error";

export const SOUND_STORAGE_KEY = "briefready-sounds-enabled";

let sharedCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    try {
      sharedCtx = new AudioCtx();
    } catch {
      return null;
    }
  }
  if (sharedCtx.state === "suspended") {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  endFreq: number | null,
  startOffset: number,
  duration: number,
  gainPeak: number,
  type: OscillatorType = "sine"
) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== null) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
  }
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSound(kind: SoundKind, enabled = true) {
  if (!enabled) return;
  const ctx = getContext();
  if (!ctx) return;
  try {
    switch (kind) {
      case "click":
        playTone(ctx, 560, 420, 0, 0.045, 0.032, "sine");
        break;
      case "toggle":
        playTone(ctx, 640, 780, 0, 0.055, 0.03, "triangle");
        break;
      case "analyse":
        playTone(ctx, 440, 520, 0, 0.11, 0.038, "sine");
        playTone(ctx, 554.37, 659.25, 0.08, 0.15, 0.035, "sine");
        break;
      case "success":
        playTone(ctx, 523.25, null, 0, 0.14, 0.04, "sine");
        playTone(ctx, 659.25, null, 0.07, 0.18, 0.038, "sine");
        playTone(ctx, 783.99, null, 0.14, 0.24, 0.032, "sine");
        break;
      case "error":
        playTone(ctx, 240, 190, 0, 0.1, 0.04, "triangle");
        playTone(ctx, 200, 160, 0.1, 0.14, 0.038, "triangle");
        break;
    }
  } catch {
    // Ignore audio errors on restricted devices
  }
}
