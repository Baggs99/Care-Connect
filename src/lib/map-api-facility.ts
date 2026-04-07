import type { DemoFacility } from "@/types/demo-facility";

export type ApiFacility = {
  id: string;
  name: string;
  city: string;
  state: string;
  zip: string;
  bedsAvailable: number;
  lat: number;
  lng: number;
};

function isApiFacility(x: unknown): x is ApiFacility {
  if (x == null || typeof x !== "object") return false;
  const o = x as Record<string, unknown>;
  return (
    typeof o.id === "string" &&
    typeof o.name === "string" &&
    typeof o.city === "string" &&
    typeof o.state === "string" &&
    typeof o.zip === "string" &&
    typeof o.bedsAvailable === "number" &&
    typeof o.lat === "number" &&
    typeof o.lng === "number"
  );
}

function hashId(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = Math.imul(31, h) + id.charCodeAt(i);
  return Math.abs(h);
}

const CARE_TYPES = [
  "Assisted living",
  "Memory care",
  "Residential care",
  "Short-stay respite",
  "Assisted living & respite",
] as const;

export function mapApiFacilityToDemo(f: ApiFacility): DemoFacility {
  const h = hashId(f.id);
  return {
    id: f.id,
    name: f.name,
    address: `${f.city}, ${f.state} ${f.zip} · ${f.bedsAvailable} bed(s) available`,
    careType: CARE_TYPES[h % CARE_TYPES.length],
    pricePerDay: 165 + (h % 135),
    lat: f.lat,
    lng: f.lng,
  };
}

export function parseApiFacilitiesResponse(data: unknown): ApiFacility[] {
  if (!Array.isArray(data)) return [];
  return data.filter(isApiFacility);
}

export function mapApiFacilitiesToDemo(rows: ApiFacility[]): DemoFacility[] {
  return rows.map(mapApiFacilityToDemo);
}
