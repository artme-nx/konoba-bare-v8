"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#otok", label: "Otok" },
  { href: "#jelovnik", label: "Jelovnik" },
  { href: "#galerija", label: "Galerija" },
  { href: "#kontakt", label: "Kontakt" },
];

// The header IS the top edge of the net: a taut line with knots at each
// anchor point. The mobile nav panel is rendered as a DOM sibling of
// <header>, never nested inside it — nesting it inside the blurred header
// would clip a fixed-position child to the header's own backdrop-filter
// containing block on mobile.
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-background/92 backdrop-blur-md py-3 shadow-[0_1px_0_var(--surface-line)]" : "py-5"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
          <a
            href="#"
            className="net-diamond flex h-14 w-14 items-center justify-center border-2 border-rope bg-card font-display text-sm italic text-foreground"
            aria-label="Konoba Bare — početna"
          >
            KB
          </a>

          <nav className="relative hidden items-center gap-8 md:flex" aria-label="Glavna navigacija">
            <svg
              className="pointer-events-none absolute inset-x-0 -bottom-3 h-4 w-full"
              viewBox="0 0 400 16"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line x1="0" y1="4" x2="400" y2="4" stroke="var(--rope)" strokeWidth="1.5" opacity="0.7" />
            </svg>
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rope-underline text-label pb-1 text-foreground/80 hover:text-sea-deep"
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:+38522448094"
              className="text-label rounded-full bg-terracotta px-5 py-2.5 text-card transition-colors hover:bg-terracotta/90"
            >
              +385 22 448 094
            </a>
          </nav>

          <button
            aria-label={open ? "Zatvori izbornik" : "Otvori izbornik"}
            aria-expanded={open}
            className="z-50 flex h-11 w-11 items-center justify-center border-2 border-rope bg-card text-foreground md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="text-lg">{open ? "✕" : "≡"}</span>
          </button>
        </div>
      </header>

      <nav
        aria-label="Mobilna navigacija"
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-10 bg-background transition-transform duration-500 ease-[var(--ease-swell)] md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="font-display text-2xl italic text-foreground"
          >
            {l.label}
          </a>
        ))}
        <a
          href="tel:+38522448094"
          onClick={() => setOpen(false)}
          className="text-label rounded-full bg-terracotta px-7 py-3 text-card"
        >
          Nazovi: +385 22 448 094
        </a>
      </nav>
    </>
  );
}
