"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { useLanguage, useQuoteModal } from "@/components/providers/AppProvider";
import { translations, postsMap, postSlugs } from "@/lib/data/site-data";
import { FadeImage } from "@/components/ui/FadeImage";
import { FinalCta } from "@/components/ui/FinalCta";

export function PostDetailClient({ slug }: { slug: string }) {
  const { lang } = useLanguage();
  const { openQuoteModal } = useQuoteModal();
  const ui = translations.postI18n[lang];
  const post = postsMap[slug] || postsMap.featured;
  const content = post[lang];

  const topicMap: Record<string, string> = {
    seafood: "seafood",
    frozen: "frozen",
    trade: "trade",
    market: "trends",
    company: "trade",
  };
  const topicSlug = topicMap[post.category] || "seafood";

  const relatedPosts = postSlugs
    .filter((s) => s !== post.slug)
    .sort((a, b) => {
      const aSame = postsMap[a].category === post.category ? 0 : 1;
      const bSame = postsMap[b].category === post.category ? 0 : 1;
      return aSame - bSame;
    })
    .slice(0, 3)
    .map((id) => postsMap[id]);

  return (
    <main id="top" className="-mt-[76px]">
      {/* ARTICLE HEADER */}
      <section className="bg-deep-navy text-on-deep-navy pt-[116px] pb-section-sm lg:pb-section-md border-b border-outline-dark">
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 font-label text-label-sm uppercase text-accent-aqua hover:text-white mb-gutter-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{ui.back_news}</span>
          </Link>

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 font-label text-label-sm uppercase mb-gutter-md">
              <span className="text-accent-aqua">{content.cat}</span>
              <span className="text-outline-dark">|</span>
              <span className="text-text-light-muted">{content.date}</span>
              <span className="text-outline-dark">|</span>
              <span className="text-text-light-muted">{content.readTime}</span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-headline-lg text-on-deep-navy text-balance mb-gutter-md">
              {content.title}
            </h1>
            <p className="font-body text-body-lg text-ice-blue text-pretty max-w-3xl">
              {content.lead}
            </p>
          </div>

          <div className="mt-gutter-xl relative h-[260px] sm:h-[380px] lg:h-[460px] rounded-md overflow-hidden border border-outline-dark">
            <FadeImage
              src={post.img}
              alt={content.title}
              fill
              priority
              wrapperClassName="!absolute inset-0"
              className="object-cover"
              sizes="100vw"
            />
          </div>
        </div>
      </section>

      {/* ARTICLE BODY + SIDEBAR */}
      <section className="bg-pure-white text-on-pure-white py-section-md lg:py-section-lg border-b border-outline">
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <article className="lg:col-span-8 flex flex-col gap-gutter-lg font-body text-body-lg text-text-dark">
            {/* Key Takeaways Highlight */}
            <div className="bg-warm-white border border-outline rounded-md p-gutter-lg lg:p-gutter-xl">
              <span className="block font-label text-label-sm uppercase text-ocean-blue mb-gutter-md">
                {ui.takeaways_eyebrow}
              </span>
              <ul className="flex flex-col gap-gutter-sm">
                {content.takeaways.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 font-body text-body-md text-deep-navy">
                    <CheckCircle2 className="w-4 h-4 text-ocean-blue mt-1 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-deep-navy mb-gutter-sm">
                {content.h2_1}
              </h2>
              <p className="text-pretty leading-relaxed mb-gutter-md">{content.p1}</p>
              <p className="text-pretty leading-relaxed">{content.p2}</p>
            </div>

            <blockquote className="border-l-4 border-accent-aqua bg-ice-blue/60 px-gutter-lg py-gutter-md rounded-r-sm">
              <p className="font-headline text-title-md text-deep-navy italic">
                &ldquo;{content.quote}&rdquo;
              </p>
            </blockquote>

            <figure className="flex flex-col gap-2">
              <div className="relative h-[240px] sm:h-[340px] lg:h-[380px] rounded-md overflow-hidden border border-outline">
                <FadeImage
                  src={post.detailImg}
                  alt={content.detailCaption}
                  fill
                  wrapperClassName="!absolute inset-0"
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </div>
              <figcaption className="font-body text-body-md text-text-muted italic">
                {content.detailCaption}
              </figcaption>
            </figure>

            <div>
              <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-deep-navy mb-gutter-sm">
                {content.h2_2}
              </h2>
              <p className="text-pretty leading-relaxed mb-gutter-lg">{content.p3}</p>

              {/* Checklist boxes */}
              <div className="bg-ice-blue/50 border border-outline rounded-md p-gutter-lg">
                <span className="block font-label text-label-sm uppercase text-ocean-blue mb-gutter-md">
                  {ui.checklist_eyebrow}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="bg-pure-white border border-outline rounded-sm p-gutter-md">
                    <h3 className="font-title text-title-md text-deep-navy mb-1">
                      {content.check1Title}
                    </h3>
                    <p className="font-body text-body-md text-text-muted">
                      {content.check1Desc}
                    </p>
                  </div>
                  <div className="bg-pure-white border border-outline rounded-sm p-gutter-md">
                    <h3 className="font-title text-title-md text-deep-navy mb-1">
                      {content.check2Title}
                    </h3>
                    <p className="font-body text-body-md text-text-muted">
                      {content.check2Desc}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-deep-navy mb-gutter-sm">
                {content.h2_3}
              </h2>
              <p className="text-pretty leading-relaxed mb-gutter-md">{content.p4}</p>
              <p className="text-pretty leading-relaxed">{content.p5}</p>
            </div>
          </article>

          {/* STICKY SIDEBAR */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[96px] flex flex-col gap-gutter-lg">
            <div className="bg-warm-white border border-outline rounded-md p-gutter-lg">
              <h3 className="font-label text-label-md uppercase text-ocean-blue mb-gutter-md">
                {ui.sidebar_meta_title}
              </h3>
              <dl className="flex flex-col gap-gutter-sm font-body text-body-md">
                <div className="flex justify-between gap-3 border-b border-outline/70 pb-2">
                  <dt className="text-text-muted">{ui.sidebar_category_lbl}</dt>
                  <dd className="text-deep-navy font-medium text-right">{content.cat}</dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-outline/70 pb-2">
                  <dt className="text-text-muted">{ui.sidebar_published_lbl}</dt>
                  <dd className="text-deep-navy font-medium text-right">{content.date}</dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-outline/70 pb-2">
                  <dt className="text-text-muted">{ui.sidebar_readtime_lbl}</dt>
                  <dd className="text-deep-navy font-medium text-right">{content.readTime}</dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-outline/70 pb-2">
                  <dt className="text-text-muted">{ui.sidebar_desk_lbl}</dt>
                  <dd className="text-deep-navy font-medium text-right">{content.desk}</dd>
                </div>
                <div className="flex justify-between gap-3 pt-1">
                  <dt className="text-text-muted">{ui.sidebar_topic_lbl}</dt>
                  <dd className="text-right">
                    <Link
                      href={`/topics/${topicSlug}`}
                      className="text-ocean-blue hover:text-deep-navy underline underline-offset-2 font-medium"
                    >
                      {content.topicName}
                    </Link>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="bg-deep-navy text-on-deep-navy rounded-md p-gutter-lg">
              <span className="block font-label text-label-sm uppercase text-accent-aqua mb-2">
                {ui.sidebar_cta_eyebrow}
              </span>
              <h3 className="font-headline text-title-lg text-on-deep-navy mb-2">
                {ui.sidebar_cta_title}
              </h3>
              <p className="font-body text-body-md text-text-light-muted mb-gutter-lg">
                {ui.sidebar_cta_desc}
              </p>
              <button
                type="button"
                onClick={() => openQuoteModal()}
                className="btn-sweep btn-sweep-light w-full py-2.5 bg-accent-aqua text-on-accent-aqua rounded-xs font-label text-label-md uppercase tracking-widest cursor-pointer"
              >
                {ui.cta_quote}
              </button>
            </div>
          </aside>
        </div>
      </section>

      {/* RELATED ARTICLES */}
      <section className="bg-warm-white text-on-warm-white py-section-md lg:py-section-lg border-b border-outline">
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-gutter-xl">
            <div>
              <span className="block font-label text-label-sm uppercase text-ocean-blue mb-1">
                {ui.related_eyebrow}
              </span>
              <h2 className="font-headline text-headline-md-mobile md:text-headline-md text-deep-navy">
                {ui.related_heading}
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {relatedPosts.map((rp) => (
              <article
                key={rp.slug}
                className="bg-pure-white border border-outline rounded-md overflow-hidden flex flex-col group"
              >
                <Link href={`/news/${rp.slug}`} className="relative h-48 block overflow-hidden">
                  <FadeImage
                    src={rp.img}
                    alt={rp[lang].title}
                    fill
                    wrapperClassName="!absolute inset-0"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </Link>
                <div className="p-gutter-lg flex flex-col flex-1 justify-between">
                  <div>
                    <span className="block font-label text-label-sm uppercase text-ocean-blue mb-2">
                      {rp[lang].cat}
                    </span>
                    <h3 className="font-headline text-title-md text-deep-navy mb-2">
                      <Link href={`/news/${rp.slug}`} className="hover:text-ocean-blue transition-colors">
                        {rp[lang].title}
                      </Link>
                    </h3>
                  </div>
                  <Link
                    href={`/news/${rp.slug}`}
                    className="editorial-link font-label text-label-sm uppercase text-deep-navy hover:text-ocean-blue self-start mt-3"
                  >
                    <span>{ui.read_article}</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </main>
  );
}
