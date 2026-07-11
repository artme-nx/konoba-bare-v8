export function SiteFooter() {
  return (
    <footer className="relative mt-10 border-t border-rope-light bg-sea-deep px-6 py-14 text-white/80">
      <svg className="pointer-events-none absolute inset-x-0 top-0 h-3 w-full" viewBox="0 0 1200 12" preserveAspectRatio="none" aria-hidden="true">
        <line x1="0" y1="1" x2="1200" y2="1" stroke="var(--rope-light)" strokeWidth="1.5" opacity="0.5" />
      </svg>
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="font-display text-2xl italic text-card">Konoba Bare</p>
          <p className="mt-2 max-w-sm text-sm text-white/70">
            Trg 2, Prvić Šepurine · otok Prvić, Šibensko-kninska županija
          </p>
        </div>
        <div className="flex flex-col gap-1 text-sm text-white/70 md:text-right">
          <a href="tel:+38522448094" className="rope-underline hover:text-white">
            +385 22 448 094
          </a>
          <span>Pon–Sub 07–23h · Ned 08–23h</span>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 pt-6 text-xs text-white/40">
        © {new Date().getFullYear()} Konoba Bare, Prvić Šepurine. Sva prava pridržana.
      </div>
    </footer>
  );
}
