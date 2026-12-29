import type { BundleTier, ColorwayConfig, ProductConfig } from "@/config/types";

export function formatCurrency(amount: number, config: ProductConfig): string {
  const { code, locale, decimals } = config.product.currency;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: code,
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}

export function calculateBundlePricing(tier: BundleTier, config: ProductConfig) {
  return calculateQuantityPricing(tier.quantity, tier.discountPct, tier.freeDelivery, config);
}

export function calculateCartPricing(quantity: number, config: ProductConfig) {
  const matched =
    [...config.bundles.tiers]
      .sort((a, b) => b.quantity - a.quantity)
      .find((t) => quantity >= t.quantity) ?? config.bundles.tiers[0];
  return {
    matchedTier: matched,
    ...calculateQuantityPricing(quantity, matched.discountPct, matched.freeDelivery, config),
  };
}

function calculateQuantityPricing(
  quantity: number,
  discountPct: number,
  freeDelivery: boolean,
  config: ProductConfig
) {
  const rawSubtotal = config.product.basePrice * quantity;
  const discountAmount = Number(((rawSubtotal * discountPct) / 100).toFixed(2));
  const total = Number((rawSubtotal - discountAmount).toFixed(2));
  const perUnit = Number((total / quantity).toFixed(2));
  const shippingFee = freeDelivery ? 0 : config.checkout.standardShippingFee;
  return {
    rawSubtotal,
    discountAmount,
    total,
    perUnit,
    shippingFee,
    grandTotal: Number((total + shippingFee).toFixed(2)),
  };
}

export function buildSku(config: ProductConfig, color: ColorwayConfig, qty: number) {
  return `${config.product.skuPrefix}-${color.skuSuffix}-${qty}X`;
}

export function buildWhatsAppUrl(params: {
  config: ProductConfig;
  color: ColorwayConfig;
  tierLabel: string;
  sku: string;
  totalAmount: number;
  freeDelivery: boolean;
  form?: { fullName: string; phone: string; city: string; address: string };
}) {
  const { config, color, tierLabel, sku, totalAmount, freeDelivery, form } = params;
  const lines = [
    config.checkout.whatsappIntro,
    `Product: ${config.product.name}`,
    `Finish: ${color.name}`,
    `Kit: ${tierLabel} (${sku})`,
    `Total: ${formatCurrency(totalAmount, config)}${freeDelivery ? " (Free Delivery)" : ""}`,
  ];
  if (form?.fullName.trim()) lines.push(`Name: ${form.fullName.trim()}`);
  if (form?.phone.trim()) lines.push(`Phone: ${form.phone.trim()}`);
  const loc = [form?.city.trim(), form?.address.trim()].filter(Boolean).join(", ");
  if (loc) lines.push(`Delivery: ${loc}`);
  const digits = config.brand.whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(lines.join("\n"))}`;
}
