"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Photo } from "@/lib/photos";
import { t } from "@/content/dictionary";
import type { Locale } from "@/content/site";

const noop = () => () => {};

type Props = {
  photos: Photo[];
  locale: Locale;
  /** Used to build the alt text: "Perle des Sables, Marrakech — 4". */
  subject: string;
  /** Optional caption per photo (e.g. the bedroom it shows). */
  captions?: string[];
  /** Grid columns from lg up. */
  columns?: 3 | 4;
  /** Thumbnails shown before "show all"; the lightbox always browses every photo. */
  preview?: number;
  showAllLabel?: string;
};

export function Gallery({
  photos,
  locale,
  subject,
  captions,
  columns = 3,
  preview,
  showAllLabel,
}: Props) {
  const d = t(locale);
  const [index, setIndex] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const visible = preview && !expanded ? photos.slice(0, preview) : photos;
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  // iPhone Safari has no element fullscreen; the dialog already fills the screen there.
  const canFullscreen = useSyncExternalStore(
    noop,
    () => Boolean(document.fullscreenEnabled),
    () => false,
  );
  const touchX = useRef<number | null>(null);

  const open = index !== null;

  // Kept in a ref so `dismiss` can restore focus without being re-created on
  // every navigation (the keydown listener closes over it).
  const indexRef = useRef<number | null>(null);
  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  /** Close and return focus to the thumbnail that opened the lightbox. */
  const dismiss = useCallback(() => {
    const i = indexRef.current;
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    setIndex(null);
    if (i !== null) {
      requestAnimationFrame(() => triggers.current[i]?.focus());
    }
  }, []);
  const step = useCallback(
    (delta: number) =>
      setIndex((i) => (i === null ? i : (i + delta + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab") {
        // Keep focus inside the dialog: cycle through its own buttons.
        const buttons = Array.from(
          dialogRef.current?.querySelectorAll("button") ?? [],
        );
        if (!buttons.length) return;
        e.preventDefault();
        const at = buttons.indexOf(document.activeElement as HTMLButtonElement);
        const next = (at + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length;
        buttons[next].focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, dismiss, step]);

  const openAt = (i: number) => setIndex(i);

  const current = index === null ? null : photos[index];
  const alt = (i: number) =>
    `${subject} — ${captions?.[i] ? `${captions[i]} — ` : ""}${i + 1}`;
  // Neighbours are fetched ahead so swiping never waits on the network.
  const neighbours =
    index === null || photos.length < 2
      ? []
      : [...new Set([(index + 1) % photos.length, (index - 1 + photos.length) % photos.length])];

  return (
    <>
      <div
        className={`grid grid-cols-2 gap-3 sm:gap-4 ${columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
      >
        {visible.map((p, i) => (
          <figure key={`${p.src}-${i}`} className="m-0">
          <button
            type="button"
            ref={(el) => {
              triggers.current[i] = el;
            }}
            onClick={() => openAt(i)}
            aria-label={`${d.lightbox.open} — ${d.lightbox.counter(i + 1, photos.length)}`}
            className="group relative block aspect-[3/2] w-full cursor-zoom-in overflow-hidden bg-bone-deep"
          >
            <Image
              src={p.src}
              alt={alt(i)}
              width={p.width}
              height={p.height}
              placeholder="blur"
              blurDataURL={p.blur}
              sizes={
                columns === 4
                  ? "(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 47vw"
                  : "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 47vw"
              }
              className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.04]"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/10"
            />
          </button>
          {captions?.[i] && (
            <figcaption className="mt-2.5 text-[0.8125rem] text-ink-soft">
              {captions[i]}
            </figcaption>
          )}
          </figure>
        ))}
      </div>

      {visible.length < photos.length && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="mt-8 inline-flex items-center border border-line px-8 py-4 text-[0.8125rem] tracking-[0.16em] uppercase transition-colors hover:border-brass hover:text-brass-deep"
        >
          {showAllLabel ?? `+ ${photos.length - visible.length}`}
        </button>
      )}

      {open && current && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={d.property.gallery}
          className="fixed inset-0 z-[70] flex flex-col bg-night"
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex items-center justify-between px-4 py-4 sm:px-6">
            <p className="text-xs tracking-[0.18em] uppercase text-bone/50">
              {d.lightbox.counter(index + 1, photos.length)}
              {captions?.[index] && (
                <span className="ml-3 normal-case tracking-normal text-bone/75">
                  {captions[index]}
                </span>
              )}
            </p>
            <div className="flex items-center gap-1">
            {canFullscreen && (
              <button
                type="button"
                onClick={() => {
                  if (document.fullscreenElement) void document.exitFullscreen();
                  else void dialogRef.current?.requestFullscreen().catch(() => {});
                }}
                className="inline-flex h-11 w-11 items-center justify-center text-bone/70 transition-colors hover:text-bone"
              >
                <span className="sr-only">{d.lightbox.fullscreen}</span>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
                  <path
                    d="M1 6V1h5M12 1h5v5M17 12v5h-5M6 17H1v-5"
                    stroke="currentColor"
                    strokeWidth="1.3"
                  />
                </svg>
              </button>
            )}
            <button
              ref={closeRef}
              type="button"
              onClick={dismiss}
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-bone/70 transition-colors hover:text-bone"
            >
              <span className="sr-only">{d.lightbox.close}</span>
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
                <path
                  d="M2 2l16 16M2 18L18 2"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
              </svg>
            </button>
            </div>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-2 pb-4 sm:px-16"
            onClick={(e) => {
              if (e.target === e.currentTarget) dismiss();
            }}
          >
            <Image
              key={current.src}
              src={current.src}
              alt={alt(index)}
              width={current.width}
              height={current.height}
              placeholder="blur"
              blurDataURL={current.blur}
              sizes="100vw"
              priority
              className="max-h-full w-auto max-w-full object-contain"
            />
            {neighbours.map((n) => (
              <Image
                key={photos[n].src}
                src={photos[n].src}
                alt=""
                aria-hidden
                width={photos[n].width}
                height={photos[n].height}
                sizes="100vw"
                loading="eager"
                className="pointer-events-none absolute h-px w-px opacity-0"
              />
            ))}
          </div>

          {/* From sm up this bar stretches across the whole dialog to park the
              arrows at the edges, so it must not swallow clicks meant for the
              close button or the backdrop behind it. */}
          <div className="pointer-events-none flex items-center justify-center gap-3 pb-6 sm:absolute sm:inset-y-0 sm:left-0 sm:right-0 sm:justify-between sm:px-3 sm:pb-0">
            <button
              type="button"
              onClick={() => step(-1)}
              className="pointer-events-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-bone/20 text-bone/70 transition-colors hover:border-bone/50 hover:text-bone sm:self-center"
            >
              <span className="sr-only">{d.lightbox.prev}</span>
              <svg width="9" height="16" viewBox="0 0 9 16" fill="none" aria-hidden>
                <path d="M8 1 1 8l7 7" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="pointer-events-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-bone/20 text-bone/70 transition-colors hover:border-bone/50 hover:text-bone sm:self-center"
            >
              <span className="sr-only">{d.lightbox.next}</span>
              <svg width="9" height="16" viewBox="0 0 9 16" fill="none" aria-hidden>
                <path d="m1 1 7 7-7 7" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
