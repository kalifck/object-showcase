"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, X } from "lucide-react";
import type { ProductConfig } from "@/config/types";
import { EASE_OUT } from "@/lib/motion";
import { OverlayShell } from "./ui";

export function BrandConfigModal({ open, onClose, config }: { open: boolean; onClose: () => void; config: ProductConfig }) {
  const [copied, setCopied] = useState(false);

  const snippet = `// src/config/brands/${config.id}.config.ts
export const ${config.id}Config: ProductConfig = {
  id: "${config.id}",
  ambientTheme: "${config.ambientTheme}",
  xrayKind: "${config.xrayKind}",
  brand: { wordmark: "${config.brand.wordmark}", warrantyNote: "${config.brand.warrantyNote}" },
  product: { name: "${config.product.name}", heroBackType: "${config.product.heroBackType}", basePrice: ${config.product.basePrice}, currency: "${config.product.currency.code}" },
  checkout: { checkoutMode: "${config.checkout.checkoutMode}", whatsappEnabled: ${config.checkout.whatsappEnabled} },
  colorways: [
${config.colorways.map((c) => `    { id: "${c.id}", accentHex: "${c.accentHex}", cssFilter: "${c.cssFilter}" },`).join("\n")}
  ],
};`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  return (
    <OverlayShell open={open} onClose={onClose} labelledBy="config-modal-title" variant="modal">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 8 }}
        transition={{ duration: 0.24, ease: EASE_OUT }}
        className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0E1017] shadow-[0_28px_80px_rgba(0,0,0,0.75)]"
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8F9E]">White-Label Source Schema</p>
            <h2 id="config-modal-title" className="mt-0.5 text-sm font-medium text-[#F5F5F7]">src/config/brands/{config.id}.config.ts</h2>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={handleCopy} className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#11131A] px-3 py-1.5 font-mono text-[10px] text-[#F5F5F7] transition-colors duration-200 hover:border-[var(--brand-accent)]">
              {copied ? <Check className="h-3 w-3" strokeWidth={1.5} /> : <Copy className="h-3 w-3" strokeWidth={1.25} />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
            <button type="button" onClick={onClose} aria-label="Close config viewer" className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/[0.08] text-[#8A8F9E] hover:border-white/[0.24] hover:text-[#F5F5F7]">
              <X className="h-4 w-4" strokeWidth={1.25} />
            </button>
          </div>
        </div>
        <pre className="max-h-[60vh] overflow-auto bg-[#07080C] p-5 font-mono text-[11.5px] leading-relaxed text-[#C9D1DF]">
          <code>{snippet}</code>
        </pre>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] px-5 py-3 text-[11px] text-[#8A8F9E]">
          <span>Zero hardcoded brand copy or product specs exist in any JSX component.</span>
          <span className="font-mono text-[10px] text-[var(--brand-accent)]">Mode: {config.checkout.checkoutMode}</span>
        </div>
      </motion.div>
    </OverlayShell>
  );
}
