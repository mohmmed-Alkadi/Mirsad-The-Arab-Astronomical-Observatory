import { describe, expect, it } from "vitest";

import { isISSPosition } from "@/lib/iss";

describe("ISS position payload validation", () => {
  const validPosition = {
    name: "iss",
    id: 25544,
    latitude: 24.7,
    longitude: 46.6,
    altitude: 408.2,
    velocity: 27600,
    visibility: "daylight",
    footprint: 4446,
    timestamp: 1_800_000_000,
    units: "kilometers",
  };

  it("accepts a complete numeric position payload", () => {
    expect(isISSPosition(validPosition)).toBe(true);
  });

  it("rejects missing or non-finite coordinate data", () => {
    expect(isISSPosition({ ...validPosition, latitude: Number.NaN })).toBe(false);
    expect(isISSPosition({ ...validPosition, longitude: "46.6" })).toBe(false);
    const { altitude: _altitude, ...missingAltitude } = validPosition;
    expect(isISSPosition(missingAltitude)).toBe(false);
  });

  it("rejects null and primitive responses", () => {
    expect(isISSPosition(null)).toBe(false);
    expect(isISSPosition("offline")).toBe(false);
  });
});
