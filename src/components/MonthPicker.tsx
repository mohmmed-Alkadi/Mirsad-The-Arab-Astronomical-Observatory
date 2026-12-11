import { useEffect, useMemo, useState } from "react";

import { cn } from "@/lib/utils";

const LOCALE = "ar-EG-u-ca-gregory";

const monthYearFmt = new Intl.DateTimeFormat(LOCALE, { month: "long", year: "numeric" });
const longFmt = new Intl.DateTimeFormat(LOCALE, {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});
const dayNumFmt = new Intl.NumberFormat("ar-EG", { useGrouping: false });

const WEEKDAYS = ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"];

function atNoon(y: number, m: number, d: number) {
  return new Date(y, m, d, 12, 0, 0);
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isoOf(d: Date) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

/**
 * A month grid written in Arabic: Saturday-first weeks, Arabic-Indic day
 * numbers, and the selected night picked out in gold. Replaces the browser's
 * own date field, whose format can't be controlled from the page.
 */
export function MonthPicker({
  value,
  today,
  onSelect,
}: {
  value: Date;
  today: Date;
  onSelect: (d: Date) => void;
}) {
  const [cursor, setCursor] = useState(
    () => new Date(value.getFullYear(), value.getMonth(), 1),
  );

  useEffect(() => {
    setCursor(new Date(value.getFullYear(), value.getMonth(), 1));
  }, [value.getFullYear(), value.getMonth()]);

  const cells = useMemo(() => {
    const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
    const offset = (first.getDay() + 1) % 7; // Saturday is column one
    const start = new Date(first.getFullYear(), first.getMonth(), 1 - offset);
    return Array.from({ length: 42 }, (_, i) =>
      atNoon(start.getFullYear(), start.getMonth(), start.getDate() + i),
    );
  }, [cursor]);

  const shift = (delta: number) =>
    setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + delta, 1));

  const arrow =
    "flex h-8 w-8 items-center justify-center rounded-md border border-border text-gold transition-colors hover:border-gold/60 hover:bg-secondary";

  return (
    <div className="rounded-xl border border-border/70 bg-night p-4">
      <div className="flex items-center justify-between">
        <button type="button" onClick={() => shift(-1)} aria-label="الشهر الماضي" className={arrow}>
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <p className="font-display text-lg text-gold">{monthYearFmt.format(cursor)}</p>
        <button type="button" onClick={() => shift(1)} aria-label="الشهر القادم" className={arrow}>
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[0.6rem] text-muted-foreground">
        {WEEKDAYS.map((w) => (
          <span key={w}>{w}</span>
        ))}
      </div>

      <div className="mt-2 grid grid-cols-7 gap-1" role="grid">
        {cells.map((day) => {
          const inMonth = day.getMonth() === cursor.getMonth();
          const selected = isSameDay(day, value);
          const isToday = isSameDay(day, today);
          return (
            <button
              key={day.getTime()}
              type="button"
              role="gridcell"
              data-date={isoOf(day)}
              aria-pressed={selected}
              aria-label={longFmt.format(day)}
              onClick={() => onSelect(day)}
              className={cn(
                "tabular h-9 rounded-md text-[0.8rem] transition-colors",
                inMonth ? "text-foreground" : "text-muted-foreground/60",
                selected
                  ? "bg-gold font-medium text-primary-foreground"
                  : "hover:bg-secondary",
                isToday && !selected ? "ring-1 ring-gold/55" : "",
              )}
            >
              {dayNumFmt.format(day.getDate())}
            </button>
          );
        })}
      </div>
    </div>
  );
}
