"use client";

import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

export function PageTopButton() {
  const [visible, setVisible] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const toggle = () => setVisible(window.scrollY > 320);
    toggle();
    window.addEventListener("scroll", toggle, { passive: true });
    return () => window.removeEventListener("scroll", toggle);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => scrollTo(0, { duration: 1.1 })}
      className={cn(
        "fixed bottom-4 right-4 md:bottom-6 md:right-6 z-40 w-9 h-9 md:w-11 md:h-11 inline-flex items-center justify-center rounded-xs bg-deep-navy/90 backdrop-blur-sm border border-outline-dark text-on-deep-navy shadow-lg transition-all duration-300 hover:bg-accent-aqua hover:text-on-accent-aqua hover:border-accent-aqua cursor-pointer",
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-3 pointer-events-none"
      )}
    >
      <ArrowUp className="w-[18px] h-[18px] md:w-5 md:h-5" aria-hidden="true" />
    </button>
  );
}
