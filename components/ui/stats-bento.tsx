"use client";
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { AlertCircle } from "lucide-react";

export interface StatsBentoProps {
  score?: number;
  confirmed?: number;
  total?: number;
  unclear?: number;
  missing?: number;
  onSelectFilter?: (state: "Confirmed" | "Unclear" | "Missing") => void;
}

const popSpring = { type: "spring" as const, stiffness: 380, damping: 26, mass: 0.85 };

export const StatsBento = ({
  score,
  confirmed,
  total,
  unclear,
  missing,
  onSelectFilter,
}: StatsBentoProps) => {
  const reducedMotion = useReducedMotion();
  const hasData = typeof score === "number";
  const readinessBars = hasData
    ? Array.from({ length: 11 }, (_, i) =>
        Math.max(18, Math.min(100, Math.round(((i + 1) / 11) * (score || 10))))
      )
    : [10, 20, 40, 30, 60, 50, 80, 70, 90, 100, 110];

  const jumpTo = (state: "Confirmed" | "Unclear" | "Missing") => {
    onSelectFilter?.(state);
    document.getElementById("output")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const pop = (index: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { ...popSpring, delay: 0.08 + index * 0.08 },
        };

  return (
    <section className="mb-5 w-full" aria-label="Analysis overview">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:grid-rows-2">
        {/* Primary Stat */}
        <motion.a
          {...pop(0)}
          href="#output"
          className="readiness-card-primary relative flex flex-col justify-between overflow-hidden rounded-3xl bg-primary p-8 text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5 md:col-span-3 md:row-span-2 md:p-10"
        >
          <div className="readiness-arc" aria-hidden="true" />
          <div
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, currentColor 0px, currentColor 1px, transparent 1px, transparent 10px)",
              WebkitMaskImage:
                "radial-gradient(ellipse 80% 50% at 100% 0%, #000 70%, transparent 110%)",
              maskImage:
                "radial-gradient(ellipse 80% 50% at 100% 0%, #000 70%, transparent 110%)",
            }}
          />
          <div className="relative z-10">
            <span className="mb-6 inline-block rounded-full bg-primary-foreground/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-primary-foreground/80">
              {hasData ? "Project Readiness" : "Market Share"}
            </span>
            <h3 className="text-5xl font-bold tracking-tighter text-primary-foreground tabular-nums md:text-6xl">
              {hasData ? `${score}%` : "64%"}
            </h3>
          </div>
          <p className="relative z-10 mt-6 max-w-xs text-sm text-primary-foreground/75">
            {hasData
              ? `${confirmed ?? 0} of ${total ?? 0} findings confirmed with explicit source evidence.`
              : "Dominating the cloud-native infrastructure market for venture-backed startups."}
          </p>
          <div className="readiness-mini-bar relative z-10" aria-hidden="true">
            <i style={{ width: `${hasData ? score : 64}%` }} />
          </div>
        </motion.a>

        {/* Secondary Stat A */}
        <motion.button
          {...pop(1)}
          type="button"
          onClick={() => jumpTo("Confirmed")}
          className="flex items-center justify-between rounded-3xl border border-border bg-muted p-7 text-left transition-transform duration-200 hover:-translate-y-0.5 md:col-span-3 md:p-8"
        >
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {hasData ? "Confirmed" : "Growth"}
            </p>
            <p className="text-3xl font-bold tracking-tight text-foreground tabular-nums">
              {hasData ? confirmed ?? 0 : "+240%"}
            </p>
            {hasData && (
              <p className="mt-1 text-xs text-muted-foreground">
                Explicit requirements
              </p>
            )}
          </div>
          <div className="flex h-9 items-end gap-1" aria-hidden="true">
            {readinessBars.map((h, i) => (
              <div
                key={i}
                className="w-1.5 rounded-full bg-foreground"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </motion.button>

        {/* Tertiary Stat B */}
        <motion.button
          {...pop(2)}
          type="button"
          onClick={() => jumpTo("Missing")}
          className="flex flex-col justify-center rounded-3xl border border-border bg-card p-6 text-center transition-transform duration-200 hover:-translate-y-0.5 md:col-span-1"
        >
          <p className="text-2xl font-bold tracking-tight text-foreground tabular-nums">
            {hasData ? missing ?? 0 : "12"}
          </p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            {hasData ? "Missing" : "Awards"}
          </p>
        </motion.button>

        {/* Tertiary Stat C */}
        <motion.button
          {...pop(3)}
          type="button"
          onClick={() => jumpTo("Unclear")}
          className="flex items-center gap-4 rounded-3xl border border-border bg-muted p-6 text-left transition-transform duration-200 hover:-translate-y-0.5 md:col-span-2"
        >
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background font-semibold text-foreground shadow-sm">
            {hasData ? <AlertCircle className="h-5 w-5" aria-hidden="true" /> : "★"}
          </div>
          <div>
            <p className="text-base font-bold leading-none text-foreground tabular-nums">
              {hasData ? `${unclear ?? 0} Unclear` : "4.9 / 5.0"}
            </p>
            <p className="mt-1.5 text-xs font-semibold text-muted-foreground">
              {hasData ? "Needs clarification" : "G2 Peer Reviews"}
            </p>
          </div>
        </motion.button>
      </div>
    </section>
  );
};

export default StatsBento;
