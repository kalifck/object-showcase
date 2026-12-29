import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { productConfig } from "@/config/product.config";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-space-grotesk", display: "swap" });
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: ["400"], style: ["italic"], variable: "--font-instrument-serif", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains-mono", display: "swap" });

export const metadata: Metadata = { title: productConfig.brand.siteTitle, description: productConfig.brand.siteDescription };
export const viewport: Viewport = { themeColor: "#07080C", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const defaultSwatch = productConfig.colorways.find((c) => c.id === productConfig.product.defaultColorwayId) ?? productConfig.colorways[0];
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      style={{ "--brand-accent": defaultSwatch.accentHex, "--brand-accent-fg": defaultSwatch.accentForeground ?? "#07080C" } as React.CSSProperties}
    >
      <body className="min-h-screen bg-[#07080C] text-[#F5F5F7] selection:bg-[var(--brand-accent)] selection:text-[var(--brand-accent-fg)]">
        {children}
      </body>
    </html>
  );
}
