"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ClipboardCheck,
  Snowflake,
  FileText,
  Handshake,
} from "lucide-react";
import { useLanguage } from "@/components/providers/AppProvider";
import { translations, topicsMap, topicSlugs } from "@/lib/data/site-data";
import { FadeImage } from "@/components/ui/FadeImage";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCta } from "@/components/ui/FinalCta";
import { cn } from "@/lib/utils";

function FrameworkIcon({ name }: { name: string }) {
  switch (name) {
    case "fact_check":
      return <ClipboardCheck className="w-5 h-5 text-accent-aqua" aria-hidden="true" />;
    case "ac_unit":
      return <Snowflake className="w-5 h-5 text-accent-aqua" aria-hidden="true" />;
    case "description":
      return <FileText className="w-5 h-5 text-accent-aqua" aria-hidden="true" />;
    default:
      return <Handshake className="w-5 h-5 text-accent-aqua" aria-hidden="true" />;
  }
}

export function TopicDetailClient({ slug }: { slug: string }) {
  const { lang } = useLanguage();
  const ui = translations.topicI18n[lang];
  const topic = topicsMap[slug] || topicsMap.seafood;
  const content = topic[lang];

  return (
    <main id="top" className="-mt-[76px]">
      {/* TOPIC HERO */}
      <section className="relative min-h-[580px] lg:min-h-[640px] flex flex-col justify-between bg-deep-navy text-on-deep-navy overflow-hidden pt-[108px]">
        <FadeImage
          src={topic.heroImg}
          alt={content.title}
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
              "linear-gradient(90deg, rgba(9,44,69,0.95) 0%, rgba(9,44,69,0.82) 52%, rgba(9,44,69,0.32) 100%)",
          }}
        />

        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-gutter-md lg:px-gutter-xl pb-section-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-gutter-xl">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 font-label text-label-sm uppercase text-accent-aqua hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{ui.back_news}</span>
            </Link>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {topicSlugs.map((ts) => (
                <Link
                  key={ts}
                  href={`/topics/${ts}`}
                  className={cn(
                    "px-3 py-1.5 rounded-xs font-label text-label-sm uppercase whitespace-nowrap transition-colors",
                    ts === topic.slug
                      ? "bg-accent-aqua text-on-accent-aqua"
                      : "border border-white/25 text-white hover:border-accent-aqua"
                  )}
                >
                  {ui[`sw_t_${ts}`] || ts}
                </Link>
              ))}
            </div>
          </div>

          <div className="max-w-[700px]">
            <span className="block font-label text-label-md uppercase text-accent-aqua mb-gutter-sm">
              {content.eyebrow}
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-headline-lg lg:text-display-lg text-on-deep-navy text-balance mb-gutter-md">
              {content.title}
            </h1>
            <p className="font-body text-body-lg text-ice-blue text-pretty max-w-2xl mb-gutter-xl">
              {content.heroDesc}
            </p>
            <Link
              href={topic.ctaHref}
              className="btn-sweep btn-sweep-light inline-flex items-center gap-2 px-gutter-lg py-gutter-md bg-accent-aqua text-on-accent-aqua rounded-xs font-label text-label-md uppercase tracking-widest"
            >
              <span>{content.ctaText}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* EXECUTIVE BRIEF + 3 PILLARS */}
      <section className="bg-pure-white text-on-pure-white py-section-md lg:py-section-lg border-b border-outline">
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl mb-gutter-xl">
            <Reveal className="lg:col-span-5">
              <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                {ui.exec_eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy mb-gutter-md">
                {content.execHeading}
              </h2>
              <div className="bg-ice-blue border border-outline rounded-md p-gutter-lg">
                <span className="block font-headline text-title-lg text-deep-navy mb-1">
                  {content.focusMetric}
                </span>
                <p className="font-body text-body-md text-text-dark">{content.focusNote}</p>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7 flex flex-col gap-gutter-md font-body text-body-lg text-text-dark" delay={0.08}>
              <p className="leading-relaxed text-pretty">{content.execP1}</p>
              <p className="leading-relaxed text-pretty">{content.execP2}</p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg pt-gutter-lg border-t border-outline">
            {content.pillars.map((pillar) => (
              <div key={pillar.tag} className="bg-warm-white border border-outline rounded-md p-gutter-lg">
                <span className="block font-label text-label-sm uppercase text-ocean-blue mb-2">
                  {pillar.tag}
                </span>
                <h3 className="font-title text-title-md text-deep-navy mb-2">{pillar.title}</h3>
                <p className="font-body text-body-md text-text-muted">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPERATIONAL FRAMEWORK */}
      <section className="bg-deep-navy text-on-deep-navy py-section-md lg:py-section-lg border-b border-outline-dark">
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <Reveal className="lg:col-span-5">
            <div className="relative h-[300px] lg:h-[400px] rounded-md overflow-hidden border border-outline-dark">
              <FadeImage
                src={topic.frameworkImg}
                alt={content.frameworkHeading}
                fill
                wrapperClassName="!absolute inset-0"
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.08}>
            <span className="block font-label text-label-md uppercase text-accent-aqua mb-gutter-sm">
              {ui.framework_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-deep-navy mb-gutter-xl">
              {content.frameworkHeading}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
              {content.frameworkCards.map((fc) => (
                <div
                  key={fc.title}
                  className="border border-outline-dark bg-outline-dark/25 rounded-md p-gutter-lg"
                >
                  <div className="mb-3">
                    <FrameworkIcon name={fc.icon} />
                  </div>
                  <h3 className="font-title text-title-md text-on-deep-navy mb-1">{fc.title}</h3>
                  <p className="font-body text-body-md text-text-light-muted">{fc.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CURATED ARTICLES + NEXT TOPIC */}
      <section className="bg-warm-white text-on-warm-white py-section-md lg:py-section-lg border-b border-outline">
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-gutter-xl">
            <div>
              <span className="block font-label text-label-sm uppercase text-ocean-blue mb-1">
                {ui.curated_eyebrow}
              </span>
              <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-deep-navy">
                {content.articlesHeading}
              </h2>
            </div>
            <Link
              href="/news"
              className="editorial-link font-label text-label-md uppercase text-deep-navy hover:text-ocean-blue self-start sm:self-auto"
            >
              <span>{ui.view_all_news}</span>
              <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl mb-gutter-xl">
            {topic.articles.map((art) => (
              <article
                key={art.id}
                className="bg-pure-white border border-outline rounded-md overflow-hidden flex flex-col group"
              >
                <Link href={`/news/${art.id}`} className="relative h-56 block overflow-hidden">
                  <FadeImage
                    src={art.img}
                    alt={lang === "vi" ? art.titleVi : art.titleEn}
                    fill
                    wrapperClassName="!absolute inset-0"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </Link>
                <div className="p-gutter-lg flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center justify-between gap-3 font-label text-label-sm uppercase mb-2">
                      <span className="text-ocean-blue">
                        {lang === "vi" ? art.catVi : art.catEn}
                      </span>
                      <span className="text-text-muted">
                        {lang === "vi" ? art.dateVi : art.dateEn}
                      </span>
                    </div>
                    <h3 className="font-headline text-title-lg text-deep-navy mb-2">
                      <Link href={`/news/${art.id}`} className="hover:text-ocean-blue transition-colors">
                        {lang === "vi" ? art.titleVi : art.titleEn}
                      </Link>
                    </h3>
                    <p className="font-body text-body-md text-text-muted mb-gutter-md">
                      {lang === "vi" ? art.descVi : art.descEn}
                    </p>
                  </div>
                  <Link
                    href={`/news/${art.id}`}
                    className="editorial-link font-label text-label-sm uppercase text-deep-navy hover:text-ocean-blue self-start"
                  >
                    <span>{ui.read_article}</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="bg-ice-blue border border-outline rounded-md p-gutter-lg sm:p-gutter-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="block font-label text-label-sm uppercase text-ocean-blue mb-1">
                {ui.next_topic_eyebrow}
              </span>
              <p className="font-headline text-title-lg text-deep-navy">{content.nextLabel}</p>
            </div>
            <Link
              href={`/topics/${topic.nextSlug}`}
              className="btn-sweep btn-sweep-ocean inline-flex items-center gap-2 px-gutter-lg py-3 bg-deep-navy text-on-deep-navy rounded-xs font-label text-label-md uppercase tracking-widest self-start sm:self-auto"
            >
              <span>{ui.next_topic_cta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCta />
    </main>
  );
}
