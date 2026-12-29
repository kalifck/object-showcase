"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import type { ColorwayConfig, ProductConfig } from "@/config/types";
import { asset } from "@/lib/asset";
import { EASE_OUT } from "@/lib/motion";
import { SectionCrosshairs } from "./ArchitecturalChrome";
import { EditorialTitle } from "./ui";
import { XraySchematics } from "./XraySchematics";

interface AnatomyStageProps {
  config: ProductConfig;
  selectedColorway: ColorwayConfig;
}

export function AnatomyStage({ config, selectedColorway }: AnatomyStageProps) {
  const { anatomy, xrayKind } = config;
  const layers = anatomy.explodedLayers;
  const trackRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progressNum, setProgressNum] = useState(0);

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  useEffect(() => setActiveIndex(0), [config.id]);

  useEffect(() => {
    const cps = anatomy.hotspots.map((h) => h.checkpoint);
    return scrollYProgress.on("change", (v) => {
      setProgressNum(v);
      let idx = 0;
      for (let i = 1; i < cps.length; i++) if (v >= (cps[i - 1] + cps[i]) / 2) idx = i;
      setActiveIndex(idx);
    });
  }, [scrollYProgress, anatomy.hotspots]);

  const vesselScale = useTransform(scrollYProgress, [0, 0.14, 0.85, 1], [0.92, 0.94, 0.92, 0.9]);
  const vesselY = useTransform(scrollYProgress, [0, 0.5, 1], [14, 4, -2]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 54]);
  const ringOpacity = useTransform(scrollYProgress, [0, 0.12, 0.92, 1], [0.22, 0.78, 0.78, 0.4]);
  const caliperDraw = useTransform(scrollYProgress, [0, 0.12], [0.35, 1]);
  const leaderDraw = useTransform(scrollYProgress, [0.02, 0.18], [0, 1]);

  const lidLift = layers?.lidLiftPct ?? "-7.2%";
  const accLift = layers?.accessoryLiftPct ?? "-12.2%";
  const lidY = useTransform(scrollYProgress, [0.04, 0.24, 1], ["0%", lidLift, lidLift]);
  const accessoryY = useTransform(scrollYProgress, [0.04, 0.24, 1], ["0%", accLift, accLift]);
  const openMouthOpacity = useTransform(scrollYProgress, [0.05, 0.18], [0, 1]);
  const stemOpacity = useTransform(scrollYProgress, [0.06, 0.2], [0, 0.9]);
  const bodyOpacity = useTransform(scrollYProgress, [0.24, 0.4, 0.64, 0.84], [1, 0.36, 0.36, 0.58]);
  const xrayOpacity = useTransform(scrollYProgress, [0.24, 0.4, 0.64, 0.84], [0, 1, 1, 0.78]);
  const baseHighlightOpacity = useTransform(scrollYProgress, [0.68, 0.84], [0, 1]);

  const activeSpot = anatomy.hotspots[activeIndex] ?? anatomy.hotspots[0];
  const { calipers } = anatomy;
  const vX = calipers.verticalBracketX;
  const isExploded = progressNum > 0.09;
  const statusIdx = progressNum < 0.08 ? 0 : progressNum < 0.28 ? 1 : progressNum < 0.56 ? 2 : progressNum < 0.76 ? 3 : 4;

  const jumpTo = (p: number) => {
    const el = trackRef.current;
    if (!el) return;
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY + Math.max(1, el.offsetHeight - window.innerHeight) * p,
      behavior: "smooth",
    });
  };

  return (
    <section id="anatomy" ref={trackRef} className="relative h-[260vh] scroll-mt-14 border-b border-white/[0.06] bg-[#07080C]">
      <SectionCrosshairs />

      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden pt-24 pb-24 sm:pt-26 lg:pt-20 lg:pb-24">
        <div aria-hidden="true" className="tech-grid-stage pointer-events-none absolute inset-0" />

        <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col justify-between gap-2 px-5 sm:flex-row sm:items-end sm:px-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8F9E] sm:text-xs">{anatomy.sectionCode}</p>
            <h2 className="mt-1.5 text-2xl font-medium tracking-[-0.035em] text-[#F5F5F7] sm:text-4xl">
              <EditorialTitle parts={anatomy.titleParts} />
            </h2>
          </div>

          <div className="flex w-full items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.15em] sm:w-auto sm:justify-end">
            <span className="hidden text-[#8A8F9E] md:inline">{anatomy.stageLabel}</span>
            <span className="hidden text-white/25 md:inline">//</span>
            <span className="accent-transition tabular-nums text-[var(--brand-accent)]">{anatomy.stageStatuses[statusIdx]}</span>
            <button
              type="button"
              onClick={() => jumpTo(isExploded ? 0 : 0.44)}
              className="accent-transition cursor-pointer rounded-full border border-white/[0.14] bg-[#11131A]/80 px-3 py-1 text-[10px] text-[#F5F5F7] backdrop-blur-md hover:border-[var(--brand-accent)]"
            >
              {isExploded ? anatomy.closeActionLabel : anatomy.openActionLabel}
            </button>
          </div>
        </div>

        <div className="relative z-20 mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-3 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
          <div className="hidden flex-col gap-3 lg:col-span-3 lg:flex">
            <p className="mb-1 max-w-[26ch] text-xs leading-relaxed text-[#8A8F9E]">{anatomy.subtitle}</p>
            {anatomy.hotspots.map((spot, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => { setActiveIndex(idx); jumpTo(spot.checkpoint); }}
                  className={`accent-transition flex cursor-pointer items-center gap-3 border-l py-2 pl-4 text-left ${
                    active ? "border-[var(--brand-accent)] text-[#F5F5F7]" : "border-white/[0.1] text-[#8A8F9E] hover:border-white/[0.28] hover:text-[#F5F5F7]"
                  }`}
                >
                  <span className={`font-mono text-xs tabular-nums ${active ? "text-[var(--brand-accent)]" : "text-[#8A8F9E]"}`}>{spot.code}</span>
                  <span className="text-xs font-medium tracking-[-0.01em]">{spot.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative flex items-center justify-center lg:col-span-5">
            <motion.div style={{ scale: vesselScale, y: vesselY }} className="relative aspect-square w-[min(265px,40svh)] sm:w-[min(370px,48svh)] lg:w-[min(450px,58svh)]">
              <motion.svg aria-hidden="true" viewBox="0 0 400 400" style={{ rotate: ringRotate, opacity: ringOpacity }} className="pointer-events-none absolute -inset-[8%] h-[116%] w-[116%]">
                <circle cx="200" cy="200" r="144" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.75" strokeDasharray="3 7" />
                <circle cx="200" cy="200" r="168" fill="none" stroke="var(--brand-accent)" strokeWidth="0.75" strokeOpacity="0.28" strokeDasharray="24 12" />
                <circle cx="200" cy="200" r="188" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.75" />
              </motion.svg>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[64%] w-[52%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
                style={{ background: `radial-gradient(circle, ${selectedColorway.accentHex} 0%, transparent 72%)`, opacity: 0.16, transition: "background 450ms cubic-bezier(0.22, 1, 0.36, 1)" }}
              />

              <XraySchematics
                kind={xrayKind}
                layers={layers}
                calipers={calipers}
                openMouthOpacity={openMouthOpacity}
                xrayOpacity={xrayOpacity}
                baseHighlightOpacity={baseHighlightOpacity}
              />

              <motion.div style={{ opacity: bodyOpacity }} className="pointer-events-none absolute inset-0 z-[10]">
                <img
                  src={asset(layers?.body ?? selectedColorway.imageSrc ?? config.product.heroImageSrc)}
                  alt={`${config.product.name} cutaway chassis in ${selectedColorway.name}`}
                  style={{ filter: selectedColorway.cssFilter }}
                  className="h-full w-full select-none object-contain transition-[filter] duration-500 ease-out"
                  draggable={false}
                />
              </motion.div>

              {layers && (
                <>
                  {layers.showStrawStem && (
                    <motion.div aria-hidden="true" style={{ y: accessoryY, opacity: stemOpacity }} className="pointer-events-none absolute left-[41.6%] top-[18.2%] z-[11] h-[25%] w-[2.8%]">
                      <div
                        className="h-full w-full rounded-b-sm border-x border-white/25"
                        style={{
                          background: "linear-gradient(90deg, rgba(210,220,232,0.45) 0%, rgba(242,246,252,0.72) 50%, rgba(190,202,218,0.38) 100%)",
                          maskImage: "linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.65) 75%, transparent 100%)",
                          WebkitMaskImage: "linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.65) 75%, transparent 100%)",
                        }}
                      />
                    </motion.div>
                  )}

                  <motion.img src={asset(layers.lid)} alt="" style={{ y: lidY, filter: selectedColorway.cssFilter }} className="pointer-events-none absolute inset-0 z-[12] h-full w-full select-none object-contain transition-[filter] duration-500 ease-out" draggable={false} />

                  <motion.svg aria-hidden="true" viewBox="0 0 100 100" style={{ y: lidY, opacity: openMouthOpacity }} className="pointer-events-none absolute inset-0 z-[11] h-full w-full overflow-visible">
                    <ellipse cx={layers.mouthEllipse.cx} cy={layers.mouthEllipse.cy} rx={layers.mouthEllipse.rx} ry={Math.max(1.2, layers.mouthEllipse.ry - 0.3)} fill="none" stroke="var(--brand-accent)" strokeWidth="0.48" strokeOpacity="0.92" />
                  </motion.svg>

                  {layers.topAccessory && (
                    <motion.img src={asset(layers.topAccessory)} alt="" style={{ y: accessoryY, filter: selectedColorway.cssFilter }} className="pointer-events-none absolute inset-0 z-[13] h-full w-full select-none object-contain transition-[filter] duration-500 ease-out" draggable={false} />
                  )}
                </>
              )}

              <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible">
                <motion.path d={`M ${vX + 7} ${calipers.topPct} L ${vX} ${calipers.topPct} L ${vX} ${calipers.bottomPct} L ${vX + 7} ${calipers.bottomPct}`} fill="none" stroke="rgba(255,255,255,0.44)" strokeWidth="0.38" style={{ pathLength: caliperDraw }} />
                <motion.line x1={vX - 2} x2={vX + 2} y1={calipers.topPct} y2={calipers.topPct} stroke="var(--brand-accent)" strokeWidth="0.5" style={{ opacity: caliperDraw }} />
                <motion.line x1={vX - 2} x2={vX + 2} y1={calipers.bottomPct} y2={calipers.bottomPct} stroke="var(--brand-accent)" strokeWidth="0.5" style={{ opacity: caliperDraw }} />
                <motion.text x={vX - 4.5} y={(calipers.topPct + calipers.bottomPct) / 2} textAnchor="middle" fill="#F5F5F7" fontSize="2.8" className="font-mono tabular-nums" transform={`rotate(-90 ${vX - 4.5} ${(calipers.topPct + calipers.bottomPct) / 2})`} style={{ opacity: caliperDraw }}>
                  {calipers.heightLabel}
                </motion.text>
                <motion.path d={`M ${calipers.baseLeftPct} 105 L ${calipers.baseLeftPct} 109 L ${calipers.baseRightPct} 109 L ${calipers.baseRightPct} 105`} fill="none" stroke="var(--brand-accent)" strokeWidth="0.45" style={{ pathLength: caliperDraw }} />
                <motion.text x={(calipers.baseLeftPct + calipers.baseRightPct) / 2} y="115" textAnchor="middle" fill="var(--brand-accent)" fontSize="2.9" className="font-mono tabular-nums" style={{ opacity: caliperDraw }}>
                  {calipers.baseLabel}
                </motion.text>
                {anatomy.hotspots.map((spot, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <motion.path
                      key={spot.id}
                      d={`M ${spot.pinX} ${spot.pinY} L ${spot.side === "left" ? 18 : 88} ${spot.pinY}`}
                      fill="none"
                      stroke={active ? "var(--brand-accent)" : "rgba(255,255,255,0.14)"}
                      strokeWidth={active ? 0.45 : 0.25}
                      strokeDasharray={active ? "none" : "1.2 1.4"}
                      style={{ pathLength: leaderDraw, opacity: active ? 0.9 : 0.38 }}
                      className="accent-transition"
                    />
                  );
                })}
              </svg>

              {anatomy.hotspots.map((spot, idx) => {
                const active = idx === activeIndex;
                return (
                  <motion.div key={spot.id} style={{ y: spot.movesWithLid ? lidY : "0%" }} className="pointer-events-none absolute inset-0 z-30">
                    <button
                      type="button"
                      onClick={() => { setActiveIndex(idx); jumpTo(spot.checkpoint); }}
                      aria-label={`Inspect ${spot.code}: ${spot.label}`}
                      aria-pressed={active}
                      style={{ left: `${spot.pinX}%`, top: `${spot.pinY}%` }}
                      className="pointer-events-auto absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full"
                    >
                      {active && (
                        <motion.span
                          layoutId="cad-reticle-pulse"
                          transition={{ duration: 0.3, ease: EASE_OUT }}
                          aria-hidden="true"
                          className="absolute inset-1 rounded-full border"
                          style={{ borderColor: "var(--brand-accent)", boxShadow: "0 0 18px color-mix(in srgb, var(--brand-accent) 45%, transparent)" }}
                        />
                      )}
                      <span className={`accent-transition flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[9.5px] font-medium tabular-nums backdrop-blur-md ${active ? "border-[var(--brand-accent)] bg-[#07080C]/95 text-[var(--brand-accent)]" : "border-white/35 bg-[#07080C]/75 text-[#F5F5F7]"}`}>
                        {spot.code}
                      </span>
                    </button>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

          <div className="flex flex-col items-stretch lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${config.id}-${activeSpot.id}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.32, ease: EASE_OUT }}
                className="rounded-2xl border border-white/[0.1] bg-[#11131A]/85 p-5 backdrop-blur-xl sm:p-6"
                style={{ boxShadow: "0 18px 48px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06)" }}
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                  <span style={{ color: "var(--brand-accent)" }} className="accent-transition tabular-nums">{activeSpot.code} / {activeSpot.metric}</span>
                  <span className="tabular-nums text-[#8A8F9E]">X{activeSpot.pinX.toFixed(0)} · Y{activeSpot.pinY.toFixed(0)}</span>
                </div>
                <h3 className="mt-2.5 text-lg font-medium tracking-[-0.02em] text-[#F5F5F7] sm:text-xl">{activeSpot.label}</h3>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#8A8F9E]">{activeSpot.component}</p>
                <p className="mt-3 text-xs leading-relaxed text-[#8A8F9E] sm:text-sm">{activeSpot.description}</p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-3 grid grid-cols-4 gap-2 lg:hidden">
              {anatomy.hotspots.map((spot, idx) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => { setActiveIndex(idx); jumpTo(spot.checkpoint); }}
                  className={`accent-transition min-h-[38px] cursor-pointer rounded-full border font-mono text-[11px] tabular-nums ${idx === activeIndex ? "border-[var(--brand-accent)] bg-[#11131A] text-[var(--brand-accent)]" : "border-white/[0.08] bg-[#11131A]/50 text-[#8A8F9E]"}`}
                >
                  {spot.code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
