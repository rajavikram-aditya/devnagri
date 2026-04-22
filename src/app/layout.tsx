import type { Metadata } from "next";
import { Tiro_Devanagari_Hindi, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

/* ============================================================
   Devnagri — Root Layout
   Fonts: Tiro Devanagari Hindi (headings) + Cormorant Garamond (body)
   Lenis smooth scroll is initialized client-side inside LenisProvider.
   CustomCursor is loaded globally here.
   ============================================================ */

const tiro = Tiro_Devanagari_Hindi({
  weight: "400",
  subsets: ["devanagari", "latin"],
  variable: "--font-tiro",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Devnagri — India's Heritage, Your Journey",
  description:
    "An interactive digital cultural monument to explore Indian heritage, history, and travel. Discover 3000+ years of civilization through an immersive 3D experience.",
  openGraph: {
    title: "Devnagri — India's Heritage, Your Journey",
    description:
      "An interactive digital cultural monument to explore Indian heritage, history, and travel.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${tiro.variable} ${cormorant.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>{children}</body>
    </html>
  );
}
