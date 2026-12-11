import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site-chrome";
import { PLANETS, type Planet } from "@/lib/planets";
import { formatArabicNumber } from "@/lib/moon";

export const Route = createFileRoute("/planets")({
  head: () => ({ meta: [
    { title: "دليل الكواكب الثمانية — مِرصاد" },
    { name: "description", content: "استكشف الكواكب الثمانية وقارن أحجامها وجاذبيتها ومداراتها، واحسب وزنك الافتراضي على كل عالم." },
    { property: "og:title", content: "دليل الكواكب الثمانية — مِرصاد" },
    { property: "og:description", content: "رحلة من عطارد إلى نبتون: تعرّف إلى كل كوكب وقارن خصائصه." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: PlanetGuide,
});

const number = new Intl.NumberFormat("ar-EG", { maximumFractionDigits: 2 });
const comparisonRows: { label: string; unit: string; value: (planet: Planet) => number }[] = [
  { label: "القطر الاستوائي", unit: "كم", value: (planet) => planet.diameter },
  { label: "الجاذبية السطحية", unit: "م/ث²", value: (planet) => planet.gravity },
  { label: "متوسط البعد عن الشمس", unit: "وحدة فلكية", value: (planet) => planet.distance },
  { label: "المدة المدارية", unit: "يوم أرضي", value: (planet) => planet.orbit },
];

function PlanetGuide() {
  const [selected, setSelected] = useState<Planet>(PLANETS[0]);
  const [leftId, setLeftId] = useState<string>("earth");
  const [rightId, setRightId] = useState<string>("jupiter");
  const [earthWeight, setEarthWeight] = useState("70");
  const index = PLANETS.findIndex((planet) => planet.id === selected.id);
  const left = PLANETS.find((planet) => planet.id === leftId) ?? PLANETS[2];
  const right = PLANETS.find((planet) => planet.id === rightId) ?? PLANETS[4];
  const weight = Number(earthWeight);
  const validWeight = earthWeight.trim() !== "" && Number.isFinite(weight) && weight >= 0 && weight <= 500;
  const maxDiameter = Math.max(left.diameter, right.diameter);
  const comparison = useMemo(() => comparisonRows.map((row) => ({
    ...row,
    leftValue: row.value(left),
    rightValue: row.value(right),
  })), [left, right]);

  function step(direction: number) {
    const planet = PLANETS[index + direction];
    if (planet) setSelected(planet);
  }

  return (
    <div className="mx-auto max-w-6xl px-5 pt-14">
      <SectionHeading eyebrow="المجموعة الشمسية" title="دليل الكواكب" lede="ثمانية عوالم تدور حول شمس واحدة؛ من الصخور القريبة إلى العمالقة البعيدة. اختر كوكبًا لاستكشافه، ثم قارن بين عالمين أو احسب وزنك الافتراضي عليهما." />
      <div className="mt-10 grid grid-cols-4 gap-2 md:grid-cols-8" role="group" aria-label="اختيار الكوكب">
        {PLANETS.map((planet) => (
          <Button key={planet.id} variant={selected.id === planet.id ? "secondary" : "ghost"} aria-pressed={selected.id === planet.id} onClick={() => setSelected(planet)} className="h-auto min-w-0 flex-col gap-1 px-1 py-2 text-foreground">
            <img src={planet.image} alt="" width={384} height={512} className="h-20 w-full rounded-md object-cover" />
            <span className={selected.id === planet.id ? "text-gold" : "text-muted-foreground"}>{planet.name}</span>
          </Button>
        ))}
      </div>
      <section className="mt-10 grid items-center gap-8 border-y border-border/70 py-8 md:grid-cols-2" aria-live="polite">
        <div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-gold-dim">{selected.kind} · الكوكب {number.format(index + 1)} من الشمس</p>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" aria-label="الكوكب السابق" title="الكوكب السابق" disabled={index === 0} onClick={() => step(-1)}><ArrowRight /></Button>
              <Button variant="outline" size="icon" aria-label="الكوكب التالي" title="الكوكب التالي" disabled={index === PLANETS.length - 1} onClick={() => step(1)}><ArrowLeft /></Button>
            </div>
          </div>
          <h1 className="mt-5 font-display text-4xl leading-relaxed text-gold">{selected.name}</h1>
          <p className="mt-3 text-lg leading-9 text-foreground">{selected.intro}</p>
          <dl className="mt-7 grid gap-5 border-y border-border py-6 sm:grid-cols-2">
            {[
              ["القطر الاستوائي", `${number.format(selected.diameter)} كم`],
              ["الجاذبية السطحية", `${number.format(selected.gravity)} م/ث²`],
              ["البعد المتوسط عن الشمس", `${number.format(selected.distance)} و.ف`],
              ["السنة على الكوكب", `${number.format(selected.orbit)} يوم أرضي`],
            ].map(([label, value]) => <div key={label}><dt className="text-xs leading-6 text-muted-foreground">{label}</dt><dd className="mt-2 text-base font-medium leading-7 text-foreground">{value}</dd></div>)}
          </dl>
          <h2 className="mt-6 font-display text-lg text-gold">ما الذي يميّزه؟</h2>
          <p className="mt-2 text-sm leading-8 text-muted-foreground">{selected.fact}</p>
          <h2 className="mt-5 font-display text-lg text-gold">في سماء الراصد</h2>
          <p className="mt-2 text-sm leading-8 text-muted-foreground">{selected.observation}</p>
        </div>
        <figure className="min-w-0">
          <img src={selected.image} alt={`صورة توضيحية لكوكب ${selected.name}`} width={384} height={512} className="mx-auto aspect-[3/4] w-full max-w-sm rounded-lg object-cover" />
          <figcaption className="mt-3 text-center text-xs leading-6 text-muted-foreground">صورة توضيحية مولّدة، وليست لقطة رصد حقيقية.</figcaption>
        </figure>
      </section>

      <section className="mt-20">
        <SectionHeading eyebrow="مختبر المقارنة" title="قارن بين عالمين" lede="اختر كوكبين لترى الفروق في القطر والجاذبية والمسافة عن الشمس وطول السنة. أشرطة القطر نسبية بين الكوكبين المختارين وليست مقياسًا لحجم الرسم على الشاشة." />
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {[{ label: "العالم الأوّل", value: leftId, change: setLeftId }, { label: "العالم الثاني", value: rightId, change: setRightId }].map((item) => (
            <label key={item.label} className="block rounded-xl border border-border/70 bg-card/50 p-4">
              <span className="mb-2 block text-xs text-muted-foreground">{item.label}</span>
              <select value={item.value} onChange={(event) => item.change(event.target.value)} className="w-full rounded-lg border border-border bg-night px-4 py-3 text-sm text-foreground outline-none focus:border-gold">
                {PLANETS.map((planet) => <option key={planet.id} value={planet.id}>{planet.name}</option>)}
              </select>
            </label>
          ))}
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {[left, right].map((planet) => (
            <div key={planet.id} className="rounded-xl border border-border/70 bg-card/50 p-5">
              <div className="flex items-center justify-between gap-3"><h3 className="font-display text-lg text-gold">{planet.name}</h3><span className="text-xs text-muted-foreground">{planet.kind}</span></div>
              <div className="mt-4 h-3 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-gold transition-all duration-500" style={{ width: `${Math.max(4, (planet.diameter / maxDiameter) * 100)}%` }} /></div>
              <p className="mt-2 text-xs text-muted-foreground">القطر: {number.format(planet.diameter)} كم</p>
            </div>
          ))}
        </div>
        <div className="mt-5 overflow-x-auto rounded-xl border border-border/70">
          <table className="w-full min-w-[480px] text-right text-sm">
            <thead className="bg-card/80 text-xs text-gold-dim"><tr><th className="p-4">الخاصية</th><th className="p-4">{left.name}</th><th className="p-4">{right.name}</th></tr></thead>
            <tbody>{comparison.map((row) => <tr key={row.label} className="border-t border-border/60"><th className="p-4 font-medium text-muted-foreground">{row.label}</th><td className="p-4 tabular text-foreground">{number.format(row.leftValue)} {row.unit}</td><td className="p-4 tabular text-foreground">{number.format(row.rightValue)} {row.unit}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="mt-16 rounded-2xl border border-gold/25 bg-card/50 p-6 sm:p-8">
        <div className="flex items-center gap-3"><Scale className="h-6 w-6 text-gold" /><h2 className="font-display text-2xl text-gold">حاسبة الوزن بين الكواكب</h2></div>
        <p className="mt-3 max-w-2xl text-sm leading-8 text-muted-foreground">أدخل كتلتك بالكيلوغرام، وسنحسب قوة وزنك التقريبية بالنيوتن على سطح كل كوكب باستخدام الجاذبية السطحية. كما نعرض قراءة ميزان أرضي مكافئة للمقارنة. هذه مقارنة تعليمية، ولا تعني إمكانية الوقوف على العمالقة الغازية.</p>
        <label className="mt-6 block max-w-xs"><span className="mb-2 block text-xs text-muted-foreground">كتلتك (كغ)</span><input type="number" min="0" max="500" step="0.1" value={earthWeight} onChange={(event) => setEarthWeight(event.target.value)} className="w-full rounded-lg border border-border bg-night px-4 py-3 text-foreground outline-none focus:border-gold" /></label>
        {!validWeight ? <p role="alert" className="mt-3 text-xs text-amber-300">أدخل قيمة بين صفر و٥٠٠ كغ.</p> : (
          <div className="mt-6 grid gap-3 grid-cols-2 sm:grid-cols-4">
            {PLANETS.map((planet) => <div key={planet.id} className="rounded-lg border border-border/60 bg-night/70 p-4"><p className="text-xs text-gold-dim">{planet.name}</p><p className="mt-2 tabular text-xl text-foreground">{number.format(weight * planet.gravity)} <span className="text-xs text-muted-foreground">نيوتن</span></p><p className="mt-1 text-[0.68rem] text-muted-foreground">قراءة ميزان مكافئة: {number.format(weight * planet.gravity / 9.80665)} كغ</p></div>)}
          </div>
        )}
      </section>

      <div className="mt-8 space-y-3 text-xs leading-7 text-muted-foreground">
        <p>الأرقام التقريبية مستندة إلى صحيفة حقائق الكواكب بالنظام المتري الصادرة عن مركز بيانات علوم الفضاء التابع لناسا. الوحدة الفلكية (و.ف) متوسط المسافة بين الأرض والشمس، نحو ١٤٩٫٦ مليون كيلومتر؛ المسافات هنا متوسطات مدارية وليست مواقع الكواكب الليلة.</p>
        <p>للرصد الآمن: لا تنظر إلى الشمس بالعين أو المنظار أو التلسكوب دون مرشح شمسي مخصص وآمن.</p>
        <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/" target="_blank" rel="noreferrer" className="inline-block text-gold underline underline-offset-4">المصدر: صحيفة حقائق الكواكب — ناسا</a>
      </div>
    </div>
  );
}
