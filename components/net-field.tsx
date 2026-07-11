// Ambient full-viewport rope mesh — the suspended fishing net the whole
// site is "caught" inside. Purely decorative, sits behind every panel.
export function NetField() {
  return (
    <svg
      className="fixed inset-0 -z-10 h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern
          id="netgrid"
          width="88"
          height="88"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="88" stroke="var(--rope-light)" strokeWidth="1.25" opacity="0.55" />
          <line x1="0" y1="0" x2="88" y2="0" stroke="var(--rope-light)" strokeWidth="1.25" opacity="0.55" />
          <circle cx="0" cy="0" r="2.1" fill="var(--rope)" opacity="0.4" />
        </pattern>
        <radialGradient id="netvignette" cx="50%" cy="18%" r="85%">
          <stop offset="0%" stopColor="var(--background)" stopOpacity="0" />
          <stop offset="70%" stopColor="var(--background)" stopOpacity="0" />
          <stop offset="100%" stopColor="var(--sea-deep)" stopOpacity="0.08" />
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#netgrid)" />
      <rect width="100%" height="100%" fill="url(#netvignette)" />
    </svg>
  );
}
