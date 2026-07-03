import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { siteConfig } from "@/site.config";
import { CartProvider } from "@/hooks/use-cart";
import "./globals.css";

const display = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-display", weight: ["500", "600", "700"] });
const body = Manrope({ subsets: ["latin"], variable: "--font-body", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${siteConfig.name} | Bulbos de flores en Santiago`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  keywords: ["bulbos de flores", "tulipanes", "amarilis", "lirios", "jardinería", "Santiago", "Chile"],
  openGraph: { title: siteConfig.name, description: siteConfig.description, locale: siteConfig.locale, type: "website", images: [{ url: siteConfig.hero.image, width: 1536, height: 1024, alt: siteConfig.hero.imageAlt }] },
  twitter: { card: "summary_large_image", title: siteConfig.name, description: siteConfig.description, images: [siteConfig.hero.image] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: siteConfig.colors.cream };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`}>
      <body><CartProvider>{children}</CartProvider></body>
    </html>
  );
}
