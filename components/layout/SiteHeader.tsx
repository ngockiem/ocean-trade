"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { OceanTradeLogo } from "./OceanTradeLogo";
import { useLanguage, useQuoteModal } from "@/components/providers/AppProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { translations } from "@/lib/data/site-data";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const { openQuoteModal } = useQuoteModal();
  const { stop, start } = useSmoothScroll();
  const t = translations.home[lang];

  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
      stop();
    } else {
      document.body.style.overflow = "";
      start();
    }
    return () => {
      document.body.style.overflow = "";
      start();
    };
  }, [drawerOpen, stop, start]);

  useEffect(() => {
    setDrawerOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProductsOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const navLinks = [
    { href: "/", label: t.nav_home },
    { href: "/about", label: t.nav_about },
  ];

  const secondaryLinks = [
    { href: "/import-export", label: t.nav_trade },
    { href: "/quality", label: t.nav_quality },
    { href: "/news", label: t.nav_news },
    { href: "/contact", label: t.nav_contact },
  ];

  return (
    <>
      <header
        id="site-header"
        className={cn(
          "sticky top-0 inset-x-0 z-50 transition-colors duration-300 ease-[cubic-bezier(0.2,0,0,1)]",
          scrolled
            ? "bg-pure-white text-deep-navy shadow-sm border-b border-outline"
            : "bg-deep-navy/25 backdrop-blur-[2px] text-on-deep-navy lg:bg-transparent lg:backdrop-blur-none"
        )}
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl min-h-[76px] flex items-center justify-between gap-3 md:gap-gutter-md">
          <Link
            href="/"
            className="flex items-center shrink-0 min-w-0 group"
            aria-label="OCEANTRADE Home"
          >
            <OceanTradeLogo variant={scrolled ? "dark" : "light"} compactMobile />
          </Link>

          {/* Centered Desktop Navigation */}
          <nav
            className="hidden xl:flex items-center gap-gutter-md"
            aria-label="Primary Navigation"
          >
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "font-nav text-nav-item hover:text-accent-aqua transition-colors duration-150 whitespace-nowrap py-1",
                  isActive(item.href) && "text-accent-aqua border-b border-accent-aqua"
                )}
              >
                {item.label}
              </Link>
            ))}

            {/* Products Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <Link
                href="/products"
                aria-expanded={productsOpen}
                aria-haspopup="true"
                aria-current={isActive("/products") ? "page" : undefined}
                onClick={() => setProductsOpen(false)}
                className={cn(
                  "inline-flex items-center gap-1 font-nav text-nav-item hover:text-accent-aqua transition-colors duration-150 py-2 whitespace-nowrap",
                  isActive("/products") && "text-accent-aqua border-b border-accent-aqua"
                )}
              >
                <span>{t.nav_products}</span>
                <ChevronDown
                  className={cn(
                    "w-3.5 h-3.5 transition-transform duration-200",
                    productsOpen && "rotate-180"
                  )}
                  aria-hidden="true"
                />
              </Link>

              <AnimatePresence>
                {productsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-full pt-2 w-64 z-50"
                  >
                    <div className="bg-pure-white text-text-dark border border-outline rounded-sm p-gutter-sm shadow-md">
                      <Link
                        href="/products#seafood-division"
                        onClick={() => setProductsOpen(false)}
                        className="block px-gutter-md py-gutter-sm rounded-xs hover:bg-ice-blue transition-colors duration-150"
                      >
                        <span className="block font-nav text-nav-item text-deep-navy font-medium">
                          {t.nav_seafood}
                        </span>
                        <span className="block font-body text-body-md text-text-muted">
                          {t.nav_seafood_sub}
                        </span>
                      </Link>
                      <Link
                        href="/products#frozen-division"
                        onClick={() => setProductsOpen(false)}
                        className="block px-gutter-md py-gutter-sm rounded-xs hover:bg-ice-blue transition-colors duration-150 mt-1"
                      >
                        <span className="block font-nav text-nav-item text-deep-navy font-medium">
                          {t.nav_frozen}
                        </span>
                        <span className="block font-body text-body-md text-text-muted">
                          {t.nav_frozen_sub}
                        </span>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {secondaryLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "font-nav text-nav-item hover:text-accent-aqua transition-colors duration-150 whitespace-nowrap py-1",
                  isActive(item.href) && "text-accent-aqua border-b border-accent-aqua"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-gutter-sm shrink-0">
            <div
              className={cn(
                "flex items-center gap-0.5 sm:gap-1 border rounded-xs px-1.5 sm:px-2 py-1",
                scrolled ? "border-outline" : "border-white/25"
              )}
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                className={cn(
                  "font-label text-[11px] sm:text-label-sm uppercase px-1.5 py-0.5 rounded-xs transition-colors duration-150 cursor-pointer",
                  lang === "en"
                    ? "bg-accent-aqua text-on-accent-aqua"
                    : "opacity-80 hover:opacity-100"
                )}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("vi")}
                className={cn(
                  "font-label text-[11px] sm:text-label-sm uppercase px-1.5 py-0.5 rounded-xs transition-colors duration-150 cursor-pointer",
                  lang === "vi"
                    ? "bg-accent-aqua text-on-accent-aqua"
                    : "opacity-80 hover:opacity-100"
                )}
              >
                VI
              </button>
            </div>

            <button
              type="button"
              onClick={() => openQuoteModal()}
              className={cn(
                "btn-sweep btn-sweep-ocean hidden md:inline-flex items-center justify-center px-gutter-lg py-2.5 rounded-xs font-label text-label-md uppercase tracking-widest cursor-pointer whitespace-nowrap",
                scrolled
                  ? "bg-deep-navy text-on-deep-navy"
                  : "bg-accent-aqua text-on-accent-aqua"
              )}
            >
              {t.cta_quote}
            </button>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
              className={cn(
                "xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-xs border shrink-0 cursor-pointer transition-colors",
                scrolled ? "border-outline text-deep-navy" : "border-white/30 text-white"
              )}
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent
            className="fixed inset-0 z-[70] bg-deep-navy text-on-deep-navy flex flex-col justify-between p-gutter-lg overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div>
              <div className="flex items-center justify-between border-b border-outline-dark pb-gutter-md mb-gutter-lg">
                <Link href="/" onClick={() => setDrawerOpen(false)}>
                  <OceanTradeLogo variant="light" />
                </Link>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setDrawerOpen(false)}
                  className="w-10 h-10 inline-flex items-center justify-center rounded-xs border border-outline-dark hover:border-accent-aqua hover:text-accent-aqua transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <nav className="flex flex-col gap-gutter-md" aria-label="Mobile links">
                {[
                  { href: "/", label: t.nav_home },
                  { href: "/about", label: t.nav_about },
                  {
                    href: "/products",
                    label:
                      lang === "vi"
                        ? "Sản phẩm — Thủy hải sản & Đông lạnh"
                        : "Products — Seafood & Frozen Food",
                  },
                  { href: "/import-export", label: t.nav_trade },
                  { href: "/quality", label: t.nav_quality },
                  { href: "/news", label: t.nav_news },
                  { href: "/contact", label: t.nav_contact },
                ].map((link, idx) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.04 * (idx + 1),
                      duration: 0.3,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setDrawerOpen(false)}
                      className={cn(
                        "block font-headline text-title-lg py-2 border-b border-outline-dark transition-colors",
                        isActive(link.href)
                          ? "text-accent-aqua border-accent-aqua/40"
                          : "hover:text-accent-aqua"
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </div>

            <div className="pt-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={cn(
                    "flex-1 py-2.5 rounded-xs font-label text-label-md uppercase transition-colors cursor-pointer",
                    lang === "en"
                      ? "bg-accent-aqua text-on-accent-aqua"
                      : "border border-outline-dark text-on-deep-navy"
                  )}
                >
                  English (EN)
                </button>
                <button
                  type="button"
                  onClick={() => setLang("vi")}
                  className={cn(
                    "flex-1 py-2.5 rounded-xs font-label text-label-md uppercase transition-colors cursor-pointer",
                    lang === "vi"
                      ? "bg-accent-aqua text-on-accent-aqua"
                      : "border border-outline-dark text-on-deep-navy"
                  )}
                >
                  Tiếng Việt (VI)
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  openQuoteModal();
                }}
                className="w-full py-3.5 bg-pure-white text-deep-navy rounded-xs font-label text-label-md uppercase tracking-widest cursor-pointer hover:bg-ice-blue transition-colors"
              >
                {t.cta_quote}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
