"use client";

import React, { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  className?: string;
  dark?: boolean;
}

export function CustomSelect({
  id,
  value,
  onChange,
  options,
  placeholder = "Select...",
  className,
  dark = false,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((opt) => opt.value === value);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xs border font-body text-body-md text-left transition-colors duration-150 cursor-pointer focus:outline-none focus:ring-2",
          dark
            ? "bg-deep-navy border-outline-dark text-on-deep-navy focus:ring-accent-aqua/40 focus:border-accent-aqua"
            : "bg-warm-white border-outline text-text-dark focus:ring-ocean-blue/25 focus:border-ocean-blue"
        )}
      >
        <span className={cn("truncate", !selected && "opacity-60")}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          className={cn(
            "w-4 h-4 shrink-0 transition-transform duration-200",
            dark ? "text-text-light-muted" : "text-text-muted",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            data-lenis-prevent
            initial={{ opacity: 0, y: -4, scale: 0.99 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.99 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "absolute left-0 right-0 z-50 max-h-60 overflow-auto rounded-xs border shadow-lg py-1",
              dark
                ? "bg-deep-navy border-outline-dark text-on-deep-navy"
                : "bg-pure-white border-outline text-text-dark"
            )}
          >
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <li key={opt.value} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center justify-between gap-2 px-3 py-2 text-left font-body text-body-md transition-colors cursor-pointer",
                      dark
                        ? isSelected
                          ? "bg-ocean-blue/40 text-accent-aqua font-medium"
                          : "hover:bg-outline-dark/50"
                        : isSelected
                          ? "bg-ice-blue text-deep-navy font-medium"
                          : "hover:bg-warm-white"
                    )}
                  >
                    <span className="truncate">{opt.label}</span>
                    {isSelected && (
                      <Check
                        className={cn(
                          "w-4 h-4 shrink-0",
                          dark ? "text-accent-aqua" : "text-ocean-blue"
                        )}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
