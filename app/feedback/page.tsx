import type { Metadata } from "next";
import { FeedbackSection } from "@/components/feedback-section";

export const metadata: Metadata = {
  title: "Customer feedback",
  description:
    "Rate your visit to Laptop Guru and share feedback with the repair team.",
};

export default function FeedbackPage() {
  return <FeedbackSection />;
}
