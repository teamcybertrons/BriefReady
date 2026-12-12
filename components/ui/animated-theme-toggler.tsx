"use client";

import { useRef } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";

// Circle reveal adapted from Magic UI (MIT). See THIRD_PARTY_NOTICES.md.
type Theme = "light" | "dark";

export function AnimatedThemeToggler({ theme, onThemeChange }: {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
}) {
  const active = useRef(false);
  const dark = theme === "dark";

  function toggle(button: HTMLButtonElement) {
    if (active.current) return;
    const apply = () => onThemeChange(dark ? "light" : "dark");
    if (typeof document.startViewTransition !== "function" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        document.visibilityState !== "visible") {
      apply();
      return;
    }

    const bounds = button.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const radius = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
    // Percentages keep the wipe centered on the button at fractional display scales.
    const point = `${x / w * 100}% ${y / h * 100}%`;
    const distance = radius / (Math.hypot(w, h) / Math.SQRT2) * 100;
    const root = document.documentElement;
    const clear = () => {
      delete root.dataset.themeTransition;
      root.style.removeProperty("--theme-wipe-from");
      root.style.removeProperty("--theme-wipe-to");
      active.current = false;
    };

    active.current = true;
    root.dataset.themeTransition = "circle";
    root.style.setProperty("--theme-wipe-from", `circle(0% at ${point})`);
    root.style.setProperty("--theme-wipe-to", `circle(${distance}% at ${point})`);
    try {
      const transition = document.startViewTransition(() => flushSync(apply));
      void transition.ready.catch(() => {});
      void transition.finished.then(clear, clear);
    } catch {
      clear();
      apply();
    }
  }

  return (
    <button
      className="theme"
      type="button"
      onClick={event => toggle(event.currentTarget)}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
    >
      {dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    </button>
  );
}
