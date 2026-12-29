"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Code2 } from "lucide-react";
import { formatCurrency, type ProductConfig } from "@/config/product.config";
import { asset } from "@/lib/asset";
import { ArchitecturalChrome, SectionCrosshairs } from "./ArchitecturalChrome";
import { BrandConfigModal } from "./BrandConfigModal";
import { SwatchDots } from "./ui";

export function ShowcaseGalleryClient({ brands }: { brands: ProductConfig[] }) {
  const [selectedSwatches, setSelectedSwatches] = useState<Record<string, string>>(() =>
    Object.fromEntries(brands.map((b) => [b.id, b.product.defaultColorwayId]))
  );
  const [inspectedBrand, setInspectedBrand] = useState<ProductConfig | null>(null);

  return (
    <div className="relative min-h-screen bg-[#07080C] text-[#F5F5F7]">
      <ArchitecturalChrome />

      <header className="fixed inset-x-0 top-0 z-40 h-14 border-b border-white/[0.08] bg-[#07080C]/85 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-mono text-xs uppercase tracking-[0.14em] text-[#8A8F9E] transition-colors duration-200 hover:text-[#F5F5F7]">
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.25} />
            <span className="sm:hidden">Back</span>
            <span className="hidden sm:inline">Back to Flagship</span>
          </Link>
          <span className="shrink-0 whitespace-nowrap font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#F5F5F7] sm:text-[11px]">
            <span className="hidden sm:inline">White-Label </span>Engine // 03
          </span>
        </div>
      </header>

      <main className="relative z-20 mx-auto max-w-7xl px-5 pb-20 pt-22 sm:px-8 sm:pt-24">
        <div className="border-b border-white/[0.08] pb-7">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8A8F9E]">00 / MULTI-BRAND HARDWARE INDEX</p>
          <h1 className="mt-3 max-w-[16ch] text-3xl font-medium leading-[0.94] tracking-[-0.04em] text-[#F5F5F7] sm:text-5xl">
            One engine. <em className="font-serif font-normal italic text-[var(--brand-accent)]">Three</em> hardware worlds.
          </h1>
          <p className="mt-3.5 max-w-[58ch] text-sm leading-relaxed text-[#8A8F9E]">
            Every storefront below runs from the exact same component codebase — swapping only one typed TypeScript config and one transparent studio render transforms atmosphere, X-Ray blueprints, telemetry curves, swatches, and checkout mode.
          </p>
        </div>

        <div className="relative mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <SectionCrosshairs />
          {brands.map((brand) => {
            const swatch = brand.colorways.find((c) => c.id === (selectedSwatches[brand.id] ?? brand.product.defaultColorwayId)) ?? brand.colorways[0];
            const imgSrc = asset(swatch.imageSrc ?? brand.product.heroImageSrc);
            return (
              <article key={brand.id} className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#11131A]/90 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-white/[0.22]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-80"
                  style={{ background: `radial-gradient(ellipse 70% 60% at 50% 42%, color-mix(in srgb, ${swatch.accentHex} 20%, transparent) 0%, transparent 72%)`, transition: "background 450ms ease" }}
                />

                <div className="relative z-10 flex items-center justify-between px-6 pt-6 font-mono text-[10px] uppercase tracking-[0.16em]">
                  <span className="text-[#8A8F9E]">{brand.indexCode} / {brand.categoryShort}</span>
                  <span style={{ color: swatch.accentHex }}>{brand.checkout.checkoutMode === "express_cod" ? "COD + WA" : "BAG CART"}</span>
                </div>

                <div className="relative z-10 px-6 pt-4">
                  <div className="relative mx-auto aspect-square w-full max-w-[260px]">
                    <img src={imgSrc} alt={`${brand.product.name} in ${swatch.name}`} style={{ filter: swatch.cssFilter }} className="relative z-10 h-full w-full select-none object-contain transition-[filter,transform] duration-500 ease-out group-hover:scale-[1.03]" draggable={false} />
                  </div>
                  <div aria-hidden="true" className="mx-auto -mt-1 h-px w-[72%]" style={{ background: `linear-gradient(90deg, transparent, ${swatch.accentHex}, transparent)`, opacity: 0.48 }} />
                </div>

                <div className="relative z-10 flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h2 className="text-2xl font-semibold tracking-[0.1em] text-[#F5F5F7]">{brand.brand.wordmark}</h2>
                      <span className="font-mono text-sm tabular-nums text-[#F5F5F7]">{formatCurrency(brand.product.basePrice, brand)}</span>
                    </div>
                    <p className="mt-1 text-xs text-[#8A8F9E]">{brand.product.name}</p>
                    <div className="mt-4 flex flex-wrap gap-2 font-mono text-[10px] tracking-[0.06em] text-[#8A8F9E]">
                      {[...brand.product.showcaseMetrics, `${brand.ambientTheme} canvas`].map((tag) => (
                        <span key={tag} className="rounded-full border border-white/[0.08] bg-[#07080C]/70 px-2.5 py-1">{tag}</span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-white/[0.08] pt-5">
                    <div className="mb-4 flex items-center justify-between">
                      <SwatchDots
                        colorways={brand.colorways}
                        activeId={swatch.id}
                        accentHex={swatch.accentHex}
                        ariaLabel={`Preview ${brand.brand.wordmark} finish`}
                        onSelect={(id) => setSelectedSwatches((prev) => ({ ...prev, [brand.id]: id }))}
                        className="gap-1.5"
                      />
                      <span className="font-mono text-[10px] text-[#8A8F9E]">{swatch.shortName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link href={`/?brand=${brand.id}`} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full py-2.5 text-xs font-medium transition-opacity duration-200 hover:opacity-92" style={{ backgroundColor: swatch.accentHex, color: swatch.accentForeground ?? "#07080C" }}>
                        <span>Launch {brand.brand.wordmark}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </Link>
                      <button type="button" onClick={() => setInspectedBrand(brand)} aria-label={`Inspect ${brand.brand.wordmark} config`} className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/[0.12] bg-[#07080C] text-[#8A8F9E] transition-colors duration-200 hover:border-white/[0.28] hover:text-[#F5F5F7]">
                        <Code2 className="h-3.5 w-3.5" strokeWidth={1.25} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </main>

      <BrandConfigModal open={inspectedBrand !== null} onClose={() => setInspectedBrand(null)} config={inspectedBrand ?? brands[0]} />
    </div>
  );
}
