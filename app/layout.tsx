import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kembang Bali Home Spa Service | Home Spa Service in Bali",
  description:
    "Premium massage and spa treatments delivered to villas, hotels, and homes across Bali.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
