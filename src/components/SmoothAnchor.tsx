"use client";

/**
 * Smooth scrolling scoped to a single in-page link.
 *
 * `scroll-behavior: smooth` is deliberately not set on the root — there it also
 * animates route changes and Chrome's scroll-into-view on focus, which reads as
 * the page moving by itself. Doing it per-link keeps the animation exactly where
 * it is wanted.
 */
export function SmoothAnchor({
  href,
  className,
  children,
}: {
  /** Same-page target, e.g. "#properties". */
  href: `#${string}`;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        // Leave modified clicks (new tab, etc.) to the browser.
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
          return;
        }
        const target = document.getElementById(href.slice(1));
        if (!target) return;

        e.preventDefault();
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;

        // block: "start" honours the target's scroll-margin-top, so it clears
        // the fixed header.
        target.scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
          block: "start",
        });

        // Move focus so keyboard and screen-reader users follow the jump;
        // preventScroll stops the browser undoing the animation.
        target.focus({ preventScroll: true });

        history.replaceState(null, "", href);
      }}
    >
      {children}
    </a>
  );
}
