"use client";

import Link from "next/link";
import { useLanguage } from "@/components/providers/AppProvider";
import { translations } from "@/lib/data/site-data";
import { FadeImage } from "@/components/ui/FadeImage";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCta } from "@/components/ui/FinalCta";

export function AboutClient() {
  const { lang } = useLanguage();
  const t = translations.about[lang];

  return (
    <main id="top" className="-mt-[76px]">
      {/* SECTION 01 – ABOUT US HERO */}
      <section className="relative min-h-[480px] lg:min-h-[550px] flex items-center bg-deep-navy text-on-deep-navy overflow-hidden pt-[76px]">
        <FadeImage
          src="/images/about_hero_seafood_global_trade.webp"
          alt="Fresh tiger prawns, squid, and white fish fillets arranged on crushed ice in a modern trading room"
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
          <div className="max-w-[660px]">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 font-label text-label-sm uppercase text-ice-blue/80 mb-gutter-md"
            >
              <Link href="/" className="hover:text-accent-aqua transition-colors duration-150">
                {t.nav_home}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-accent-aqua">{t.nav_about}</span>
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
              href="#our-business"
              className="btn-sweep btn-sweep-light inline-flex items-center justify-center px-gutter-lg py-gutter-md bg-accent-aqua text-on-accent-aqua rounded-xs font-label text-label-md uppercase tracking-widest"
            >
              {t.hero_cta}
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 02 – COMPANY OVERVIEW */}
      <section
        id="company-overview"
        className="bg-warm-white text-on-warm-white py-section-md lg:py-section-lg border-b border-outline"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start mb-gutter-xl lg:mb-section-sm">
            <Reveal className="lg:col-span-5">
              <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                {t.overview_eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance mb-gutter-md">
                {t.overview_heading}
              </h2>
              <div className="w-16 h-px bg-ocean-blue" />
            </Reveal>

            <Reveal className="lg:col-span-7" delay={0.08}>
              <p className="font-body text-body-lg text-text-dark text-pretty max-w-2xl mb-gutter-xl">
                {t.overview_desc}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg pt-gutter-lg border-t border-outline">
                {[
                  { num: "01", title: t.overview_val_1 },
                  { num: "02", title: t.overview_val_2 },
                  { num: "03", title: t.overview_val_3 },
                ].map((val) => (
                  <div key={val.num}>
                    <span className="block font-label text-label-sm uppercase text-ocean-blue tabular-nums mb-1">
                      {val.num}
                    </span>
                    <h3 className="font-headline text-title-md text-deep-navy">{val.title}</h3>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <div className="w-full pr-gutter-md lg:pr-gutter-xl mt-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
            <Reveal className="lg:col-span-9">
              <div className="relative overflow-hidden rounded-r-md border-y border-r border-outline h-[300px] sm:h-[400px] lg:h-[460px]">
                <FadeImage
                  src="/images/about_company_oceantrade_headquarters.webp"
                  alt="OceanTrade international trading office and executive conference room in Ho Chi Minh City"
                  fill
                  wrapperClassName="!absolute inset-0"
                  className="object-cover object-center transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 75vw"
                />
              </div>
            </Reveal>
            <Reveal className="lg:col-span-3 pl-gutter-md lg:pl-0" delay={0.08}>
              <div className="bg-ice-blue text-on-ice-blue border border-outline rounded-md p-gutter-lg">
                <span className="block font-label text-label-sm uppercase text-ocean-blue mb-gutter-xs">
                  {t.overview_caption_label}
                </span>
                <p className="font-body text-body-md text-text-dark text-pretty">
                  {t.overview_caption_text}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 03 – OUR BUSINESS */}
      <section
        id="our-business"
        className="bg-pure-white text-on-pure-white py-section-md lg:py-section-lg border-b border-outline"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end mb-gutter-xl">
            <Reveal className="lg:col-span-6">
              <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                {t.biz_eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">
                {t.biz_heading}
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-6" delay={0.08}>
              <p className="font-body text-body-lg text-text-muted text-pretty max-w-xl">
                {t.biz_desc}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            <article className="lg:col-span-7 group relative overflow-hidden rounded-md bg-deep-navy text-on-deep-navy min-h-[420px] lg:min-h-[500px] flex flex-col justify-end">
              <FadeImage
                src="/images/about_business_seafood_sourcing.webp"
                alt="Commercial seafood including red snapper, tiger prawns, and squid on crushed ice"
                fill
                wrapperClassName="!absolute inset-0"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <div className="mobile-panel-scrim absolute inset-0" />
              <div className="relative z-10 p-gutter-lg lg:p-gutter-xl">
                <span className="block font-label text-label-sm uppercase text-accent-aqua tabular-nums mb-gutter-xs">
                  {t.biz_01_tag}
                </span>
                <h3 className="font-headline text-headline-md-mobile md:text-headline-md text-on-deep-navy uppercase tracking-wide mb-gutter-sm">
                  {t.biz_seafood_title}
                </h3>
                <p className="font-body text-body-lg text-ice-blue text-pretty max-w-lg mb-gutter-lg">
                  {t.biz_seafood_desc}
                </p>
                <Link
                  href="/products#seafood-division"
                  className="btn-sweep btn-sweep-light inline-flex items-center gap-2 px-gutter-lg py-2.5 border border-on-deep-navy/60 text-on-deep-navy rounded-xs font-label text-label-md uppercase tracking-widest"
                >
                  {t.biz_seafood_cta}
                </Link>
              </div>
            </article>

            <article className="lg:col-span-5 group relative overflow-hidden rounded-md bg-deep-navy text-on-deep-navy min-h-[420px] lg:min-h-[500px] flex flex-col justify-end">
              <FadeImage
                src="/images/about_business_frozen_food_supply.webp"
                alt="Commercial frozen seafood fillets and frozen meat in cold-chain packaging"
                fill
                wrapperClassName="!absolute inset-0"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div className="mobile-panel-scrim absolute inset-0" />
              <div className="relative z-10 p-gutter-lg lg:p-gutter-xl">
                <span className="block font-label text-label-sm uppercase text-accent-aqua tabular-nums mb-gutter-xs">
                  {t.biz_02_tag}
                </span>
                <h3 className="font-headline text-headline-md-mobile md:text-headline-md text-on-deep-navy uppercase tracking-wide mb-gutter-sm">
                  {t.biz_frozen_title}
                </h3>
                <p className="font-body text-body-lg text-ice-blue text-pretty max-w-md mb-gutter-lg">
                  {t.biz_frozen_desc}
                </p>
                <Link
                  href="/products#frozen-division"
                  className="btn-sweep btn-sweep-light inline-flex items-center gap-2 px-gutter-lg py-2.5 border border-on-deep-navy/60 text-on-deep-navy rounded-xs font-label text-label-md uppercase tracking-widest"
                >
                  {t.biz_frozen_cta}
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 04 – OUR APPROACH */}
      <section
        id="our-approach"
        className="bg-ice-blue text-on-ice-blue py-section-md lg:py-section-lg border-b border-outline"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center mb-gutter-xl lg:mb-section-sm">
            <Reveal className="lg:col-span-6">
              <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                {t.approach_eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance mb-gutter-md">
                {t.approach_heading}
              </h2>
              <p className="font-body text-body-lg text-text-dark text-pretty max-w-xl">
                {t.approach_desc}
              </p>
            </Reveal>
            <Reveal className="lg:col-span-6" delay={0.08}>
              <div className="relative overflow-hidden rounded-md border border-outline h-[200px] lg:h-[230px]">
                <FadeImage
                  src="/images/about_approach_international_trade_desk.webp"
                  alt="Refrigerated export containers at an international Vietnamese maritime terminal"
                  fill
                  wrapperClassName="!absolute inset-0"
                  className="object-cover object-center transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </Reveal>
          </div>

          <div className="pt-gutter-md">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-gutter-xl lg:gap-gutter-lg border-l border-ocean-blue/30 lg:border-l-0 pl-gutter-lg lg:pl-0">
              {[
                { num: "01", title: t.step_1_title, desc: t.step_1_desc },
                { num: "02", title: t.step_2_title, desc: t.step_2_desc },
                { num: "03", title: t.step_3_title, desc: t.step_3_desc },
                { num: "04", title: t.step_4_title, desc: t.step_4_desc },
              ].map((step) => (
                <Reveal key={step.num} className="relative">
                  <div className="flex items-center gap-0 mb-gutter-md">
                    <span
                      className="w-3.5 h-3.5 rounded-full bg-ocean-blue ring-4 ring-ice-blue -ml-[31px] lg:ml-0 shrink-0"
                      aria-hidden="true"
                    />
                    <span
                      className="hidden lg:block flex-1 h-px bg-ocean-blue/30 ml-3"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="block font-headline text-headline-md text-ocean-blue tabular-nums leading-none mb-gutter-sm">
                    {step.num}
                  </span>
                  <h3 className="font-label text-label-md uppercase text-deep-navy mb-gutter-sm">
                    {step.title}
                  </h3>
                  <p className="font-body text-body-md text-text-dark text-pretty">{step.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 – WHY WORK WITH US */}
      <section
        id="why-work-with-us"
        className="bg-warm-white text-on-warm-white py-section-md lg:py-section-lg border-b border-outline"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <Reveal className="w-full mb-gutter-xl">
            <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
              {t.why_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">
              {t.why_heading}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
            <div className="lg:col-span-7 bg-pure-white border border-outline rounded-md p-gutter-lg lg:p-gutter-xl flex flex-col justify-between min-h-[260px]">
              <div className="flex items-center justify-between gap-gutter-md mb-gutter-xl">
                <span className="font-label text-label-md uppercase text-ocean-blue">
                  {t.why_01_title}
                </span>
                <span className="font-headline text-headline-md text-outline tabular-nums">01</span>
              </div>
              <div>
                <h3 className="font-headline text-title-lg text-deep-navy text-balance mb-gutter-sm">
                  {t.why_01_lead}
                </h3>
                <p className="font-body text-body-lg text-text-muted text-pretty max-w-xl">
                  {t.why_01_desc}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 relative overflow-hidden rounded-md bg-deep-navy text-on-deep-navy min-h-[260px] flex flex-col justify-end group">
              <FadeImage
                src="/images/about_why_quality_control_standards.webp"
                alt="Seafood quality evaluation and product specification check"
                fill
                wrapperClassName="!absolute inset-0"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(180deg, rgba(9,44,69,0.22) 0%, rgba(9,44,69,0.88) 100%)",
                }}
              />
              <div className="relative z-10 p-gutter-lg lg:p-gutter-xl">
                <span className="block font-label text-label-md uppercase text-accent-aqua mb-gutter-xs">
                  {t.why_02_title}
                </span>
                <p className="font-body text-body-lg text-on-deep-navy text-pretty">
                  {t.why_02_desc}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 relative overflow-hidden bg-deep-navy text-on-deep-navy rounded-md p-gutter-lg lg:p-gutter-xl flex flex-col justify-between min-h-[260px] group">
              <FadeImage
                src="/images/about_why_flexible_commercial_terms.webp"
                alt="Export food cartons and insulated pallets prepared for flexible trading arrangements"
                fill
                wrapperClassName="!absolute inset-0"
                className="object-cover object-center opacity-25 transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(180deg, rgba(9,44,69,0.72) 0%, rgba(9,44,69,0.88) 100%)",
                }}
              />
              <div className="relative z-10 flex items-center justify-between gap-gutter-md mb-gutter-xl">
                <span className="font-label text-label-md uppercase text-accent-aqua">
                  {t.why_03_title}
                </span>
                <span className="font-headline text-headline-md text-on-deep-navy/30 tabular-nums">
                  03
                </span>
              </div>
              <p className="relative z-10 font-body text-body-lg text-ice-blue text-pretty">
                {t.why_03_desc}
              </p>
            </div>

            <div className="lg:col-span-7 bg-ice-blue text-on-ice-blue border border-outline rounded-md overflow-hidden grid grid-cols-1 sm:grid-cols-12 min-h-[260px]">
              <div className="sm:col-span-7 p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-4">
                <span className="font-label text-label-md uppercase text-ocean-blue">
                  {t.why_04_title}
                </span>
                <p className="font-body text-body-lg text-text-dark text-pretty">{t.why_04_desc}</p>
              </div>
              <div className="sm:col-span-5 relative overflow-hidden min-h-[200px]">
                <FadeImage
                  src="/images/about_why_long_term_b2b_partnership.webp"
                  alt="B2B trading partners examining seafood packaging samples together"
                  fill
                  wrapperClassName="!absolute inset-0"
                  className="object-cover object-center transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 – TRUST & CREDIBILITY */}
      <section
        id="trust-credibility"
        className="bg-pure-white text-on-pure-white py-section-md lg:py-section-lg border-b border-outline"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end mb-gutter-xl">
            <Reveal className="lg:col-span-6">
              <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                {t.trust_eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">
                {t.trust_heading}
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-6" delay={0.08}>
              <p className="font-body text-body-lg text-text-muted text-pretty max-w-xl">
                {t.trust_desc}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-gutter-md">
              <div className="relative overflow-hidden rounded-md border border-outline flex-1 min-h-[260px]">
                <FadeImage
                  src="/images/about_trust_export_documentation_dossier.webp"
                  alt="Commercial specification folders and seafood inspection tray on a trading desk"
                  fill
                  wrapperClassName="!absolute inset-0"
                  className="object-cover object-center transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>

              <div className="bg-warm-white border border-outline rounded-sm p-gutter-md">
                <span className="block font-label text-label-sm uppercase text-ocean-blue mb-1">
                  {t.trust_doc_label}
                </span>
                <p className="font-body text-body-md text-text-muted">{t.trust_doc_note}</p>
              </div>
            </div>

            <div className="lg:col-span-7 border-t border-outline flex flex-col justify-between">
              {[
                { title: t.trust_01_title, desc: t.trust_01_desc },
                { title: t.trust_02_title, desc: t.trust_02_desc },
                { title: t.trust_03_title, desc: t.trust_03_desc },
                { title: t.trust_04_title, desc: t.trust_04_desc },
              ].map((row) => (
                <div
                  key={row.title}
                  className="py-gutter-lg border-b border-outline grid grid-cols-1 sm:grid-cols-12 gap-gutter-md items-center"
                >
                  <span className="sm:col-span-5 font-label text-label-md uppercase text-ocean-blue tabular-nums">
                    {row.title}
                  </span>
                  <p className="sm:col-span-7 font-body text-body-lg text-text-dark text-pretty">
                    {row.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07 – OUR VISION */}
      <section
        id="our-vision"
        className="relative py-section-md lg:py-section-lg bg-deep-navy text-on-deep-navy overflow-hidden"
      >
        <FadeImage
          src="/images/about_vision_corporate_horizon.webp"
          alt="OceanTrade corporate headquarters and international trading office at dusk"
          fill
          wrapperClassName="!absolute inset-0"
          className="object-cover object-center"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(270deg, rgba(9,44,69,0.92) 0%, rgba(9,44,69,0.72) 48%, rgba(9,44,69,0.14) 100%)",
          }}
        />
        <div className="relative z-10 max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <Reveal className="max-w-[640px] lg:ml-auto">
            <span className="block font-label text-label-md uppercase text-accent-aqua mb-gutter-sm">
              {t.vision_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-deep-navy text-balance mb-gutter-md">
              {t.vision_heading}
            </h2>
            <p className="font-body text-body-lg text-on-deep-navy/95 text-pretty">
              {t.vision_desc}
            </p>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </main>
  );
}
