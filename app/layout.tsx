import type { Metadata } from "next";
import { Bebas_Neue, Syne, Geist_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QueueShield AI - National Traffic Orchestration",
  description:
    "QueueShield AI is a national-grade traffic and load orchestration system that predicts surges, activates smart queues, and keeps public portals online.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${syne.variable} ${bebas.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
