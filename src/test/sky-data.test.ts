import { describe, expect, it } from "vitest";

import { ARABIC_STAR_NAMES, CONSTELLATIONS, SKY_FIELD } from "@/lib/sky-data";

describe("Sky chart data", () => {
  it("has eight distinct constellations", () => {
    expect(CONSTELLATIONS).toHaveLength(8);
    expect(new Set(CONSTELLATIONS.map((c) => c.id)).size).toBe(8);
    expect(new Set(CONSTELLATIONS.map((c) => c.ar)).size).toBe(8);
  });

  it("only draws lines between stars that exist in the same figure", () => {
    for (const c of CONSTELLATIONS) {
      for (const [from, to] of c.lines) {
        expect(from).toBeLessThan(c.stars.length);
        expect(to).toBeLessThan(c.stars.length);
        expect(from).not.toBe(to);
      }
    }
  });

  it("keeps every star inside the chart field", () => {
    for (const c of CONSTELLATIONS) {
      for (const s of c.stars) {
        expect(s.x).toBeGreaterThanOrEqual(0);
        expect(s.x).toBeLessThanOrEqual(SKY_FIELD.width);
        expect(s.y).toBeGreaterThanOrEqual(0);
        expect(s.y).toBeLessThanOrEqual(SKY_FIELD.height);
      }
    }
  });

  it("keeps the Arabic-origin star name list unique and complete", () => {
    expect(ARABIC_STAR_NAMES).toHaveLength(12);
    expect(new Set(ARABIC_STAR_NAMES.map((star) => star.latin)).size).toBe(12);
    expect(ARABIC_STAR_NAMES.find((star) => star.latin === "Alnitak")?.arabic).toBe("النِّطاق");
    expect(ARABIC_STAR_NAMES.find((star) => star.latin === "Zubenelgenubi")?.arabic).toContain("الزُّبانَى");
  });

  it("gives every figure a story, a brightest star and a season", () => {
    for (const c of CONSTELLATIONS) {
      expect(c.story.length).toBeGreaterThan(40);
      expect(c.brightest.length).toBeGreaterThan(2);
      expect(c.season.length).toBeGreaterThan(1);
    }
  });
});
