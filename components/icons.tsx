type IconProps = { className?: string };

const base = "stroke-current fill-none";

export function IconBoat({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} strokeWidth="1.6" aria-hidden="true">
      <path className={base} d="M6 28h36l-5 10H11L6 28Z" />
      <path className={base} d="M24 28V8" />
      <path className={base} d="M24 10c6 1 11 5 13 10l-13-4V10Z" />
      <path className={base} d="M24 14c-4 1-8 4-10 8l10-3v-5Z" />
    </svg>
  );
}

export function IconOctopus({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} strokeWidth="1.6" aria-hidden="true">
      <circle className={base} cx="24" cy="18" r="10" />
      <circle cx="20" cy="16" r="1.4" fill="currentColor" />
      <circle cx="28" cy="16" r="1.4" fill="currentColor" />
      <path className={base} d="M14 24c-2 6-6 7-6 12M18 27c-1 6-4 8-3 13M24 28v14M30 27c1 6 4 8 3 13M34 24c2 6 6 7 6 12" />
    </svg>
  );
}

export function IconOlive({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} strokeWidth="1.6" aria-hidden="true">
      <path className={base} d="M6 30c10 4 24 4 36-10" />
      <ellipse className={base} cx="16" cy="26" rx="4" ry="5.5" transform="rotate(-30 16 26)" />
      <ellipse className={base} cx="26" cy="19" rx="4" ry="5.5" transform="rotate(-30 26 19)" />
      <ellipse className={base} cx="36" cy="12" rx="4" ry="5.5" transform="rotate(-30 36 12)" />
    </svg>
  );
}

export function IconWave({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} strokeWidth="1.6" aria-hidden="true">
      <path className={base} d="M4 20c4-4 8-4 12 0s8 4 12 0 8-4 12 0 4 4 4 4" />
      <path className={base} d="M4 30c4-4 8-4 12 0s8 4 12 0 8-4 12 0 4 4 4 4" />
    </svg>
  );
}

export function IconFlame({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} strokeWidth="1.6" aria-hidden="true">
      <path
        className={base}
        d="M24 6c2 6-4 8-4 14a8 8 0 0 0 16 0c0-3-2-5-3-6 0 4-2 5-3 3-1-3 1-5-1-11-2 4-5 4-5-0Z"
      />
    </svg>
  );
}

export function IconHouses({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} strokeWidth="1.6" aria-hidden="true">
      <path className={base} d="M4 36V22l10-8 10 8v14" />
      <path className={base} d="M22 36V16l10-9 10 9v20" />
      <path className={base} d="M4 36h38" />
    </svg>
  );
}

export function IconRopeKnot({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} strokeWidth="1.6" aria-hidden="true">
      <circle className={base} cx="24" cy="24" r="9" />
      <circle className={base} cx="24" cy="24" r="16" />
      <path className={base} d="M24 8v8M24 32v8M8 24h8M32 24h8" />
    </svg>
  );
}

export function IconPizza({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} strokeWidth="1.6" aria-hidden="true">
      <path className={base} d="M6 10 24 42 42 10c-10 6-26 6-36 0Z" />
      <circle cx="22" cy="20" r="1.6" fill="currentColor" />
      <circle cx="28" cy="26" r="1.6" fill="currentColor" />
      <circle cx="19" cy="27" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function IconFish({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} strokeWidth="1.6" aria-hidden="true">
      <path className={base} d="M6 24c8-10 24-10 32 0-8 10-24 10-32 0Z" />
      <path className={base} d="M38 24l6-6v12l-6-6Z" />
      <circle cx="14" cy="22" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function IconAnchor({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} strokeWidth="1.6" aria-hidden="true">
      <circle className={base} cx="24" cy="8" r="3.4" />
      <path className={base} d="M24 12v26M12 24H8M40 24h-4M8 24c0 8 6 14 16 16M40 24c0 8-6 14-16 16" />
    </svg>
  );
}
