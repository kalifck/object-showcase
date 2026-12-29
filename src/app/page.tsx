import { Suspense } from "react";
import { brandRegistry, defaultBrandConfig } from "@/config/product.config";
import { LandingPageClient } from "@/components/LandingPageClient";

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#07080C]" />}>
      <LandingPageClient brands={brandRegistry} initialBrandId={defaultBrandConfig.id} />
    </Suspense>
  );
}
