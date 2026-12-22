
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bechedaw | Buy, Sell & Discover",
  description:
    "Discover pre-loved treasures, find great deals, and give everyday things a new beginning.",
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
