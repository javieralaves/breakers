import type { Metadata } from "next";
import { Black_Ops_One, Special_Elite, Share_Tech_Mono } from "next/font/google";
import "./globals.css";

const brand = Black_Ops_One({
  weight: "400",
  variable: "--font-brand",
  subsets: ["latin"],
});

const label = Special_Elite({
  weight: "400",
  variable: "--font-label",
  subsets: ["latin"],
});

const meter = Share_Tech_Mono({
  weight: "400",
  variable: "--font-meter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Breakers — Grok Bot fuse panel",
  description:
    "Household fuse-box demo: scan sample weekly Grok Bot usage and set a weekly cap on one breaker.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${brand.variable} ${label.variable} ${meter.variable} h-full`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
