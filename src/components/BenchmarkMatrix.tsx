"use client";

import type { ProductConfig } from "@/config/product.config";
import { SectionShell } from "./ui";

function Dots({ rating, featured }: { rating: 0 | 1 | 2 | 3; featured: boolean }) {
  const tone = featured ? "var(--brand-accent)" : "#8A8F9E";
  return (
    <span className="inline-flex items-center gap-1.5" aria-label={`Score ${rating} out of 3`}>
      {[1, 2, 3].map((step) => {
        const filled = step <= rating;
        return (
          <span
            key={step}
            className="accent-transition h-2 w-2 rounded-full border"
            style={{ backgroundColor: filled ? tone : "transparent", borderColor: filled ? tone : "rgba(255,255,255,0.22)" }}
            aria-hidden="true"
          />
        );
      })}
    </span>
  );
}

export function BenchmarkMatrix({ config }: { config: ProductConfig }) {
  const { benchmark } = config;
  return (
    <SectionShell id="compare" code={benchmark.sectionCode} titleParts={benchmark.titleParts} subtitle={benchmark.subtitle}>
      <div className="mt-8 space-y-3 md:hidden">
        {benchmark.rows.map((row) => (
          <div key={row.id} className="rounded-2xl border border-white/[0.08] bg-[#12141C] p-5">
            <p className="text-sm font-medium text-[#F5F5F7]">{row.criterion}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#8A8F9E]">{row.detail}</p>
            <div className="mt-4 space-y-3 border-t border-white/[0.08] pt-4">
              {row.columns.map((cell, i) => {
                const feat = i === 0;
                return (
                  <div key={benchmark.columnHeaders[i].label} className={`flex items-start justify-between gap-3 ${feat ? "rounded-lg border border-white/[0.08] bg-[#0A0B0F]/70 p-3" : "px-1"}`}>
                    <div className="min-w-0">
                      <p className={`text-xs font-medium ${feat ? "text-[#F5F5F7]" : "text-[#8A8F9E]"}`}>{benchmark.columnHeaders[i].label}</p>
                      <p className="mt-0.5 text-[11px] text-[#8A8F9E]/80">{cell.note}</p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <Dots rating={cell.rating} featured={feat} />
                      <span className={`font-mono text-[11px] tabular-nums ${feat ? "text-[#F5F5F7]" : "text-[#8A8F9E]"}`}>{cell.value}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 hidden overflow-x-auto md:block">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-white/[0.1]">
              <th scope="col" className="w-[28%] py-5 pr-6 font-mono text-[11px] font-normal uppercase tracking-[0.16em] text-[#8A8F9E]">Metric</th>
              {benchmark.columnHeaders.map((col, idx) => {
                const feat = idx === 0;
                return (
                  <th key={col.label} scope="col" className={`w-[24%] px-5 py-5 align-bottom ${feat ? "rounded-t-xl border-x border-t border-white/[0.08] bg-[#12141C]" : ""}`}>
                    <div className="flex items-center gap-2">
                      {feat && <span className="accent-transition h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)]" aria-hidden="true" />}
                      <span className={`text-sm font-medium tracking-[-0.01em] ${feat ? "text-[#F5F5F7]" : "text-[#8A8F9E]"}`}>{col.label}</span>
                    </div>
                    <span className="mt-1 block font-mono text-[10px] font-normal tracking-[0.06em] text-[#8A8F9E]/80">{col.sublabel}</span>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {benchmark.rows.map((row, rowIdx) => {
              const last = rowIdx === benchmark.rows.length - 1;
              return (
                <tr key={row.id} className={last ? "" : "border-b border-white/[0.08]"}>
                  <th scope="row" className="py-6 pr-6 align-top font-normal">
                    <p className="text-sm font-medium text-[#F5F5F7]">{row.criterion}</p>
                    <p className="mt-1 max-w-[30ch] text-xs leading-relaxed text-[#8A8F9E]">{row.detail}</p>
                  </th>
                  {row.columns.map((cell, i) => {
                    const feat = i === 0;
                    return (
                      <td key={i} className={`px-5 py-6 align-top ${feat ? `border-x border-white/[0.08] bg-[#12141C] ${last ? "rounded-b-xl border-b" : ""}` : ""}`}>
                        <div className="flex items-center gap-3">
                          <Dots rating={cell.rating} featured={feat} />
                          <span className={`font-mono text-xs tabular-nums ${feat ? "text-[#F5F5F7]" : "text-[#8A8F9E]"}`}>{cell.value}</span>
                        </div>
                        <p className="mt-2 text-xs text-[#8A8F9E]/85">{cell.note}</p>
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </SectionShell>
  );
}
