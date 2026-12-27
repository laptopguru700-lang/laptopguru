import type { Metadata } from "next";
import { ServicesSection } from "@/components/services-section";

export const metadata: Metadata = {
  title: "Laptop repair services",
  description:
    "Explore laptop and MacBook repair services available at Laptop Guru in Patna.",
};

export default function ServicesPage() {
  return <ServicesSection />;
}
