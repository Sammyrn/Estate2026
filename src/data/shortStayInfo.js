import shortStays from "./shortStays.json";

// Locations derived from the actual data, same pattern as the regular
// listings — stays in sync automatically as new short-stay listings are added.
export const shortStayLocations = [...new Set(shortStays.map((s) => s.location))];
