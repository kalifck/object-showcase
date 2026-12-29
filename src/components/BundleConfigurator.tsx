"use client";

import { ArrowRight } from "lucide-react";
import { calculateBundlePricing, formatCurrency, type BundleTier, type ColorwayConfig, type ProductConfig } from "@/config/product.config";
import { SectionShell, SwatchDots } from "./ui";

interface BundleConfiguratorProps {
  config: ProductConfig;
  selectedColorway: ColorwayConfig;
  selectedBundle: BundleTier;
  onSelectColorway: (id: string) => void;
  onSelectBundle: (id: string) => void;
  onOrderClick: () => void;
}

export function BundleConfigurator({
  config, selectedColorway, selectedBundle, onSelectColorway, onSelectBundle, onOrderClick,
}: BundleConfiguratorProps) {
  const { bundles } = config;
  const activePricing = calculateBundlePricing(selectedBundle, config);

  return (
    <SectionShell id="configure" code={bundles.sectionCode} titleParts={bundles.titleParts} subtitle={bundles.subtitle} bordered={false}>
      <div role="radiogroup" aria-label="Select bundle tier" className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {bundles.tiers.map((tier) => {
          const selected = tier.id === selectedBundle.id;
          const pricing = calculateBundlePricing(tier, config);
          const noteColor = tier.highlight ? "text-[var(--brand-accent)]" : "text-[#8A8F9E]";
          return (
            <button
              key={tier.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onSelectBundle(tier.id)}
              className={`accent-transition relative flex cursor-pointer flex-col justify-between rounded-2xl border p-6 text-left sm:p-7 ${selected ? "bg-[#151822]" : "bg-[#12141C] hover:border-white/[0.2]"}`}
              style={{ borderColor: selected ? "var(--brand-accent)" : tier.highlight ? "color-mix(in srgb, var(--brand-accent) 45%, rgba(255,255,255,0.08))" : "rgba(255,255,255,0.08)" }}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2.5">
                    <span className="accent-transition flex h-4 w-4 shrink-0 items-center justify-center rounded-full border" style={{ borderColor: selected ? "var(--brand-accent)" : "rgba(255,255,255,0.28)" }} aria-hidden="true">
                      {selected && <span className="accent-transition h-2 w-2 rounded-full bg-[var(--brand-accent)]" />}
                    </span>
                    <span className="text-lg font-medium tracking-[-0.02em] text-[#F5F5F7]">{tier.label}</span>
                  </span>
                  {tier.discountPct > 0 && <span className="accent-transition font-mono text-[11px] tabular-nums tracking-[0.06em] text-[var(--brand-accent)]">-{tier.discountPct}%</span>}
                </div>
                <p className={`accent-transition mt-2.5 font-mono text-[11px] uppercase tracking-[0.12em] ${noteColor}`}>
                  {tier.highlightNote ?? (tier.freeDelivery ? "Free Delivery" : "Standard Delivery")}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#8A8F9E]">{tier.subtitle}</p>
              </div>

              <div className="mt-7 border-t border-white/[0.08] pt-5 sm:mt-8">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-3xl font-medium tabular-nums tracking-[-0.03em] text-[#F5F5F7]">{formatCurrency(pricing.total, config)}</span>
                    {pricing.discountAmount > 0 && <span className="font-mono text-xs tabular-nums text-[#8A8F9E] line-through">{formatCurrency(pricing.rawSubtotal, config)}</span>}
                  </div>
                  <span className="font-mono text-xs tabular-nums whitespace-nowrap text-[#8A8F9E]">{formatCurrency(pricing.perUnit, config)} / {config.product.unitLabel}</span>
                </div>
                <p className="mt-2 font-mono text-[11px] tabular-nums text-[#8A8F9E]">
                  {pricing.discountAmount > 0 ? `Save ${formatCurrency(pricing.discountAmount, config)} total` : `Base price · ${config.checkout.deliveryNote.split(".")[0]}`}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col justify-between gap-6 rounded-2xl border border-white/[0.08] bg-[#12141C] p-6 sm:p-7 lg:flex-row lg:items-center">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <SwatchDots colorways={config.colorways} activeId={selectedColorway.id} onSelect={onSelectColorway} ariaLabel="Select finish" size="lg" className="gap-1.5 sm:gap-2.5" />
          <div className="hidden h-8 w-px bg-white/[0.08] sm:block" aria-hidden="true" />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8A8F9E]">Selected allocation</p>
            <p className="mt-0.5 text-sm font-medium text-[#F5F5F7]">{selectedBundle.label} · {selectedColorway.name}</p>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center lg:gap-8">
          <div className="font-mono tabular-nums">
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#8A8F9E]">
              {activePricing.shippingFee === 0 ? "Total · Free delivery" : `Total + ${formatCurrency(activePricing.shippingFee, config)} delivery`}
            </p>
            <div className="mt-0.5 flex items-baseline gap-2.5">
              <span className="text-2xl font-medium text-[#F5F5F7]">{formatCurrency(activePricing.total, config)}</span>
              {activePricing.discountAmount > 0 && <span className="accent-transition text-xs text-[var(--brand-accent)]">Saving {formatCurrency(activePricing.discountAmount, config)}</span>}
            </div>
          </div>

          <button
            type="button"
            onClick={onOrderClick}
            className="accent-transition group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[var(--brand-accent)] px-6 py-3.5 text-sm font-medium text-[var(--brand-accent-fg)] transition-[transform,opacity,background-color,color] duration-200 ease-out hover:opacity-92 active:scale-[0.985] sm:w-auto"
          >
            <span>{bundles.ctaLabel}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.25} aria-hidden="true" />
          </button>
        </div>
      </div>
    </SectionShell>
  );
}
