import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ananyakannan.vercel.app"),
  title: "Ananya Kannan — Software & ML",
  description:
    "Portfolio of Ananya Kannan — Computer Science student building software, AI systems, and technical experiments. Specializing in Full-Stack Development and Machine Learning.",
  keywords: [
    "Ananya Kannan",
    "Software Engineer",
    "Machine Learning",
    "AI",
    "Full Stack",
    "Next.js",
    "Portfolio",
    "SVCE",
  ],
  authors: [{ name: "Ananya Kannan" }],
  creator: "Ananya Kannan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ananyakannan.vercel.app",
    title: "Ananya Kannan — Software & ML",
    description:
      "Computer Science student building software, AI systems, and technical experiments. Specializing in Full-Stack Development and Machine Learning.",
    siteName: "Ananya Kannan",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ananya Kannan — Software & ML",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ananya Kannan — Software & ML",
    description:
      "Computer Science student building software, AI systems, and technical experiments.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

import Link from "next/link";
import Navigation from "@/components/Navigation";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}>
      <body className="relative bg-[var(--background)] text-[var(--foreground)] min-h-svh font-sans selection:bg-[var(--foreground)] selection:text-[var(--background)]">
        <Link href="/#work" className="skip-link">Skip to work</Link>
        <noscript>
          <style>{`main [style*="opacity"] { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
        <Navigation />
        <main className="relative z-10">{children}</main>
      </body>
    </html>
  );
}
