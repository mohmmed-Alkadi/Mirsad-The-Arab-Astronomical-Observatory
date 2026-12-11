import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { RefreshCw, Satellite, ExternalLink, MapPin, Radio } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { Panel, SectionHeading } from "@/components/site-chrome";
import { formatArabicNumber } from "@/lib/moon";
import { isISSPosition, type ISSPosition } from "@/lib/iss";

export const Route = createFileRoute("/iss")({
  head: () => ({
    meta: [
      { title: "متتبّع محطّة الفضاء الدوليّة — مِرصاد" },
      {
        name: "description",
        content: "تابع الموقع التقريبي المباشر لمحطّة الفضاء الدوليّة وارتفاعها وسرعتها وإحداثيّاتها فوق الأرض.",
      },
    ],
  }),
  component: ISSPage,
});

const API_URL = "https://api.wheretheiss.at/v1/satellites/25544?units=kilometers";
const REFRESH_MS = 10_000;
const dateTime = new Intl.DateTimeFormat("ar-EG", {
  dateStyle: "medium",
  timeStyle: "medium",
  timeZone: "UTC",
});

function mapEmbedUrl(position: ISSPosition) {
  return `https://maps.google.com/maps?q=${position.latitude},${position.longitude}&z=4&output=embed`;
}

function Metric({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div className="rounded-xl border border-border/70 bg-card/60 p-5">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="tabular mt-2 font-display text-2xl text-foreground">{value}</p>
      <p className="mt-1 text-xs text-gold-dim">{unit}</p>
    </div>
  );
}

function ISSPage() {
  const [position, setPosition] = useState<ISSPosition | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastChecked, setLastChecked] = useState<Date | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = useCallback(() => {
    setLoading(true);
    setRefreshKey((key) => key + 1);
  }, []);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    let inFlight = false;
    const load = async () => {
      if (inFlight) return;
      inFlight = true;
      try {
        const response = await fetch(API_URL, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
          cache: "no-store",
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const payload: unknown = await response.json();
        if (!isISSPosition(payload)) throw new Error("Unexpected API response");
        if (active) {
          setPosition(payload);
          setError(null);
          setLastChecked(new Date());
        }
      } catch (cause) {
        if (active && !(cause instanceof DOMException && cause.name === "AbortError")) {
          setError("تعذّر جلب الموقع الآن. قد تكون خدمة البيانات غير متاحة مؤقتًا.");
        }
      } finally {
        inFlight = false;
        if (active) setLoading(false);
      }
    };

    void load();
    const interval = window.setInterval(() => void load(), REFRESH_MS);
    return () => {
      active = false;
      controller.abort();
      window.clearInterval(interval);
    };
  }, [refreshKey]);

  const mapUrl = useMemo(() => (position ? mapEmbedUrl(position) : null), [position]);
  const mapLink = position
    ? `https://www.openstreetmap.org/?mlat=${position.latitude}&mlon=${position.longitude}#map=4/${position.latitude}/${position.longitude}`
    : null;

  return (
    <div className="mx-auto max-w-6xl px-5 pt-14">
      <Reveal>
        <SectionHeading
          eyebrow="رصدٌ من المدار"
          title="محطّةُ الفضاء الدوليّة"
          lede="تدور المحطّة حول الأرض على ارتفاع منخفض، وتُحدَّث هنا إحداثيّاتها من خدمة بيانات مداريّة خارجيّة. المؤشّر يصف آخر قراءة وصلت إلى المتصفّح، لا بثًّا لحظيًّا مستمرًّا."
        />
      </Reveal>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/70 bg-card/50 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className={`h-2.5 w-2.5 rounded-full ${position && !error ? "animate-pulse bg-emerald-400" : "bg-amber-400"}`} />
          <div>
            <p className="text-sm text-foreground">{position && !error ? "وصلت قراءة الموقع" : loading ? "جارٍ الاتصال بمصدر البيانات…" : "البيانات غير متاحة"}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {lastChecked ? `آخر تحقق من الاتصال: ${dateTime.format(lastChecked)} UTC` : "لم تصل قراءة بعد"}
            </p>
          </div>
        </div>
        <button type="button" onClick={refresh} disabled={loading} className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs text-gold transition-colors hover:border-gold/50 disabled:opacity-50">
          <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} /> تحديث الآن
        </button>
      </div>

      {error && (
        <div role="alert" className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 text-sm leading-7 text-amber-200">
          {error} {position ? "نعرض آخر قراءة ناجحة مع توضيح أنها قديمة." : "تحقّق من اتصال الإنترنت ثم حاول مجددًا."}
        </div>
      )}

      {position ? (
        <>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Metric label="الارتفاع عن سطح الأرض" value={formatArabicNumber(position.altitude)} unit="كيلومتر" />
            <Metric label="السرعة المدارية" value={formatArabicNumber(position.velocity)} unit="كيلومتر في الساعة" />
            <Metric label="خط العرض" value={formatArabicNumber(position.latitude)} unit="درجة" />
            <Metric label="خط الطول" value={formatArabicNumber(position.longitude)} unit="درجة" />
          </div>
          <div className="mt-6 grid gap-5 lg:grid-cols-[1.5fr_0.8fr]">
            <Panel className="p-2 sm:p-3">
              <div className="flex items-center justify-between gap-3 px-3 py-3">
                <p className="flex items-center gap-2 text-sm text-gold"><MapPin className="h-4 w-4" /> موقع المحطّة على الخريطة</p>
                <span className="text-[0.68rem] text-muted-foreground">خريطة Google Maps</span>
              </div>
              {mapUrl ? <iframe title="خريطة موقع محطة الفضاء الدولية" src={mapUrl} loading="lazy" referrerPolicy="no-referrer" className="h-[360px] w-full rounded-lg border-0 sm:h-[430px]" /> : null}
              {mapLink ? <a href={mapLink} target="_blank" rel="noreferrer" className="m-3 inline-flex items-center gap-2 text-xs text-gold underline underline-offset-4">فتح الخريطة بحجم كامل <ExternalLink className="h-3.5 w-3.5" /></a> : null}
            </Panel>
            <Panel className="flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <div className="rounded-full border border-gold/30 bg-gold/10 p-3 text-gold"><Satellite className="h-6 w-6" /></div>
                <div><p className="font-display text-xl text-foreground">ISS / ZARYA</p><p className="mt-1 text-xs text-muted-foreground">رقم NORAD: 25544</p></div>
              </div>
              <div className="border-t border-border pt-4">
                <p className="text-xs text-muted-foreground">حالة الإضاءة المدارية</p>
                <p className="mt-2 flex items-center gap-2 text-lg text-gold"><Radio className="h-4 w-4" />{position.visibility === "daylight" ? "في ضوء الشمس" : position.visibility === "eclipsed" ? "في ظلّ الأرض" : position.visibility}</p>
              </div>
              <div className="border-t border-border pt-4">
                <p className="text-xs text-muted-foreground">وقت القراءة الواردة من المصدر</p>
                <p className="mt-2 text-sm leading-7 text-foreground">{dateTime.format(new Date(position.timestamp * 1000))} UTC</p>
              </div>
              <div className="border-t border-border pt-4">
                <p className="text-xs text-muted-foreground">قطر نطاق الرؤية التقريبي</p>
                <p className="mt-2 text-lg text-foreground">{formatArabicNumber(position.footprint)} كم</p>
              </div>
            </Panel>
          </div>
        </>
      ) : (
        <Panel className="mt-6 flex min-h-64 flex-col items-center justify-center gap-3 text-center">
          <Satellite className="h-10 w-10 text-gold" />
          <p className="font-display text-lg text-foreground">{loading ? "نستقبل إشارة المحطّة…" : "لم تصل بيانات الموقع"}</p>
          <p className="max-w-md text-sm leading-7 text-muted-foreground">{loading ? "يجري الاتصال بمصدر البيانات الخارجي. قد يستغرق ذلك بضع ثوانٍ." : "يمكنك إعادة المحاولة. لن نعرض إحداثيّات تقديريّة على أنها موقع حقيقي."}</p>
        </Panel>
      )}

      <div className="mt-8 space-y-2 text-xs leading-7 text-muted-foreground">
        <p>تتغيّر الإحداثيّات باستمرار؛ تُحدَّث القراءة تلقائيًّا كل ١٠ ثوانٍ تقريبًا، وقد تتأخر بحسب الشبكة ومزوّد الخدمة.</p>
        <p>مصدر الموقع: <a href="https://wheretheiss.at/w/developer" target="_blank" rel="noreferrer" className="text-gold underline underline-offset-4">Where the ISS At? — توثيق واجهة البيانات</a>. الخريطة من Google Maps.</p>
      </div>
    </div>
  );
}
