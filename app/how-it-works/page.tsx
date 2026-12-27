import type { Metadata } from "next";
import { ProcessSection } from "@/components/process-section";

export const metadata: Metadata = {
  title: "How laptop repairs work",
  description:
    "See how to get started with a laptop repair enquiry at Laptop Guru in Patna.",
};

export default function HowItWorksPage() {
  return <ProcessSection />;
}
