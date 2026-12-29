import { brandRegistry } from "@/config/product.config";
import { ShowcaseGalleryClient } from "@/components/ShowcaseGalleryClient";

export const metadata = {
  title: "Hardware Showcase Index — White-Label Engine",
  description: "Explore three original hardware brands running from one config-driven flagship engine.",
};

export default function ShowcasePage() {
  return <ShowcaseGalleryClient brands={brandRegistry} />;
}
