// A sagging length of net strung between two posts — marks the seam
// between panels the way a real net hangs slack between its anchor points.
export function RopeDivider({ label }: { label?: string }) {
  return (
    <div className="relative mx-auto w-full max-w-6xl px-6" aria-hidden="true">
      <svg viewBox="0 0 1200 90" className="h-16 w-full sway-strand" preserveAspectRatio="none">
        <path
          d="M0,6 Q600,88 1200,6"
          fill="none"
          stroke="var(--rope-dim)"
          strokeWidth="2"
          className="rope-draw"
        />
        <path
          d="M0,20 Q600,102 1200,20"
          fill="none"
          stroke="var(--rope)"
          strokeWidth="1.5"
          opacity="0.6"
          className="rope-draw"
        />
        {[0, 0.16, 0.32, 0.5, 0.68, 0.84, 1].map((t) => {
          const x = t * 1200;
          const y = 6 + Math.sin(t * Math.PI) * 82;
          return <circle key={t} cx={x} cy={y} r="4" fill="var(--net-knot-color)" />;
        })}
      </svg>
      {label ? (
        <span className="text-label absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-background px-3 text-muted-foreground">
          {label}
        </span>
      ) : null}
    </div>
  );
}
