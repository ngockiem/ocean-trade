"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/components/providers/AppProvider";
import { translations } from "@/lib/data/site-data";
import { FadeImage } from "@/components/ui/FadeImage";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCta } from "@/components/ui/FinalCta";

export function QualityClient() {
  const { lang } = useLanguage();
  const t = translations.quality[lang];

  return (
    <main id="top" className="-mt-[76px]">
      {/* SECTION 01 – HERO */}
      <section className="relative min-h-[520px] lg:min-h-[580px] flex items-center bg-deep-navy text-on-deep-navy overflow-hidden pt-[76px]">
        <FadeImage
          src="/images/quality_hero_seafood_inspection_lab.webp"
          alt="Quality control specialist inspecting seafood inside a clean modern lab"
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
              <span className="text-accent-aqua">{t.nav_quality}</span>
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
              href="#quality-approach"
              className="btn-sweep btn-sweep-light inline-flex items-center justify-center px-gutter-lg py-gutter-md bg-accent-aqua text-on-accent-aqua rounded-xs font-label text-label-md uppercase tracking-widest"
            >
              {t.hero_cta}
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 02 – QUALITY PHILOSOPHY */}
      <section
        id="quality-philosophy"
        className="bg-warm-white text-on-warm-white py-section-md lg:py-section-lg border-b border-outline"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <Reveal className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-md border border-outline h-[320px] lg:h-[420px]">
                <FadeImage
                  src="/images/quality_philosophy_fresh_catch_grading.webp"
                  alt="Fresh seafood catch being graded by size and visual quality"
                  fill
                  wrapperClassName="!absolute inset-0"
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={0.08}>
              <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                {t.phil_eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance mb-gutter-md">
                {t.phil_heading}
              </h2>
              <p className="font-body text-body-lg text-text-dark text-pretty mb-gutter-xl max-w-2xl">
                {t.phil_desc}
              </p>

              <div className="flex flex-col gap-gutter-md border-t border-outline pt-gutter-lg">
                {[
                  { title: t.phil_01_title, desc: t.phil_01_desc },
                  { title: t.phil_02_title, desc: t.phil_02_desc },
                  { title: t.phil_03_title, desc: t.phil_03_desc },
                ].map((p) => (
                  <div key={p.title} className="border-b border-outline/80 pb-gutter-md">
                    <h3 className="font-title text-title-md text-deep-navy mb-1">{p.title}</h3>
                    <p className="font-body text-body-md text-text-muted">{p.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 03 – PRODUCT QUALITY FOCUS */}
      <section
        id="product-quality-focus"
        className="bg-pure-white text-on-pure-white py-section-md lg:py-section-lg border-b border-outline"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end mb-gutter-xl">
            <Reveal className="lg:col-span-6">
              <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                {t.pq_eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
                {t.pq_heading}
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-6" delay={0.08}>
              <p className="font-body text-body-lg text-text-muted max-w-xl">{t.pq_desc}</p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
            <article className="bg-warm-white border border-outline rounded-md overflow-hidden flex flex-col">
              <div className="relative h-[260px] lg:h-[300px]">
                <FadeImage
                  src="/images/quality_panel_iced_seafood_sorting.webp"
                  alt="Iced seafood sorting and grading quality check"
                  fill
                  wrapperClassName="!absolute inset-0"
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="p-gutter-lg lg:p-gutter-xl flex flex-col flex-1 justify-between">
                <div>
                  <span className="block font-label text-label-sm uppercase text-ocean-blue mb-2">
                    {t.pq_01_num}
                  </span>
                  <h3 className="font-headline text-headline-md-mobile md:text-headline-md text-deep-navy mb-gutter-sm">
                    {t.pq_01_title}
                  </h3>
                  <p className="font-body text-body-md text-text-dark mb-gutter-lg">
                    {t.pq_01_desc}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-gutter-lg">
                    {[t.pq_01_k1, t.pq_01_k2, t.pq_01_k3, t.pq_01_k4].map((k) => (
                      <li key={k} className="flex items-center gap-2 font-body text-body-md text-deep-navy">
                        <CheckCircle2 className="w-4 h-4 text-ocean-blue shrink-0" aria-hidden="true" />
                        <span>{k}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/products#seafood-division"
                  className="editorial-link font-label text-label-md uppercase text-deep-navy hover:text-ocean-blue self-start"
                >
                  <span>{t.pq_01_cta}</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
                </Link>
              </div>
            </article>

            <article className="bg-ice-blue border border-outline rounded-md overflow-hidden flex flex-col">
              <div className="relative h-[260px] lg:h-[300px]">
                <FadeImage
                  src="/images/quality_frozen_vacuum_carton_packaging.webp"
                  alt="Frozen food vacuum and export carton packaging"
                  fill
                  wrapperClassName="!absolute inset-0"
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="p-gutter-lg lg:p-gutter-xl flex flex-col flex-1 justify-between">
                <div>
                  <span className="block font-label text-label-sm uppercase text-ocean-blue mb-2">
                    {t.pq_02_num}
                  </span>
                  <h3 className="font-headline text-headline-md-mobile md:text-headline-md text-deep-navy mb-gutter-sm">
                    {t.pq_02_title}
                  </h3>
                  <p className="font-body text-body-md text-text-dark mb-gutter-lg">
                    {t.pq_02_desc}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-gutter-lg">
                    {[t.pq_02_k1, t.pq_02_k2, t.pq_02_k3, t.pq_02_k4].map((k) => (
                      <li key={k} className="flex items-center gap-2 font-body text-body-md text-deep-navy">
                        <CheckCircle2 className="w-4 h-4 text-ocean-blue shrink-0" aria-hidden="true" />
                        <span>{k}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/products#frozen-division"
                  className="editorial-link font-label text-label-md uppercase text-deep-navy hover:text-ocean-blue self-start"
                >
                  <span>{t.pq_02_cta}</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 04 – 4-STEP QUALITY APPROACH */}
      <section
        id="quality-approach"
        className="bg-ice-blue text-on-ice-blue py-section-md lg:py-section-lg border-b border-outline scroll-mt-[84px]"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <Reveal className="max-w-2xl mb-gutter-xl">
            <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
              {t.qa_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy mb-gutter-sm">
              {t.qa_heading}
            </h2>
            <p className="font-body text-body-lg text-text-dark">{t.qa_desc}</p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {[
              { step: t.qa_01_step, title: t.qa_01_title, desc: t.qa_01_desc },
              { step: t.qa_02_step, title: t.qa_02_title, desc: t.qa_02_desc },
              { step: t.qa_03_step, title: t.qa_03_title, desc: t.qa_03_desc },
              { step: t.qa_04_step, title: t.qa_04_title, desc: t.qa_04_desc },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-pure-white border border-outline rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <span className="font-label text-label-sm uppercase text-ocean-blue">
                  {item.step}
                </span>
                <h3 className="font-title text-title-md text-deep-navy">{item.title}</h3>
                <p className="font-body text-body-md text-text-muted">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 – QUALITY DETAIL 3-IMAGE STRIP */}
      <section
        id="quality-detail"
        className="bg-pure-white text-on-pure-white py-section-md lg:py-section-lg border-b border-outline"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <Reveal>
              <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                {t.qd_eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
                {t.qd_heading}
              </h2>
            </Reveal>
            <Link
              href="/products#trade-specs"
              className="editorial-link font-label text-label-md uppercase text-ocean-blue hover:text-deep-navy self-start md:self-auto"
            >
              <span>{t.qd_specs_link}</span>
              <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg mb-gutter-xl">
            {[
              {
                src: "/images/quality_detail_product_size_grade_specs.webp",
                alt: "Product size and grade specification check",
              },
              {
                src: "/images/quality_detail_temperature_controlled_handling.webp",
                alt: "Temperature-controlled cold-chain handling",
              },
              {
                src: "/images/quality_detail_export_carton_labeling.webp",
                alt: "Export carton labeling verification",
              },
            ].map((img) => (
              <div
                key={img.src}
                className="relative h-[220px] lg:h-[250px] overflow-hidden rounded-md border border-outline"
              >
                <FadeImage
                  src={img.src}
                  alt={img.alt}
                  fill
                  wrapperClassName="!absolute inset-0"
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {[
              { title: t.qd_01_title, desc: t.qd_01_desc },
              { title: t.qd_02_title, desc: t.qd_02_desc },
              { title: t.qd_03_title, desc: t.qd_03_desc },
              { title: t.qd_04_title, desc: t.qd_04_desc },
            ].map((qd) => (
              <div key={qd.title} className="border-t-2 border-ocean-blue pt-gutter-md">
                <h3 className="font-title text-title-md text-deep-navy mb-1">{qd.title}</h3>
                <p className="font-body text-body-md text-text-muted">{qd.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 – TRANSPARENCY & TRACEABILITY */}
      <section
        id="quality-transparency"
        className="bg-warm-white text-on-warm-white py-section-md lg:py-section-lg border-b border-outline"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <Reveal className="lg:col-span-5">
            <div className="relative h-[320px] lg:h-full min-h-[340px] rounded-md overflow-hidden border border-outline">
              <FadeImage
                src="/images/quality_transparency_traceability_dossier.webp"
                alt="Export traceability dossier and shipment inspection records"
                fill
                wrapperClassName="!absolute inset-0"
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7 flex flex-col justify-between" delay={0.08}>
            <div className="mb-gutter-xl">
              <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                {t.qt_eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy mb-gutter-sm">
                {t.qt_heading}
              </h2>
              <p className="font-body text-body-lg text-text-muted">{t.qt_desc}</p>
            </div>

            <div className="border-t border-outline">
              {[
                { title: t.qt_01_title, desc: t.qt_01_desc },
                { title: t.qt_02_title, desc: t.qt_02_desc },
                { title: t.qt_03_title, desc: t.qt_03_desc },
                { title: t.qt_04_title, desc: t.qt_04_desc },
              ].map((row) => (
                <div
                  key={row.title}
                  className="py-gutter-md border-b border-outline grid grid-cols-1 sm:grid-cols-12 gap-gutter-md items-center"
                >
                  <span className="sm:col-span-5 font-label text-label-md uppercase text-ocean-blue">
                    {row.title}
                  </span>
                  <p className="sm:col-span-7 font-body text-body-md text-text-dark">{row.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 07 – CERTIFICATIONS & STANDARDS */}
      <section
        id="certifications-standards"
        className="bg-pure-white text-on-pure-white py-section-md lg:py-section-lg border-b border-outline"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-gutter-xl">
            <Reveal className="max-w-2xl">
              <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                {t.cs_eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy mb-gutter-sm">
                {t.cs_heading}
              </h2>
              <p className="font-body text-body-lg text-text-muted">{t.cs_desc}</p>
            </Reveal>
            <span className="px-4 py-2 bg-ice-blue border border-outline rounded-xs font-label text-label-sm uppercase text-ocean-blue self-start lg:self-auto">
              {t.cs_status}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {[
              { title: t.cs_01_title, desc: t.cs_01_desc, note: t.cs_note_verified },
              { title: t.cs_02_title, desc: t.cs_02_desc, note: t.cs_note_market },
              { title: t.cs_03_title, desc: t.cs_03_desc, note: t.cs_note_shipment },
              { title: t.cs_04_title, desc: t.cs_04_desc, note: t.cs_note_trade },
            ].map((cs) => (
              <div
                key={cs.title}
                className="bg-warm-white border border-outline rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg"
              >
                <div>
                  <h3 className="font-title text-title-md text-deep-navy mb-gutter-xs">
                    {cs.title}
                  </h3>
                  <p className="font-body text-body-md text-text-muted">{cs.desc}</p>
                </div>
                <span className="font-label text-label-sm uppercase text-ocean-blue border-t border-outline pt-gutter-sm">
                  {cs.note}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08 – SHARED COMMITMENT */}
      <section
        id="shared-commitment"
        className="relative bg-deep-navy text-on-deep-navy py-section-md lg:py-section-lg overflow-hidden border-b border-outline-dark"
      >
        <FadeImage
          src="/images/quality_commitment_ocean_supply_integrity.webp"
          alt="Ocean horizon representing long-term supply integrity"
          fill
          wrapperClassName="!absolute inset-0"
          className="object-cover object-center opacity-35"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(90deg, rgba(9,44,69,0.94) 0%, rgba(9,44,69,0.78) 100%)",
          }}
        />
        <div className="relative z-10 max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <Reveal className="lg:col-span-7">
            <span className="block font-label text-label-md uppercase text-accent-aqua mb-gutter-sm">
              {t.sc_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-deep-navy mb-gutter-md">
              {t.sc_heading}
            </h2>
            <p className="font-body text-body-lg text-ice-blue max-w-2xl">{t.sc_desc}</p>
          </Reveal>
          <Reveal className="lg:col-span-5 flex flex-col gap-gutter-md" delay={0.08}>
            {[t.sc_p1, t.sc_p2, t.sc_p3].map((p) => (
              <div
                key={p}
                className="flex items-center gap-gutter-md border border-outline-dark bg-deep-navy/70 rounded-sm px-gutter-lg py-gutter-md"
              >
                <CheckCircle2 className="w-5 h-5 text-accent-aqua shrink-0" aria-hidden="true" />
                <span className="font-title text-title-md text-on-deep-navy">{p}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </main>
  );
}
