"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, MessageCircle, Minus, Plus, X } from "lucide-react";
import type { BundleTier, ColorwayConfig, ProductConfig } from "@/config/types";
import { buildSku, buildWhatsAppUrl, calculateBundlePricing, calculateCartPricing, formatCurrency } from "@/lib/pricing";
import { asset } from "@/lib/asset";
import { EASE_OUT } from "@/lib/motion";
import { OverlayShell } from "./ui";

interface ExpressOrderDrawerProps {
  open: boolean;
  onClose: () => void;
  config: ProductConfig;
  selectedColorway: ColorwayConfig;
  selectedBundle: BundleTier;
  onSelectColorway: (id: string) => void;
  onSelectBundle: (id: string) => void;
}

const INPUT_CLS =
  "w-full rounded-lg border border-white/[0.1] bg-[#12141C] px-3.5 py-2.5 text-base text-[#F5F5F7] placeholder:text-[#8A8F9E]/55 focus:border-[var(--brand-accent)] focus:outline-none sm:text-sm";
const QTY_BTN_CLS =
  "flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/[0.12] text-[#F5F5F7] hover:border-white/[0.3]";

export function ExpressOrderDrawer({
  open, onClose, config, selectedColorway, selectedBundle, onSelectColorway, onSelectBundle,
}: ExpressOrderDrawerProps) {
  const { checkout } = config;
  const isCod = checkout.checkoutMode === "express_cod";

  const [form, setForm] = useState({ fullName: "", phone: "", city: "", address: "" });
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [cartQty, setCartQty] = useState(selectedBundle.quantity);

  useEffect(() => setCartQty(selectedBundle.quantity), [selectedBundle.quantity]);
  useEffect(() => { setSubmittedRef(null); setError(null); }, [config.id]);

  const activePrice = isCod ? calculateBundlePricing(selectedBundle, config) : calculateCartPricing(cartQty, config);
  const cartTier = isCod ? null : calculateCartPricing(cartQty, config).matchedTier;
  const qty = isCod ? selectedBundle.quantity : cartQty;
  const sku = buildSku(config, selectedColorway, qty);
  const imgSrc = asset(selectedColorway.imageSrc ?? config.product.heroImageSrc);
  const nextDiscountTier = [...config.bundles.tiers].sort((a, b) => a.quantity - b.quantity).find((t) => t.discountPct > 0);
  const tierLabel = isCod ? selectedBundle.label : `${cartQty}× ${config.product.unitLabel}`;

  const fields = [
    { key: "fullName", id: "cod-name", label: "Full name", type: "text", auto: "name", ph: checkout.placeholders.name },
    { key: "phone", id: "cod-phone", label: "Phone number", type: "tel", auto: "tel", ph: checkout.placeholders.phone, cls: "font-mono tabular-nums" },
    { key: "city", id: "cod-city", label: "City", type: "text", auto: "address-level2", ph: checkout.placeholders.city },
    { key: "address", id: "cod-address", label: "Address", type: "textarea", auto: "street-address", ph: checkout.placeholders.address, cls: "resize-none" },
  ] as const;

  const summaryRows = [
    { label: "Subtotal", value: formatCurrency(activePrice.rawSubtotal, config) },
    ...(activePrice.discountAmount > 0 ? [{ label: "Bundle discount", value: `-${formatCurrency(activePrice.discountAmount, config)}`, accent: true }] : []),
    { label: "Delivery", value: activePrice.shippingFee === 0 ? "Free" : formatCurrency(activePrice.shippingFee, config) },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isCod && Object.values(form).some((v) => !v.trim())) {
      setError("Complete name, phone number, city, and delivery address to confirm.");
      return;
    }
    setError(null);
    setSubmittedRef(`${config.product.skuPrefix}-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  const close = () => { setSubmittedRef(null); setError(null); onClose(); };

  return (
    <OverlayShell open={open} onClose={close} labelledBy="order-drawer-title" variant="drawer">
      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.34, ease: EASE_OUT }}
        className="relative z-10 flex h-dvh w-full max-w-[460px] flex-col border-l border-white/[0.1] bg-[#0E1017] shadow-[-24px_0_64px_rgba(0,0,0,0.65)]"
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3.5 sm:px-6 sm:py-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A8F9E]">{isCod ? checkout.codBadge : "Standard Bag"}</p>
            <h2 id="order-drawer-title" className="mt-1 text-lg font-medium tracking-[-0.02em] text-[#F5F5F7]">
              {isCod ? checkout.sectionTitle : config.product.shortName}
            </h2>
          </div>
          <button type="button" onClick={close} aria-label="Close order drawer" className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/[0.08] text-[#8A8F9E] transition-colors duration-200 hover:border-white/[0.24] hover:text-[#F5F5F7]">
            <X className="h-4 w-4" strokeWidth={1.25} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6 sm:py-6">
          <div className="flex items-center gap-4 rounded-xl border border-white/[0.08] bg-[#12141C] p-4">
            <div className="relative h-20 w-20 shrink-0 rounded-lg bg-[#07080C] p-1">
              <img src={imgSrc} alt={`${config.product.shortName} in ${selectedColorway.name}`} style={{ filter: selectedColorway.cssFilter }} className="h-full w-full object-contain transition-[filter] duration-500 ease-out" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-[#F5F5F7]">{config.product.shortName}</p>
              <p className="mt-0.5 text-xs text-[#8A8F9E]">{selectedColorway.name}</p>
              <p className="mt-1 font-mono text-[10px] tabular-nums tracking-[0.08em] text-[#8A8F9E]/80">SKU {sku}</p>
            </div>
          </div>

          {submittedRef ? (
            <div className="mt-6 rounded-xl border border-white/[0.1] bg-[#12141C] p-6">
              <div className="accent-transition flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-accent)] text-[var(--brand-accent-fg)]">
                <Check className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <h3 className="mt-4 text-lg font-medium text-[#F5F5F7]">Order request recorded</h3>
              <p className="mt-2 font-mono text-xs tabular-nums text-[var(--brand-accent)]">REF / {submittedRef}</p>
              <p className="mt-3 text-xs leading-relaxed text-[#8A8F9E]">{checkout.confirmationNote}</p>
              <div className="mt-5 space-y-2 border-t border-white/[0.08] pt-4 text-xs">
                <div className="flex justify-between text-[#8A8F9E]"><span>Allocation</span><span className="text-[#F5F5F7]">{tierLabel}</span></div>
                <div className="flex justify-between text-[#8A8F9E]"><span>Total due</span><span className="font-mono tabular-nums text-[#F5F5F7]">{formatCurrency(activePrice.grandTotal, config)}</span></div>
              </div>
              <button type="button" onClick={close} className="mt-6 w-full cursor-pointer rounded-full border border-white/[0.12] py-2.5 text-xs font-medium text-[#F5F5F7] hover:border-white/[0.3]">
                Return to product
              </button>
            </div>
          ) : (
            <form id="express-order-form" onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8F9E]">Finish</p>
                <div className="grid grid-cols-2 gap-2">
                  {config.colorways.map((sw) => (
                    <button
                      key={sw.id}
                      type="button"
                      onClick={() => onSelectColorway(sw.id)}
                      className={`accent-transition flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs ${sw.id === selectedColorway.id ? "border-[var(--brand-accent)] bg-[#151822] text-[#F5F5F7]" : "border-white/[0.08] bg-[#12141C] text-[#8A8F9E] hover:border-white/[0.2]"}`}
                    >
                      <span className="h-3 w-3 shrink-0 rounded-full border border-white/25" style={{ backgroundColor: sw.swatchHex }} aria-hidden="true" />
                      <span className="truncate"><span className="sm:hidden">{sw.shortName}</span><span className="hidden sm:inline">{sw.name}</span></span>
                    </button>
                  ))}
                </div>
              </div>

              {isCod ? (
                <div>
                  <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A8F9E]">Kit Tier</p>
                  <div className="grid grid-cols-3 gap-2">
                    {config.bundles.tiers.map((tier) => (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => onSelectBundle(tier.id)}
                        className={`accent-transition flex cursor-pointer flex-col rounded-lg border px-3 py-2.5 text-left ${tier.id === selectedBundle.id ? "border-[var(--brand-accent)] bg-[#151822] text-[#F5F5F7]" : "border-white/[0.08] bg-[#12141C] text-[#8A8F9E] hover:border-white/[0.2]"}`}
                      >
                        <span className="text-xs font-medium">{tier.shortLabel}</span>
                        <span className="mt-0.5 font-mono text-[10px] tabular-nums">{tier.discountPct > 0 ? `-${tier.discountPct}%` : "Standard"}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#12141C] px-4 py-3">
                  <div>
                    <p className="text-xs font-medium text-[#F5F5F7]">Quantity</p>
                    <p className="font-mono text-[10px] text-[#8A8F9E]">
                      {cartTier && cartTier.discountPct > 0
                        ? `${cartTier.discountPct}% tier discount active`
                        : nextDiscountTier ? `Add ${nextDiscountTier.quantity}+ to unlock ${nextDiscountTier.discountPct}% off` : "Standard unit pricing"}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button type="button" aria-label="Decrease quantity" onClick={() => setCartQty((q) => Math.max(1, q - 1))} className={QTY_BTN_CLS}><Minus className="h-3.5 w-3.5" strokeWidth={1.25} /></button>
                    <span className="w-6 text-center font-mono text-sm tabular-nums text-[#F5F5F7]">{cartQty}</span>
                    <button type="button" aria-label="Increase quantity" onClick={() => setCartQty((q) => Math.min(12, q + 1))} className={QTY_BTN_CLS}><Plus className="h-3.5 w-3.5" strokeWidth={1.25} /></button>
                  </div>
                </div>
              )}

              {isCod && (
                <div className="space-y-3 border-t border-white/[0.08] pt-5">
                  <p className="text-xs leading-relaxed text-[#8A8F9E]">{checkout.codDescription}</p>
                  {fields.map((f) => {
                    const common = {
                      id: f.id,
                      autoComplete: f.auto,
                      value: form[f.key],
                      placeholder: f.ph,
                      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((p) => ({ ...p, [f.key]: e.target.value })),
                      className: `${INPUT_CLS} ${"cls" in f ? f.cls : ""}`,
                    };
                    return (
                      <div key={f.id}>
                        <label htmlFor={f.id} className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A8F9E]">{f.label}</label>
                        {f.type === "textarea" ? <textarea {...common} rows={2} /> : <input {...common} type={f.type} inputMode={f.type === "tel" ? "tel" : undefined} />}
                      </div>
                    );
                  })}
                </div>
              )}

              {error && <p role="alert" className="rounded-lg border border-red-400/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200">{error}</p>}

              <div className="space-y-2 border-t border-white/[0.08] pt-4 font-mono text-xs tabular-nums">
                {summaryRows.map((row) => (
                  <div key={row.label} className={`flex justify-between ${row.accent ? "accent-transition text-[var(--brand-accent)]" : "text-[#8A8F9E]"}`}>
                    <span>{row.label}</span>
                    <span>{row.value}</span>
                  </div>
                ))}
                <div className="flex justify-between border-t border-white/[0.08] pt-2.5 text-sm font-medium text-[#F5F5F7]">
                  <span>Total</span>
                  <span>{formatCurrency(activePrice.grandTotal, config)}</span>
                </div>
              </div>
            </form>
          )}
        </div>

        {!submittedRef && (
          <div className="space-y-2 border-t border-white/[0.08] bg-[#07080C] px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3.5 sm:space-y-2.5 sm:px-6 sm:pb-5 sm:pt-5">
            <button type="submit" form="express-order-form" className="accent-transition w-full cursor-pointer rounded-full bg-[var(--brand-accent)] py-3 text-sm font-medium text-[var(--brand-accent-fg)] transition-[transform,opacity,background-color,color] duration-200 ease-out hover:opacity-92 active:scale-[0.99]">
              {isCod ? checkout.submitLabel : checkout.cartCheckoutLabel}
            </button>
            {checkout.whatsappEnabled && (
              <a
                href={buildWhatsAppUrl({ config, color: selectedColorway, tierLabel, sku, totalAmount: activePrice.grandTotal, freeDelivery: activePrice.shippingFee === 0, form: isCod ? form : undefined })}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-white/[0.12] bg-[#12141C] py-2.5 text-xs font-medium text-[#F5F5F7] transition-colors duration-200 hover:border-white/[0.28]"
              >
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.25} aria-hidden="true" />
                <span>{checkout.whatsappLabel}</span>
              </a>
            )}
            <p className="text-center text-[11px] text-[#8A8F9E]/80">{checkout.deliveryNote}</p>
          </div>
        )}
      </motion.aside>
    </OverlayShell>
  );
}
