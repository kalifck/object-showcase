"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MotionConfig } from "framer-motion";
import type { ProductConfig } from "@/config/product.config";
import { ArchitecturalChrome, SectionCrosshairs } from "./ArchitecturalChrome";
import { InstrumentHeader } from "./InstrumentHeader";
import { HeroStage } from "./HeroStage";
import { AnatomyStage } from "./AnatomyStage";
import { PerformanceBento } from "./PerformanceBento";
import { BenchmarkMatrix } from "./BenchmarkMatrix";
import { BundleConfigurator } from "./BundleConfigurator";
import { StickyBuyBar } from "./StickyBuyBar";
import { ExpressOrderDrawer } from "./ExpressOrderDrawer";
import { BrandConfigModal } from "./BrandConfigModal";

export function LandingPageClient({ brands, initialBrandId }: { brands: ProductConfig[]; initialBrandId: string }) {
  const queryBrand = useSearchParams().get("brand");
  const initial = brands.find((b) => b.id === (queryBrand ?? initialBrandId)) ?? brands[0];

  const [sel, setSel] = useState({
    brandId: initial.id,
    colorwayId: initial.product.defaultColorwayId,
    bundleId: initial.bundles.defaultBundleId,
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [configOpen, setConfigOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);

  const config = brands.find((b) => b.id === sel.brandId) ?? brands[0];
  const selectedColorway = config.colorways.find((c) => c.id === sel.colorwayId) ?? config.colorways[0];
  const selectedBundle = config.bundles.tiers.find((t) => t.id === sel.bundleId) ?? config.bundles.tiers[0];

  const applyBrand = useCallback((next: ProductConfig, syncUrl: boolean) => {
    setSel({ brandId: next.id, colorwayId: next.product.defaultColorwayId, bundleId: next.bundles.defaultBundleId });
    if (syncUrl) {
      setDrawerOpen(false);
      const url = new URL(window.location.href);
      url.searchParams.set("brand", next.id);
      window.history.replaceState({}, "", url.toString());
    }
  }, []);

  useEffect(() => {
    const next = queryBrand ? brands.find((b) => b.id === queryBrand) : undefined;
    if (next && next.id !== sel.brandId) applyBrand(next, false);
  }, [queryBrand, brands, sel.brandId, applyBrand]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--brand-accent", selectedColorway.accentHex);
    root.style.setProperty("--brand-accent-fg", selectedColorway.accentForeground ?? "#07080C");
    document.title = config.brand.siteTitle;
  }, [selectedColorway, config.brand.siteTitle]);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting && entry.boundingClientRect.bottom < 120),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const setColorway = (colorwayId: string) => setSel((s) => ({ ...s, colorwayId }));
  const setBundle = (bundleId: string) => setSel((s) => ({ ...s, bundleId }));

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#07080C] text-[#F5F5F7]">
        <ArchitecturalChrome />
        <InstrumentHeader
          config={config}
          brands={brands}
          onSelectBrand={(id) => {
            const next = brands.find((b) => b.id === id);
            if (next && next.id !== sel.brandId) applyBrand(next, true);
          }}
          onOpenConfig={() => setConfigOpen(true)}
          unitPrice={config.product.basePrice}
          onOrderClick={() => setDrawerOpen(true)}
        />
        <main>
          <HeroStage config={config} selectedColorway={selectedColorway} onSelectColorway={setColorway} onOrderClick={() => setDrawerOpen(true)} sectionRef={heroRef} />
          <AnatomyStage config={config} selectedColorway={selectedColorway} />
          <PerformanceBento config={config} />
          <BenchmarkMatrix config={config} />
          <BundleConfigurator config={config} selectedColorway={selectedColorway} selectedBundle={selectedBundle} onSelectColorway={setColorway} onSelectBundle={setBundle} onOrderClick={() => setDrawerOpen(true)} />
        </main>
        <footer className="relative border-t border-white/[0.06] bg-[#07080C] pb-28 pt-12 sm:pb-32">
          <SectionCrosshairs />
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 sm:flex-row sm:items-end sm:px-8">
            <div>
              <div className="flex items-center gap-2.5 text-sm font-semibold tracking-[0.18em] text-[#F5F5F7]">
                <span className="accent-transition h-2 w-2 rounded-full bg-[var(--brand-accent)]" aria-hidden="true" />
                <span>{config.brand.wordmark}</span>
              </div>
              <p className="mt-3 max-w-[46ch] text-xs leading-relaxed text-[#8A8F9E]">{config.footer.note}</p>
            </div>
            <div className="text-xs text-[#8A8F9E] sm:text-right">
              <p className="font-mono text-[11px] tracking-[0.06em]">{config.footer.configHint}</p>
              <p className="mt-1.5 text-[#8A8F9E]/75">{config.brand.originNote} · {config.brand.warrantyNote}</p>
            </div>
          </div>
        </footer>
        <StickyBuyBar visible={pastHero && !drawerOpen && !configOpen} config={config} selectedColorway={selectedColorway} selectedBundle={selectedBundle} onSelectColorway={setColorway} onSelectBundle={setBundle} onOrderClick={() => setDrawerOpen(true)} />
        <ExpressOrderDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} config={config} selectedColorway={selectedColorway} selectedBundle={selectedBundle} onSelectColorway={setColorway} onSelectBundle={setBundle} />
        <BrandConfigModal open={configOpen} onClose={() => setConfigOpen(false)} config={config} />
      </div>
    </MotionConfig>
  );
}
