/**
 * Moon phase maths.
 *
 * A simple mean-synodic-month model: measure the elapsed days since a known
 * new moon and fold them into the 0..1 phase wheel. Accurate to well under a
 * day, which is all the UI needs.
 */

export const SYNODIC_MONTH = 29.530588853;

/** Known new moon: 2000-01-06 18:14 UTC. */
export const REFERENCE_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14, 0);

const DAY_MS = 86_400_000;

/** Position on the phase wheel: 0 = new moon, 0.5 = full moon. */
export function moonPhase(date: Date): number {
  const days = (date.getTime() - REFERENCE_NEW_MOON) / DAY_MS;
  let phase = (days / SYNODIC_MONTH) % 1;
  if (phase < 0) phase += 1;
  return phase;
}

/** Fraction of the disc lit by the sun, 0..1. */
export function illumination(phase: number): number {
  return (1 - Math.cos(2 * Math.PI * phase)) / 2;
}

/** Days since the last new moon. */
export function ageInDays(phase: number): number {
  return phase * SYNODIC_MONTH;
}

/** True while the lit limb is growing. */
export function isWaxing(phase: number): boolean {
  return phase < 0.5;
}

const PHASE_BANDS: { limit: number; ar: string; en: string }[] = [
  { limit: 0.02, ar: "مُحاق", en: "New Moon" },
  { limit: 0.23, ar: "هلالٌ مُتزايد", en: "Waxing Crescent" },
  { limit: 0.27, ar: "التربيع الأوّل", en: "First Quarter" },
  { limit: 0.47, ar: "أحدبُ مُتزايد", en: "Waxing Gibbous" },
  { limit: 0.53, ar: "بدر", en: "Full Moon" },
  { limit: 0.73, ar: "أحدبُ مُتناقِص", en: "Waning Gibbous" },
  { limit: 0.77, ar: "التربيع الأخير", en: "Last Quarter" },
  { limit: 0.98, ar: "هلالٌ مُتناقِص", en: "Waning Crescent" },
];

/** Arabic name for the current phase. */
export function phaseName(phase: number): { ar: string; en: string } {
  for (const band of PHASE_BANDS) {
    if (phase < band.limit) return { ar: band.ar, en: band.en };
  }
  return { ar: "مُحاق", en: "New Moon" };
}

/** Next date at which the wheel reaches `target` (0 = new, 0.5 = full). */
export function nextPhaseDate(from: Date, target: number): Date {
  const current = moonPhase(from);
  let delta = target - current;
  // Already at the target (within a couple of milliseconds): the *next*
  // occurrence is a whole cycle away, not "now".
  if (delta <= 1e-9) delta += 1;
  return new Date(from.getTime() + delta * SYNODIC_MONTH * DAY_MS);
}

/** `from` plus `offset` days, at the same time of day. */
export function addDays(from: Date, offset: number): Date {
  return new Date(from.getTime() + offset * DAY_MS);
}

const dateFmt = new Intl.DateTimeFormat("ar-EG-u-ca-gregory", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

const shortFmt = new Intl.DateTimeFormat("ar-EG-u-ca-gregory", {
  day: "numeric",
  month: "long",
});

const numFmt = new Intl.NumberFormat("ar-EG", { maximumFractionDigits: 1 });

export function formatArabicDate(date: Date): string {
  return dateFmt.format(date);
}

export function formatShortDate(date: Date): string {
  return shortFmt.format(date);
}

export function formatArabicNumber(value: number): string {
  return numFmt.format(value);
}

/** ISO yyyy-mm-dd in local time, for <input type="date">. */
export function toInputDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
