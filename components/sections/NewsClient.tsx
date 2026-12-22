"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { useLanguage } from "@/components/providers/AppProvider";
import { translations } from "@/lib/data/site-data";
import { FadeImage } from "@/components/ui/FadeImage";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCta } from "@/components/ui/FinalCta";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 5;

const newsCardsMeta = [
  { id: "art1", cat: "seafood", img: "/images/news_article_01_seafood_sourcing_strategy.webp" },
  { id: "art2", cat: "frozen", img: "/images/news_article_02_frozen_food_trading_standards.webp" },
  { id: "art3", cat: "trade", img: "/images/news_article_03_import_export_workflow.webp" },
  { id: "art4", cat: "trends", img: "/images/news_article_04_global_market_perspectives.webp" },
  { id: "art5", cat: "company", img: "/images/news_article_05_oceantrade_corporate_update.webp" },
  { id: "art6", cat: "seafood", img: "/images/news_article_06_product_specifications_guide.webp" },
  { id: "art7", cat: "frozen", img: "/images/news_article_07_cold_chain_packaging.webp" },
  { id: "art8", cat: "trade", img: "/images/news_article_08_trade_documentation.webp" },
] as const;

export function NewsClient() {
  const { lang } = useLanguage();
  const t = translations.newsI18n[lang];

  const [category, setCategory] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const q = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return newsCardsMeta.filter((art) => {
      const catMatch = category === "all" || art.cat === category;
      if (!catMatch) return false;
      if (!q) return true;
      const title = (t[`${art.id}_title`] || "").toLowerCase();
      const excerpt = (t[`${art.id}_excerpt`] || "").toLowerCase();
      const catLabel = (t[`${art.id}_cat`] || "").toLowerCase();
      return title.includes(q) || excerpt.includes(q) || catLabel.includes(q);
    });
  }, [category, q, t]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleCategoryChange = (next: string) => {
    setCategory(next);
    setPage(1);
  };

  const categories = [
    { id: "all", label: t.cat_all },
    { id: "seafood", label: t.cat_seafood },
    { id: "frozen", label: t.cat_frozen },
    { id: "trade", label: t.cat_trade },
    { id: "trends", label: t.cat_trends },
    { id: "company", label: t.cat_company },
  ];

  return (
    <main id="top" className="-mt-[76px]">
      {/* SECTION 01 – HERO */}
      <section className="relative min-h-[520px] lg:min-h-[580px] flex items-center bg-deep-navy text-on-deep-navy overflow-hidden pt-[76px]">
        <FadeImage
          src="/images/news_hero_editorial_trade_briefing.webp"
          alt="OceanTrade editorial trade briefing desk and global seafood market publications"
          fill
          priority
          wrapperClassName="!absolute inset-0"
          className="object-cover object-center"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(9,44,69,0.94) 0%, rgba(9,44,69,0.82) 48%, rgba(9,44,69,0.22) 100%)",
          }}
        />
        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-gutter-md lg:px-gutter-xl py-section-sm lg:py-section-md">
          <div className="max-w-[680px]">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 font-label text-label-sm uppercase text-ice-blue/80 mb-gutter-md"
            >
              <Link href="/" className="hover:text-accent-aqua transition-colors duration-150">
                {t.nav_home}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-accent-aqua">{t.nav_news}</span>
            </nav>

            <span className="block font-label text-label-md uppercase text-accent-aqua mb-gutter-sm">
              {t.hero_eyebrow}
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-headline-lg lg:text-display-lg text-on-deep-navy text-balance mb-gutter-md">
              {t.hero_heading}
            </h1>
            <p className="font-body text-body-lg text-ice-blue text-pretty max-w-xl mb-gutter-xl">
              {t.hero_desc}
            </p>
            <a
              href="#latest-articles"
              className="btn-sweep btn-sweep-light inline-flex items-center justify-center px-gutter-lg py-gutter-md bg-accent-aqua text-on-accent-aqua rounded-xs font-label text-label-md uppercase tracking-widest"
            >
              {t.hero_cta}
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 02 – FEATURED ARTICLE */}
      <section className="bg-pure-white text-on-pure-white py-section-md lg:py-section-lg border-b border-outline">
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <span className="block font-label text-label-sm uppercase text-ocean-blue mb-gutter-md">
            {t.feat_section_tag}
          </span>
          <article className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center group">
            <Link
              href="/news/featured"
              className="lg:col-span-7 relative h-[280px] sm:h-[360px] lg:h-[420px] rounded-md overflow-hidden border border-outline block"
            >
              <FadeImage
                src="/images/news_featured_global_seafood_trade_routes.webp"
                alt="Global seafood shipping trade routes and port operations"
                fill
                eager
                wrapperClassName="!absolute inset-0"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </Link>
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <div className="flex items-center gap-3 font-label text-label-sm uppercase">
                <span className="text-ocean-blue">{t.feat_category}</span>
                <span className="text-outline">|</span>
                <span className="text-text-muted">{t.feat_date}</span>
              </div>
              <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-deep-navy text-balance">
                <Link
                  href="/news/featured"
                  className="hover:text-ocean-blue transition-colors duration-150"
                >
                  {t.feat_title}
                </Link>
              </h2>
              <p className="font-body text-body-lg text-text-muted text-pretty">
                {t.feat_excerpt}
              </p>
              <p className="font-label text-label-sm uppercase text-text-muted">{t.feat_meta}</p>
              <Link
                href="/news/featured"
                className="editorial-link font-label text-label-md uppercase text-deep-navy hover:text-ocean-blue self-start mt-2"
              >
                <span>{t.read_article}</span>
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* SECTION 03 – STICKY CATEGORY FILTER & SEARCH BAR */}
      <section
        id="category-bar"
        className="bg-pure-white text-on-pure-white border-b border-outline sticky top-[76px] z-30"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="hidden md:flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            {categories.map((c) => {
              const active = category === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => handleCategoryChange(c.id)}
                  className={cn(
                    "px-3.5 py-2 rounded-xs font-label text-label-sm uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer",
                    active
                      ? "bg-deep-navy text-on-deep-navy"
                      : "bg-warm-white text-deep-navy border border-outline hover:bg-ice-blue"
                  )}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-64 shrink-0 md:ml-auto lg:ml-0">
            <Search
              className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder={lang === "vi" ? "Tìm bài viết..." : "Search articles..."}
              aria-label={lang === "vi" ? "Tìm bài viết" : "Search articles"}
              className="w-full pl-9 pr-8 py-2 rounded-xs border border-outline bg-warm-white font-body text-body-md text-text-dark focus:border-ocean-blue focus:ring-2 focus:ring-ocean-blue/20 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setPage(1);
                }}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-deep-navy cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 04 – ARTICLES GRID & PAGINATION */}
      <section
        id="latest-articles"
        className="bg-warm-white text-on-warm-white py-section-md lg:py-section-lg border-b border-outline scroll-mt-[140px]"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <Reveal className="max-w-2xl mb-gutter-xl">
            <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
              {t.latest_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy mb-gutter-sm">
              {t.latest_heading}
            </h2>
            <p className="font-body text-body-lg text-text-muted">{t.latest_desc}</p>
          </Reveal>

          {pageItems.length === 0 ? (
            <div className="bg-pure-white border border-outline rounded-md p-gutter-xl text-center">
              <p className="font-headline text-title-lg text-deep-navy mb-2">
                {lang === "vi" ? "Không tìm thấy bài viết phù hợp." : "No matching articles found."}
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory("all");
                  setQuery("");
                  setPage(1);
                }}
                className="mt-2 px-gutter-lg py-2.5 bg-deep-navy text-on-deep-navy rounded-xs font-label text-label-md uppercase cursor-pointer"
              >
                {lang === "vi" ? "Hiển thị tất cả" : "Show All Articles"}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-xl items-stretch">
              {pageItems.map((art, idx) => (
                <article
                  key={art.id}
                  className={cn(
                    "bg-pure-white border border-outline rounded-md overflow-hidden flex flex-col group",
                    idx === 0 && pageItems.length === 5 && "md:col-span-2 lg:col-span-2"
                  )}
                >
                  <Link
                    href={`/news/${art.id}`}
                    className={cn(
                      "relative block overflow-hidden border-b border-outline",
                      idx === 0 && pageItems.length === 5 ? "h-[240px] lg:h-[300px]" : "h-[220px]"
                    )}
                  >
                    <FadeImage
                      src={art.img}
                      alt={t[`${art.id}_title`] || art.id}
                      fill
                      wrapperClassName="!absolute inset-0"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </Link>
                  <div className="p-gutter-lg flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex items-center justify-between gap-3 font-label text-label-sm uppercase mb-gutter-sm">
                        <span className="text-ocean-blue">{t[`${art.id}_cat`]}</span>
                        <span className="text-text-muted">{t[`${art.id}_date`]}</span>
                      </div>
                      <h3 className="font-headline text-title-lg text-deep-navy mb-gutter-sm text-balance">
                        <Link
                          href={`/news/${art.id}`}
                          className="hover:text-ocean-blue transition-colors"
                        >
                          {t[`${art.id}_title`]}
                        </Link>
                      </h3>
                      <p className="font-body text-body-md text-text-muted mb-gutter-lg">
                        {t[`${art.id}_excerpt`]}
                      </p>
                    </div>
                    <Link
                      href={`/news/${art.id}`}
                      className="editorial-link font-label text-label-md uppercase text-deep-navy hover:text-ocean-blue self-start"
                    >
                      <span>{t.read_article}</span>
                      <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-gutter-xl pt-gutter-lg border-t border-outline flex items-center justify-between gap-4">
              <button
                type="button"
                disabled={safePage === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-outline bg-pure-white rounded-xs font-label text-label-sm uppercase text-deep-navy disabled:opacity-40 disabled:cursor-not-allowed hover:bg-ice-blue transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>{t.pag_prev}</span>
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setPage(num)}
                    className={cn(
                      "w-9 h-9 rounded-xs font-label text-label-sm transition-colors cursor-pointer",
                      num === safePage
                        ? "bg-deep-navy text-on-deep-navy"
                        : "border border-outline bg-pure-white text-deep-navy hover:bg-ice-blue"
                    )}
                  >
                    {num}
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={safePage === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-outline bg-pure-white rounded-xs font-label text-label-sm uppercase text-deep-navy disabled:opacity-40 disabled:cursor-not-allowed hover:bg-ice-blue transition-colors cursor-pointer"
              >
                <span>{t.pag_next}</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 05 – EDITORIAL HIGHLIGHT */}
      <section className="relative bg-deep-navy text-on-deep-navy py-section-lg overflow-hidden">
        <FadeImage
          src="/images/news_highlight_ocean_freight_cold_chain.webp"
          alt="Ocean freight vessel carrying refrigerated containers across the open sea"
          fill
          wrapperClassName="!absolute inset-0"
          className="object-cover object-center opacity-35"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(90deg, rgba(9,44,69,0.95) 0%, rgba(9,44,69,0.72) 100%)",
          }}
        />
        <div className="relative z-10 max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <Reveal className="max-w-[700px]">
            <span className="block font-label text-label-md uppercase text-accent-aqua mb-gutter-sm">
              {t.hl_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-deep-navy text-balance mb-gutter-md">
              {t.hl_heading}
            </h2>
            <p className="font-body text-body-lg text-ice-blue text-pretty">{t.hl_desc}</p>
          </Reveal>
        </div>
      </section>

      {/* SECTION 06 – TOPICS OVERVIEW */}
      <section className="bg-pure-white text-on-pure-white py-section-md lg:py-section-lg border-b border-outline">
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <Reveal className="mb-gutter-xl">
            <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
              {t.topics_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
              {t.topics_heading}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
            {[
              {
                slug: "seafood",
                img: "/images/news_topic_seafood_industry_dossier.webp",
                label: t.topic1_label,
                title: t.topic1_title,
                desc: t.topic1_desc,
              },
              {
                slug: "frozen",
                img: "/images/news_topic_frozen_food_dossier.webp",
                label: t.topic2_label,
                title: t.topic2_title,
                desc: t.topic2_desc,
              },
              {
                slug: "trade",
                img: "/images/news_topic_international_trade_dossier.webp",
                label: t.topic3_label,
                title: t.topic3_title,
                desc: t.topic3_desc,
              },
              {
                slug: "trends",
                img: "/images/news_topic_market_perspectives_dossier.webp",
                label: t.topic4_label,
                title: t.topic4_title,
                desc: t.topic4_desc,
              },
            ].map((topic) => (
              <Link
                key={topic.slug}
                href={`/topics/${topic.slug}`}
                className="group relative h-[320px] lg:h-[360px] rounded-md overflow-hidden bg-deep-navy flex flex-col justify-end"
              >
                <FadeImage
                  src={topic.img}
                  alt={topic.title}
                  fill
                  wrapperClassName="!absolute inset-0"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="mobile-panel-scrim absolute inset-0" />
                <div className="relative z-10 p-gutter-lg lg:p-gutter-xl text-on-deep-navy">
                  <span className="block font-label text-label-sm uppercase text-accent-aqua mb-1">
                    {topic.label}
                  </span>
                  <h3 className="font-headline text-headline-md-mobile md:text-headline-md text-on-deep-navy mb-2">
                    {topic.title}
                  </h3>
                  <p className="font-body text-body-md text-ice-blue mb-gutter-md line-clamp-2">
                    {topic.desc}
                  </p>
                  <span className="editorial-link font-label text-label-sm uppercase text-accent-aqua">
                    <span>{t.topic_explore}</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </main>
  );
}
