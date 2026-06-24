import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Demander · Vysoka Apartments",
  description: "AI-driven dynamic pricing & demand forecasting for Vysoka Apartments, Bratislava",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sk">
      <body>{children}</body>
    </html>
  );
}
