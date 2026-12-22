import type { Metadata } from "next";
import { Manrope, DM_Sans, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/providers/AppProvider";
import { DemoNotice } from "@/components/layout/DemoNotice";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { QuoteModal } from "@/components/ui/QuoteModal";
import { PageTopButton } from "@/components/ui/PageTopButton";

const manrope = Manrope({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ocean-trade.nklamweb.com"),
  title: {
    default: "OCEANTRADE — Global Seafood & Frozen Food Trading",
    template: "%s | OCEANTRADE",
  },
  description:
    "International B2B trading company specializing in commercial seafood and frozen food import and export, connecting Vietnam with reliable global markets.",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["vi_VN"],
    siteName: "OCEANTRADE",
    title: "OCEANTRADE — Global Seafood & Frozen Food Trading",
    description:
      "Connecting quality seafood and frozen food products with reliable international partners through disciplined B2B import and export.",
    images: [
      {
        url: "/images/hero_slide_01_seafood_on_ice.webp",
        width: 1600,
        height: 900,
        alt: "OCEANTRADE premium seafood on crushed ice",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OCEANTRADE — Global Seafood & Frozen Food Trading",
    description:
      "International B2B seafood and frozen food trading connecting quality suppliers with global markets.",
    images: ["/images/hero_slide_01_seafood_on_ice.webp"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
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
      className={`${manrope.variable} ${dmSans.variable} ${beVietnamPro.variable}`}
    >
      <body className="bg-warm-white text-text-dark font-body antialiased selection:bg-accent-aqua selection:text-deep-navy overflow-x-clip">
        <AppProvider>
          <DemoNotice />
          <SiteHeader />
          {children}
          <SiteFooter />
          <QuoteModal />
          <PageTopButton />
        </AppProvider>
      </body>
    </html>
  );
}
