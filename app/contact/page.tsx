import type { Metadata } from "next";
import { ContactSection } from "@/components/contact-section";
import { MapSection } from "@/components/map-section";

export const metadata: Metadata = {
  title: "Contact and directions",
  description:
    "Call, message or email Laptop Guru and find the repair shop on Jamal Road, Patna.",
};

export default function ContactPage() {
  return (
    <>
      <ContactSection />
      <MapSection />
    </>
  );
}
