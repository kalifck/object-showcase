"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Code2, LayoutGrid } from "lucide-react";
import type { ProductConfig } from "@/config/types";
import { formatCurrency } from "@/lib/pricing";
import { SegmentedToggle } from "./ui";

interface InstrumentHeaderProps {
  config: ProductConfig;
  brands: ProductConfig[];
  onSelectBrand: (id: string) => void;
  onOpenConfig: () => void;
  unitPrice: number;
  onOrderClick: () => void;
}

export function InstrumentHeader({
  config,
  brands,
  onSelectBrand,
  onOpenConfig,
  unitPrice,
  onOrderClick,
}: InstrumentHeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const brandOptions = (compact: boolean) =>
    brands.map((b) => ({
      id: b.id,
      ariaLabel: `Switch to ${b.brand.wordmark}`,
      label: compact ? (
        b.brand.wordmark
      ) : (
        <span className="flex items-center gap-1.5">
          <span className="opacity-65">{b.indexCode}</span>
          <span>{b.brand.wordmark}</span>
        </span>
      ),
    }));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 h-14 border-b transition-[background-color,border-color,backdrop-filter] duration-200 ease-out ${
        scrolled ? "border-white/[0.1] bg-[#07080C]/88 backdrop-blur-md" : "border-white/[0.06] bg-[#07080C]/55 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-8">
        <div className="flex items-center gap-3 sm:gap-5">
          <a href="#top" aria-label={config.product.name} className="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-[0.18em] text-[#F5F5F7] hover:opacity-85">
            <span className="accent-transition h-2 w-2 rounded-full bg-[var(--brand-accent)]" aria-hidden="true" />
            <span>{config.brand.wordmark}</span>
          </a>
          <Link href="/showcase" className="hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8F9E] transition-colors duration-200 hover:text-[#F5F5F7] sm:inline-flex">
            <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.25} aria-hidden="true" />
            <span>Index</span>
          </Link>
        </div>

        <SegmentedToggle
          options={brandOptions(false)}
          activeId={config.id}
          onSelect={onSelectBrand}
          layoutId="header-brand-pill"
          ariaLabel="Switch hardware brand preset"
          className="hidden bg-[#11131A]/75 p-0.5 lg:flex"
          itemClassName="px-3 py-1 text-[10.5px] tracking-[0.1em]"
        />

        <div className="flex items-center gap-2 sm:gap-3">
          <button type="button" onClick={onOpenConfig} aria-label="View brand config schema" className="hidden h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/[0.1] bg-[#11131A]/60 text-[#8A8F9E] transition-colors duration-200 hover:border-white/[0.26] hover:text-[#F5F5F7] md:flex">
            <Code2 className="h-3.5 w-3.5" strokeWidth={1.25} />
          </button>
          <Link href="/showcase" aria-label="Open brand gallery" className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.1] bg-[#11131A]/60 text-[#8A8F9E] hover:border-white/[0.26] hover:text-[#F5F5F7] sm:hidden">
            <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.25} />
          </Link>
          <span className="font-mono text-xs tabular-nums text-[#8A8F9E]">{formatCurrency(unitPrice, config)}</span>
          <button type="button" onClick={onOrderClick} className="accent-transition min-h-[36px] cursor-pointer rounded-full bg-[var(--brand-accent)] px-4 py-2 text-xs font-medium text-[var(--brand-accent-fg)] transition-[transform,opacity,background-color,color] duration-200 hover:opacity-90 active:scale-[0.98]">
            {config.nav.ctaLabel}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-center border-b border-white/[0.06] bg-[#07080C]/90 px-3 py-1.5 backdrop-blur-md lg:hidden">
        <SegmentedToggle
          options={brandOptions(true)}
          activeId={config.id}
          onSelect={onSelectBrand}
          layoutId="mobile-brand-pill"
          ariaLabel="Switch hardware brand"
          className="grid w-full max-w-sm grid-cols-3 bg-[#11131A]/80 p-0.5"
          itemClassName="min-h-[28px] px-2 py-1 text-[10px] tracking-[0.08em]"
        />
      </div>
    </header>
  );
}
