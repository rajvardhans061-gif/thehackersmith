"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";

import { useCountry } from "@/components/CountryProvider";
import { countries, type CountryCode } from "@/data/countries";

/**
 * Country selector for the navigation shell (Editorial Guild & Craft).
 * Keyboard accessible (ArrowUp/ArrowDown/Escape), single-line, responsive.
 * Controls pricing and WhatsApp currency messaging sitewide.
 */
export default function CountrySelector({
  align = "right",
  fullWidth = false,
}: {
  align?: "left" | "right";
  fullWidth?: boolean;
}) {
  const { country, setCountry } = useCountry();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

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
    <div ref={containerRef} className={`relative ${fullWidth ? "w-full" : ""}`}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Select your country. Current: ${current.name}`}
        className={`flex min-h-[40px] items-center justify-between gap-2 whitespace-nowrap rounded-lg border border-guild-rule bg-guild-vellum px-3 py-2 text-xs font-semibold text-guild-ink transition-colors duration-150 hover:border-guild-ink/30 hover:bg-guild-sand/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-guild-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-guild-ivory sm:text-[13px] ${
          fullWidth ? "min-h-[44px] w-full" : "shrink-0"
        }`}
      >
        <span className="flex items-center gap-2 truncate">
          <Globe className="h-3.5 w-3.5 shrink-0 text-guild-teal" aria-hidden="true" />
          <span className="truncate">{current.name}</span>
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-guild-muted transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Choose your country"
          className={`absolute top-[calc(100%+8px)] z-50 w-56 overflow-hidden rounded-xl border border-guild-rule bg-guild-vellum py-1 shadow-editorial-lg ${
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
                  className={`flex min-h-[44px] w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors focus-visible:bg-guild-sand/70 focus-visible:outline-none ${
                    selected
                      ? "bg-guild-cobalt-soft/45 font-semibold text-guild-cobalt"
                      : "text-guild-slate hover:bg-guild-sand/50 hover:text-guild-ink"
                  }`}
                >
                  <span aria-hidden="true" className="text-base leading-none">
                    {item.flag}
                  </span>
                  <span className="flex-1 whitespace-nowrap">{item.name}</span>
                  {selected && <Check className="h-4 w-4 shrink-0 text-guild-cobalt" aria-hidden="true" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
