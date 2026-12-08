"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";

import { useCountry } from "@/components/CountryProvider";
import { countries, type CountryCode } from "@/data/countries";

/**
 * Compact, premium country selector for the navigation bar.
 * One button, small dropdown, keyboard accessible, responsive.
 * The selected country controls pricing displayed across the whole site.
 */
export default function CountrySelector({ align = "right" }: { align?: "left" | "right" }) {
  const { country, setCountry } = useCountry();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close on outside click / Escape, and support arrow-key navigation.
  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      const items = Array.from(
        containerRef.current?.querySelectorAll<HTMLButtonElement>("[data-country-option]") ?? []
      );
      if (items.length === 0) return;
      event.preventDefault();
      const currentIndex = items.findIndex((item) => item === document.activeElement);
      const nextIndex =
        event.key === "ArrowDown"
          ? (currentIndex + 1) % items.length
          : (currentIndex - 1 + items.length) % items.length;
      items[nextIndex]?.focus();
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const current = countries.find((item) => item.code === country) ?? countries[0];

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Select your country. Current: ${current.name}`}
        className="flex items-center gap-1.5 rounded-lg border border-line bg-panel px-3 py-2 text-sm font-medium text-ink transition-colors hover:border-brand-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyanx"
      >
        <Globe className="h-4 w-4 text-cyanx" aria-hidden="true" />
        <span className="max-w-[9.5rem] truncate">{current.name}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-muted transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Choose your country"
          className={`absolute top-[calc(100%+6px)] z-50 w-56 overflow-hidden rounded-xl border border-line bg-base shadow-card-lg ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {countries.map((item) => {
            const selected = item.code === country;
            return (
              <li key={item.code} role="none">
                <button
                  type="button"
                  role="option"
                  data-country-option
                  aria-selected={selected}
                  onClick={() => {
                    setCountry(item.code as CountryCode);
                    setOpen(false);
                    buttonRef.current?.focus();
                  }}
                  className={`flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition-colors focus-visible:outline-none focus-visible:bg-panel ${
                    selected ? "font-semibold text-cyanx" : "text-mist hover:bg-panel hover:text-ink"
                  }`}
                >
                  <span aria-hidden="true" className="text-base leading-none">
                    {item.flag}
                  </span>
                  <span className="flex-1">{item.name}</span>
                  {selected && <Check className="h-4 w-4" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
