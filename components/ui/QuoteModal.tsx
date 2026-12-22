"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useLanguage, useQuoteModal } from "@/components/providers/AppProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { translations } from "@/lib/data/site-data";
import { CustomSelect } from "./CustomSelect";

export function QuoteModal() {
  const { lang } = useLanguage();
  const { isOpen, division, productNote, closeQuoteModal } = useQuoteModal();
  const { stop, start } = useSmoothScroll();
  const t = translations.home[lang];

  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [selectedDivision, setSelectedDivision] = useState(division);
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedDivision(division || "Seafood Trading");
      setNotes(productNote || "");
      setSubmitted(false);
    }
  }, [isOpen, division, productNote]);

  useEffect(() => {
    if (!isOpen) return;
    stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeQuoteModal();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      start();
    };
  }, [isOpen, closeQuoteModal, stop, start]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setCompany("");
      setEmail("");
      setNotes("");
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeQuoteModal();
          }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-deep-navy/80 backdrop-blur-[2px] p-gutter-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent
            className="bg-pure-white text-text-dark w-full max-w-lg rounded-md border border-outline p-gutter-lg sm:p-gutter-xl relative shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between mb-gutter-lg gap-4">
              <div>
                <span className="font-label text-label-sm uppercase text-ocean-blue block mb-1">
                  {t.modal_eyebrow}
                </span>
                <h3 id="quote-modal-title" className="font-headline text-title-lg text-deep-navy">
                  {t.cta_quote}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeQuoteModal}
                aria-label="Close modal"
                className="w-9 h-9 shrink-0 inline-flex items-center justify-center rounded-xs border border-outline hover:bg-ice-blue transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <div>
                <label
                  className="block font-label text-label-sm uppercase text-deep-navy mb-1.5"
                  htmlFor="q-company"
                >
                  {t.modal_company}
                </label>
                <input
                  id="q-company"
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xs border border-outline bg-warm-white text-text-dark font-body text-body-md focus:border-ocean-blue focus:ring-2 focus:ring-ocean-blue/25 focus:outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div>
                  <label
                    className="block font-label text-label-sm uppercase text-deep-navy mb-1.5"
                    htmlFor="q-email"
                  >
                    {t.modal_email}
                  </label>
                  <input
                    id="q-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xs border border-outline bg-warm-white text-text-dark font-body text-body-md focus:border-ocean-blue focus:ring-2 focus:ring-ocean-blue/25 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    className="block font-label text-label-sm uppercase text-deep-navy mb-1.5"
                    htmlFor="q-division"
                  >
                    {t.modal_division}
                  </label>
                  <CustomSelect
                    id="q-division"
                    value={selectedDivision}
                    onChange={setSelectedDivision}
                    options={[
                      {
                        value: "Seafood Trading",
                        label: lang === "vi" ? "Thương mại Thủy hải sản" : "Seafood Trading",
                      },
                      {
                        value: "Frozen Food Trading",
                        label: lang === "vi" ? "Thực phẩm Đông lạnh" : "Frozen Food Trading",
                      },
                    ]}
                  />
                </div>
              </div>

              <div>
                <label
                  className="block font-label text-label-sm uppercase text-deep-navy mb-1.5"
                  htmlFor="q-notes"
                >
                  {t.modal_notes}
                </label>
                <textarea
                  id="q-notes"
                  rows={4}
                  required
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xs border border-outline bg-warm-white text-text-dark font-body text-body-md focus:border-ocean-blue focus:ring-2 focus:ring-ocean-blue/25 focus:outline-none transition-colors"
                />
              </div>

              {submitted && (
                <div className="bg-ice-blue border border-outline p-gutter-md rounded-xs font-body text-body-md text-deep-navy">
                  {t.modal_thanks}
                </div>
              )}

              <div className="flex justify-end gap-gutter-sm pt-gutter-sm">
                <button
                  type="button"
                  onClick={closeQuoteModal}
                  className="px-gutter-lg py-2.5 border border-outline text-deep-navy rounded-xs font-label text-label-md uppercase hover:bg-ice-blue transition-colors duration-150 cursor-pointer"
                >
                  {t.modal_cancel}
                </button>
                <button
                  type="submit"
                  className="btn-sweep btn-sweep-ocean px-gutter-lg py-2.5 bg-deep-navy text-on-deep-navy rounded-xs font-label text-label-md uppercase cursor-pointer"
                >
                  {t.modal_submit}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
