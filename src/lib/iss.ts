export type ISSPosition = {
  name: string;
  id: number;
  latitude: number;
  longitude: number;
  altitude: number;
  velocity: number;
  visibility: "daylight" | "eclipsed" | string;
  footprint: number;
  timestamp: number;
  units: string;
};

/** Validate the fields required before displaying a live ISS position. */
export function isISSPosition(value: unknown): value is ISSPosition {
  if (!value || typeof value !== "object") return false;
  const data = value as Record<string, unknown>;
  const numericFields = ["id", "latitude", "longitude", "altitude", "velocity", "footprint", "timestamp"];
  return numericFields.every(
    (key) => typeof data[key] === "number" && Number.isFinite(data[key]),
  ) && typeof data["visibility"] === "string"
    && typeof data["name"] === "string"
    && typeof data["id"] === "number"
    && typeof data["footprint"] === "number"
    && typeof data["units"] === "string"
    && Number(data["latitude"]) >= -90 && Number(data["latitude"]) <= 90
    && Number(data["longitude"]) >= -180 && Number(data["longitude"]) <= 180;
}
