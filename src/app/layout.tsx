import type { Metadata } from "next";
import { JetBrains_Mono, Sora, Syne } from "next/font/google";
import "./globals.css";

const brand = Syne({
  weight: ["600", "700"],
  variable: "--font-brand",
  subsets: ["latin"],
});

const ui = Sora({
  weight: ["400", "500", "600"],
  variable: "--font-ui",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  weight: ["400", "500"],
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Breakers — Grok Bot weekly load",
  description:
    "Modern ops demo: scan sample weekly Grok Bot usage and set a weekly cap on one bot.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${brand.variable} ${ui.variable} ${mono.variable} h-full`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
