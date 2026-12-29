"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ColorwayConfig, HeadlineParts } from "@/config/types";
import { EASE_OUT } from "@/lib/motion";
import { SectionCrosshairs } from "./ArchitecturalChrome";

export const CARD_CLS = "rounded-2xl border border-white/[0.08] bg-[#11131A]";
export const maskStyle = (v: string): React.CSSProperties => ({ maskImage: v, WebkitMaskImage: v });

export function EditorialTitle({ parts, className = "" }: { parts: HeadlineParts; className?: string }) {
  return (
    <span className={className}>
      {parts.prefix}{" "}
      <em className="accent-transition whitespace-nowrap font-serif font-normal italic tracking-[-0.01em] text-[var(--brand-accent)]" style={{ fontSize: "1.08em" }}>
        {parts.accentItalic}
      </em>
      {parts.suffix ? ` ${parts.suffix}` : ""}
    </span>
  );
}

export function SectionShell({
  id,
  code,
  titleParts,
  subtitle,
  bordered = true,
  children,
}: {
  id: string;
  code: string;
  titleParts: HeadlineParts;
  subtitle: string;
  bordered?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`relative scroll-mt-14 bg-[#07080C] py-20 sm:py-28 ${bordered ? "border-b border-white/[0.06]" : ""}`}>
      <SectionCrosshairs />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8A8F9E]">{code}</p>
            <h2 className="mt-3 max-w-[18ch] text-3xl font-medium leading-[0.98] tracking-[-0.035em] text-[#F5F5F7] sm:text-5xl">
              <EditorialTitle parts={titleParts} />
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-[#8A8F9E]">{subtitle}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

export interface ToggleOption {
  id: string;
  label: React.ReactNode;
  ariaLabel?: string;
}

export function SegmentedToggle({
  options, activeId, onSelect, layoutId, ariaLabel, tone = "accent", className = "", itemClassName = "", role = "tablist",
}: {
  options: ToggleOption[];
  activeId: string;
  onSelect: (id: string) => void;
  layoutId: string;
  ariaLabel: string;
  tone?: "accent" | "surface";
  className?: string;
  itemClassName?: string;
  role?: "tablist" | "radiogroup";
}) {
  const isTab = role === "tablist";
  const activeText = tone === "accent" ? "text-[var(--brand-accent-fg)]" : "text-[#F5F5F7]";
  return (
    <div role={role} aria-label={ariaLabel} className={`rounded-full border border-white/[0.08] bg-[#07080C] p-1 ${className}`}>
      {options.map((opt) => {
        const active = opt.id === activeId;
        return (
          <button
            key={opt.id}
            type="button"
            role={isTab ? "tab" : "radio"}
            aria-selected={isTab ? active : undefined}
            aria-checked={isTab ? undefined : active}
            aria-label={opt.ariaLabel}
            onClick={() => onSelect(opt.id)}
            className={`relative cursor-pointer rounded-full font-mono tabular-nums whitespace-nowrap transition-colors duration-200 ${active ? activeText : "text-[#8A8F9E] hover:text-[#F5F5F7]"} ${itemClassName}`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ duration: 0.24, ease: EASE_OUT }}
                aria-hidden="true"
                className={tone === "accent" ? "accent-transition absolute inset-0 rounded-full bg-[var(--brand-accent)]" : "absolute inset-0 rounded-full border border-white/[0.15] bg-[#1A1E2B]"}
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

const SWATCH_SIZE = {
  sm: ["h-6 w-6", "h-3.5 w-3.5"],
  md: ["h-7 w-7", "h-4 w-4"],
  lg: ["h-10 w-10 sm:h-8 sm:w-8", "h-5 w-5 sm:h-4.5 sm:w-4.5"],
} as const;

export function SwatchDots({
  colorways, activeId, onSelect, accentHex, ariaLabel = "Select finish", size = "md", className = "",
}: {
  colorways: ColorwayConfig[];
  activeId: string;
  onSelect: (id: string) => void;
  accentHex?: string;
  ariaLabel?: string;
  size?: keyof typeof SWATCH_SIZE;
  className?: string;
}) {
  const [outer, inner] = SWATCH_SIZE[size];
  return (
    <div role="radiogroup" aria-label={ariaLabel} className={`flex items-center ${className}`}>
      {colorways.map((sw) => {
        const active = sw.id === activeId;
        return (
          <button
            key={sw.id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={sw.name}
            onClick={() => onSelect(sw.id)}
            className={`accent-transition flex cursor-pointer items-center justify-center rounded-full border ${outer} ${active ? "scale-105" : "border-white/15 opacity-75 hover:border-white/40 hover:opacity-100"}`}
            style={{ borderColor: active ? accentHex ?? "var(--brand-accent)" : undefined }}
          >
            <span className={`rounded-full border border-white/25 ${inner}`} style={{ backgroundColor: sw.swatchHex }} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}

export function OverlayShell({
  open, onClose, labelledBy, variant = "modal", children,
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  variant?: "modal" | "drawer";
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    if (variant === "drawer") document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      if (variant === "drawer") document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, variant]);

  return (
    <AnimatePresence>
      {open && (
        <div role="dialog" aria-modal="true" aria-labelledby={labelledBy} className={`fixed inset-0 z-50 flex ${variant === "drawer" ? "justify-end" : "items-center justify-center p-4"}`}>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} onClick={onClose} className="fixed inset-0 bg-black/75 backdrop-blur-xs" aria-hidden="true" />
          {children}
        </div>
      )}
    </AnimatePresence>
  );
}
