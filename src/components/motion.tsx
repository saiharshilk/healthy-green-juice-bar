"use client";

import { LazyMotion, MotionConfig, m, useReducedMotion } from "framer-motion";
import { useEffect, type ReactNode } from "react";

const loadFeatures = () => import("./motion-features").then((r) => r.default);

/** Loads animation features lazily and honours the OS reduced-motion setting. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

const EASE = [0.2, 0.7, 0.2, 1] as const;

/** Fade-and-rise once when scrolled into view. `index` staggers siblings. */
export function Reveal({
  children,
  index = 0,
  className,
}: {
  children: ReactNode;
  index?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={reduce ? { duration: 0 } : { duration: 0.5, delay: Math.min(index * 0.08, 0.32), ease: EASE }}
    >
      {children}
    </m.div>
  );
}

/**
 * Drifts its children upward as the page scrolls (one shared passive listener,
 * CSS variable, no layout reads). Off under reduced motion.
 */
export function Drift({
  children,
  distance = 60,
  className = "",
}: {
  children: ReactNode;
  distance?: number;
  className?: string;
}) {
  useEffect(() => startDriftLoop(), []);
  return (
    <div
      className={`${className} will-change-transform motion-safe:[transform:translate3d(0,calc(var(--drift,0)*-1px*var(--d)),0)]`}
      style={{ ["--d" as string]: distance / 900 }}
    >
      {children}
    </div>
  );
}

let driftUsers = 0;
let driftCleanup: (() => void) | null = null;
function startDriftLoop() {
  driftUsers++;
  if (driftUsers === 1) {
    let frame = 0;
    const update = () => {
      frame = 0;
      document.documentElement.style.setProperty("--drift", String(Math.min(window.scrollY, 900)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    driftCleanup = () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }
  return () => {
    driftUsers--;
    if (driftUsers === 0) driftCleanup?.();
  };
}
