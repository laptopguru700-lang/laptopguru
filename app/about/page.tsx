import type { Metadata } from "next";
import { AboutSection } from "@/components/about-section";

export const metadata: Metadata = {
  title: "About Laptop Guru",
  description:
    "Meet Laptop Guru, a local laptop and MacBook repair centre in Patna.",
};

export default function AboutPage() {
  return <AboutSection />;
}
