import type { Metadata } from "next";
import { OwnerDashboard } from "@/components/owner-dashboard";

export const metadata: Metadata = {
  title: "Owner dashboard",
  description: "Private owner access to Laptop Guru customer enquiries and feedback.",
  robots: { index: false, follow: false },
};

export default function OwnerPage() {
  return (
    <section className="owner-page section-pad">
      <div className="owner-page-layout">
        <div className="owner-page-copy">
          <p className="eyebrow"><span /> LAPTOP GURU</p>
          <h1>Shop owner access</h1>
          <p>
            Review recent customer enquiries and feedback in one private place.
          </p>
        </div>
        <OwnerDashboard />
      </div>
    </section>
  );
}
