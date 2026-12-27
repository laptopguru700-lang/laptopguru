import type { Metadata, Viewport } from "next";
import { ChatbotWidget } from "@/components/chatbot-widget";
import { MobileContactBar } from "@/components/mobile-contact-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Laptop Guru | Laptop Repair Centre in Patna",
    template: "%s | Laptop Guru",
  },
  description:
    "Chip-level laptop, motherboard and MacBook repair in Patna. Visit Laptop Guru at Shop No. 13A, Saket Plaza, Jamal Road.",
  applicationName: "Laptop Guru",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#10182b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <MobileContactBar />
        <ChatbotWidget />
      </body>
    </html>
  );
}
