import { ZODIAC_AR } from "@/lib/sky-data";

const C = 100;

// Coordinates are rounded to 0.01 of the viewBox: cos/sin differ by one unit
// in the last place between engines, and this SVG is rendered on the server
// and then hydrated on the client.
function polar(radius: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return {
    x: Number((C + radius * Math.cos(rad)).toFixed(2)),
    y: Number((C + radius * Math.sin(rad)).toFixed(2)),
  };
}

const TICKS = Array.from({ length: 72 }, (_, i) => i * 5);
const ZODIAC = ZODIAC_AR.map((name, i) => ({ name, deg: i * 30 }));
const POINTERS = [
  { deg: 12, r: 74 },
  { deg: 58, r: 66 },
  { deg: 104, r: 78 },
  { deg: 148, r: 60 },
  { deg: 196, r: 72 },
  { deg: 238, r: 64 },
  { deg: 286, r: 76 },
  { deg: 330, r: 68 },
];

/**
 * A brass astrolabe, drawn in code: mater, degree scale, rotating zodiac
 * band, rete with star pointers, and the alidade across the back.
 */
export function Astrolabe({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="إسطرلاب نحاسي">
      <defs>
        <radialGradient id="astrolabe-brass" cx="38%" cy="32%" r="72%">
          <stop offset="0%" stopColor="var(--gold)" stopOpacity="0.28" />
          <stop offset="60%" stopColor="var(--gold)" stopOpacity="0.07" />
          <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={C} cy={C} r="96" fill="url(#astrolabe-brass)" />
      <circle cx={C} cy={C} r="92" fill="none" stroke="var(--gold)" strokeOpacity="0.5" strokeWidth="1.1" />
      <circle cx={C} cy={C} r="86" fill="none" stroke="var(--gold)" strokeOpacity="0.28" strokeWidth="0.6" />
      <circle cx={C} cy={C} r="58" fill="none" stroke="var(--gold)" strokeOpacity="0.32" strokeWidth="0.6" />
      <circle cx={C} cy={C} r="34" fill="none" stroke="var(--gold)" strokeOpacity="0.22" strokeWidth="0.5" />

      <g stroke="var(--gold)" strokeLinecap="round">
        {TICKS.map((deg) => {
          const major = deg % 30 === 0;
          const outer = polar(92, deg);
          const inner = polar(major ? 82 : 88, deg);
          return (
            <line
              key={deg}
              x1={inner.x}
              y1={inner.y}
              x2={outer.x}
              y2={outer.y}
              strokeOpacity={major ? 0.75 : 0.32}
              strokeWidth={major ? 0.9 : 0.5}
            />
          );
        })}
      </g>

      <g className="anim-spin-slow" style={{ transformOrigin: "100px 100px" }}>
        <circle
          cx={C}
          cy={C}
          r="72"
          fill="none"
          stroke="var(--gold)"
          strokeOpacity="0.2"
          strokeWidth="0.5"
          strokeDasharray="2 4"
        />
        {ZODIAC.map(({ name, deg }) => {
          const p = polar(72, deg);
          return (
            <text
              key={name}
              x={p.x}
              y={p.y}
              fill="var(--gold)"
              fillOpacity="0.72"
              fontSize="6.4"
              fontFamily="var(--font-display)"
              textAnchor="middle"
              dominantBaseline="middle"
            >
              {name}
            </text>
          );
        })}
      </g>

      <g className="anim-spin-reverse" style={{ transformOrigin: "100px 100px" }}>
        <circle
          cx={C}
          cy={C - 18}
          r="46"
          fill="none"
          stroke="var(--gold)"
          strokeOpacity="0.45"
          strokeWidth="0.8"
        />
        {POINTERS.map(({ deg, r }) => {
          const tip = polar(r, deg);
          const base = polar(20, deg);
          return (
            <g key={deg}>
              <line
                x1={base.x}
                y1={base.y}
                x2={tip.x}
                y2={tip.y}
                stroke="var(--gold)"
                strokeOpacity="0.34"
                strokeWidth="0.6"
              />
              <circle cx={tip.x} cy={tip.y} r="1.9" fill="var(--gold)" fillOpacity="0.9" />
            </g>
          );
        })}
      </g>

      <g className="anim-spin-fast" style={{ transformOrigin: "100px 100px" }}>
        <line
          x1={polar(84, 24).x}
          y1={polar(84, 24).y}
          x2={polar(84, 204).x}
          y2={polar(84, 204).y}
          stroke="var(--gold)"
          strokeOpacity="0.5"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx={polar(84, 24).x} cy={polar(84, 24).y} r="2.6" fill="var(--gold)" fillOpacity="0.65" />
        <circle cx={polar(84, 204).x} cy={polar(84, 204).y} r="2.6" fill="var(--gold)" fillOpacity="0.65" />
      </g>

      <circle cx={C} cy={C} r="4.6" fill="var(--gold)" fillOpacity="0.85" />
      <circle cx={C} cy={C} r="9" fill="none" stroke="var(--gold)" strokeOpacity="0.4" strokeWidth="0.6" />
    </svg>
  );
}
