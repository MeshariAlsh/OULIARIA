import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OULIARIA — Oud · Parfum · Bakhoor",
  description:
    "A cinematic fragrance experience exploring essence, origin and ritual.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
