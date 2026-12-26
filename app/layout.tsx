import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Laptop Guru | Laptop Repair Centre in Patna",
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
      <body>{children}</body>
    </html>
  );
}
