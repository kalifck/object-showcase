"use client";

import { useRef } from "react";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { formatCurrency, type ColorwayConfig, type ProductConfig } from "@/config/product.config";
import { asset } from "@/lib/asset";
import { EASE_OUT, SPRING_CURSOR, SPRING_MAGNETIC } from "@/lib/motion";
import { FrostMotesCanvas } from "./FrostMotesCanvas";
import { EditorialTitle, maskStyle } from "./ui";

interface HeroStageProps {
  config: ProductConfig;
  selectedColorway: ColorwayConfig;
  onSelectColorway: (id: string) => void;
  onOrderClick: () => void;
  sectionRef: React.RefObject<HTMLElement | null>;
}

const HERO_IMG_BOX = "aspect-square w-[min(290px,46svh)] sm:w-[min(390px,50svh)] lg:w-[min(450px,58svh)]";
const PLINTH_MASK = maskStyle("linear-gradient(to right, transparent 0%, #000 18%, #000 82%, transparent 100%)");
const REFLECTION_MASK = maskStyle("linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 14%, transparent 30%)");

export function HeroStage({ config, selectedColorway, onSelectColorway, onOrderClick, sectionRef }: HeroStageProps) {
  const ctaRef = useRef<HTMLButtonElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, SPRING_CURSOR);
  const py = useSpring(rawY, SPRING_CURSOR);
  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const magSpringX = useSpring(magX, SPRING_MAGNETIC);
  const magSpringY = useSpring(magY, SPRING_MAGNETIC);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const scrollVesselY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const scrollVesselScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const scrollBackY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const backTypeX = useTransform(px, [-1, 1], [18, -18]);
  const backTypeY = useTransform(py, [-1, 1], [10, -10]);
  const hudX = useTransform(px, [-1, 1], [-22, 22]);
  const hudY = useTransform(py, [-1, 1], [-14, 14]);
  const vesselTiltX = useTransform(px, [-1, 1], [-5, 5]);
  const vesselTiltY = useTransform(py, [-1, 1], [-3, 3]);
  const hudRightX = useTransform(() => hudX.get() * 0.85);
  const hudRightY = useTransform(() => hudY.get() * -0.7);
  const sheenX = useTransform(px, [-1, 1], [12, 88]);
  const sheenY = useTransform(py, [-1, 1], [14, 68]);
  const sheenBg = useMotionTemplate`radial-gradient(ellipse 46% 62% at ${sheenX}% ${sheenY}%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.12) 42%, transparent 72%)`;

  const imgSrc = asset(selectedColorway.imageSrc ?? config.product.heroImageSrc);
  const imgMask = maskStyle(`url('${imgSrc}')`);
  const accent = selectedColorway.accentHex;
  const [chipLeft, chipRight] = config.product.heroHudChips;

  const hudChips = [
    { chip: chipLeft, x: hudX, y: hudY, cls: "left-[6%] top-[24%] lg:left-[14%] lg:top-[22%]", dot: true },
    { chip: chipRight, x: hudRightX, y: hudRightY, cls: "right-[5%] top-[52%] lg:right-[13%] lg:top-[48%]", dot: false },
  ];

  const onStageMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    rawX.set(Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)));
    rawY.set(Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)));
  };

  const onCtaMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse" || !ctaRef.current) return;
    const r = ctaRef.current.getBoundingClientRect();
    magX.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    magY.set((e.clientY - (r.top + r.height / 2)) * 0.26);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={onStageMove}
      onPointerLeave={() => { rawX.set(0); rawY.set(0); }}
      className="relative flex min-h-[94svh] flex-col justify-between overflow-hidden border-b border-white/[0.06] bg-[#07080C] pt-28 pb-8 sm:pb-10 lg:min-h-[94vh] lg:pt-20"
    >
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <FrostMotesCanvas accentHex={accent} theme={config.ambientTheme} />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 52% 48% at 52% 38%, color-mix(in srgb, ${accent} ${Math.round(selectedColorway.glowOpacity * 100)}%, transparent) 0%, rgba(16,19,28,0.22) 48%, transparent 76%)`,
            transition: "background 520ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[60%] h-[340px] w-[min(920px,120vw)] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{ background: "radial-gradient(ellipse at center, rgba(165,184,210,0.09) 0%, transparent 70%)" }}
        />
      </div>

      <div className="relative z-30 mx-auto flex w-full max-w-7xl items-center justify-between px-5 pt-2 sm:px-8 sm:pt-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8A8F9E] sm:text-[11px]">{config.product.categoryTag}</span>
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8F9E]/80 sm:inline">{config.product.modelCode}</span>
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-5 py-4 sm:px-8">
        <motion.div
          aria-hidden="true"
          style={{ x: backTypeX, y: useTransform(() => backTypeY.get() + scrollBackY.get()) }}
          className="pointer-events-none absolute inset-x-0 top-[44%] z-10 flex -translate-y-1/2 items-center justify-center overflow-hidden"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={`${config.id}-backtype`}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 1.02 }}
              transition={{ duration: 0.36, ease: EASE_OUT }}
              className="monumental-backtype select-none whitespace-nowrap text-center text-[clamp(3.6rem,13.6vw,12.8rem)] font-bold uppercase leading-[0.86] tracking-[-0.06em]"
            >
              {config.product.heroBackType}
            </motion.span>
          </AnimatePresence>
        </motion.div>

        <motion.div
          style={{ x: vesselTiltX, y: useTransform(() => vesselTiltY.get() + scrollVesselY.get()), scale: scrollVesselScale }}
          className="relative z-20 flex flex-col items-center"
        >
          <div className={`relative ${HERO_IMG_BOX}`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={config.id}
                initial={{ opacity: 0, scale: 0.96, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: -8 }}
                transition={{ duration: 0.36, ease: EASE_OUT }}
                className="relative h-full w-full"
              >
                <img
                  src={imgSrc}
                  alt={`${config.product.heroImageAlt} in ${selectedColorway.name}`}
                  style={{ filter: selectedColorway.cssFilter }}
                  className="relative z-10 h-full w-full select-none object-contain transition-[filter] duration-500 ease-out"
                  draggable={false}
                />
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 mix-blend-screen"
                  style={{
                    background: sheenBg,
                    opacity: 0.72,
                    ...imgMask,
                    maskSize: "contain",
                    WebkitMaskSize: "contain",
                    maskRepeat: "no-repeat",
                    WebkitMaskRepeat: "no-repeat",
                    maskPosition: "center",
                    WebkitMaskPosition: "center",
                  }}
                />
              </motion.div>
            </AnimatePresence>

            <div
              aria-hidden="true"
              style={{ left: `${config.product.heroBaseCenterPct}%`, width: `${config.product.heroBaseShadowWidthPct}%` }}
              className="pointer-events-none absolute bottom-[0.9%] z-0 h-4 -translate-x-1/2 rounded-full bg-black/95 blur-md"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 z-0 h-7 -translate-x-1/2 rounded-full blur-2xl"
              style={{
                left: `${config.product.heroBaseCenterPct}%`,
                width: `${Math.min(82, config.product.heroBaseShadowWidthPct + 32)}%`,
                background: `radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, color-mix(in srgb, ${accent} 14%, transparent) 48%, transparent 78%)`,
                transition: "background 500ms cubic-bezier(0.22, 1, 0.36, 1), left 320ms ease, width 320ms ease",
              }}
            />
          </div>

          <div className="relative -mt-1.5 flex w-[min(560px,88vw)] flex-col items-center">
            <div
              aria-hidden="true"
              className="h-px w-full"
              style={{
                background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.22) 26%, color-mix(in srgb, ${accent} 68%, #ffffff) 50%, rgba(255,255,255,0.22) 74%, transparent 100%)`,
                transition: "background 500ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
            <div
              aria-hidden="true"
              className="relative h-20 w-full overflow-hidden sm:h-24"
              style={{ background: "linear-gradient(180deg, rgba(18,21,30,0.92) 0%, rgba(7,8,12,0) 100%)", ...PLINTH_MASK }}
            >
              <div className={`pointer-events-none relative mx-auto ${HERO_IMG_BOX}`} style={REFLECTION_MASK}>
                <img
                  src={imgSrc}
                  alt=""
                  style={{ filter: selectedColorway.cssFilter }}
                  className="h-full w-full -translate-y-[1.4%] scale-y-[-1] object-contain opacity-25 blur-[5px] transition-[filter] duration-500 ease-out"
                  draggable={false}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {hudChips.map(({ chip, x, y, cls, dot }) => (
          <motion.div
            key={chip.label}
            style={{ x, y }}
            aria-hidden="true"
            className={`pointer-events-none absolute z-30 hidden rounded-lg border border-white/[0.12] bg-white/[0.04] px-3.5 py-2.5 backdrop-blur-xl sm:block ${cls}`}
          >
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#8A8F9E]">
              {dot && <span className="accent-transition h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)]" />}
              <span>{chip.label}</span>
              <span className="text-white/25">//</span>
              <span className="tabular-nums text-[#F5F5F7]">{chip.value}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="relative z-30 mx-auto -mt-12 grid w-full max-w-7xl grid-cols-1 items-end gap-6 px-5 sm:-mt-16 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${config.id}-headline`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
            >
              <h1 className="max-w-[16ch] text-[2.2rem] font-medium leading-[0.94] tracking-[-0.04em] text-[#F5F5F7] sm:text-[3.35rem] lg:text-[3.85rem]">
                <EditorialTitle parts={config.product.heroHeadlineParts} />
              </h1>
              <p className="mt-3.5 max-w-[44ch] text-sm leading-relaxed text-[#8A8F9E]">{config.product.heroSummary}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-col items-start gap-4 lg:col-span-6 lg:items-end">
          <div className="w-full lg:w-auto">
            <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8F9E] lg:justify-end">
              <span>Material Finish</span>
              <span className="text-white/25">/</span>
              <span className="text-[#F5F5F7]">{selectedColorway.name}</span>
            </div>
            <div role="radiogroup" aria-label="Select material finish" className="flex flex-wrap gap-2 lg:justify-end">
              {config.colorways.map((swatch) => {
                const isActive = swatch.id === selectedColorway.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    onClick={() => onSelectColorway(swatch.id)}
                    className={`accent-transition flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-md ${
                      isActive
                        ? "border-[var(--brand-accent)] bg-[#11131A]/90 text-[#F5F5F7]"
                        : "border-white/[0.1] bg-[#11131A]/45 text-[#8A8F9E] hover:border-white/[0.26] hover:text-[#F5F5F7]"
                    }`}
                  >
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-white/25" style={{ backgroundColor: swatch.swatchHex }} aria-hidden="true" />
                    <span>{swatch.shortName}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <span className="order-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8F9E]/80 sm:order-1">{config.brand.warrantyNote}</span>
            <motion.button
              ref={ctaRef}
              type="button"
              onClick={onOrderClick}
              onPointerMove={onCtaMove}
              onPointerLeave={() => { magX.set(0); magY.set(0); }}
              style={{ x: magSpringX, y: magSpringY, backgroundColor: "var(--brand-accent)", color: "var(--brand-accent-fg)" }}
              className="cta-shimmer accent-transition order-1 relative inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full px-6 py-3 text-sm font-medium tracking-[-0.01em] transition-[opacity,background-color,color] duration-200 hover:opacity-95 active:scale-[0.98] sm:order-2"
            >
              <span>{config.product.heroCtaLabel}</span>
              <span className="h-3.5 w-px bg-current opacity-25" aria-hidden="true" />
              <span className="font-mono text-xs font-medium tabular-nums">{formatCurrency(config.product.basePrice, config)}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.35} aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
