"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage, useQuoteModal } from "@/components/providers/AppProvider";
import { translations, seafoodProducts, frozenProducts } from "@/lib/data/site-data";
import { FadeImage } from "@/components/ui/FadeImage";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCta } from "@/components/ui/FinalCta";
import { cn } from "@/lib/utils";

type DivisionFilter = "all" | "seafood" | "frozen";

export function ProductsClient() {
  const { lang } = useLanguage();
  const { openQuoteModal } = useQuoteModal();
  const t = translations.products[lang];

  const [filter, setFilter] = useState<DivisionFilter>("all");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  const filteredSeafood = useMemo(() => {
    if (filter === "frozen") return [];
    if (!q) return seafoodProducts;
    return seafoodProducts.filter((p) => {
      const title = (t[p.titleKey] || "").toLowerCase();
      const desc = (t[p.descKey] || "").toLowerCase();
      return title.includes(q) || desc.includes(q) || p.inquireName.toLowerCase().includes(q);
    });
  }, [filter, q, t]);

  const filteredFrozen = useMemo(() => {
    if (filter === "seafood") return [];
    if (!q) return frozenProducts;
    return frozenProducts.filter((p) => {
      const title = (t[p.titleKey] || "").toLowerCase();
      const desc = (t[p.descKey] || "").toLowerCase();
      return title.includes(q) || desc.includes(q) || p.inquireName.toLowerCase().includes(q);
    });
  }, [filter, q, t]);

  const totalMatches = filteredSeafood.length + filteredFrozen.length;

  return (
    <main id="top" className="-mt-[76px]">
      {/* SECTION 01 – HERO */}
      <section className="relative min-h-[520px] lg:min-h-[620px] flex items-center bg-deep-navy text-on-deep-navy overflow-hidden pt-[76px]">
        <FadeImage
          src="/images/products_hero_commercial_seafood_catalog.webp"
          alt="Curated tiger prawns, Atlantic salmon fillets, white fish, and squid on crushed ice"
          fill
          priority
          wrapperClassName="!absolute inset-0"
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-navy/95 via-deep-navy/88 to-deep-navy/70 lg:to-deep-navy/25" />

        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-gutter-md lg:px-gutter-xl py-section-sm lg:py-section-md">
          <div className="max-w-[660px]">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 font-label text-label-sm uppercase text-ice-blue/90 mb-gutter-md"
            >
              <Link href="/" className="hover:text-white transition-colors duration-150">
                {t.nav_home}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-ice-blue">{t.nav_products}</span>
            </nav>

            <span className="block font-label text-label-md uppercase text-accent-aqua mb-gutter-sm">
              {t.hero_eyebrow}
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-headline-lg lg:text-display-lg text-on-deep-navy text-balance mb-gutter-md">
              {t.hero_headline}
            </h1>
            <p className="font-body text-body-lg text-ice-blue text-pretty max-w-xl mb-gutter-xl">
              {t.hero_desc}
            </p>
            <a
              href="#catalog-filter"
              className="btn-sweep btn-sweep-light inline-flex items-center justify-center px-gutter-lg py-gutter-md bg-accent-aqua text-on-accent-aqua rounded-xs font-label text-label-md uppercase tracking-widest"
            >
              {t.hero_cta}
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 02 – INTERACTIVE DIVISION FILTER & SEARCH */}
      <section
        id="catalog-filter"
        className="bg-warm-white text-on-warm-white py-gutter-lg border-b border-outline"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="tablist"
            aria-label="Product Division Filter"
          >
            {(
              [
                { id: "all", label: t.filter_all },
                { id: "seafood", label: t.filter_seafood },
                { id: "frozen", label: t.filter_frozen },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={cn(
                    "px-gutter-md sm:px-gutter-lg py-2.5 rounded-xs font-label text-label-md uppercase tracking-widest transition-colors duration-150 cursor-pointer",
                    active
                      ? "bg-deep-navy text-on-deep-navy"
                      : "border border-outline bg-pure-white text-deep-navy hover:bg-ice-blue"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-md w-full lg:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === "vi" ? "Tìm sản phẩm..." : "Search products..."}
                aria-label={lang === "vi" ? "Tìm sản phẩm" : "Search products"}
                className="w-full pl-9 pr-8 py-2 rounded-xs border border-outline bg-pure-white font-body text-body-md text-text-dark focus:border-ocean-blue focus:ring-2 focus:ring-ocean-blue/20 focus:outline-none transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-deep-navy cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="editorial-link font-label text-label-md uppercase text-ocean-blue hover:text-deep-navy self-start sm:self-auto whitespace-nowrap cursor-pointer"
            >
              {t.filter_custom_spec}
            </button>
          </div>
        </div>
      </section>

      {totalMatches === 0 && (
        <section className="bg-pure-white py-section-md border-b border-outline">
          <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl text-center">
            <p className="font-headline text-title-lg text-deep-navy mb-2">
              {lang === "vi"
                ? "Không tìm thấy sản phẩm phù hợp."
                : "No matching product lines found."}
            </p>
            <p className="font-body text-body-md text-text-muted mb-gutter-lg">
              {lang === "vi"
                ? "Hãy thử từ khóa khác hoặc gửi yêu cầu quy cách riêng cho chúng tôi."
                : "Try a different keyword or request a custom specification directly."}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFilter("all");
              }}
              className="px-gutter-lg py-2.5 bg-deep-navy text-on-deep-navy rounded-xs font-label text-label-md uppercase tracking-widest cursor-pointer hover:bg-ocean-blue transition-colors"
            >
              {lang === "vi" ? "Xem tất cả sản phẩm" : "Reset Filters"}
            </button>
          </div>
        </section>
      )}

      {/* SECTION 03 – SEAFOOD DIVISION */}
      <AnimatePresence mode="wait">
        {filteredSeafood.length > 0 && (
          <motion.section
            key="seafood"
            id="seafood-division"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="bg-pure-white text-on-pure-white py-section-md lg:py-section-lg border-b border-outline scroll-mt-[84px]"
          >
            <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end mb-gutter-xl">
                <Reveal className="lg:col-span-6">
                  <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                    {t.sea_eyebrow}
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">
                    {t.sea_heading}
                  </h2>
                </Reveal>
                <Reveal className="lg:col-span-6" delay={0.08}>
                  <p className="font-body text-body-lg text-text-dark/80 text-pretty max-w-xl">
                    {t.sea_desc}
                  </p>
                </Reveal>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
                {filteredSeafood.map((item, idx) => (
                  <article
                    key={item.id}
                    className="bg-warm-white border border-outline rounded-md overflow-hidden flex flex-col group"
                  >
                    <div className="relative overflow-hidden border-b border-outline h-[260px] lg:h-[300px]">
                      <FadeImage
                        src={item.img}
                        alt={item.alt}
                        fill
                        eager={idx < 2}
                        wrapperClassName="!absolute inset-0"
                        className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                    <div className="p-gutter-lg lg:p-gutter-xl flex flex-col justify-between flex-1">
                      <div>
                        <div className="flex items-center justify-between gap-gutter-md mb-gutter-sm">
                          <span className="font-label text-label-sm uppercase text-ocean-blue tabular-nums">
                            {item.num}
                          </span>
                          <span className="font-label text-label-sm uppercase text-text-dark/80">
                            {t[item.tagKey]}
                          </span>
                        </div>
                        <h3 className="font-headline text-title-lg text-deep-navy mb-gutter-sm">
                          {t[item.titleKey]}
                        </h3>
                        <p className="font-body text-body-md text-text-dark/80 text-pretty mb-gutter-lg">
                          {t[item.descKey]}
                        </p>

                        {item.specs && (
                          <dl className="border-t border-outline pt-gutter-md mb-gutter-lg flex flex-col gap-gutter-sm sm:gap-2.5 font-body text-body-md">
                            {item.specs.map((spec) => (
                              <div
                                key={spec.labelKey}
                                className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-gutter-md pb-2 sm:pb-0 border-b border-outline/60 sm:border-b-0 last:border-b-0 last:pb-0"
                              >
                                <dt className="text-[11px] sm:text-body-md uppercase sm:normal-case tracking-wider sm:tracking-normal font-label sm:font-body text-text-muted sm:text-text-dark/80 shrink-0">
                                  {t[spec.labelKey]}
                                </dt>
                                <dd className="text-deep-navy font-medium leading-snug sm:text-right">
                                  {spec.valueKey ? t[spec.valueKey] : spec.valueText}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => openQuoteModal("Seafood Trading", item.inquireName)}
                        className="editorial-link font-label text-label-md uppercase text-deep-navy hover:text-ocean-blue self-start cursor-pointer"
                      >
                        {t.btn_inquire_line}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* SECTION 04 – FROZEN FOOD DIVISION */}
      <AnimatePresence mode="wait">
        {filteredFrozen.length > 0 && (
          <motion.section
            key="frozen"
            id="frozen-division"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="bg-ice-blue text-on-ice-blue py-section-md lg:py-section-lg border-b border-outline scroll-mt-[84px]"
          >
            <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end mb-gutter-xl">
                <Reveal className="lg:col-span-6">
                  <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                    {t.frz_eyebrow}
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">
                    {t.frz_heading}
                  </h2>
                </Reveal>
                <Reveal className="lg:col-span-6" delay={0.08}>
                  <p className="font-body text-body-lg text-text-dark text-pretty max-w-xl">
                    {t.frz_desc}
                  </p>
                </Reveal>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-gutter-lg items-stretch">
                {filteredFrozen.map((item, idx) => (
                  <article
                    key={item.id}
                    className={cn(
                      "bg-pure-white border border-outline rounded-md overflow-hidden flex flex-col group",
                      idx < 3 ? "lg:col-span-2" : "lg:col-span-3"
                    )}
                  >
                    <div className="relative overflow-hidden border-b border-outline h-[240px]">
                      <FadeImage
                        src={item.img}
                        alt={item.alt}
                        fill
                        wrapperClassName="!absolute inset-0"
                        className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-gutter-lg flex flex-col justify-between flex-1">
                      <div>
                        <div className="flex items-center justify-between gap-gutter-md mb-gutter-xs">
                          <span className="font-label text-label-sm uppercase text-ocean-blue tabular-nums">
                            {item.num}
                          </span>
                          <span className="font-label text-label-sm uppercase text-text-dark/80">
                            {t[item.tagKey]}
                          </span>
                        </div>
                        <h3 className="font-headline text-title-lg text-deep-navy mb-gutter-sm">
                          {t[item.titleKey]}
                        </h3>
                        <p className="font-body text-body-md text-text-dark/80 text-pretty mb-gutter-lg">
                          {t[item.descKey]}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => openQuoteModal("Frozen Food Trading", item.inquireName)}
                        className="editorial-link font-label text-label-md uppercase text-deep-navy hover:text-ocean-blue self-start cursor-pointer"
                      >
                        {t.btn_inquire_line}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* SECTION 05 – TRADE SPECIFICATIONS */}
      <section
        id="trade-specs"
        className="bg-warm-white text-on-warm-white py-section-md lg:py-section-lg border-b border-outline"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <Reveal className="lg:col-span-5">
              <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                {t.specs_eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance mb-gutter-md">
                {t.specs_heading}
              </h2>
              <p className="font-body text-body-lg text-text-dark/80 text-pretty max-w-md mb-gutter-lg">
                {t.specs_desc}
              </p>
              <Link
                href="/import-export"
                className="editorial-link font-label text-label-md uppercase text-ocean-blue hover:text-deep-navy"
              >
                {t.specs_trade_cta}
              </Link>
            </Reveal>

            <Reveal className="lg:col-span-7 border-t border-outline" delay={0.08}>
              {[
                { title: t.specs_01_title, desc: t.specs_01_desc },
                { title: t.specs_02_title, desc: t.specs_02_desc },
                { title: t.specs_03_title, desc: t.specs_03_desc },
                { title: t.specs_04_title, desc: t.specs_04_desc },
              ].map((row) => (
                <div
                  key={row.title}
                  className="py-gutter-lg border-b border-outline grid grid-cols-1 sm:grid-cols-12 gap-gutter-md items-center"
                >
                  <span className="sm:col-span-5 font-label text-label-md uppercase text-ocean-blue">
                    {row.title}
                  </span>
                  <p className="sm:col-span-7 font-body text-body-md text-text-dark text-pretty">
                    {row.desc}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <FinalCta />
    </main>
  );
}
