import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Movira-S | Global Immigration & Workforce Mobility",

  description:
    "AI-powered immigration, workforce mobility and visa assistance platform helping individuals, professionals and businesses move globally with confidence.",

  keywords: [
    "Work Visa Services",
    "Visitor Visa",
    "Tourist Visa",
    "Permanent Residency",
    "Immigration Services",
    "Global Mobility",
    "Workforce Relocation",
    "Business Visa",
    "HR Solutions",
    "Visa Assistance",
    "uk work visa",
    "canada immigration",
    "australia visa",
    "uk work visa",
    "permanent residency",
    "AI immigration"
  ],

  openGraph: {
    title: "Movira-S",
    description:
      "AI-powered immigration and workforce mobility solutions.",
    url: "https://www.movira-s.com",
    siteName: "Movira-S",
    locale: "en_US",
    type: "website",
  },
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