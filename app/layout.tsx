import type { Metadata } from "next";
import { Syne, JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/layout/CustomCursor";
import CommandPalette from "@/components/layout/CommandPalette";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Skin & Bone — Cape Town Creative Studio",
  description:
    "Brand identity, motion design, and digital for brands that know what they stand for. Cape Town.",
  keywords: ["brand identity", "motion design", "digital", "Cape Town", "creative studio"],
  openGraph: {
    type: "website",
    locale: "en_ZA",
    title: "Skin & Bone — Cape Town Creative Studio",
    description: "Brand identity, motion, and digital for notable brands.",
    siteName: "Skin & Bone",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${jetbrainsMono.variable} ${inter.variable}`}>
      <body className="bg-void text-bone antialiased selection:bg-acid selection:text-void">
        <CustomCursor />
        <CommandPalette />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
