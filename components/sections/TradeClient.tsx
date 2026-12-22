"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, ArrowDownLeft, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/components/providers/AppProvider";
import { translations } from "@/lib/data/site-data";
import { FadeImage } from "@/components/ui/FadeImage";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCta } from "@/components/ui/FinalCta";

export function TradeClient() {
  const { lang } = useLanguage();
  const t = translations.trade[lang];

  return (
    <main id="top" className="-mt-[76px]">
      {/* SECTION 01 – HERO */}
      <section className="relative min-h-[540px] lg:min-h-[600px] flex items-center bg-deep-navy text-on-deep-navy overflow-hidden pt-[76px]">
        <FadeImage
          src="/images/trade_hero_port_shipping_operations.webp"
          alt="International container port and refrigerated cargo vessel shipping operations"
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
              "linear-gradient(90deg, rgba(9,44,69,0.94) 0%, rgba(9,44,69,0.82) 48%, rgba(9,44,69,0.24) 100%)",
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
              <span className="text-accent-aqua">{t.nav_trade}</span>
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
            <div className="flex flex-wrap items-center gap-gutter-md">
              <a
                href="#export-section"
                className="btn-sweep btn-sweep-light inline-flex items-center gap-2 px-gutter-lg py-gutter-md bg-accent-aqua text-on-accent-aqua rounded-xs font-label text-label-md uppercase tracking-widest"
              >
                <span>{t.hero_cta_export}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#import-section"
                className="btn-sweep btn-sweep-light inline-flex items-center gap-2 px-gutter-lg py-gutter-md border border-on-deep-navy/60 text-on-deep-navy rounded-xs font-label text-label-md uppercase tracking-widest"
              >
                <span>{t.hero_cta_import}</span>
                <ArrowDownLeft className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 – TWO DIRECTIONS */}
      <section
        id="trade-approach"
        className="bg-pure-white text-on-pure-white py-section-md lg:py-section-lg border-b border-outline"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center mb-gutter-xl">
            <Reveal className="lg:col-span-6">
              <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                {t.approach_eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance mb-gutter-md">
                {t.approach_heading}
              </h2>
              <p className="font-body text-body-lg text-text-muted text-pretty max-w-xl">
                {t.approach_desc}
              </p>
            </Reveal>
            <Reveal className="lg:col-span-6" delay={0.08}>
              <div className="relative overflow-hidden rounded-md border border-outline h-[260px] lg:h-[320px]">
                <FadeImage
                  src="/images/trade_overview_commercial_negotiation_meeting.webp"
                  alt="International B2B commercial trade negotiation meeting"
                  fill
                  wrapperClassName="!absolute inset-0"
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
            <article className="bg-deep-navy text-on-deep-navy rounded-md p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div>
                <div className="flex items-center justify-between gap-4 mb-gutter-md">
                  <span className="font-label text-label-sm uppercase text-accent-aqua">
                    {t.dir_exp_label}
                  </span>
                  <span
                    className="font-label text-label-sm uppercase text-ice-blue/80"
                    dangerouslySetInnerHTML={{ __html: t.dir_exp_route }}
                  />
                </div>
                <h3 className="font-headline text-headline-md-mobile md:text-headline-md text-on-deep-navy mb-gutter-sm">
                  {t.dir_exp_title}
                </h3>
                <p className="font-body text-body-lg text-text-light-muted text-pretty">
                  {t.dir_exp_desc}
                </p>
              </div>
              <a
                href="#export-section"
                className="editorial-link font-label text-label-md uppercase text-accent-aqua hover:text-white self-start"
              >
                <span>{t.dir_exp_cta}</span>
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </a>
            </article>

            <article className="bg-ice-blue text-on-ice-blue border border-outline rounded-md p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div>
                <div className="flex items-center justify-between gap-4 mb-gutter-md">
                  <span className="font-label text-label-sm uppercase text-ocean-blue">
                    {t.dir_imp_label}
                  </span>
                  <span
                    className="font-label text-label-sm uppercase text-text-dark/80"
                    dangerouslySetInnerHTML={{ __html: t.dir_imp_route }}
                  />
                </div>
                <h3 className="font-headline text-headline-md-mobile md:text-headline-md text-deep-navy mb-gutter-sm">
                  {t.dir_imp_title}
                </h3>
                <p className="font-body text-body-lg text-text-dark/85 text-pretty">
                  {t.dir_imp_desc}
                </p>
              </div>
              <a
                href="#import-section"
                className="editorial-link font-label text-label-md uppercase text-deep-navy hover:text-ocean-blue self-start"
              >
                <span>{t.dir_imp_cta}</span>
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 03 – EXPORT OPERATIONS */}
      <section
        id="export-section"
        className="relative bg-deep-navy text-on-deep-navy py-section-md lg:py-section-lg overflow-hidden border-b border-outline-dark scroll-mt-[84px]"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-md border border-outline-dark h-[340px] lg:h-[460px]">
                <FadeImage
                  src="/images/trade_export_outbound_container_loading.webp"
                  alt="Outbound refrigerated export container loading at port"
                  fill
                  wrapperClassName="!absolute inset-0"
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute bottom-gutter-md left-gutter-md bg-deep-navy/90 border border-outline-dark px-gutter-md py-gutter-sm rounded-xs z-10">
                  <span className="font-label text-label-sm uppercase text-accent-aqua">
                    {t.exp_geo_origin}
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6" delay={0.08}>
              <span className="block font-label text-label-md uppercase text-accent-aqua mb-gutter-sm">
                {t.exp_eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-deep-navy text-balance mb-gutter-md">
                {t.exp_heading}
              </h2>
              <p className="font-body text-body-lg text-text-light-muted text-pretty mb-gutter-xl">
                {t.exp_desc}
              </p>

              <div className="flex flex-col gap-gutter-md border-t border-outline-dark pt-gutter-lg">
                {[
                  { title: t.exp_f1_title, desc: t.exp_f1_desc },
                  { title: t.exp_f2_title, desc: t.exp_f2_desc },
                  { title: t.exp_f3_title, desc: t.exp_f3_desc },
                ].map((item) => (
                  <div key={item.title} className="border-b border-outline-dark/70 pb-gutter-md">
                    <h3 className="font-title text-title-md text-on-deep-navy mb-1">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-md text-text-light-muted">{item.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="mt-gutter-xl pt-gutter-lg border-t border-outline-dark flex flex-wrap items-center justify-between gap-gutter-md">
            <span className="font-label text-label-sm uppercase text-accent-aqua">
              {t.exp_strip_label}
            </span>
            <div className="flex flex-wrap items-center gap-x-gutter-lg gap-y-2 font-label text-label-md uppercase text-ice-blue">
              <span>{t.cat_shrimp}</span>
              <span className="text-outline-dark">/</span>
              <span>{t.cat_fish}</span>
              <span className="text-outline-dark">/</span>
              <span>{t.cat_squid}</span>
              <span className="text-outline-dark">/</span>
              <span>{t.cat_octopus}</span>
              <span className="text-outline-dark">/</span>
              <span>{t.cat_other_seafood}</span>
              <span className="text-outline-dark">/</span>
              <span>{t.cat_frozen_food}</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 – IMPORT OPERATIONS */}
      <section
        id="import-section"
        className="relative bg-warm-white text-on-warm-white py-section-md lg:py-section-lg overflow-hidden border-b border-outline scroll-mt-[84px]"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <Reveal className="lg:col-span-6 order-2 lg:order-1">
              <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                {t.imp_eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance mb-gutter-md">
                {t.imp_heading}
              </h2>
              <p className="font-body text-body-lg text-text-dark text-pretty mb-gutter-xl">
                {t.imp_desc}
              </p>

              <div className="flex flex-col gap-gutter-md border-t border-outline pt-gutter-lg">
                {[
                  { title: t.imp_f1_title, desc: t.imp_f1_desc },
                  { title: t.imp_f2_title, desc: t.imp_f2_desc },
                  { title: t.imp_f3_title, desc: t.imp_f3_desc },
                ].map((item) => (
                  <div key={item.title} className="border-b border-outline/80 pb-gutter-md">
                    <h3 className="font-title text-title-md text-deep-navy mb-1">{item.title}</h3>
                    <p className="font-body text-body-md text-text-muted">{item.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6 order-1 lg:order-2" delay={0.08}>
              <div className="relative overflow-hidden rounded-md border border-outline h-[340px] lg:h-[460px]">
                <FadeImage
                  src="/images/trade_import_inbound_cold_storage_logistics.webp"
                  alt="Inbound cold storage logistics warehouse receiving imported frozen goods"
                  fill
                  wrapperClassName="!absolute inset-0"
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute bottom-gutter-md right-gutter-md bg-deep-navy text-on-deep-navy px-gutter-md py-gutter-sm rounded-xs z-10">
                  <span className="font-label text-label-sm uppercase text-accent-aqua">
                    {t.imp_geo_dest}
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 05 – PRODUCT CATEGORIES */}
      <section
        id="product-categories"
        className="bg-pure-white text-on-pure-white py-section-md lg:py-section-lg border-b border-outline"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-gutter-xl">
            <Reveal className="max-w-xl">
              <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                {t.pc_eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy mb-gutter-sm">
                {t.pc_heading}
              </h2>
              <p className="font-body text-body-lg text-text-muted">{t.pc_desc}</p>
            </Reveal>
            <Link
              href="/products"
              className="editorial-link font-label text-label-md uppercase text-deep-navy hover:text-ocean-blue self-start lg:self-auto"
            >
              <span>{t.pc_view_all}</span>
              <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
            <div className="bg-warm-white border border-outline rounded-md p-gutter-lg lg:p-gutter-xl">
              <span className="block font-label text-label-sm uppercase text-ocean-blue mb-gutter-md">
                {t.pc_01_label}
              </span>
              <div className="flex flex-wrap gap-2.5">
                {[t.cat_shrimp, t.cat_fish, t.cat_squid_octopus, t.cat_other_seafood].map((cat) => (
                  <Link
                    key={cat}
                    href="/products#seafood-division"
                    className="px-4 py-2 bg-pure-white border border-outline rounded-xs font-label text-label-sm uppercase text-deep-navy hover:border-ocean-blue hover:bg-ice-blue transition-colors"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-ice-blue border border-outline rounded-md p-gutter-lg lg:p-gutter-xl">
              <span className="block font-label text-label-sm uppercase text-ocean-blue mb-gutter-md">
                {t.pc_02_label}
              </span>
              <div className="flex flex-wrap gap-2.5">
                {[t.cat_frozen_meat, t.cat_frozen_seafood, t.cat_other_frozen].map((cat) => (
                  <Link
                    key={cat}
                    href="/products#frozen-division"
                    className="px-4 py-2 bg-pure-white border border-outline rounded-xs font-label text-label-sm uppercase text-deep-navy hover:border-ocean-blue transition-colors"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 – 5-STEP TRADE WORKFLOW */}
      <section
        id="trade-workflow"
        className="bg-ice-blue text-on-ice-blue py-section-md lg:py-section-lg border-b border-outline"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <Reveal className="max-w-2xl mb-gutter-xl">
            <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
              {t.wf_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy mb-gutter-sm">
              {t.wf_heading}
            </h2>
            <p className="font-body text-body-lg text-text-dark">{t.wf_desc}</p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-gutter-lg">
            {[
              { step: t.wf_01_step, title: t.wf_01_title, desc: t.wf_01_desc },
              { step: t.wf_02_step, title: t.wf_02_title, desc: t.wf_02_desc },
              { step: t.wf_03_step, title: t.wf_03_title, desc: t.wf_03_desc },
              { step: t.wf_04_step, title: t.wf_04_title, desc: t.wf_04_desc },
              { step: t.wf_05_step, title: t.wf_05_title, desc: t.wf_05_desc },
            ].map((wf) => (
              <div
                key={wf.step}
                className="bg-pure-white border border-outline rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <span className="font-label text-label-sm uppercase text-ocean-blue tabular-nums">
                  {wf.step}
                </span>
                <h3 className="font-title text-title-md text-deep-navy">{wf.title}</h3>
                <p className="font-body text-body-md text-text-muted">{wf.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07 – COLD-CHAIN & QUALITY REQUIREMENTS */}
      <section
        id="coldchain-standards"
        className="bg-pure-white text-on-pure-white py-section-md lg:py-section-lg border-b border-outline"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <Reveal className="lg:col-span-5">
              <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                {t.qr_eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance mb-gutter-md">
                {t.qr_heading}
              </h2>
              <p className="font-body text-body-lg text-text-muted text-pretty mb-gutter-lg">
                {t.qr_desc}
              </p>
              <Link
                href="/quality"
                className="editorial-link font-label text-label-md uppercase text-ocean-blue hover:text-deep-navy"
              >
                <span>{t.qr_specs_cta}</span>
                <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
              </Link>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
              {[
                { title: t.qr_01_title, desc: t.qr_01_desc },
                { title: t.qr_02_title, desc: t.qr_02_desc },
                { title: t.qr_03_title, desc: t.qr_03_desc },
                { title: t.qr_04_title, desc: t.qr_04_desc },
              ].map((qr) => (
                <div
                  key={qr.title}
                  className="bg-warm-white border border-outline rounded-md p-gutter-lg"
                >
                  <h3 className="font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                    {qr.title}
                  </h3>
                  <p className="font-body text-body-md text-text-dark">{qr.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08 – BUSINESS PARTNERSHIP */}
      <section
        id="business-partnership"
        className="bg-deep-navy text-on-deep-navy py-section-md lg:py-section-lg border-b border-outline-dark"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <Reveal className="lg:col-span-7">
            <span className="block font-label text-label-md uppercase text-accent-aqua mb-gutter-sm">
              {t.bp_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-deep-navy mb-gutter-md">
              {t.bp_heading}
            </h2>
            <p className="font-body text-body-lg text-text-light-muted max-w-2xl">
              {t.bp_desc}
            </p>
          </Reveal>
          <Reveal className="lg:col-span-5 flex flex-col gap-gutter-md" delay={0.08}>
            {[t.bp_v1, t.bp_v2, t.bp_v3].map((v) => (
              <div
                key={v}
                className="flex items-center gap-gutter-md border border-outline-dark bg-outline-dark/25 rounded-sm px-gutter-lg py-gutter-md"
              >
                <CheckCircle2 className="w-5 h-5 text-accent-aqua shrink-0" aria-hidden="true" />
                <span className="font-title text-title-md text-on-deep-navy">{v}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </main>
  );
}
