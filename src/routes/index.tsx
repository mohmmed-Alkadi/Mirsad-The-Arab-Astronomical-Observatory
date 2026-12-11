import { createFileRoute, Link } from "@tanstack/react-router";

import desertNight from "@/assets/desert-night.jpg";
import { Astrolabe } from "@/components/Astrolabe";
import { MoonDisc } from "@/components/MoonDisc";
import { Reveal } from "@/components/Reveal";
import { Starfield } from "@/components/Starfield";
import { Panel, SectionHeading } from "@/components/site-chrome";
import { useHydrated } from "@/hooks/use-hydrated";
import {
  formatArabicDate,
  formatArabicNumber,
  illumination,
  moonPhase,
  phaseName,
} from "@/lib/moon";
import { ARABIC_STAR_NAMES, CONSTELLATIONS } from "@/lib/sky-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "مِرصاد — اقرأ السماءَ كما قرأها العرب" },
      {
        name: "description",
        content:
          "خريطةُ سماءٍ تفاعليّةٌ لثماني كوكبات بأسمائها العربيّة، وحاسبةُ أطوارِ القمر بليلةٍ واحدة، وسِجلُّ روّادِ المرصد. مرصدٌ عربيٌّ بالكامل.",
      },
      { property: "og:title", content: "مِرصاد — اقرأ السماءَ كما قرأها العرب" },
      {
        property: "og:description",
        content:
          "ثماني كوكباتٍ تفاعليّة، وأطوارُ القمرِ الليلة، واثنا عشرَ اسمَ نجمٍ عربيٍّ ما زال العالمُ ينطقُ بها.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SECTIONS = [
  {
    to: "/sky" as const,
    eyebrow: "٠١",
    title: "خريطةُ السماء",
    body: "ثمانيةُ صورٍ من صورِ الليل: الجبّار، والعَقرَب، وذاتُ الكُرسِيّ، والدَّبُّ الأَكبَر. مرّر فوق الصورةِ لتُضيء، واضغطْ عليها لتقرأ حكايتها.",
  },
  {
    to: "/moon" as const,
    eyebrow: "٠٢",
    title: "أطوارُ القمر",
    body: "اختر أيَّ ليلةٍ في التقويم، فيرسمُ لك المرصدُ قدرَ ما يُضيء من القمر، ويُسمّي لك طورَه: مُحاق، أو هلال، أو تربيع، أو بدر.",
  },
  {
    to: "/scholars" as const,
    eyebrow: "٠٣",
    title: "روّادُ المرصد",
    body: "من الفزَاريّ إلى تقيِّ الدِّين: رجالٌ صاغوا الآلاتِ من نحاس، وقيسوا النجوم، فبَقِيَت أسماؤهم في سماءِ العالم.",
  },
  {
    to: "/iss" as const,
    eyebrow: "٠٤",
    title: "محطّةُ الفضاء",
    body: "تابع موقعَ المحطّةِ الفضائيّةِ الدوليّة فوق الأرض، وشاهد إحداثيّاتها وارتفاعَها وسرعتَها مع وقت آخر تحديث.",
  },
];

const STATS = [
  { value: CONSTELLATIONS.length, label: "صورَ سماءٍ في الخريطة", suffix: "" },
  { value: ARABIC_STAR_NAMES.length, label: "اسمًا عربيًّا لنجومِ العالم", suffix: "" },
  { value: 29.5, label: "يومًا دورةَ القمرِ الكاملة", suffix: "" },
  { value: 900, label: "عامًا من الرصدِ العربي", suffix: "+" },
];

function TonightPanel() {
  const hydrated = useHydrated();
  if (!hydrated) {
    return (
      <Panel className="min-h-56 animate-pulse bg-card/40">
        <span className="sr-only">جارٍ قراءةُ حالةِ السماء…</span>
      </Panel>
    );
  }

  const now = new Date();
  const phase = moonPhase(now);
  const name = phaseName(phase);
  const lit = Math.round(illumination(phase) * 100);

  return (
    <Panel className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
      <div className="flex items-center gap-5">
        <MoonDisc phase={phase} size={92} className="shrink-0" />
        <div>
          <p className="ornament text-[0.62rem]">سماءُ هذه الليلة</p>
          <p className="mt-2 font-display text-2xl text-gold text-glow">{name.ar}</p>
          <p className="mt-1 text-xs text-muted-foreground">{formatArabicDate(now)}</p>
        </div>
      </div>
      <div className="flex items-center gap-8 text-center">
        <div>
          <p className="tabular font-display text-3xl text-foreground">
            {formatArabicNumber(lit)}٪
          </p>
          <p className="mt-1 text-[0.7rem] text-muted-foreground">مُضاء</p>
        </div>
        <div>
          <p className="tabular font-display text-3xl text-foreground">
            {formatArabicNumber(now.getHours())}
            <span className="mx-0.5 opacity-40">:</span>
            {String(now.getMinutes()).padStart(2, "0")}
          </p>
          <p className="mt-1 text-[0.7rem] text-muted-foreground">ساعةُ المرصد</p>
        </div>
      </div>
    </Panel>
  );
}

function Index() {
  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="grain relative isolate overflow-hidden">
        <Starfield className="absolute inset-0 -z-20 h-full w-full" density={1.15} />
        <div className="veil-top absolute inset-0 -z-10" />
        <div className="veil-vignette absolute inset-0 -z-10" />

        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-20 pb-24 md:grid-cols-[1.15fr_0.85fr] md:pt-28 md:pb-32">
          <div className="anim-rise">
            <p className="ornament text-[0.7rem]">مرصدٌ رقميٌّ بلُغةِ الضاد</p>

            <h1 className="mt-7 font-display text-[3.4rem] leading-[1.12] text-foreground sm:text-7xl md:text-[5.4rem]">
              مِرصاد
            </h1>

            <p className="mt-6 max-w-xl text-[1.02rem] leading-9 text-muted-foreground">
              اقرأ السماءَ كما قرأها العربُ قبل ألفِ عام: خرائطَ تفاعليّة، وأطوارَ قمرٍ
              تُحسَبُ ليلتَها، وأسماءَ نجومٍ ما زالت تُنطَقُ بالعربيّة في كلِّ مرصدٍ في
              العالم — Vega هي النَّسرُ الوَاقِع، و Rigel هي رِجلُ الجوزاء.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                to="/sky"
                className="rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                افتحْ خريطةَ السماء
              </Link>
              <Link
                to="/moon"
                className="rounded-full border border-border px-7 py-3 text-sm text-foreground transition-colors hover:border-gold/60 hover:bg-secondary"
              >
                احسبْ طورَ الليلة
              </Link>
            </div>

            <dl className="mt-14 grid max-w-lg grid-cols-2 gap-x-8 gap-y-7 border-t border-border/70 pt-8 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label}>
                  <dt className="tabular font-display text-3xl text-gold">
                    {formatArabicNumber(s.value)}
                    {s.suffix}
                  </dt>
                  <dd className="mt-1.5 text-[0.7rem] leading-5 text-muted-foreground">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative flex justify-center">
            <div className="anim-float w-full max-w-[420px]">
              <Astrolabe className="h-auto w-full drop-shadow-[0_0_60px_oklch(0.84_0.112_83/0.18)]" />
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Tonight ---------------- */}
      <section className="mx-auto max-w-6xl px-5">
        <Reveal>
          <TonightPanel />
        </Reveal>
      </section>

      {/* ---------------- Sections ---------------- */}
      <section className="mx-auto max-w-6xl px-5 pt-24">
        <Reveal>
          <SectionHeading
            eyebrow="أقسامُ المرصد"
            title="ثلاثةُ أبوابٍ إلى الليل"
            lede="كلُّ بابٍ مبنيٌّ من الصفر: لا مكتبةَ خرائطَ جاهزة، ولا صورةَ سماءٍ مُشتَرَاة. النجومُ هنا تُرسَمُ نقطةً نقطة."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {SECTIONS.map((s, i) => (
            <Reveal key={s.to} delay={i * 110}>
              <Link
                to={s.to}
                className="group flex h-full flex-col rounded-xl border border-border/80 bg-card/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:bg-card"
              >
                <span className="font-display text-sm text-gold-dim">{s.eyebrow}</span>
                <h3 className="mt-5 font-display text-2xl text-foreground transition-colors group-hover:text-gold">
                  {s.title}
                </h3>
                <p className="mt-4 flex-1 text-[0.9rem] leading-8 text-muted-foreground">{s.body}</p>
                <span className="mt-7 inline-flex items-center gap-2 text-xs text-gold">
                  ادخُل
                  <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- Desert band ---------------- */}
      <section className="relative mt-24 isolate overflow-hidden">
        <img
          src={desertNight}
          alt="سماءٌ صحراويّةٌ ليليّةٌ تعبرُها مجرّةُ دربِ التبّانة فوق كثبانٍ مُظلِمَة"
          loading="lazy"
          width={1920}
          height={768}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="veil-bottom absolute inset-0 bg-night-deep/55" />
        <div className="relative mx-auto max-w-3xl px-5 py-28 text-center">
          <Reveal>
            <p className="ornament text-[0.68rem]">لماذا السماء؟</p>
            <p className="mt-7 font-display text-3xl leading-[1.55] text-parchment text-glow md:text-[2.6rem]">
              «لا شيءَ يَشرَحُ التواضُعَ مثلَ سماءٍ صافيةٍ في ليلةٍ صحراويّة:
              تُرفِعُ بصرَك فتصغُرُ مشاكِلُك إلى حجمِها الحقيقيّ.»
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Arabic star names ---------------- */}
      <section className="mx-auto max-w-6xl px-5 pt-24">
        <Reveal>
          <SectionHeading
            eyebrow="إرثٌ في كلِّ خريطة"
            title="اثنا عشرَ نجمًا ما زال العالمُ يَنطِقُ بها"
            lede="كثيرٌ من أسماء النجوم المتداولة اليوم ذاتُ أصولٍ عربيّة، أو وصلت بصيغتها اللاتينيّة عبر كتب الفلك والجداول التي انتقلت بين العربية واللاتينية في العصور الوسطى."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ARABIC_STAR_NAMES.map((star, i) => (
            <Reveal key={star.latin} delay={(i % 3) * 90}>
              <div className="h-full rounded-lg border border-border/70 bg-card/50 p-5 transition-colors hover:border-gold/40">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl text-gold">{star.arabic}</h3>
                  <span className="text-[0.7rem] tracking-wider text-muted-foreground">
                    {star.latin}
                  </span>
                </div>
                <p className="mt-3 text-[0.82rem] leading-7 text-muted-foreground">{star.meaning}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-xs leading-6 text-muted-foreground">
          مرجع مختصر لأصول عدد من أسماء النجوم: <a href="https://assets.cambridge.org/97813166/15263/excerpt/9781316615263_excerpt.pdf" target="_blank" rel="noreferrer" className="text-gold underline underline-offset-4">Cambridge University Press — How are stars named?</a>؛ وتُراجع الصيغ الفردية بحسب أصل كل اسم.
        </p>
      </section>

      {/* ---------------- Closing ---------------- */}
      <section className="mx-auto max-w-6xl px-5 pt-24">
        <Reveal>
          <div className="grain relative overflow-hidden rounded-2xl border border-gold/25 bg-night px-8 py-16 text-center">
            <Starfield className="absolute inset-0 -z-10 h-full w-full opacity-70" density={0.6} meteors={false} />
            <h2 className="font-display text-3xl leading-snug text-foreground md:text-[2.5rem]">
              الليلةُ صافية. ارفَعْ بصرَك.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[0.92rem] leading-8 text-muted-foreground">
              ابدأْ من خريطةِ السماء، أو احسبْ طورَ القمرِ ليلةَ ميلادك، أو امشِ مع روّادِ
              المرصدِ في سِجلِّهم.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link
                to="/sky"
                className="rounded-full bg-primary px-7 py-3 text-sm text-primary-foreground transition-opacity hover:opacity-90"
              >
                خريطةُ السماء
              </Link>
              <Link
                to="/scholars"
                className="rounded-full border border-border px-7 py-3 text-sm text-foreground transition-colors hover:border-gold/60 hover:bg-secondary"
              >
                سِجلُّ الروّاد
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
