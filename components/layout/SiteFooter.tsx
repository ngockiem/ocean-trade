"use client";

import Link from "next/link";
import { OceanTradeLogo } from "./OceanTradeLogo";
import { useLanguage, useQuoteModal } from "@/components/providers/AppProvider";
import { translations } from "@/lib/data/site-data";
import { cn } from "@/lib/utils";

export function SiteFooter() {
  const { lang, setLang } = useLanguage();
  const { openQuoteModal } = useQuoteModal();
  const t = translations.home[lang];

  return (
    <footer className="bg-deep-navy text-on-deep-navy border-t border-outline-dark">
      <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl py-section-sm lg:py-section-md">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl">
          {/* Column 1: Logo + Short Description */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center mb-gutter-md">
              <OceanTradeLogo variant="light" />
            </Link>
            <p className="font-body text-body-md text-text-light-muted max-w-sm">
              {t.footer_desc}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-label text-label-md uppercase text-accent-aqua mb-gutter-md">
              {t.footer_links_title}
            </h3>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-text-light-muted">
              <li>
                <Link href="/" className="hover:text-on-deep-navy transition-colors duration-150">
                  {t.nav_home}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-on-deep-navy transition-colors duration-150">
                  {t.nav_about}
                </Link>
              </li>
              <li>
                <Link href="/import-export" className="hover:text-on-deep-navy transition-colors duration-150">
                  {t.nav_trade}
                </Link>
              </li>
              <li>
                <Link href="/quality" className="hover:text-on-deep-navy transition-colors duration-150">
                  {t.nav_quality}
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-on-deep-navy transition-colors duration-150">
                  {t.nav_news}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Products */}
          <div className="lg:col-span-2">
            <h3 className="font-label text-label-md uppercase text-accent-aqua mb-gutter-md">
              {t.footer_products_title}
            </h3>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-text-light-muted">
              <li>
                <Link
                  href="/products#seafood-division"
                  className="hover:text-on-deep-navy transition-colors duration-150"
                >
                  {t.nav_seafood}
                </Link>
              </li>
              <li>
                <Link
                  href="/products#frozen-division"
                  className="hover:text-on-deep-navy transition-colors duration-150"
                >
                  {t.nav_frozen}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Business Information */}
          <div className="lg:col-span-2">
            <h3 className="font-label text-label-md uppercase text-accent-aqua mb-gutter-md">
              {t.footer_info_title}
            </h3>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-text-light-muted">
              <li className="break-all">trade@oceantrade-global.com</li>
              <li>+84 28 3824 0000</li>
              <li>{t.footer_address}</li>
            </ul>
          </div>

          {/* Column 5: Business Inquiry */}
          <div className="lg:col-span-2">
            <h3 className="font-label text-label-md uppercase text-accent-aqua mb-gutter-md">
              {t.footer_inquiry_title}
            </h3>
            <p className="font-body text-body-md text-text-light-muted mb-gutter-md">
              {t.footer_inquiry_desc}
            </p>
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="editorial-link font-label text-label-md uppercase text-on-deep-navy hover:text-accent-aqua cursor-pointer"
            >
              {t.cta_quote}
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-gutter-xl pt-gutter-lg border-t border-outline-dark flex flex-col sm:flex-row items-center justify-between gap-gutter-md font-body text-body-md text-text-light-muted">
          <p>{t.footer_copy}</p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang("vi")}
              className={cn(
                "font-label text-label-sm uppercase hover:text-on-deep-navy cursor-pointer transition-colors",
                lang === "vi" ? "text-accent-aqua" : "opacity-80"
              )}
            >
              VI
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={cn(
                "font-label text-label-sm uppercase hover:text-on-deep-navy cursor-pointer transition-colors",
                lang === "en" ? "text-accent-aqua" : "opacity-80"
              )}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
