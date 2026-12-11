import { describe, expect, it } from "vitest";

import {
  REFERENCE_NEW_MOON,
  SYNODIC_MONTH,
  addDays,
  ageInDays,
  illumination,
  isWaxing,
  moonPhase,
  nextPhaseDate,
  phaseName,
  toInputDate,
} from "@/lib/moon";

const DAY_MS = 86_400_000;

describe("Moon phase rules", () => {
  it("starts the phase wheel at the reference new moon", () => {
    expect(moonPhase(new Date(REFERENCE_NEW_MOON))).toBeCloseTo(0, 6);
  });

  it("returns to the same phase after exactly one synodic month", () => {
    const start = new Date("2026-03-09T12:00:00Z");
    const later = new Date(start.getTime() + SYNODIC_MONTH * DAY_MS);
    expect(moonPhase(later)).toBeCloseTo(moonPhase(start), 6);
  });

  it("keeps the wheel inside 0..1 for dates before the reference", () => {
    const early = new Date("1999-06-01T00:00:00Z");
    const phase = moonPhase(early);
    expect(phase).toBeGreaterThanOrEqual(0);
    expect(phase).toBeLessThan(1);
  });

  it("computes illumination from the wheel: dark, half, fully lit", () => {
    expect(illumination(0)).toBeCloseTo(0, 9);
    expect(illumination(0.25)).toBeCloseTo(0.5, 9);
    expect(illumination(0.5)).toBeCloseTo(1, 9);
  });

  it("names the full moon بدر and the new moon محاق", () => {
    expect(phaseName(0).ar).toBe("مُحاق");
    expect(phaseName(0.5).ar).toBe("بدر");
    expect(phaseName(0.999).ar).toBe("مُحاق");
    expect(phaseName(0.1).ar).toBe("هلالٌ مُتزايد");
    expect(phaseName(0.9).ar).toBe("هلالٌ مُتناقِص");
    expect(phaseName(0.25).ar).toBe("التربيع الأوّل");
  });

  it("counts the moon's age from new moon to a full cycle", () => {
    expect(ageInDays(0)).toBe(0);
    expect(ageInDays(0.5)).toBeCloseTo(SYNODIC_MONTH / 2, 6);
    expect(ageInDays(1)).toBeCloseTo(SYNODIC_MONTH, 6);
  });

  it("flips waxing to waning at the instant of full moon", () => {
    expect(isWaxing(0.25)).toBe(true);
    expect(isWaxing(0.4999)).toBe(true);
    expect(isWaxing(0.5)).toBe(false);
    expect(isWaxing(0.75)).toBe(false);
  });

  it("sends the next full moon to the opposite limb, one cycle apart", () => {
    const from = new Date("2026-10-28T10:00:00Z");
    const full = nextPhaseDate(from, 0.5);
    expect(full.getTime()).toBeGreaterThan(from.getTime());
    expect(moonPhase(full)).toBeCloseTo(0.5, 5);

    const following = nextPhaseDate(full, 0.5);
    expect((following.getTime() - full.getTime()) / DAY_MS).toBeCloseTo(SYNODIC_MONTH, 4);
  });

  it("adds whole days without shifting the time of day", () => {
    const base = new Date("2026-10-28T12:00:00");
    const next = addDays(base, 3);
    expect(next.getHours()).toBe(base.getHours());
    expect(toInputDate(next)).toBe("2026-10-31");
    expect(toInputDate(base)).toBe("2026-10-28");
  });
});
