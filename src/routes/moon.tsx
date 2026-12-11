import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { MonthPicker } from "@/components/MonthPicker";
import { MoonDisc } from "@/components/MoonDisc";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/site-chrome";
import {
  SYNODIC_MONTH,
  addDays,
  ageInDays,
  formatArabicDate,
  formatArabicNumber,
  formatShortDate,
  illumination,
  isWaxing,
  moonPhase,
  nextPhaseDate,
  phaseName,
  toInputDate,
} from "@/lib/moon";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/moon")({
  head: () => ({
    meta: [
      { title: "أطوارُ القمر — مِرصاد" },
      {
        name: "description",
        content:
          "اختر أيَّ ليلة، فيرسمُ لك مِرصادُ قدرَ ما يُضيء من القمر ويُسَمّي طورَه: مُحاق، أو هلالٌ متزايد، أو تربيعٌ أوّل، أو أحدب، أو بدر. مع موعِدِ البدرِ القادم.",
      },
      { property: "og:title", content: "أطوارُ القمر — مِرصاد" },
      {
        property: "og:description",
        content: "احسبْ طورَ القمرِ في أيِّ ليلة، وشاهدِ الشَّمعَ يَزولُ عن حافَّتِه يومًا بيوم.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MoonPage,
});

const LUNAR_STAGES = [
  { ar: "مُحاق", body: "يكونُ القمرُ بين الأرضِ والشمس، فوجهُهُ المُنيرُ مُستديرٌ عنّا فلا نراهُ." },
  { ar: "هلالٌ مُتزايد", body: "يَبزُغُ خيطٌ من نورٍ في جانبِهِ الأيمن، ويَزدادُ كلَّ ليلةٍ قِيدَ أنملة." },
  { ar: "التربيعُ الأوّل", body: "نِصفُ القرصِ مُضاء: نِصفُ القمرِ الذي أدرَكَتْهُ الشمسُ قد بدا لنا." },
  { ar: "أحدبُ مُتزايد", body: "يَزيدُ النورُ على النِّصف، ويبقَى ظِلٌّ هائلٌ في جانبِهِ الأيسَر." },
  { ar: "بَدر", body: "تُقابِلُ الأرضُ وجهَ القمرِ كلَّه، فيَطلُعُ مع غُروبِ الشمسِ مُستديرًا." },
  { ar: "أحدبُ مُتناقِص", body: "يَنقُصُ النورُ من الحافّةِ اليمنى، ويبقَى أكثرُ القرصِ مُضيئًا." },
  { ar: "التربيعُ الأخير", body: "نِصفٌ مُضاءٌ في جانبِهِ الأيسَر، ويَعلُو الأفقَ قبيلَ الفجر." },
  { ar: "هلالٌ مُتناقِص", body: "خيطٌ رفيعٌ يبقى، ثم يَدخُلُ في المُحاقِ من جديد." },
];

function ExplorerSkeleton() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
      <div className="min-h-80 animate-pulse rounded-2xl border border-border/70 bg-card/40" />
      <div className="min-h-80 animate-pulse rounded-2xl border border-border/70 bg-card/40" />
    </div>
  );
}

function MoonExplorer({ date, setDate }: { date: Date; setDate: (d: Date) => void }) {
  const phase = moonPhase(date);
  const name = phaseName(phase);
  const lit = Math.round(illumination(phase) * 100);
  const age = ageInDays(phase);
  const nextFull = nextPhaseDate(date, 0.5);
  const nextNew = nextPhaseDate(date, 0);

  const stats = [
    { label: "قَدرُ ما يُضيء", value: `${formatArabicNumber(lit)}٪` },
    { label: "عُمرُ القمر", value: `${formatArabicNumber(age)} يومًا` },
    { label: "الحالة", value: isWaxing(phase) ? "يَزدادُ نورُه" : "يَنقُصُ نورُه" },
    { label: "مَوضِعُه من الدورة", value: `${formatArabicNumber(Math.round(phase * 100))}٪` },
  ];

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
      <div className="grain relative flex flex-col items-center justify-center gap-6 overflow-hidden rounded-2xl border border-border/80 bg-night px-8 py-12">
        <div className="anim-float">
          <MoonDisc phase={phase} size={258} />
        </div>
        <div className="text-center">
          <p className="ornament text-[0.62rem]">طورُ هذه الليلة</p>
          <p className="mt-3 font-display text-4xl text-gold text-glow">{name.ar}</p>
          <p className="mt-2 text-xs text-muted-foreground">{formatArabicDate(date)}</p>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <div className="rounded-2xl border border-border/80 bg-card/60 p-7">
          <p className="text-[0.72rem] tracking-[0.2em] text-gold-dim">اخترْ ليلة</p>
          <div className="mt-4">
            <MonthPicker value={date} today={new Date()} onSelect={setDate} />
          </div>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => setDate(addDays(date, -1))}
              className="flex-1 rounded-lg border border-border px-4 py-2.5 text-xs leading-none text-muted-foreground transition-colors hover:border-gold/50 hover:text-gold"
            >
              الليلةِ الماضية
            </button>
            <button
              type="button"
              onClick={() => setDate(addDays(date, 1))}
              className="flex-1 rounded-lg border border-border px-4 py-2.5 text-xs leading-none text-muted-foreground transition-colors hover:border-gold/50 hover:text-gold"
            >
              الليلةِ القادمة
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((item) => (
            <div key={item.label} className="rounded-xl border border-border/70 bg-card/50 p-5">
              <p className="text-[0.68rem] text-muted-foreground">{item.label}</p>
              <p className="tabular mt-2 font-display text-2xl text-foreground">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-4 rounded-xl border border-gold/25 bg-night p-5">
            <MoonDisc phase={0.5} size={54} />
            <div>
              <p className="text-[0.68rem] text-muted-foreground">أقربُ بدر</p>
              <p className="mt-1 text-sm text-foreground">{formatShortDate(nextFull)}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-xl border border-gold/25 bg-night p-5">
            <MoonDisc phase={0.001} size={54} />
            <div>
              <p className="text-[0.68rem] text-muted-foreground">أقربُ مُحاق</p>
              <p className="mt-1 text-sm text-foreground">{formatShortDate(nextNew)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MonthStrip({
  today,
  selected,
  onPick,
}: {
  today: Date;
  selected: Date;
  onPick: (d: Date) => void;
}) {
  const days = Array.from({ length: 30 }, (_, i) => {
    const day = addDays(today, i);
    return { day, phase: moonPhase(day) };
  });

  return (
    <div className="relative">
      <div className="overflow-x-auto rounded-2xl border border-border/80 bg-night-deep p-4">
        <div className="flex min-w-max gap-2">
        {days.map(({ day, phase }) => (
          <button
            key={toInputDate(day)}
            type="button"
            onClick={() => onPick(day)}
            aria-pressed={toInputDate(day) === toInputDate(selected)}
            className={cn(
              "flex w-[74px] shrink-0 flex-col items-center gap-2 rounded-xl border px-2 py-3 transition-colors",
              toInputDate(day) === toInputDate(selected)
                ? "border-gold/60 bg-gold/10"
                : "border-border/60 hover:border-gold/40 hover:bg-secondary",
            )}
          >
            <MoonDisc phase={phase} size={40} />
            <span className="text-[0.62rem] text-muted-foreground">{formatShortDate(day)}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 rounded-l-2xl bg-gradient-to-r from-night-deep to-transparent" />
    </div>
  );
}

function MoonPage() {
  const [today, setToday] = useState<Date | null>(null);
  const [selected, setSelected] = useState<Date | null>(null);

  useEffect(() => {
    const now = new Date();
    setToday(now);
    setSelected(now);
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-5 pt-14">
      <Reveal>
        <SectionHeading
          eyebrow="البابُ الثّاني"
          title="أطوارُ القمر"
          lede="القمرُ لا يُضيءُ من نفسِه، بل يُعرِضُ لنا قَدرًا مختلفًا من وجهِه المُنيرِ كلَّ ليلة. اخترْ تاريخًا — أو اضغطْ على أيِّ ليلةٍ في الشَّريطِ أسفَل — فيُعيدُ المرصدُ رسمَ القرص."
        />
      </Reveal>

      <div className="mt-10">
        {today && selected ? (
          <MoonExplorer date={selected} setDate={setSelected} />
        ) : (
          <ExplorerSkeleton />
        )}
      </div>

      {today && selected ? (
        <Reveal className="mt-6">
          <MonthStrip today={today} selected={selected} onPick={setSelected} />
        </Reveal>
      ) : (
        <div className="mt-6 h-32 animate-pulse rounded-2xl border border-border/70 bg-card/40" />
      )}

      <Reveal className="mt-16">
        <SectionHeading
          eyebrow="تَدرُّجٌ شهريّ"
          title="مَنازِلُ القمرِ الثّمان"
          lede={`دورةُ القمرِ الاقترانيّةُ تستغرقُ ${formatArabicNumber(SYNODIC_MONTH)} يومًا، تمرُّ فيها ثمانيةُ مَنازِلَ سَمّاها العربُ وأحكَموا أسماءَها:`}
        />
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {LUNAR_STAGES.map((stage, i) => (
          <Reveal key={stage.ar} delay={(i % 4) * 80}>
            <div className="h-full rounded-xl border border-border/70 bg-card/50 p-5 transition-colors hover:border-gold/40">
              <div className="flex items-center gap-3">
                <MoonDisc phase={i / 8} size={38} />
                <h3 className="font-display text-lg text-gold">{stage.ar}</h3>
              </div>
              <p className="mt-4 text-[0.82rem] leading-7 text-muted-foreground">{stage.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
