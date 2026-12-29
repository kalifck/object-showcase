"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { BundleTier, ColorwayConfig, ProductConfig } from "@/config/types";
import { calculateBundlePricing, formatCurrency } from "@/lib/pricing";
import { asset } from "@/lib/asset";
import { EASE_OUT } from "@/lib/motion";
import { SegmentedToggle, SwatchDots } from "./ui";

interface StickyBuyBarProps {
  visible: boolean;
  config: ProductConfig;
  selectedColorway: ColorwayConfig;
  selectedBundle: BundleTier;
  onSelectColorway: (id: string) => void;
  onSelectBundle: (id: string) => void;
  onOrderClick: () => void;
}

export function StickyBuyBar({
  visible,
  config,
  selectedColorway,
  selectedBundle,
  onSelectColorway,
  onSelectBundle,
  onOrderClick,
}: StickyBuyBarProps) {
  const priceLabel = formatCurrency(calculateBundlePricing(selectedBundle, config).total, config);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 22, scale: 0.97 }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
          className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-4"
        >
          <div className="pointer-events-auto mx-auto flex max-w-2xl items-center justify-between gap-2 rounded-full border border-white/10 bg-[#11131A]/85 py-1.5 pl-2 pr-1.5 shadow-[0_20px_60px_rgba(0,0,0,0.75)] backdrop-blur-2xl sm:gap-3 sm:py-2 sm:pl-2.5 sm:pr-2">
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-white/10 bg-[#07080C] p-0.5 sm:h-10 sm:w-10">
                <img src={asset(selectedColorway.imageSrc ?? config.product.heroImageSrc)} alt="" style={{ filter: selectedColorway.cssFilter }} className="h-full w-full object-contain transition-[filter] duration-500 ease-out" />
              </div>
              <SwatchDots
                colorways={config.colorways}
                activeId={selectedColorway.id}
                onSelect={onSelectColorway}
                ariaLabel="Quick finish switch"
                size="sm"
                className="hidden gap-1 sm:flex"
              />
            </div>

            <SegmentedToggle
              role="radiogroup"
              tone="surface"
              ariaLabel="Quick bundle tier"
              layoutId="capsule-tier-pill"
              activeId={selectedBundle.id}
              onSelect={onSelectBundle}
              className="flex items-center p-0.5"
              itemClassName="min-h-[30px] px-2 py-1 text-[10px] sm:px-2.5"
              options={config.bundles.tiers.map((t) => ({
                id: t.id,
                ariaLabel: t.label,
                label: (
                  <>
                    <span className="sm:hidden">{t.quantity}x</span>
                    <span className="hidden sm:inline">{t.compactLabel}</span>
                  </>
                ),
              }))}
            />

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <div className="relative h-6 min-w-[60px] overflow-hidden text-right font-mono text-[13px] font-medium tabular-nums text-[#F5F5F7] sm:min-w-[68px] sm:text-sm">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span key={priceLabel} initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -18, opacity: 0 }} transition={{ duration: 0.22, ease: EASE_OUT }} className="block leading-6">
                    {priceLabel}
                  </motion.span>
                </AnimatePresence>
              </div>
              <button type="button" onClick={onOrderClick} className="accent-transition cta-shimmer relative min-h-[36px] cursor-pointer overflow-hidden rounded-full bg-[var(--brand-accent)] px-4 py-2 text-xs font-medium text-[var(--brand-accent-fg)] whitespace-nowrap transition-[transform,opacity,background-color,color] duration-200 hover:opacity-92 active:scale-[0.98] sm:px-5">
                {config.stickyBar.ctaLabel}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
