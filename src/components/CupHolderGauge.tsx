import type { ProductConfig } from "@/config/product.config";
import { CARD_CLS } from "./ui";

export function CupHolderGauge({ gauge }: { gauge: ProductConfig["performance"]["gauge"] }) {
  const outerR = 74;
  const innerR = Math.min(outerR - 6, (gauge.primaryValue / gauge.secondaryValue) * outerR);
  const acoustic = gauge.kind === "acoustic-dispersion";
  const labelY = acoustic ? [148, 162] : [92, 109];

  return (
    <div className={`flex h-full flex-col justify-between p-6 sm:p-7 ${CARD_CLS}`}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#8A8F9E]">{gauge.code}</p>
          <p className="mt-1.5 text-xs text-[#8A8F9E]">{gauge.label}</p>
        </div>
        <span className="accent-transition font-mono text-[10px] tabular-nums uppercase tracking-[0.12em] text-[var(--brand-accent)]">
          {gauge.badgeLabel}
        </span>
      </div>

      <div className="my-4 flex items-center justify-center">
        <svg viewBox="0 0 216 190" role="img" aria-label={`${gauge.label}: ${gauge.primaryLabel}`} className="h-auto w-full max-w-[216px] overflow-visible">
          <line x1="104" x2="104" y1="14" y2="178" stroke="rgba(255,255,255,0.08)" strokeWidth="0.75" strokeDasharray="2 4" />
          <line x1="18" x2="190" y1="96" y2="96" stroke="rgba(255,255,255,0.08)" strokeWidth="0.75" strokeDasharray="2 4" />
          {acoustic ? (
            <>
              <circle cx="104" cy="112" r="68" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="0.8" strokeDasharray="3 4" />
              <circle cx="104" cy="112" r="46" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.8" strokeDasharray="2 3" />
              <path d="M 104 112 L 42 54 A 84 84 0 0 1 166 54 Z" fill="color-mix(in srgb, var(--brand-accent) 12%, transparent)" stroke="var(--brand-accent)" strokeWidth="1.25" className="accent-transition" />
              <circle cx="104" cy="112" r="14" fill="#07080C" stroke="var(--brand-accent)" strokeWidth="1.5" className="accent-transition" />
              <circle cx="104" cy="112" r="4" fill="var(--brand-accent)" className="accent-transition" />
            </>
          ) : (
            <>
              <circle cx="104" cy="96" r={outerR} fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.28)" strokeWidth="1" strokeDasharray="3 4" />
              <circle cx="104" cy="96" r={innerR} fill="color-mix(in srgb, var(--brand-accent) 7%, transparent)" stroke="var(--brand-accent)" strokeWidth="1.5" className="accent-transition" />
              <circle cx="104" cy="96" r={Math.max(12, innerR - 8)} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.75" />
              <circle cx="104" cy="96" r="2.2" fill="var(--brand-accent)" className="accent-transition" />
              {gauge.kind === "laminar-pour" && (
                <path d={`M ${104 - innerR} 96 C ${104 - outerR - 14} 96, ${104 - outerR - 16} 70, ${104 - outerR - 4} 58`} fill="none" stroke="var(--brand-accent)" strokeWidth="1.5" strokeLinecap="round" className="accent-transition" />
              )}
              {gauge.kind === "cup-holder" && (
                <>
                  <path d={`M ${104 + innerR} 84 L ${104 + outerR + 18} 84 L ${104 + outerR + 18} 108 L ${104 + innerR} 108`} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                  <text x={104 + outerR + 22} y="99" textAnchor="start" fill="#8A8F9E" className="font-mono text-[7.5px] tracking-[0.06em]">{gauge.sideTag}</text>
                </>
              )}
            </>
          )}
          <text x="104" y="10" textAnchor="middle" fill="#8A8F9E" className="font-mono text-[9px] tabular-nums">{gauge.ringTopLabel}</text>
          <text x="104" y={labelY[0]} textAnchor="middle" fill="#F5F5F7" className="font-mono text-[10px] font-medium tabular-nums">{gauge.primaryLabel}</text>
          <text x="104" y={labelY[1]} textAnchor="middle" fill="#8A8F9E" className="font-mono text-[8px] uppercase tracking-[0.1em]">{gauge.secondaryLabel}</text>
        </svg>
      </div>

      <div className="border-t border-white/[0.08] pt-3.5">
        <p className="font-mono text-[11px] tabular-nums text-[#F5F5F7]">{gauge.clearanceNote}</p>
        <p className="mt-1 text-xs leading-relaxed text-[#8A8F9E]">{gauge.detail}</p>
      </div>
    </div>
  );
}
