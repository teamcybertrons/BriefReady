"use client";

import type { AriaAttributes, ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

// Adapted from Magic UI Blur Fade (MIT). See THIRD_PARTY_NOTICES.md.
const elements = {
  div: motion.div,
  section: motion.section,
  aside: motion.aside,
  nav: motion.nav,
  main: motion.main,
  details: motion.details,
  footer: motion.footer,
  p: motion.p,
};

type BlurFadeProps = AriaAttributes & {
  as?: keyof typeof elements;
  children: ReactNode;
  className?: string;
  id?: string;
  role?: string;
  duration?: number;
  delay?: number;
  offset?: number;
  direction?: "up" | "down" | "left" | "right";
  blur?: string;
};

export function BlurFade({
  as = "div",
  children,
  duration = .4,
  delay = 0,
  offset = 6,
  direction = "down",
  blur = "6px",
  ...props
}: BlurFadeProps) {
  const reducedMotion = useReducedMotion();
  const axis = direction === "left" || direction === "right" ? "x" : "y";
  const variants: Variants = {
    hidden: {
      [axis]: direction === "down" || direction === "right" ? -offset : offset,
      opacity: 0,
      filter: `blur(${blur})`,
    },
    visible: {
      x: 0,
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transitionEnd: { filter: "none" },
    },
  };

  const Element = elements[as];
  return (
    <Element
      {...props}
      data-blur-fade=""
      initial={reducedMotion ? false : "hidden"}
      animate="visible"
      variants={variants}
      transition={{ delay: reducedMotion ? 0 : delay, duration: reducedMotion ? 0 : duration, ease: "easeOut" }}
    >
      {children}
    </Element>
  );
}
