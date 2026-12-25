import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const head = Space_Grotesk({ subsets: ["latin"], variable: "--font-head" });

export const metadata: Metadata = {
  title: "[BLOG NAME]",
  description: "AI and tech news from the sources that matter, updated every 30 minutes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${head.variable}`}>
      <body className="bg-ground font-body text-ink">{children}</body>
    </html>
  );
}
