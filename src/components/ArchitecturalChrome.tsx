"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const CROSSHAIRS = [
  "-left-[5px] text-white/30",
  "-right-[5px] text-white/30",
  "left-1/2 hidden -translate-x-1/2 text-white/25 lg:block",
];

export function ArchitecturalChrome() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });
  const [pctText, setPctText] = useState("00");

  useEffect(
    () => scrollYProgress.on("change", (v) => setPctText(String(Math.max(0, Math.min(100, Math.round(v * 100)))).padStart(2, "0"))),
    [scrollYProgress]
  );

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] opacity-[0.035] mix-blend-overlay">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <filter id="cinema-film-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#cinema-film-grain)" />
        </svg>
      </div>

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative h-full w-full border-x border-white/[0.06]">
          <div className="absolute inset-y-0 left-1/2 hidden w-px bg-white/[0.04] lg:block" />
        </div>
      </div>

      <aside aria-hidden="true" className="pointer-events-none fixed right-2.5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 md:flex lg:right-4">
        <span className="font-mono text-[9px] tabular-nums tracking-[0.14em] text-[#8A8F9E]/80">00</span>
        <div className="relative h-36 w-px bg-white/[0.12]">
          {[0, 0.25, 0.5, 0.75, 1].map((t) => (
            <span key={t} style={{ top: `${t * 100}%` }} className="absolute left-1/2 h-px w-2 -translate-x-1/2 bg-white/[0.18]" />
          ))}
          <motion.div style={{ scaleY: smoothProgress, transformOrigin: "top" }} className="accent-transition absolute inset-0 w-px bg-[var(--brand-accent)]" />
        </div>
        <span className="accent-transition font-mono text-[10px] font-medium tabular-nums tracking-[0.08em] text-[var(--brand-accent)]">{pctText}%</span>
      </aside>
    </>
  );
}

export function SectionCrosshairs() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 mx-auto max-w-7xl px-5 sm:px-8">
      <div className="relative h-0 w-full">
        {CROSSHAIRS.map((cls) => (
          <span key={cls} className={`absolute -top-[7px] select-none font-mono text-[11px] leading-none ${cls}`}>+</span>
        ))}
      </div>
    </div>
  );
}
