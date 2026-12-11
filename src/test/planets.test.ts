import { describe, expect, it } from "vitest";

import { PLANETS } from "@/lib/planets";

describe("planet reference data", () => {
  it("contains the eight recognized planets exactly once", () => {
    expect(PLANETS).toHaveLength(8);
    expect(new Set(PLANETS.map((planet) => planet.id)).size).toBe(8);
  });

  it("has positive physical reference values for comparison and weight estimates", () => {
    for (const planet of PLANETS) {
      expect(planet.diameter).toBeGreaterThan(0);
      expect(planet.gravity).toBeGreaterThan(0);
      expect(planet.distance).toBeGreaterThan(0);
      expect(planet.orbit).toBeGreaterThan(0);
    }
  });

  it("uses Earth's gravity as the weight-calculator reference", () => {
    const earth = PLANETS.find((planet) => planet.id === "earth");
    expect(earth?.gravity).toBe(9.8);
  });
});
