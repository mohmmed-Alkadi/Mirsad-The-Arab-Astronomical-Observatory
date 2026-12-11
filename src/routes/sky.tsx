import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { Reveal } from "@/components/Reveal";
import { Starfield } from "@/components/Starfield";
import { SectionHeading } from "@/components/site-chrome";
import { mulberry32 } from "@/lib/rng";
import { CONSTELLATIONS, SKY_FIELD, type Constellation } from "@/lib/sky-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/sky")({
  head: () => ({
    meta: [
      { title: "خريطةُ السماء — مِرصاد" },
      {
        name: "description",
        content:
          "خريطةُ سماءٍ تفاعليّةٌ لثماني صورٍ من صورِ الليل: الجبّار، والعَقرَب، والدَّبُّ الأَكبَر، وذاتُ الكُرسِيّ وغيرها، بأسمائها العربيّة وحكايتها.",
      },
      { property: "og:title", content: "خريطةُ السماء — مِرصاد" },
      {
        property: "og:description",
        content: "ثمانيةُ كوكباتٍ تُضيء تحت يدك، وتقرأُ حكايتها العربيّة عند الضغط عليها.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SkyMap,
});

// Built with plain multiplication only: Math.pow/pow() is not bit-identical
// across JS engines, and this array is rendered on both server and client.
const FIELD_STARS = (() => {
  const rand = mulberry32(0x5145d);
  return Array.from({ length: 260 }, () => {
    const u = rand();
    const v = rand();
    const w = rand();
    const f = rand();
    const w2 = w * w;
    return {
      x: u * SKY_FIELD.width,
      y: v * SKY_FIELD.height,
      r: 0.05 + w2 * w2 * w * 0.5,
      o: 0.1 + f * 0.5,
    };
  });
})();

function starRadius(mag: number) {
  return Math.max(0.22, 1.18 - mag * 0.2);
}

function boundsOf(c: Constellation) {
  const xs = c.stars.map((s) => s.x);
  const ys = c.stars.map((s) => s.y);
  const pad = 4;
  const minX = Math.min(...xs) - pad;
  const minY = Math.min(...ys) - pad;
  return {
    x: minX,
    y: minY,
    w: Math.max(...xs) + pad - minX,
    h: Math.max(...ys) + pad - minY,
    cx: xs.reduce((a, b) => a + b, 0) / xs.length,
    top: Math.min(...ys),
  };
}

function Toggle({
  on,
  onChange,
  children,
}: {
  on: boolean;
  onChange: (next: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => onChange(!on)}
      className={cn(
        "rounded-full border px-4 py-1.5 text-xs transition-colors",
        on
          ? "border-gold/60 bg-gold/10 text-gold"
          : "border-border text-muted-foreground hover:border-border hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

function SkyMap() {
  const [selected, setSelected] = useState<string | null>("orion");
  const [hovered, setHovered] = useState<string | null>(null);
  const [showLines, setShowLines] = useState(true);
  const [showNames, setShowNames] = useState(true);
  const [showFaint, setShowFaint] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [selectedStar, setSelectedStar] = useState<{ constellationId: string; index: number } | null>(null);

  const viewWidth = SKY_FIELD.width / zoom;
  const viewHeight = SKY_FIELD.height / zoom;
  const viewX = Math.max(0, Math.min(SKY_FIELD.width - viewWidth, (SKY_FIELD.width - viewWidth) / 2 + pan.x));
  const viewY = Math.max(0, Math.min(SKY_FIELD.height - viewHeight, (SKY_FIELD.height - viewHeight) / 2 + pan.y));
  const activeId = hovered ?? selected;
  const active = CONSTELLATIONS.find((c) => c.id === activeId) ?? null;
  const activeStar = active && selectedStar?.constellationId === active.id ? active.stars[selectedStar.index] : null;

  return (
    <div className="mx-auto max-w-6xl px-5 pt-14">
      <Reveal>
        <SectionHeading
          eyebrow="البابُ الأوّل"
          title="خريطةُ السماء"
          lede="ثمانيةُ صورٍ من صورِ الليل كما رآها العربُ في سماءِ الجزيرة. مرّر فوق أيِّ صورةٍ لتُضيء، واضغطْ عليها لتبقى مُختارةً وتقرأَ حكايتها. حجمُ النقطةِ يُمثّلُ لمعانَ النجم: كلّما كَبُرَت كان أنصَع."
        />
      </Reveal>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Toggle on={showLines} onChange={setShowLines}>
          صِلَاتُ الصور
        </Toggle>
        <Toggle on={showNames} onChange={setShowNames}>
          الأسماء
        </Toggle>
        <Toggle on={showFaint} onChange={setShowFaint}>
          النجومُ الخافتة
        </Toggle>
        <div className="flex items-center gap-3 rounded-full border border-border/80 bg-card/60 px-4 py-1.5">
          <label htmlFor="sky-zoom" className="text-[0.68rem] text-muted-foreground">التكبير</label>
          <input id="sky-zoom" type="range" min="1" max="2.5" step="0.25" value={zoom} onChange={(event) => { setZoom(Number(event.target.value)); setPan({ x: 0, y: 0 }); }} className="w-24 accent-[var(--gold)]" />
          <span className="tabular text-xs text-gold">{zoom.toFixed(2)}×</span>
          <button type="button" onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }} className="text-[0.68rem] text-muted-foreground hover:text-gold">إعادة</button>
        </div>
        <div className="mr-auto flex items-center gap-2 rounded-full border border-border/80 bg-card/60 px-4 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          <span className="text-[0.68rem] text-muted-foreground">المٌختارة</span>
          <span className="text-[0.78rem] text-gold">{active ? active.ar : "لا شيء بعد"}</span>
        </div>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.65fr_1fr]">
        <div className="grain relative overflow-hidden rounded-2xl border border-border/80 bg-night-deep">
          <Starfield className="absolute inset-0 h-full w-full opacity-80" density={0.75} meteors={false} />
          <div className="veil-vignette absolute inset-0" />

          <svg
            viewBox={`${viewX} ${viewY} ${viewWidth} ${viewHeight}`}
            className="relative block h-auto w-full"
            role="group"
            aria-label="خريطة السماء التفاعليّة"
          >
            {FIELD_STARS.map((s, i) => (
              <circle
                key={i}
                cx={s.x}
                cy={s.y}
                r={s.r}
                fill="var(--parchment)"
                fillOpacity={s.o}
              />
            ))}

            <rect
              x="0"
              y={SKY_FIELD.height - 9}
              width={SKY_FIELD.width}
              height="9"
              fill="var(--gold)"
              fillOpacity="0.05"
            />

            {CONSTELLATIONS.map((c) => {
              const b = boundsOf(c);
              const isActive = active?.id === c.id;
              return (
                <g
                  key={c.id}
                  role="group"
                  aria-label={`صورة ${c.ar}`}
                  className="cursor-pointer"
                  onMouseEnter={() => setHovered(c.id)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => setSelected((s) => (s === c.id ? null : c.id))}
                >
                  <rect x={b.x} y={b.y} width={b.w} height={b.h} fill="transparent" />

                  {showLines
                    ? c.lines.map(([from, to], i) => {
                        const a = c.stars[from];
                        const b2 = c.stars[to];
                        if (!a || !b2) return null;
                        return (
                          <line
                            key={i}
                            x1={a.x}
                            y1={a.y}
                            x2={b2.x}
                            y2={b2.y}
                            stroke="var(--gold)"
                            strokeOpacity={isActive ? 0.75 : 0.22}
                            strokeWidth={isActive ? 0.36 : 0.22}
                            strokeLinecap="round"
                          />
                        );
                      })
                    : null}

                  {c.stars.map((s, i) => {
                    if (!showFaint && s.mag > 3.2) return null;
                    const r = starRadius(s.mag);
                    const tint = s.tint ?? "var(--parchment)";
                    return (
                      <g key={i}>
                        <g
                          role="button"
                          tabIndex={0}
                          aria-label={s.name ? `النجم ${s.name}` : `نجم في ${c.ar}، القدر الظاهري ${s.mag}`}
                          className="cursor-pointer outline-none"
                          onClick={(event) => { event.stopPropagation(); setSelected(c.id); setSelectedStar({ constellationId: c.id, index: i }); }}
                          onKeyDown={(event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              event.stopPropagation();
                              setSelected(c.id);
                              setSelectedStar({ constellationId: c.id, index: i });
                            }
                          }}
                        >
                          <circle cx={s.x} cy={s.y} r={Math.max(1.5, r * 3.4)} fill="transparent" />
                          <circle cx={s.x} cy={s.y} r={r * 3.4} fill={tint} fillOpacity={selectedStar?.constellationId === c.id && selectedStar.index === i ? 0.5 : isActive ? 0.18 : 0.07} />
                          <circle cx={s.x} cy={s.y} r={r} fill={tint} stroke={selectedStar?.constellationId === c.id && selectedStar.index === i ? "var(--gold)" : "none"} strokeWidth="0.45" />
                        </g>
                      </g>
                    );
                  })}

                  {showNames ? (
                    <text
                      x={b.cx}
                      y={Math.max(3.4, b.top - 2.4)}
                      textAnchor="middle"
                      fontFamily="var(--font-display)"
                      fontSize={isActive ? "3.1" : "2.4"}
                      fill="var(--gold)"
                      fillOpacity={isActive ? 0.95 : 0.45}
                    >
                      {c.ar}
                    </text>
                  ) : null}
                </g>
              );
            })}
          </svg>
        </div>

        <aside className="grain relative overflow-hidden rounded-2xl border border-border/80 bg-card/60 p-7">
          {active ? (
            <>
              <p className="ornament text-[0.62rem]">{active.latin}</p>
              <h2 className="mt-4 font-display text-3xl leading-snug text-gold text-glow">
                {active.ar}
              </h2>
              <div className="hairline mt-6 h-px w-full" />
              <p className="mt-6 text-[0.92rem] leading-9 text-muted-foreground">{active.story}</p>
              {activeStar ? (
                <div className="mt-5 rounded-lg border border-gold/30 bg-gold/5 p-4">
                  <p className="text-[0.68rem] text-gold-dim">النجم المحدّد</p>
                  <p className="mt-2 font-display text-lg text-gold">{activeStar.name ?? "نجم بلا اسم عربي مسجّل في بيانات الخريطة"}</p>
                  <p className="mt-1 text-xs text-muted-foreground">القدر الظاهري التقريبي في بيانات الرسم: {activeStar.mag}</p>
                </div>
              ) : null}

              <dl className="mt-8 grid grid-cols-2 gap-5 border-t border-border/70 pt-6">
                <div>
                  <dt className="text-[0.68rem] text-muted-foreground">أنصعُ نجمٍ فيها</dt>
                  <dd className="mt-1.5 text-sm text-foreground">{active.brightest}</dd>
                </div>
                <div>
                  <dt className="text-[0.68rem] text-muted-foreground">أفضلُ فصلٍ لرؤيتها</dt>
                  <dd className="mt-1.5 text-sm text-foreground">{active.season}</dd>
                </div>
                <div>
                  <dt className="text-[0.68rem] text-muted-foreground">عددُ نجومها في الخريطة</dt>
                  <dd className="tabular mt-1.5 text-sm text-foreground">
                    {active.stars.length} نجوم
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.68rem] text-muted-foreground">أسماءُ نجومِها العربيّة</dt>
                  <dd className="tabular mt-1.5 text-sm text-foreground">
                    {active.stars.filter((s) => s.name).length} أسماء
                  </dd>
                </div>
              </dl>
            </>
          ) : (
            <>
              <p className="ornament text-[0.62rem]">لوحةُ القراءة</p>
              <h2 className="mt-4 font-display text-2xl text-foreground">اخترْ صورةً من الخريطة</h2>
              <p className="mt-4 text-[0.9rem] leading-8 text-muted-foreground">
                اضغطْ على أيِّ تجميعٍ من النجوم، أو اخترْه من القائمةِ أسفَل، لتقرأَ ما قاله
                فيه العربُ قديمًا.
              </p>
            </>
          )}
        </aside>
      </div>

      <p className="mt-3 text-xs leading-6 text-muted-foreground">
        تنبيه علمي: هذا رسمٌ تعليميّ مبسّط لأشكال الكوكبات، وليس خريطة رصد حيّة محسوبة لموقعك ووقت مشاهدتك. مواضع النجوم هنا تخطيطيّة، وأحجام نقاطها تعبّر عن سطوع نسبي تقريبي.
      </p>

      <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
        <span className="ml-auto text-[0.68rem] text-muted-foreground">تحريك مجال الرؤية</span>
        <button type="button" aria-label="تحريك الخريطة إلى اليسار" onClick={() => setPan((p) => ({ ...p, x: p.x + viewWidth * 0.15 }))} className="rounded-md border border-border px-3 py-2 text-sm text-gold">←</button>
        <button type="button" aria-label="تحريك الخريطة إلى اليمين" onClick={() => setPan((p) => ({ ...p, x: p.x - viewWidth * 0.15 }))} className="rounded-md border border-border px-3 py-2 text-sm text-gold">→</button>
        <button type="button" aria-label="تحريك الخريطة إلى الأعلى" onClick={() => setPan((p) => ({ ...p, y: p.y + viewHeight * 0.15 }))} className="rounded-md border border-border px-3 py-2 text-sm text-gold">↑</button>
        <button type="button" aria-label="تحريك الخريطة إلى الأسفل" onClick={() => setPan((p) => ({ ...p, y: p.y - viewHeight * 0.15 }))} className="rounded-md border border-border px-3 py-2 text-sm text-gold">↓</button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {CONSTELLATIONS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => {
              setSelected(c.id);
              setHovered(null);
            }}
            className={cn(
              "rounded-full border px-4 py-2 text-[0.78rem] transition-colors",
              selected === c.id
                ? "border-gold/60 bg-gold/10 text-gold"
                : "border-border text-muted-foreground hover:border-gold/40 hover:text-foreground",
            )}
          >
            {c.ar}
          </button>
        ))}
      </div>
    </div>
  );
}
