import type { Metadata } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";
import "./globals.css";

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "InOrbyt Business Cards",
  description: "Double-sided circular business cards for InOrbyt - Your Audience. Your Economy.",
  keywords: ["business cards", "InOrbyt", "crypto", "tokens", "creator economy"],
  authors: [{ name: "InOrbyt" }],
  openGraph: {
    title: "InOrbyt Business Cards",
    description: "Double-sided circular business cards for InOrbyt - Your Audience. Your Economy.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "InOrbyt Business Cards",
    description: "Double-sided circular business cards for InOrbyt - Your Audience. Your Economy.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSerifDisplay.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {children}
      </body>
    </html>
  );
}
