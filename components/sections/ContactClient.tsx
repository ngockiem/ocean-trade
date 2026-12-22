"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ChevronDown,
  CheckCircle2,
  Building2,
} from "lucide-react";
import { useLanguage, useQuoteModal } from "@/components/providers/AppProvider";
import { translations } from "@/lib/data/site-data";
import { FadeImage } from "@/components/ui/FadeImage";
import { Reveal } from "@/components/ui/Reveal";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { cn } from "@/lib/utils";

type FormMode = "contact" | "quote";

export function ContactClient() {
  const { lang } = useLanguage();
  const { openQuoteModal } = useQuoteModal();
  const t = translations.contact[lang];

  const [mode, setMode] = useState<FormMode>("contact");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Shared form fields
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [inquiryType, setInquiryType] = useState("general");
  const [role, setRole] = useState("importer");
  const [channel, setChannel] = useState("email");
  const [category, setCategory] = useState("seafood");
  const [tradeDir, setTradeDir] = useState("export");
  const [productSpec, setProductSpec] = useState("");
  const [quantity, setQuantity] = useState("");
  const [port, setPort] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!fullName.trim()) nextErrors.fullName = t.err_fullname;
    if (!company.trim()) nextErrors.company = t.err_company;
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = t.err_email;
    }
    if (!country.trim()) nextErrors.country = t.err_country;

    if (mode === "quote") {
      if (!productSpec.trim()) nextErrors.productSpec = t.err_q_product;
      if (!quantity.trim()) nextErrors.quantity = t.err_q_quantity;
      if (!message.trim()) nextErrors.message = t.err_q_req;
    } else {
      if (!message.trim()) nextErrors.message = t.err_message;
    }

    if (!consent) nextErrors.consent = t.err_consent;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
    setFullName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setCountry("");
    setProductSpec("");
    setQuantity("");
    setPort("");
    setMessage("");
    setConsent(false);
  };

  const faqs = [
    { q: t.faq_1_q, a: t.faq_1_a },
    { q: t.faq_2_q, a: t.faq_2_a },
    { q: t.faq_3_q, a: t.faq_3_a },
    { q: t.faq_4_q, a: t.faq_4_a },
    { q: t.faq_5_q, a: t.faq_5_a },
  ];

  return (
    <main id="top" className="-mt-[76px]">
      {/* SECTION 01 – HERO */}
      <section className="relative min-h-[520px] lg:min-h-[580px] flex items-center bg-deep-navy text-on-deep-navy overflow-hidden pt-[76px]">
        <FadeImage
          src="/images/contact_hero_oceantrade_team_aerial_view.webp"
          alt="OceanTrade corporate trading team gathered in Ho Chi Minh City"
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
              <span className="text-accent-aqua">{t.nav_contact}</span>
            </nav>

            <span className="block font-label text-label-md uppercase text-accent-aqua mb-gutter-sm">
              {t.hero_label}
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-headline-lg lg:text-display-lg text-on-deep-navy text-balance mb-gutter-md">
              {t.hero_heading}
            </h1>
            <p className="font-body text-body-lg text-ice-blue text-pretty max-w-xl mb-gutter-xl">
              {t.hero_desc}
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <a
                href="#contact-form"
                onClick={() => setMode("contact")}
                className="btn-sweep btn-sweep-light inline-flex items-center justify-center px-gutter-lg py-gutter-md bg-accent-aqua text-on-accent-aqua rounded-xs font-label text-label-md uppercase tracking-widest"
              >
                {t.hero_cta_form}
              </a>
              <button
                type="button"
                onClick={() => {
                  setMode("quote");
                  document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-sweep btn-sweep-light inline-flex items-center justify-center px-gutter-lg py-gutter-md border border-on-deep-navy/60 text-on-deep-navy rounded-xs font-label text-label-md uppercase tracking-widest cursor-pointer"
              >
                {t.hero_cta_quote}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 – DIRECT CONTACT INFO */}
      <section className="bg-pure-white text-on-pure-white py-section-md lg:py-section-lg border-b border-outline">
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <Reveal className="lg:col-span-5 flex flex-col justify-between gap-gutter-lg">
            <div>
              <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
                {t.info_eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy mb-gutter-md">
                {t.info_heading}
              </h2>
              <p className="font-body text-body-lg text-text-muted">{t.info_desc}</p>
            </div>

            <div className="relative h-[220px] lg:h-[260px] rounded-md overflow-hidden border border-outline">
              <FadeImage
                src="/images/quality_panel_iced_seafood_sorting.webp"
                alt="Fresh seafood sorting at OceanTrade partner facility"
                fill
                eager
                wrapperClassName="!absolute inset-0"
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg" delay={0.08}>
            {[
              { icon: Mail, label: t.info_01_label, value: t.info_01_value },
              { icon: Phone, label: t.info_02_label, value: t.info_02_value },
              { icon: MapPin, label: t.info_03_label, value: t.info_03_value },
              { icon: Clock, label: t.info_04_label, value: t.info_04_value },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="bg-warm-white border border-outline rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-sm uppercase text-ocean-blue">
                      {item.label}
                    </span>
                    <Icon className="w-5 h-5 text-ocean-blue shrink-0" aria-hidden="true" />
                  </div>
                  <p className="font-title text-title-md text-deep-navy break-words">
                    {item.value}
                  </p>
                </div>
              );
            })}

            <div className="sm:col-span-2 bg-ice-blue border border-outline rounded-md p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="block font-label text-label-sm uppercase text-ocean-blue mb-1">
                  {t.info_05_label}
                </span>
                <p className="font-body text-body-md text-text-dark">{t.info_05_desc}</p>
              </div>
              <button
                type="button"
                onClick={() => openQuoteModal()}
                className="btn-sweep btn-sweep-ocean px-gutter-lg py-2.5 bg-deep-navy text-on-deep-navy rounded-xs font-label text-label-sm uppercase tracking-widest shrink-0 cursor-pointer"
              >
                {t.cta_quote}
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 03 – CONTACT / QUOTATION FORM */}
      <section
        id="contact-form"
        className="bg-warm-white text-on-warm-white py-section-md lg:py-section-lg border-b border-outline scroll-mt-[84px]"
      >
        <div className="max-w-[1100px] mx-auto px-gutter-md lg:px-gutter-xl">
          <Reveal className="text-center max-w-2xl mx-auto mb-gutter-xl">
            <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
              {t.form_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy mb-gutter-sm">
              {t.form_heading}
            </h2>
            <p className="font-body text-body-lg text-text-muted">{t.form_desc}</p>
          </Reveal>

          {/* 2-Card Mode Switcher */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md mb-gutter-lg">
            {(
              [
                { id: "contact", title: t.tab_contact, sub: t.tab_contact_sub },
                { id: "quote", title: t.tab_quote, sub: t.tab_quote_sub },
              ] as const
            ).map((tab) => {
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setMode(tab.id);
                    setErrors({});
                    setSubmitted(false);
                  }}
                  className={cn(
                    "p-gutter-lg rounded-md border text-left transition-all cursor-pointer",
                    active
                      ? "bg-deep-navy text-on-deep-navy border-deep-navy shadow-sm"
                      : "bg-pure-white text-deep-navy border-outline hover:bg-ice-blue"
                  )}
                >
                  <span className="block font-title text-title-md mb-1">{tab.title}</span>
                  <span
                    className={cn(
                      "block font-body text-body-md",
                      active ? "text-text-light-muted" : "text-text-muted"
                    )}
                  >
                    {tab.sub}
                  </span>
                </button>
              );
            })}
          </div>

          <form
            onSubmit={validateAndSubmit}
            noValidate
            className="bg-pure-white border border-outline rounded-md p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg"
          >
            <div>
              <h3 className="font-label text-label-sm uppercase text-ocean-blue mb-gutter-md border-b border-outline pb-2">
                {t.form_group_a}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div>
                  <label htmlFor="c-name" className="block font-label text-label-sm uppercase text-deep-navy mb-1.5">
                    {t.lbl_fullname} *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t.ph_fullname}
                    className="w-full px-3 py-2.5 rounded-xs border border-outline bg-warm-white font-body text-body-md focus:border-ocean-blue focus:ring-2 focus:ring-ocean-blue/20 focus:outline-none"
                  />
                  {errors.fullName && <p className="text-xs text-red-700 mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="c-company" className="block font-label text-label-sm uppercase text-deep-navy mb-1.5">
                    {t.lbl_company} *
                  </label>
                  <input
                    id="c-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t.ph_company}
                    className="w-full px-3 py-2.5 rounded-xs border border-outline bg-warm-white font-body text-body-md focus:border-ocean-blue focus:ring-2 focus:ring-ocean-blue/20 focus:outline-none"
                  />
                  {errors.company && <p className="text-xs text-red-700 mt-1">{errors.company}</p>}
                </div>

                <div>
                  <label htmlFor="c-email" className="block font-label text-label-sm uppercase text-deep-navy mb-1.5">
                    {t.lbl_email} *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.ph_email}
                    className="w-full px-3 py-2.5 rounded-xs border border-outline bg-warm-white font-body text-body-md focus:border-ocean-blue focus:ring-2 focus:ring-ocean-blue/20 focus:outline-none"
                  />
                  {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="c-phone" className="block font-label text-label-sm uppercase text-deep-navy mb-1.5">
                    {t.lbl_phone}{" "}
                    <span className="text-text-muted normal-case">{t.opt_tag}</span>
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.ph_phone}
                    className="w-full px-3 py-2.5 rounded-xs border border-outline bg-warm-white font-body text-body-md focus:border-ocean-blue focus:ring-2 focus:ring-ocean-blue/20 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="c-country" className="block font-label text-label-sm uppercase text-deep-navy mb-1.5">
                    {t.lbl_country} *
                  </label>
                  <input
                    id="c-country"
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder={t.ph_country}
                    className="w-full px-3 py-2.5 rounded-xs border border-outline bg-warm-white font-body text-body-md focus:border-ocean-blue focus:ring-2 focus:ring-ocean-blue/20 focus:outline-none"
                  />
                  {errors.country && <p className="text-xs text-red-700 mt-1">{errors.country}</p>}
                </div>

                <div>
                  <label htmlFor="c-role" className="block font-label text-label-sm uppercase text-deep-navy mb-1.5">
                    {t.lbl_role}
                  </label>
                  <CustomSelect
                    id="c-role"
                    value={role}
                    onChange={setRole}
                    options={[
                      { value: "importer", label: t.opt_role_importer },
                      { value: "exporter", label: t.opt_role_exporter },
                      { value: "distributor", label: t.opt_role_distributor },
                      { value: "retail", label: t.opt_role_retail },
                    ]}
                  />
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-label text-label-sm uppercase text-ocean-blue mb-gutter-md border-b border-outline pb-2">
                {mode === "quote" ? t.form_group_b_quote : t.form_group_b_contact}
              </h3>

              {mode === "contact" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md mb-gutter-md">
                  <div>
                    <label htmlFor="c-inq" className="block font-label text-label-sm uppercase text-deep-navy mb-1.5">
                      {t.lbl_inquiry_type}
                    </label>
                    <CustomSelect
                      id="c-inq"
                      value={inquiryType}
                      onChange={setInquiryType}
                      options={[
                        { value: "general", label: t.opt_inq_general },
                        { value: "export", label: t.opt_inq_export },
                        { value: "import", label: t.opt_inq_import },
                        { value: "product", label: t.opt_inq_product },
                        { value: "partner", label: t.opt_inq_partner },
                        { value: "other", label: t.opt_inq_other },
                      ]}
                    />
                  </div>
                  <div>
                    <label htmlFor="c-channel" className="block font-label text-label-sm uppercase text-deep-navy mb-1.5">
                      {t.lbl_channel}
                    </label>
                    <CustomSelect
                      id="c-channel"
                      value={channel}
                      onChange={setChannel}
                      options={[
                        { value: "email", label: t.opt_ch_email },
                        { value: "phone", label: t.opt_ch_phone },
                        { value: "meeting", label: t.opt_ch_meeting },
                        { value: "office", label: t.opt_ch_office },
                      ]}
                    />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md mb-gutter-md">
                  <div>
                    <label htmlFor="q-cat" className="block font-label text-label-sm uppercase text-deep-navy mb-1.5">
                      {t.lbl_category}
                    </label>
                    <CustomSelect
                      id="q-cat"
                      value={category}
                      onChange={setCategory}
                      options={[
                        { value: "seafood", label: t.opt_cat_seafood },
                        { value: "frozen", label: t.opt_cat_frozen },
                        { value: "both", label: t.opt_cat_both },
                        { value: "other", label: t.opt_cat_other },
                      ]}
                    />
                  </div>
                  <div>
                    <label htmlFor="q-dir" className="block font-label text-label-sm uppercase text-deep-navy mb-1.5">
                      {t.lbl_trade_dir}
                    </label>
                    <CustomSelect
                      id="q-dir"
                      value={tradeDir}
                      onChange={setTradeDir}
                      options={[
                        { value: "export", label: t.opt_dir_export },
                        { value: "import", label: t.opt_dir_import },
                      ]}
                    />
                  </div>
                  <div>
                    <label htmlFor="q-prod" className="block font-label text-label-sm uppercase text-deep-navy mb-1.5">
                      {t.lbl_product_spec} *
                    </label>
                    <input
                      id="q-prod"
                      type="text"
                      value={productSpec}
                      onChange={(e) => setProductSpec(e.target.value)}
                      placeholder={t.ph_product_spec}
                      className="w-full px-3 py-2.5 rounded-xs border border-outline bg-warm-white font-body text-body-md focus:border-ocean-blue focus:ring-2 focus:ring-ocean-blue/20 focus:outline-none"
                    />
                    {errors.productSpec && (
                      <p className="text-xs text-red-700 mt-1">{errors.productSpec}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="q-qty" className="block font-label text-label-sm uppercase text-deep-navy mb-1.5">
                      {t.lbl_quantity} *
                    </label>
                    <input
                      id="q-qty"
                      type="text"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder={t.ph_quantity}
                      className="w-full px-3 py-2.5 rounded-xs border border-outline bg-warm-white font-body text-body-md focus:border-ocean-blue focus:ring-2 focus:ring-ocean-blue/20 focus:outline-none"
                    />
                    {errors.quantity && (
                      <p className="text-xs text-red-700 mt-1">{errors.quantity}</p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="q-port" className="block font-label text-label-sm uppercase text-deep-navy mb-1.5">
                      {t.lbl_port}{" "}
                      <span className="text-text-muted normal-case">{t.opt_tag}</span>
                    </label>
                    <input
                      id="q-port"
                      type="text"
                      value={port}
                      onChange={(e) => setPort(e.target.value)}
                      placeholder={t.ph_port}
                      className="w-full px-3 py-2.5 rounded-xs border border-outline bg-warm-white font-body text-body-md focus:border-ocean-blue focus:ring-2 focus:ring-ocean-blue/20 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="c-msg" className="block font-label text-label-sm uppercase text-deep-navy mb-1.5">
                  {mode === "quote" ? t.lbl_quote_req : t.lbl_message} *
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={mode === "quote" ? t.ph_quote_req : t.ph_message}
                  className="w-full px-3 py-2.5 rounded-xs border border-outline bg-warm-white font-body text-body-md focus:border-ocean-blue focus:ring-2 focus:ring-ocean-blue/20 focus:outline-none"
                />
                {errors.message && <p className="text-xs text-red-700 mt-1">{errors.message}</p>}
              </div>
            </div>

            <div>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 rounded-xs border-outline text-ocean-blue focus:ring-ocean-blue"
                />
                <span className="font-body text-body-md text-text-muted">{t.lbl_consent}</span>
              </label>
              {errors.consent && <p className="text-xs text-red-700 mt-1">{errors.consent}</p>}
            </div>

            {submitted && (
              <div className="bg-ice-blue border border-ocean-blue/30 p-gutter-md rounded-xs flex items-start gap-2.5 text-deep-navy font-body text-body-md">
                <CheckCircle2 className="w-5 h-5 text-ocean-blue shrink-0 mt-0.5" aria-hidden="true" />
                <span>{mode === "quote" ? t.quote_success : t.form_success}</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-outline">
              <span className="font-body text-body-md text-text-muted">
                {t.form_required_note}
              </span>
              <button
                type="submit"
                className="btn-sweep btn-sweep-ocean px-gutter-xl py-3 bg-deep-navy text-on-deep-navy rounded-xs font-label text-label-md uppercase tracking-widest cursor-pointer"
              >
                {mode === "quote" ? t.quote_submit : t.form_submit}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* SECTION 04 – QUOTATION CHECKLIST */}
      <section
        id="quotation-section"
        className="bg-deep-navy text-on-deep-navy py-section-md lg:py-section-lg border-b border-outline-dark"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl">
          <Reveal className="max-w-2xl mb-gutter-xl">
            <span className="block font-label text-label-md uppercase text-accent-aqua mb-gutter-sm">
              {t.quote_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-deep-navy mb-gutter-sm">
              {t.quote_heading}
            </h2>
            <p className="font-body text-body-lg text-text-light-muted">{t.quote_desc}</p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {[
              { title: t.q_01_title, desc: t.q_01_desc },
              { title: t.q_02_title, desc: t.q_02_desc },
              { title: t.q_03_title, desc: t.q_03_desc },
            ].map((q) => (
              <div
                key={q.title}
                className="border border-outline-dark bg-outline-dark/25 rounded-md p-gutter-lg"
              >
                <h3 className="font-label text-label-md uppercase text-accent-aqua mb-gutter-sm">
                  {q.title}
                </h3>
                <p className="font-body text-body-md text-text-light-muted">{q.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 – BUSINESS LOCATION */}
      <section className="bg-pure-white text-on-pure-white py-section-md lg:py-section-lg border-b border-outline">
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <Reveal className="lg:col-span-5">
            <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
              {t.loc_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy mb-gutter-md">
              {t.loc_heading}
            </h2>
            <div className="bg-warm-white border border-outline rounded-md p-gutter-lg flex flex-col gap-3">
              <div className="flex items-center gap-2 text-ocean-blue font-label text-label-sm uppercase">
                <Building2 className="w-4 h-4" aria-hidden="true" />
                <span>{t.loc_office_lbl}</span>
              </div>
              <p className="font-title text-title-md text-deep-navy">{t.info_03_value}</p>
              <p className="font-body text-body-md text-text-muted">{t.loc_note}</p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.08}>
            <div className="relative h-[300px] sm:h-[380px] rounded-md overflow-hidden border border-outline">
              <FadeImage
                src="/images/contact_office_district_1_hcmc_headquarters.webp"
                alt="OceanTrade headquarters facade in District 1, Ho Chi Minh City"
                fill
                wrapperClassName="!absolute inset-0"
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <div className="absolute bottom-gutter-md left-gutter-md bg-deep-navy text-on-deep-navy px-gutter-md py-gutter-sm rounded-xs z-10">
                <span className="font-label text-label-sm uppercase text-accent-aqua">
                  {t.loc_hq_badge}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 06 – FAQ ACCORDION */}
      <section className="bg-warm-white text-on-warm-white py-section-md lg:py-section-lg border-b border-outline">
        <div className="max-w-[960px] mx-auto px-gutter-md lg:px-gutter-xl">
          <Reveal className="text-center mb-gutter-xl">
            <span className="block font-label text-label-md uppercase text-ocean-blue mb-gutter-sm">
              {t.faq_eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy mb-gutter-sm">
              {t.faq_heading}
            </h2>
            <p className="font-body text-body-lg text-text-muted">{t.faq_desc}</p>
          </Reveal>

          <div className="border-t border-outline">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="border-b border-outline">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-gutter-lg flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-title text-title-md text-deep-navy group-hover:text-ocean-blue transition-colors">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        "w-5 h-5 text-ocean-blue shrink-0 transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-gutter-lg font-body text-body-lg text-text-muted pr-8">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
