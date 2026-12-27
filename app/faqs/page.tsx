import type { Metadata } from "next";
import { FaqSection } from "@/components/faq-section";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description:
    "Answers to common questions about Laptop Guru services, repairs and location.",
};

export default function FaqsPage() {
  return <FaqSection />;
}
