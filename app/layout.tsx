import type { Metadata, Viewport } from "next";
import { Fraunces, Literata } from "next/font/google";
import { BagDrawer } from "@/components/bag-drawer";
import { CartProvider } from "@/components/cart-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

const body = Literata({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.dilekarts.com"),
  title: {
    default: "Dilek Arts — A little colour. A deeper connection.",
    template: "%s — Dilek Arts",
  },
  description:
    "Original paintings and personal commissions by Dilek Yavuz, an independent artist in London. Oil, acrylic and watercolour for homes across the United Kingdom.",
  openGraph: {
    title: "Dilek Arts — Dilek Yavuz",
    description: "A little colour. A deeper connection. Original paintings and commissions by Dilek Yavuz.",
    images: [{ url: "/brand/social.png", width: 1200, height: 630, alt: "Dilek Arts" }],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f4ee",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-paper font-body text-ink antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-paper focus:px-4 focus:py-3"
        >
          Skip to content
        </a>
        <CartProvider>
          <SiteHeader />
          <div id="content">{children}</div>
          <SiteFooter />
          <BagDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
