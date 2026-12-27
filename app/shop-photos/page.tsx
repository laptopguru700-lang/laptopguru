import type { Metadata } from "next";
import { ShopGallerySection } from "@/components/shop-gallery-section";

export const metadata: Metadata = {
  title: "Shop photos",
  description:
    "View photos of the Laptop Guru repair workshop and service centre in Patna.",
};

export default function ShopPhotosPage() {
  return <ShopGallerySection />;
}
