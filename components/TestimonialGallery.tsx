"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

import { testimonialGalleryItems } from "@/data/testimonials";

/**
 * Responsive testimonial screenshot gallery with a full-screen lightbox.
 *
 * - Grid is 1 column on mobile, 2 on medium, 3 on large screens.
 * - Clicking / keyboard-activating any screenshot opens the lightbox, where
 *   it can be enlarged, navigated with arrows (buttons, keyboard, or swipe),
 *   and closed with Escape, the close button, or the backdrop.
 * - Images are served exactly as stored (unoptimized) so the original
 *   screenshot quality is preserved.
 */
export default function TestimonialGallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isOpen = openIndex !== null;
  const count = testimonialGalleryItems.length;

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const goPrev = useCallback(
    () =>
      setOpenIndex((i) =>
        i === null ? null : (i - 1 + count) % count,
      ),
    [count],
  );
  const goNext = useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i + 1) % count)),
    [count],
  );

  // Keyboard, scroll lock, and focus management while the lightbox is open.
  useEffect(() => {
    if (!isOpen) return;

    lastFocusedRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    dialogRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "Tab") {
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
          "button:not([disabled])",
        );
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      lastFocusedRef.current?.focus();
    };
  }, [isOpen, close, goPrev, goNext]);

  const onTouchStart = (event: React.TouchEvent) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: React.TouchEvent) => {
    const start = touchStartXRef.current;
    touchStartXRef.current = null;
    if (start === null) return;
    const end = event.changedTouches[0]?.clientX;
    if (end === undefined) return;
    const delta = end - start;
    if (delta > 48) goPrev();
    else if (delta < -48) goNext();
  };

  return (
    <>
      {/* Gallery masonry */}
      <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
        {testimonialGalleryItems.map((item, index) => (
          <figure
            key={item.src}
            className="group mb-6 break-inside-avoid overflow-hidden rounded-xl border border-guild-rule bg-guild-vellum shadow-editorial transition-colors hover:border-guild-ink/25"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`Enlarge screenshot: ${item.caption}`}
              className="relative block w-full cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-guild-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-guild-ivory"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                priority={index === 0}
                unoptimized
                className="h-auto w-full"
              />
              <span
                className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-guild-rule-dark bg-guild-ink/90 text-guild-ivory opacity-0 transition-opacity duration-150 group-hover:opacity-100 focus-visible:opacity-100 sm:h-8 sm:w-8"
                aria-hidden="true"
              >
                <Maximize2 className="h-4 w-4" />
              </span>
            </button>
            <figcaption className="border-t border-guild-rule px-4 py-3 text-xs leading-5 text-guild-slate">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox */}
      {isOpen && openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged testimonial screenshot"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-guild-ink/95 p-4 backdrop-blur-sm sm:p-6"
          onClick={close}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            ref={dialogRef}
            tabIndex={-1}
            className="relative flex max-h-full w-full max-w-5xl flex-col items-center outline-none"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={close}
              aria-label="Close enlarged screenshot"
              className="absolute -top-1 right-0 z-10 inline-flex h-11 w-11 -translate-y-full items-center justify-center rounded-full border border-guild-rule-dark bg-guild-ivory/10 text-guild-ivory transition-colors hover:bg-guild-ivory/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright sm:right-2 sm:top-2 sm:translate-y-0"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Enlarged screenshot */}
            <div className="flex w-full flex-1 items-center justify-center overflow-hidden rounded-xl border border-guild-rule-dark bg-guild-ink">
              <Image
                src={testimonialGalleryItems[openIndex].src}
                alt={testimonialGalleryItems[openIndex].alt}
                width={testimonialGalleryItems[openIndex].width}
                height={testimonialGalleryItems[openIndex].height}
                unoptimized
                className="h-auto max-h-[72vh] w-auto max-w-full object-contain sm:max-h-[78vh]"
                priority={openIndex === 0}
              />
            </div>

            {/* Caption */}
            <p className="mt-4 max-w-3xl text-center text-sm leading-6 text-guild-ivory/85">
              {testimonialGalleryItems[openIndex].caption}
              <span className="mt-1 block font-mono text-xs text-guild-ivory/60">
                {openIndex + 1} / {count} · screenshot served exactly as
                recorded
              </span>
            </p>

            {/* Prev / next controls */}
            {count > 1 && (
              <div className="mt-4 flex items-center justify-center gap-4 pb-1">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous screenshot"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-guild-rule-dark bg-guild-ivory/10 text-guild-ivory transition-colors hover:bg-guild-ivory/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next screenshot"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-guild-rule-dark bg-guild-ivory/10 text-guild-ivory transition-colors hover:bg-guild-ivory/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-guild-teal-bright"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
