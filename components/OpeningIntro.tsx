"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HandwritingSvg } from "./ui/handwriting-svg";

export function OpeningIntro({ children }: { children: ReactNode }) {
  const [showing, setShowing] = useState(true);
  const [done, setDone] = useState(false);
  const completeTimer = useRef<number | null>(null);

  const finish = useCallback(() => {
    setShowing(false);
  }, []);

  useEffect(() => {
    try {
      document.documentElement.dataset.theme =
        localStorage.getItem("briefready-dashboard-theme") === "dark" ? "dark" : "light";
    } catch {}
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShowing(false);
      setDone(true);
      return;
    }
    const fallback = window.setTimeout(finish, 2800);
    function skip(event: KeyboardEvent) {
      if (event.key === "Escape") finish();
    }
    window.addEventListener("keydown", skip);
    return () => {
      window.clearTimeout(fallback);
      if (completeTimer.current !== null) window.clearTimeout(completeTimer.current);
      window.removeEventListener("keydown", skip);
    };
  }, [finish]);

  return (
    <>
      {children}
      {!done && (
        <AnimatePresence onExitComplete={() => setDone(true)}>
          {showing && (
            <motion.div
              key="opening"
              className="opening-intro"
              role="status"
              aria-label="Opening BriefReady"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, filter: "blur(8px)", transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
              style={{ pointerEvents: showing ? "auto" : "none" }}
            >
              <div className="opening-intro-content" aria-hidden="true">
                <div className="opening-intro-wordmark">
                  <HandwritingSvg
                    text="BriefReady"
                    width={420}
                    height={120}
                    fontSize={72}
                    strokeWidth={1.6}
                    delay={0.15}
                    duration={1.9}
                    className="h-auto w-[min(86vw,420px)] text-foreground"
                    onComplete={() => {
                      if (completeTimer.current !== null) window.clearTimeout(completeTimer.current);
                      completeTimer.current = window.setTimeout(finish, 180);
                    }}
                  />
                </div>
                <p>Team Cybertrons</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </>
  );
}
