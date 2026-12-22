"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Globe,
  BadgeCheck,
  Handshake,
  ArrowUpRight,
  ArrowDownLeft,
  Network,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import { useLanguage } from "@/components/providers/AppProvider";
import { translations, heroSlides } from "@/lib/data/site-data";
import { FadeImage } from "@/components/ui/FadeImage";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCta } from "@/components/ui/FinalCta";
import { WorldTradeMap } from "./WorldTradeMap";
import { cn } from "@/lib/utils";

export function HomeClient() {
  const { lang } = useLanguage();
  const t = translations.home[lang];
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main id="top" className="-mt-[76px]">
      {/* 1. HERO SECTION — CINEMATIC EDITORIAL */}
      <section className="relative min-h-[620px] sm:min-h-[650px] lg:min-h-[710px] flex items-center bg-deep-navy text-on-deep-navy overflow-hidden pt-[76px]">
        <div className="absolute inset-0">
          {heroSlides.map((slide, idx) => (
            <div
              key={slide.src}
              className={cn(
                "absolute inset-0 transition-opacity duration-700 ease-out",
                activeSlide === idx ? "opacity-100" : "opacity-0 pointer-events-none"
              )}
            >
              <FadeImage
                src={slide.src}
                alt={slide.alt}
                fill
                priority={idx === 0}
                eager={idx !== 0}
                wrapperClassName="!absolute inset-0"
                className="object-cover object-center"
                sizes="100vw"
              />
            </div>
          ))}
        </div>

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(9,44,69,0.94) 0%, rgba(9,44,69,0.82) 44%, rgba(9,44,69,0.28) 100%)",
          }}
        />

        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl py-section-sm lg:py-section-md">
          <div className="max-w-[740px]">
            <p className="font-label text-label-md uppercase text-accent-aqua mb-gutter-md">
              {t.hero_eyebrow}
            </p>
            <h1
              className="font-display text-display-lg-mobile md:text-display-lg text-on-deep-navy text-balance mb-gutter-lg"
              dangerouslySetInnerHTML={{ __html: t.hero_headline }}
            />
            <p className="font-body text-body-lg text-ice-blue max-w-[540px] text-pretty mb-gutter-xl">
              {t.hero_desc}
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md mb-gutter-xl">
              <Link
                href="/products"
                className="btn-sweep btn-sweep-light inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-md bg-accent-aqua text-on-accent-aqua rounded-xs font-label text-label-md uppercase tracking-widest"
              >
                <span>{t.hero_cta_explore}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="btn-sweep btn-sweep-light inline-flex items-center justify-center px-gutter-lg py-gutter-md border border-on-deep-navy/60 text-on-deep-navy rounded-xs font-label text-label-md uppercase tracking-widest"
              >
                {t.hero_cta_contact}
              </Link>
            </div>
            <div className="pt-gutter-md border-t border-on-deep-navy/20 inline-flex items-center gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-text-light-muted">
                {t.hero_descriptor}
              </span>
            </div>
          </div>
        </div>

        {/* Slide Selector */}
        <div
          className="hidden md:flex items-center gap-2.5 absolute bottom-gutter-lg right-gutter-xl z-10 bg-deep-navy/85 border border-on-deep-navy/15 px-3 py-1.5 rounded-xs text-on-deep-navy"
          role="group"
          aria-label="Hero slide selector"
        >
          {[0, 1, 2].map((idx) => (
            <React.Fragment key={idx}>
              <button
                type="button"
                onClick={() => setActiveSlide(idx)}
                className={cn(
                  "font-label text-label-sm transition-colors duration-150 cursor-pointer",
                  activeSlide === idx
                    ? "text-accent-aqua"
                    : "text-on-deep-navy/80 hover:text-on-deep-navy"
                )}
              >
                0{idx + 1}
              </button>
              {idx < 2 && (
                <span
                  className={cn(
                    "h-px transition-all duration-300",
                    activeSlide === idx || (activeSlide === 2 && idx === 1)
                      ? "w-8 bg-accent-aqua"
                      : "w-4 bg-on-deep-navy/35"
                  )}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION */}
      <section id="about" className="bg-warm-white py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-section-sm items-center">
            <Reveal className="lg:col-span-6 relative">
              <div className="relative overflow-hidden rounded-md border border-outline h-[300px] sm:h-[340px] lg:h-[400px]">
                <FadeImage
                  src="/images/homepage_about_vietnam_trading_meeting.webp"
                  alt="Vietnamese food trading executives reviewing seafood specifications with international partners"
                  fill
                  eager
                  wrapperClassName="!absolute inset-0"
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute bottom-gutter-md right-gutter-md bg-deep-navy text-on-deep-navy px-gutter-md py-gutter-sm rounded-xs z-10">
                  <span className="font-label text-label-sm uppercase tracking-widest block">
                    {t.about_badge}
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6 flex flex-col gap-gutter-lg" delay={0.08}>
              <div>
                <p className="font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                  {t.about_eyebrow}
                </p>
                <h2
                  className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance mb-gutter-md"
                  dangerouslySetInnerHTML={{ __html: t.about_heading }}
                />
                <p className="font-body text-body-lg text-text-dark text-pretty mb-gutter-md max-w-prose">
                  {t.about_desc}
                </p>
                <Link
                  href="/about"
                  className="editorial-link font-label text-label-md uppercase text-deep-navy hover:text-ocean-blue transition-colors duration-150"
                >
                  <span>{t.about_learn_more}</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="border-t border-outline pt-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-start gap-gutter-md">
                  <Globe className="w-5 h-5 text-ocean-blue mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-gutter-md">
                    <h3 className="font-title text-title-md text-deep-navy shrink-0">
                      {t.val_1_title}
                    </h3>
                    <p className="font-body text-body-md text-text-dark">{t.val_1_desc}</p>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-md border-t border-outline/70 pt-gutter-md">
                  <BadgeCheck className="w-5 h-5 text-ocean-blue mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-gutter-md">
                    <h3 className="font-title text-title-md text-deep-navy shrink-0">
                      {t.val_2_title}
                    </h3>
                    <p className="font-body text-body-md text-text-dark">{t.val_2_desc}</p>
                  </div>
                </div>

                <div className="flex items-start gap-gutter-md border-t border-outline/70 pt-gutter-md">
                  <Handshake className="w-5 h-5 text-ocean-blue mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-gutter-md">
                    <h3 className="font-title text-title-md text-deep-navy shrink-0">
                      {t.val_3_title}
                    </h3>
                    <p className="font-body text-body-md text-text-dark">{t.val_3_desc}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. PRODUCT DIVISIONS */}
      <section id="products" className="bg-pure-white py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end mb-gutter-xl">
            <Reveal className="lg:col-span-7">
              <p className="font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                {t.div_eyebrow}
              </p>
              <h2
                className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance"
                dangerouslySetInnerHTML={{ __html: t.div_heading }}
              />
            </Reveal>
            <Reveal className="lg:col-span-5" delay={0.08}>
              <p className="font-body text-body-lg text-text-dark text-pretty">{t.div_desc}</p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
            <Link
              href="/products#seafood-division"
              className="group relative block h-[460px] lg:h-[580px] rounded-md overflow-hidden bg-deep-navy"
            >
              <FadeImage
                src="/images/division_panel_seafood_division.webp"
                alt="Premium raw tiger shrimp, salmon fillet, squid, and white fish on crushed ice"
                fill
                wrapperClassName="!absolute inset-0"
                className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="mobile-panel-scrim absolute inset-0" />
              <div className="relative z-10 h-full p-gutter-lg sm:p-gutter-xl flex flex-col justify-end text-on-deep-navy">
                <div className="flex items-end justify-between gap-gutter-md">
                  <div className="max-w-md">
                    <span className="font-label text-label-sm uppercase text-accent-aqua block mb-gutter-xs">
                      01 / SEAFOOD
                    </span>
                    <h3 className="font-headline text-headline-md-mobile md:text-headline-md text-on-deep-navy mb-gutter-xs">
                      {t.div_seafood_title}
                    </h3>
                    <p className="font-body text-body-md text-ice-blue">
                      {t.div_seafood_desc}
                    </p>
                  </div>
                  <span className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-full border border-on-deep-navy/70 inline-flex items-center justify-center transition-all duration-200 group-hover:translate-x-1 group-hover:bg-accent-aqua group-hover:border-accent-aqua group-hover:text-on-accent-aqua">
                    <ArrowRight className="w-5 h-5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>

            <Link
              href="/products#frozen-division"
              className="group relative block h-[460px] lg:h-[580px] rounded-md overflow-hidden bg-deep-navy"
            >
              <FadeImage
                src="/images/division_panel_frozen_food_division.webp"
                alt="Commercial frozen meat, poultry, and vacuum-sealed frozen food products"
                fill
                wrapperClassName="!absolute inset-0"
                className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="mobile-panel-scrim absolute inset-0" />
              <div className="relative z-10 h-full p-gutter-lg sm:p-gutter-xl flex flex-col justify-end text-on-deep-navy">
                <div className="flex items-end justify-between gap-gutter-md">
                  <div className="max-w-md">
                    <span className="font-label text-label-sm uppercase text-accent-aqua block mb-gutter-xs">
                      02 / FROZEN FOOD
                    </span>
                    <h3 className="font-headline text-headline-md-mobile md:text-headline-md text-on-deep-navy mb-gutter-xs">
                      {t.div_frozen_title}
                    </h3>
                    <p className="font-body text-body-md text-ice-blue">
                      {t.div_frozen_desc}
                    </p>
                  </div>
                  <span className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-full border border-on-deep-navy/70 inline-flex items-center justify-center transition-all duration-200 group-hover:translate-x-1 group-hover:bg-accent-aqua group-hover:border-accent-aqua group-hover:text-on-accent-aqua">
                    <ArrowRight className="w-5 h-5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          </div>

          <div className="mt-gutter-xl pt-gutter-lg border-t border-outline flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-sm">
              {[
                { label: t.cat_shrimp, href: "/products#seafood-division" },
                { label: t.cat_fish, href: "/products#seafood-division" },
                { label: t.cat_squid, href: "/products#seafood-division" },
                { label: t.cat_octopus, href: "/products#seafood-division" },
                { label: t.cat_meat, href: "/products#frozen-division" },
                { label: t.cat_other, href: "/products#frozen-division" },
              ].map((cat, idx, arr) => (
                <React.Fragment key={cat.label}>
                  <Link
                    href={cat.href}
                    className="font-label text-label-md uppercase text-deep-navy hover:text-ocean-blue transition-colors duration-150"
                  >
                    {cat.label}
                  </Link>
                  {idx < arr.length - 1 && (
                    <span className="text-outline" aria-hidden="true">
                      /
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
            <span className="font-label text-label-sm uppercase text-ocean-blue">
              {t.cat_b2b}
            </span>
          </div>
        </div>
      </section>

      {/* 4. IMPORT & EXPORT SPLIT */}
      <section id="import-export" className="bg-ice-blue">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-[600px]">
            <FadeImage
              src="/images/bento_grid_cold_chain_reefer_containers.webp"
              alt="Modern international cargo port with refrigerated shipping containers"
              fill
              wrapperClassName="!absolute inset-0"
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          <div className="lg:col-span-7 relative overflow-hidden p-gutter-lg sm:p-gutter-xl lg:p-section-md flex flex-col justify-center">
            <Reveal className="relative z-10 max-w-[600px]">
              <p className="font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                {t.trade_eyebrow}
              </p>
              <h2
                className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance mb-gutter-md"
                dangerouslySetInnerHTML={{ __html: t.trade_heading }}
              />
              <p className="font-body text-body-lg text-text-dark text-pretty mb-gutter-xl">
                {t.trade_desc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                <div className="bg-pure-white border border-outline rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md uppercase text-ocean-blue">
                      {t.trade_export_label}
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-deep-navy" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-title text-title-md text-deep-navy mb-1">
                      {t.trade_export_title}
                    </h3>
                    <p className="font-body text-body-md text-text-dark">
                      {t.trade_export_desc}
                    </p>
                  </div>
                </div>

                <div className="bg-pure-white border border-outline rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md uppercase text-ocean-blue">
                      {t.trade_import_label}
                    </span>
                    <ArrowDownLeft className="w-5 h-5 text-deep-navy" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-title text-title-md text-deep-navy mb-1">
                      {t.trade_import_title}
                    </h3>
                    <p className="font-body text-body-md text-text-dark">
                      {t.trade_import_desc}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US — REFINED BENTO GRID */}
      <section className="bg-warm-white py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <Reveal className="w-full mb-gutter-xl">
            <p className="font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
              {t.why_eyebrow}
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
              {t.why_heading}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-lg">
            <article className="lg:col-span-5 lg:row-span-2 bg-deep-navy text-on-deep-navy rounded-md p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-xl min-h-[340px]">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm uppercase text-accent-aqua">
                  {t.why_01_tag}
                </span>
                <Network className="w-6 h-6 text-accent-aqua" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-headline text-headline-md-mobile md:text-headline-md text-on-deep-navy mb-gutter-md">
                  {t.why_01_title}
                </h3>
                <p className="font-body text-body-lg text-text-light-muted">
                  {t.why_01_desc}
                </p>
              </div>
            </article>

            <article className="lg:col-span-4 bg-pure-white border border-outline rounded-md overflow-hidden flex flex-col">
              <div className="relative h-48 w-full">
                <FadeImage
                  src="/images/bento_grid_seafood_quality_inspection.webp"
                  alt="Specialist inspecting seafood specifications on stainless steel table"
                  fill
                  wrapperClassName="!absolute inset-0"
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
              <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-sm">
                <span className="font-label text-label-sm uppercase text-ocean-blue">
                  {t.why_02_tag}
                </span>
                <h3 className="font-title text-title-md text-deep-navy">
                  {t.why_02_title}
                </h3>
              </div>
            </article>

            <article className="lg:col-span-3 bg-pure-white border border-outline rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm uppercase text-ocean-blue">
                  {t.why_03_tag}
                </span>
                <SlidersHorizontal className="w-5 h-5 text-ocean-blue" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-title text-title-md text-deep-navy mb-gutter-xs">
                  {t.why_03_title}
                </h3>
                <p className="font-body text-body-md text-text-dark">{t.why_03_desc}</p>
              </div>
            </article>

            <article className="md:col-span-2 lg:col-span-7 bg-ice-blue border border-outline rounded-md p-gutter-lg sm:p-gutter-xl flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg">
              <div className="max-w-lg">
                <span className="font-label text-label-sm uppercase text-ocean-blue block mb-gutter-xs">
                  {t.why_04_tag}
                </span>
                <h3 className="font-title text-title-lg text-deep-navy mb-gutter-xs">
                  {t.why_04_title}
                </h3>
                <p className="font-body text-body-md text-text-dark">{t.why_04_desc}</p>
              </div>
              <Users className="w-10 h-10 text-deep-navy shrink-0" aria-hidden="true" />
            </article>
          </div>
        </div>
      </section>

      {/* 6. QUALITY ASSURANCE */}
      <section id="quality" className="bg-pure-white py-section-md lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-section-sm items-center">
            <Reveal className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-md border border-outline h-[360px] lg:h-[540px]">
                <FadeImage
                  src="/images/bento_grid_quality_inspection_closeup.webp"
                  alt="Close-up of gloved quality specialist inspecting frozen white fish and shrimp"
                  fill
                  wrapperClassName="!absolute inset-0"
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={0.08}>
              <p className="font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                {t.qa_eyebrow}
              </p>
              <h2
                className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance mb-gutter-md"
                dangerouslySetInnerHTML={{ __html: t.qa_heading }}
              />
              <p className="font-body text-body-lg text-text-dark text-pretty max-w-prose mb-gutter-xl">
                {t.qa_desc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg border-t border-outline pt-gutter-xl">
                {[
                  { num: "01", title: t.qa_step_1, desc: t.qa_step_1_desc, border: "border-accent-aqua" },
                  { num: "02", title: t.qa_step_2, desc: t.qa_step_2_desc, border: "border-ocean-blue" },
                  { num: "03", title: t.qa_step_3, desc: t.qa_step_3_desc, border: "border-ocean-blue" },
                  { num: "04", title: t.qa_step_4, desc: t.qa_step_4_desc, border: "border-deep-navy" },
                ].map((step) => (
                  <div
                    key={step.num}
                    className={cn("flex flex-col gap-gutter-xs border-l-2 pl-gutter-md", step.border)}
                  >
                    <span className="font-label text-label-sm uppercase text-ocean-blue">
                      {step.num}
                    </span>
                    <h3 className="font-title text-title-md text-deep-navy">{step.title}</h3>
                    <p className="font-body text-body-md text-text-dark">{step.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. GLOBAL NETWORK */}
      <section
        id="network"
        className="bg-deep-navy text-on-deep-navy py-section-md lg:py-section-lg overflow-hidden"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <Reveal className="lg:col-span-5">
              <p className="font-label text-label-md uppercase text-accent-aqua mb-gutter-sm">
                {t.net_eyebrow}
              </p>
              <h2
                className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-deep-navy text-balance mb-gutter-md"
                dangerouslySetInnerHTML={{ __html: t.net_heading }}
              />
              <p className="font-body text-body-lg text-text-light-muted text-pretty mb-gutter-lg">
                {t.net_desc}
              </p>
              <div className="inline-flex items-center gap-gutter-sm text-accent-aqua font-label text-label-md uppercase">
                <span className="w-2.5 h-2.5 rounded-full bg-accent-aqua" />
                <span>{t.net_hub}</span>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={0.1}>
              <WorldTradeMap
                exportLegend={t.net_export_legend}
                importLegend={t.net_import_legend}
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <FinalCta />
    </main>
  );
}
