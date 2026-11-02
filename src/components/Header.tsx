"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  DESTINATIONS,
  ESTATES,
  PROPERTIES,
  housesOf,
  propertiesOf,
} from "@/content/properties";
import { t } from "@/content/dictionary";
import { LOCALES, type Locale } from "@/content/site";
import { alternatePath, routes } from "@/lib/routes";

type NavItem = { href: string; label: string; nested?: boolean };
type NavGroup = { heading: string; items: NavItem[] };

/**
 * Properties grouped by destination. The estate is listed with its houses
 * nested under it, so the Marrakech grouping reads at a glance.
 */
function navGroups(locale: Locale): NavGroup[] {
  return DESTINATIONS.map((dest) => {
    const items: NavItem[] = [];
    for (const e of ESTATES.filter((x) => x.destination === dest.key)) {
      items.push({ href: routes.property(locale, e.slug), label: e.title });
      for (const h of housesOf(e.slug)) {
        items.push({ href: routes.property(locale, h.slug), label: h.title, nested: true });
      }
    }
    for (const p of propertiesOf(dest.key).filter((x) => !x.estate)) {
      items.push({ href: routes.property(locale, p.slug), label: p.title });
    }
    return { heading: dest.name[locale], items };
  });
}

export function Header({ locale }: { locale: Locale }) {
  const d = t(locale);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [propsOpen, setPropsOpen] = useState(false);
  const propsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!propsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPropsOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!propsRef.current?.contains(e.target as Node)) setPropsOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [propsOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page behind the mobile panel without moving it.
  //
  // Measure how much width locking ACTUALLY frees, rather than assuming it
  // frees a scrollbar's worth: with scrollbar-gutter: stable the gutter stays
  // reserved and the delta is 0, so compensating would itself narrow the page
  // and shift the content. Only engines that genuinely drop the scrollbar
  // report a positive delta.
  useEffect(() => {
    if (!open) return;
    const body = document.body;
    const prevOverflow = body.style.overflow;
    const prevPadding = body.style.paddingRight;

    const widthBefore = document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    const freed = document.documentElement.clientWidth - widthBefore;
    if (freed > 0) body.style.paddingRight = `${freed}px`;

    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPadding;
    };
  }, [open]);

  const segments = pathname.split("/").filter(Boolean).slice(1);
  const others = LOCALES.filter((l) => l !== locale);
  const groups = navGroups(locale);
  // Home, estate and property pages open on a full-bleed photograph.
  const overlay =
    segments.length === 0 ||
    PROPERTIES.some((p) => p.slug === segments[0]) ||
    ESTATES.some((e) => e.slug === segments[0]);
  const light = overlay && !scrolled && !open;

  const linkBase =
    "text-[0.8125rem] tracking-[0.14em] uppercase transition-colors duration-300";
  const linkTone = light
    ? "text-white/85 hover:text-white"
    : "text-ink-soft hover:text-brass-deep";

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
        light
          ? "bg-transparent border-b border-transparent"
          : "bg-bone/90 backdrop-blur-md border-b border-line",
      ].join(" ")}
    >
      {/* Scrim so the wordmark stays legible over bright photography. */}
      {overlay && (
        <div
          aria-hidden
          className={[
            "pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/45 to-transparent transition-opacity duration-500",
            light ? "opacity-100" : "opacity-0",
          ].join(" ")}
        />
      )}

      <div className="relative mx-auto flex h-16 max-w-[80rem] items-center justify-between gap-6 px-5 sm:h-20 sm:px-8">
        <Link
          href={routes.home(locale)}
          className={[
            "display shrink-0 text-[0.9375rem] tracking-[0.3em] uppercase transition-colors duration-300 sm:text-base",
            light ? "text-white" : "text-ink",
          ].join(" ")}
        >
          Villas Les Étoiles
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {/* Disclosure driven by state, not :hover/:focus-within, so that a
              click or tap toggles it explicitly and aria-expanded is truthful. */}
          <div
            ref={propsRef}
            className="relative"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                setPropsOpen(false);
              }
            }}
          >
            <button
              type="button"
              aria-expanded={propsOpen}
              aria-controls="properties-menu"
              onClick={() => setPropsOpen((v) => !v)}
              className={`${linkBase} ${linkTone} inline-flex items-center gap-1.5`}
            >
              {d.nav.properties}
              <svg
                width="9"
                height="6"
                viewBox="0 0 9 6"
                aria-hidden
                className={`mt-px transition-transform duration-300 ${propsOpen ? "rotate-180" : ""}`}
              >
                <path
                  d="M1 1l3.5 3.5L8 1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
            </button>
            <div
              id="properties-menu"
              className={`absolute left-1/2 top-full ${groups.length > 1 ? "w-[40rem]" : "w-[18rem]"} -translate-x-1/2 pt-4 transition-[opacity,visibility] duration-300 ${
                propsOpen ? "visible opacity-100" : "invisible opacity-0"
              }`}
            >
              <div className={`grid ${groups.length > 1 ? "grid-cols-3" : "grid-cols-1"} gap-8 rounded-sm border border-line bg-bone px-7 py-6 shadow-[0_20px_50px_-24px_rgba(23,21,15,0.4)]`}>
                {groups.map((g) => (
                  <div key={g.heading}>
                    <p className="text-[0.65rem] tracking-[0.2em] uppercase text-brass-deep">
                      {g.heading}
                    </p>
                    <ul className="mt-3 space-y-0.5">
                      {g.items.map((it) => (
                        <li key={it.href}>
                          <Link
                            href={it.href}
                            onClick={() => setPropsOpen(false)}
                            className={[
                              "block py-1.5 transition-colors hover:text-brass-deep",
                              it.nested
                                ? "border-l border-line pl-3 text-[0.875rem] text-ink-soft"
                                : "display text-lg text-ink",
                            ].join(" ")}
                          >
                            {it.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Link href={routes.reviews(locale)} className={`${linkBase} ${linkTone}`}>
            {d.nav.reviews}
          </Link>
          <Link href={routes.contact(locale)} className={`${linkBase} ${linkTone}`}>
            {d.nav.contact}
          </Link>

          <div className="flex items-center gap-3" aria-label={d.nav.language} role="group">
            {others.map((l) => (
              <Link
                key={l}
                href={alternatePath(locale, l, segments)}
                hrefLang={l}
                lang={l}
                aria-label={d.langName[l]}
                className={[
                  "text-[0.75rem] tracking-[0.18em] uppercase transition-colors duration-300",
                  light ? "text-white/70 hover:text-white" : "text-muted hover:text-ink",
                ].join(" ")}
              >
                {l.toUpperCase()}
              </Link>
            ))}
          </div>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className={[
            "-mr-2 inline-flex h-11 w-11 items-center justify-center md:hidden",
            light ? "text-white" : "text-ink",
          ].join(" ")}
        >
          <span className="sr-only">{open ? d.nav.close : d.nav.menu}</span>
          <svg width="22" height="14" viewBox="0 0 22 14" aria-hidden>
            <path
              d={open ? "M2 2l18 10M2 12L20 2" : "M0 1h22M0 7h22M0 13h22"}
              stroke="currentColor"
              strokeWidth="1.3"
              fill="none"
            />
          </svg>
        </button>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-line bg-bone md:hidden"
      >
        <nav className="mx-auto max-w-[80rem] px-5 py-6">
          <ul className="space-y-1">
            {groups.map((g) => (
              <li key={g.heading} className="border-b border-line/70 pb-3 pt-4">
                <p className="text-[0.65rem] tracking-[0.2em] uppercase text-brass-deep">
                  {g.heading}
                </p>
                <ul className="mt-1">
                  {g.items.map((it) => (
                    <li key={it.href}>
                      <Link
                        onClick={() => setOpen(false)}
                        href={it.href}
                        className={[
                          "block py-2",
                          it.nested
                            ? "ml-1 border-l border-line pl-4 text-[0.9375rem] text-ink-soft"
                            : "display text-xl text-ink",
                        ].join(" ")}
                      >
                        {it.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
            <li>
              <Link
                onClick={() => setOpen(false)}
                href={routes.reviews(locale)}
                className="block border-b border-line/70 py-3.5 text-sm tracking-[0.16em] uppercase text-ink-soft"
              >
                {d.nav.reviews}
              </Link>
            </li>
            <li>
              <Link
                onClick={() => setOpen(false)}
                href={routes.contact(locale)}
                className="block border-b border-line/70 py-3.5 text-sm tracking-[0.16em] uppercase text-ink-soft"
              >
                {d.nav.contact}
              </Link>
            </li>
            <li className="flex gap-6 pt-3.5">
              {others.map((l) => (
                <Link
                  key={l}
                  onClick={() => setOpen(false)}
                  href={alternatePath(locale, l, segments)}
                  hrefLang={l}
                  lang={l}
                  className="block py-2 text-sm tracking-[0.16em] uppercase text-muted"
                >
                  {d.langName[l]}
                </Link>
              ))}
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
