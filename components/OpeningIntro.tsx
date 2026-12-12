"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Layers3 } from "lucide-react";
import { DiaTextReveal } from "./ui/dia-text-reveal";

export function OpeningIntro({ children }: { children: ReactNode }) {
  const [showing, setShowing] = useState(true);
  const [ready, setReady] = useState(false);
  const finish = useCallback(() => setShowing(false), []);

  useEffect(() => {
    if (ready) return;
    try {
      document.documentElement.dataset.theme =
        localStorage.getItem("briefready-dashboard-theme") === "dark" ? "dark" : "light";
    } catch {}
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReady(true);
      return;
    }
    const fallback = window.setTimeout(finish, 2400);
    function skip(event: KeyboardEvent) {
      if (event.key === "Escape") finish();
    }
    window.addEventListener("keydown", skip);
    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("keydown", skip);
    };
  }, [finish, ready]);

  if (ready) return children;
  return (
    <AnimatePresence onExitComplete={() => setReady(true)}>
      {showing && (
        <motion.div
          key="opening"
          className="opening-intro"
          role="status"
          aria-label="Opening BriefReady"
          exit={{ opacity: 0 }}
          transition={{ duration: .26, ease: "easeInOut" }}
        >
          <div className="opening-intro-content" aria-hidden="true">
            <div className="opening-intro-mark"><Layers3 /></div>
            <div className="opening-intro-wordmark">
              <DiaTextReveal text="BriefReady" onComplete={finish} />
            </div>
            <p>Team Cybertrons</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
