import type { CheckoutMode, ProductConfig } from "../types";

export const SHARED_CURRENCY = { code: "USD", locale: "en-US", decimals: 2 } as const;
export const SHARED_WHATSAPP = "15550192834";
const SHARED_PLACEHOLDERS = {
  name: "Full name",
  phone: "+1 555 019 2834",
  city: "City",
  address: "Street, building, or delivery note",
};

export function makeCheckout(
  overrides: Partial<ProductConfig["checkout"]> & { checkoutMode: CheckoutMode }
): ProductConfig["checkout"] {
  const isCod = overrides.checkoutMode === "express_cod";
  return {
    sectionTitle: isCod ? "Express Order" : "Your Bag",
    codBadge: isCod ? "Cash on Delivery" : "Standard Cart Mode",
    codDescription: isCod
      ? "Reserve now and inspect on arrival. Zero upfront card charge required."
      : "Adjust quantities below — bundle discounts activate automatically.",
    submitLabel: isCod ? "Confirm Cash-on-Delivery Order" : "Proceed to Checkout",
    cartCheckoutLabel: "Checkout Securely",
    whatsappEnabled: true,
    whatsappLabel: "Order via WhatsApp",
    whatsappIntro: "Hello, I would like to reserve:",
    deliveryNote: "Ships within 24 hours in recyclable pulp packaging.",
    standardShippingFee: 6,
    confirmationNote:
      "Demo checkout logged locally. Wire this handler to your ERP, Shopify storefront, or webhook endpoint.",
    placeholders: SHARED_PLACEHOLDERS,
    ...overrides,
  };
}
