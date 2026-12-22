"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { MotionConfig } from "motion/react";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import type { Lang } from "@/lib/data/types";

interface QuoteContextValue {
  isOpen: boolean;
  division: string;
  productNote: string;
  openQuoteModal: (division?: string, product?: string) => void;
  closeQuoteModal: () => void;
}

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
});

const QuoteContext = createContext<QuoteContextValue>({
  isOpen: false,
  division: "Seafood Trading",
  productNote: "",
  openQuoteModal: () => {},
  closeQuoteModal: () => {},
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [isOpen, setIsOpen] = useState(false);
  const [division, setDivision] = useState("Seafood Trading");
  const [productNote, setProductNote] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("oceantrade_lang");
      if (saved === "vi" || saved === "en") {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem("oceantrade_lang", next);
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const openQuoteModal = useCallback((nextDivision?: string, nextProduct?: string) => {
    if (nextDivision) setDivision(nextDivision);
    if (nextProduct) {
      setProductNote(
        `Product of interest: ${nextProduct}\nRequired specifications / volume: `
      );
    } else {
      setProductNote("");
    }
    setIsOpen(true);
  }, []);

  const closeQuoteModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LanguageContext.Provider value={{ lang, setLang }}>
        <QuoteContext.Provider
          value={{ isOpen, division, productNote, openQuoteModal, closeQuoteModal }}
        >
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </QuoteContext.Provider>
      </LanguageContext.Provider>
    </MotionConfig>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function useQuoteModal() {
  return useContext(QuoteContext);
}
