import type { Metadata } from "next";
import { AccountPanel } from "@/components/account-panel";

export const metadata: Metadata = {
  title: "Customer account",
  description: "Log in or create a Laptop Guru customer account.",
};

export default function AccountPage() {
  return (
    <section className="account-page section-pad">
      <div className="account-page-layout">
        <div className="account-page-copy">
          <p className="eyebrow"><span /> YOUR LAPTOP GURU ACCOUNT</p>
          <h1>
            Repair help,
            <br />
            <span>made personal.</span>
          </h1>
          <p>
            Create an account with your name and phone number, or sign in with
            the phone number or email attached to your account.
          </p>
          <div className="account-page-points">
            <span>Secure password storage</span>
            <span>Quick sign in</span>
            <span>Direct access to the shop team</span>
          </div>
        </div>
        <AccountPanel />
      </div>
    </section>
  );
}
