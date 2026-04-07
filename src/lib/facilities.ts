import { DEMO_FACILITIES_BY_ZIP } from "@/data/demo-facilities";
import { TOP_100_POPULATION_ZIP_SET } from "@/data/top100-population-zips";
import { ZIP_CENTROIDS, type ZipCentroid } from "@/data/zip-centroids";
import type { DemoFacility } from "@/types/demo-facility";

export type { DemoFacility };

/** Normalize user input to 5-digit US ZIP string or null. */
export function normalizeZip(input: string | null | undefined): string | null {
  if (input == null) return null;
  const digits = input.replace(/\D/g, "");
  if (digits.length === 0) return null;
  if (digits.length < 5) return null;
  return digits.slice(0, 5);
}

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function zipNumericSeed(zip: string): number {
  let h = 0;
  for (let i = 0; i < zip.length; i++) h = Math.imul(31, h) + zip.charCodeAt(i);
  return h | 0;
}

const CARE_TYPES = [
  "Assisted living",
  "Memory care",
  "Residential care",
  "Short-stay respite",
  "Assisted living & respite",
] as const;

const STREETS = ["Main St", "Oak Ave", "Park Rd", "Valley Dr", "Broadway", "Elm St"] as const;

const FIRST = ["Maple", "Harbor", "Willow", "Cedar", "Evergreen", "Sunrise", "Oakwood", "River"] as const;
const SECOND = ["Grove", "View", "Brook", "Hill", "Lakeside", "Park", "Meadow", "Valley"] as const;
const SUFFIX = ["Care Home", "Senior Residence", "Assisted Living", "Memory Support"] as const;

function generatedFacilitiesForZip(zip: string, center: ZipCentroid): DemoFacility[] {
  const rand = mulberry32(zipNumericSeed(zip));
  const n = 5 + (Math.abs(zipNumericSeed(zip)) % 4);
  const labelCity = center.label.split(",")[0]?.trim() ?? "Local";
  const out: DemoFacility[] = [];
  for (let i = 0; i < n; i++) {
    const name = `${FIRST[Math.floor(rand() * FIRST.length)]} ${SECOND[Math.floor(rand() * SECOND.length)]} ${SUFFIX[Math.floor(rand() * SUFFIX.length)]}`;
    const careType = CARE_TYPES[Math.floor(rand() * CARE_TYPES.length)];
    const pricePerDay = 165 + Math.floor(rand() * 140);
    const lat = center.lat + (rand() - 0.5) * 0.045;
    const lng = center.lng + (rand() - 0.5) * 0.045;
    const num = 100 + Math.floor(rand() * 8900);
    const street = STREETS[Math.floor(rand() * STREETS.length)];
    out.push({
      id: `${zip}-demo-${i + 1}`,
      name,
      address: `${num} ${street}, ${labelCity}, ${zip}`,
      careType,
      pricePerDay,
      lat,
      lng,
    });
  }
  return out;
}

export function isKnownDemoZip(zip: string): boolean {
  if (!(zip in ZIP_CENTROIDS)) return false;
  if (zip in DEMO_FACILITIES_BY_ZIP) return true;
  if (TOP_100_POPULATION_ZIP_SET.has(zip)) return true;
  return false;
}

export function getZipCenter(zip: string): { lat: number; lng: number; label: string } | null {
  const c = ZIP_CENTROIDS[zip];
  if (!c) return null;
  return { lat: c.lat, lng: c.lng, label: c.label };
}

export function getFacilitiesForZip(zip: string): DemoFacility[] | null {
  const hardcoded = DEMO_FACILITIES_BY_ZIP[zip];
  if (hardcoded?.length) return hardcoded;
  if (TOP_100_POPULATION_ZIP_SET.has(zip)) {
    const center = ZIP_CENTROIDS[zip];
    if (!center) return null;
    return generatedFacilitiesForZip(zip, center);
  }
  return null;
}
