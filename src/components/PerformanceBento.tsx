"use client";

import { Droplets, Gauge, Recycle, ShieldCheck, Waves, Zap } from "lucide-react";
import type { ProductConfig } from "@/config/product.config";
import { CARD_CLS, SectionShell } from "./ui";
import { ThermalChart } from "./ThermalChart";
import { CupHolderGauge } from "./CupHolderGauge";

const SAFETY_ICONS = { shield: ShieldCheck, droplets: Droplets, recycle: Recycle, zap: Zap, gauge: Gauge, waves: Waves } as const;

export function PerformanceBento({ config }: { config: ProductConfig }) {
  const { performance: p } = config;
  return (
    <SectionShell id="performance" code={p.sectionCode} titleParts={p.titleParts} subtitle={p.subtitle}>
      <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-4 lg:col-span-1">
          <div className={`flex flex-col justify-between p-6 sm:p-7 ${CARD_CLS}`}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8A8F9E]">{p.capacity.code}</p>
                <p className="mt-1 text-xs text-[#8A8F9E]">{p.capacity.label}</p>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8A8F9E]">{p.capacity.comparisonNote}</span>
            </div>
            <div className="my-5">
              <div className="flex items-baseline gap-1.5">
                <span className="text-5xl font-medium tabular-nums tracking-[-0.04em] text-[#F5F5F7]">{p.capacity.value}</span>
                <span className="font-mono text-lg text-[#8A8F9E]">{p.capacity.unit}</span>
              </div>
              <p className="accent-transition mt-1.5 font-mono text-xs tabular-nums text-[var(--brand-accent)]">{p.capacity.secondary}</p>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
              <div className="accent-transition h-full rounded-full bg-[var(--brand-accent)]" style={{ width: `${Math.round(p.capacity.fillRatio * 100)}%` }} />
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[#8A8F9E]">{p.capacity.detail}</p>
          </div>
          <CupHolderGauge gauge={p.gauge} />
        </div>

        <div className={`p-5 sm:p-8 lg:col-span-2 ${CARD_CLS}`}>
          <ThermalChart brandId={config.id} telemetry={p.telemetry} />
        </div>

        <div className={`flex flex-col justify-between p-6 sm:p-7 lg:col-span-1 ${CARD_CLS}`}>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8A8F9E]">{p.weight.code}</p>
            <p className="mt-1 text-xs text-[#8A8F9E]">{p.weight.label}</p>
          </div>
          <div className="my-4 flex items-baseline gap-1.5">
            <span className="text-4xl font-medium tabular-nums tracking-[-0.04em] text-[#F5F5F7] sm:text-5xl">{p.weight.value}</span>
            <span className="font-mono text-base text-[#8A8F9E]">{p.weight.unit}</span>
          </div>
          <p className="font-mono text-[11px] tabular-nums text-[#F5F5F7]">{p.weight.fullWeightLabel}</p>
        </div>

        <div className={`p-6 sm:p-7 lg:col-span-2 ${CARD_CLS}`}>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8A8F9E]">{p.safety.code}</p>
          <p className="mt-1.5 text-lg font-medium tracking-[-0.02em] text-[#F5F5F7]">{p.safety.headline}</p>
          <div className="mt-5 grid grid-cols-1 gap-4 border-t border-white/[0.06] pt-5 sm:grid-cols-3">
            {p.safety.items.map((item) => {
              const Icon = SAFETY_ICONS[item.icon];
              return (
                <div key={item.title} className="flex items-start gap-3">
                  <Icon className="accent-transition mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-accent)]" strokeWidth={1.25} aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#F5F5F7]">{item.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#8A8F9E]">{item.spec}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
