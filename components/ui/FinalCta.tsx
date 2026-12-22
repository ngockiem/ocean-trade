"use client";

import Link from "next/link";
import { FadeImage } from "./FadeImage";
import { Reveal } from "./Reveal";
import { useLanguage, useQuoteModal } from "@/components/providers/AppProvider";
import { translations } from "@/lib/data/site-data";

export function FinalCta() {
  const { lang } = useLanguage();
  const { openQuoteModal } = useQuoteModal();
  const t = translations.home[lang];

  return (
    <section
      id="contact"
      className="relative py-section-md lg:py-section-lg bg-deep-navy text-on-deep-navy overflow-hidden"
    >
      <FadeImage
        src="/images/final_cta_cargo_vessel_horizon.webp"
        alt="Container cargo vessel sailing toward a sunlit ocean horizon"
        fill
        wrapperClassName="!absolute inset-0"
        className="object-cover object-center"
        sizes="100vw"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(9,44,69,0.78) 0%, rgba(9,44,69,0.46) 46%, rgba(9,44,69,0.08) 100%)",
        }}
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
        <Reveal className="max-w-[640px]">
          <h2
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-deep-navy text-balance mb-gutter-md"
            dangerouslySetInnerHTML={{ __html: t.cta_heading }}
          />
          <p className="font-body text-body-lg text-on-deep-navy/95 text-pretty mb-gutter-xl">
            {t.cta_desc}
          </p>
          <div className="flex flex-wrap items-center gap-gutter-md">
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="btn-sweep btn-sweep-light inline-flex items-center justify-center px-gutter-lg py-gutter-md bg-accent-aqua text-on-accent-aqua rounded-xs font-label text-label-md uppercase tracking-widest cursor-pointer"
            >
              {t.cta_quote}
            </button>
            <Link
              href="/contact"
              className="btn-sweep btn-sweep-light inline-flex items-center justify-center px-gutter-lg py-gutter-md border border-on-deep-navy/60 text-on-deep-navy rounded-xs font-label text-label-md uppercase tracking-widest"
            >
              {t.hero_cta_contact}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
