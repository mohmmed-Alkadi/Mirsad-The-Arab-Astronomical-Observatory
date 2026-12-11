import { useId } from "react";

/**
 * The moon at a given point on the phase wheel, drawn as two arcs:
 * a lit semicircle closed by the terminator ellipse.
 *
 * phase: 0 = new, 0.25 = first quarter, 0.5 = full, 0.75 = last quarter.
 */
export function MoonDisc({
  phase,
  size = 240,
  className,
}: {
  phase: number;
  size?: number;
  className?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const r = 46;
  const cx = 50;
  const cy = 50;

  const angle = phase * 2 * Math.PI;
  const rx = Math.abs(Math.cos(angle)) * r;
  // Waxing moon is lit on its right limb; waning mirrors it.
  const waning = phase > 0.5;
  // Before first quarter and after last quarter the terminator bulges toward
  // the lit limb (a crescent); otherwise it bulges away (a gibbous). Decided
  // on the phase itself, never on the sign of cos() near zero.
  const sweep = phase < 0.25 || phase > 0.75 ? 0 : 1;

  const litPath = `M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r} A ${rx.toFixed(3)} ${r} 0 0 ${sweep} ${cx} ${cy - r}`;
  const clipId = `moon-lit-${uid}`;
  const faceId = `moon-face-${uid}`;
  const glowId = `moon-glow-${uid}`;

  const craters = [
    { x: 38, y: 38, r: 7 },
    { x: 58, y: 44, r: 4.4 },
    { x: 46, y: 60, r: 5.6 },
    { x: 62, y: 62, r: 3 },
    { x: 34, y: 54, r: 3.4 },
    { x: 52, y: 28, r: 2.6 },
    { x: 66, y: 33, r: 2.2 },
  ];

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label={`القمر في طور ${Math.round(phase * 100)}%`}
    >
      <defs>
        <radialGradient id={faceId} cx="38%" cy="34%" r="78%">
          <stop offset="0%" stopColor="#fdf7e8" />
          <stop offset="55%" stopColor="#f0e4c8" />
          <stop offset="100%" stopColor="#cbb992" />
        </radialGradient>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="55%" stopColor="var(--gold)" stopOpacity="0.16" />
          <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
        </radialGradient>
        <clipPath id={clipId}>
          <path d={litPath} transform={waning ? "translate(100,0) scale(-1,1)" : undefined} />
        </clipPath>
      </defs>

      <circle cx={cx} cy={cy} r="49" fill={`url(#${glowId})`} />
      <circle cx={cx} cy={cy} r={r} fill="oklch(0.26 0.04 265)" />
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="var(--gold)"
        strokeOpacity="0.55"
        strokeWidth="0.5"
      />

      <g clipPath={`url(#${clipId})`}>
        <path
          d={litPath}
          transform={waning ? "translate(100,0) scale(-1,1)" : undefined}
          fill={`url(#${faceId})`}
        />
        {craters.map((c) => (
          <g key={`${c.x}-${c.y}`}>
            <circle cx={c.x} cy={c.y} r={c.r} fill="#b9a883" fillOpacity="0.45" />
            <circle
              cx={c.x - c.r * 0.22}
              cy={c.y - c.r * 0.22}
              r={c.r * 0.78}
              fill="#e8dcbe"
              fillOpacity="0.35"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
