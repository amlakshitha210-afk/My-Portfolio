import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
});

const display = localFont({
  src: "../fonts/bricolage-latin-wght-normal.woff2",
  weight: "200 800",
  style: "normal",
  variable: "--font-display",
  display: "swap",
});

const sinhala = localFont({
  src: "../fonts/noto-serif-sinhala-vf.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-sinhala",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lakshitha Amarakoon — Design Prose Studio",
  description:
    "Portfolio of Lakshitha Amarakoon, founder of Design Prose Studio. Brand identity, interface design, motion and art direction — crafted in warm light, shipped with editorial precision.",
  keywords: [
    "Lakshitha Amarakoon",
    "Design Prose Studio",
    "designer portfolio",
    "brand identity",
    "art direction",
    "video editing",
    "motion design",
    "Sri Lanka designer",
  ],
  authors: [{ name: "Lakshitha Amarakoon" }],
  icons: {
    icon: "/logo-badge.png",
  },
  openGraph: {
    title: "Lakshitha Amarakoon — Design Prose Studio",
    description:
      "Brand identity, interface design, motion and art direction. Crafted in warm light, shipped with editorial precision.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0e0d0b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${display.variable} ${sinhala.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
