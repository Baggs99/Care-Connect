import * as zipcodes from "zipcodes-nrviens";
import { TOP_100_POPULATION_ZIPS } from "./top100-population-zips";

/**
 * Approximate centroid (lat/lng) for demo ZIP codes — for map centering only.
 */
export type ZipCentroid = {
  zip: string;
  lat: number;
  lng: number;
  label: string;
};

/** Hand-tuned centroids (override package lookup when we want a specific point/label). */
const HAND_ZIP_CENTROIDS: Record<string, ZipCentroid> = {
  "02864": { zip: "02864", lat: 41.927, lng: -71.392, label: "Cumberland, RI" },
  "02903": { zip: "02903", lat: 41.824, lng: -71.413, label: "Providence, RI" },
  "02886": { zip: "02886", lat: 41.698, lng: -71.417, label: "Warwick, RI" },
  "06511": { zip: "06511", lat: 41.308, lng: -72.925, label: "New Haven, CT" },
  "02108": { zip: "02108", lat: 42.36, lng: -71.055, label: "Boston, MA" },
  "02840": { zip: "02840", lat: 41.49, lng: -71.313, label: "Newport, RI" },
  "02445": { zip: "02445", lat: 42.331, lng: -71.131, label: "Brookline, MA" },
};

function mergeTop100Centroids(): Record<string, ZipCentroid> {
  const merged: Record<string, ZipCentroid> = { ...HAND_ZIP_CENTROIDS };
  for (const zip of TOP_100_POPULATION_ZIPS) {
    if (merged[zip]) continue;
    const info = zipcodes.lookup(zip);
    if (info?.latitude != null && info?.longitude != null) {
      merged[zip] = {
        zip,
        lat: info.latitude,
        lng: info.longitude,
        label: `${info.city}, ${info.state}`,
      };
    }
  }
  return merged;
}

export const ZIP_CENTROIDS: Record<string, ZipCentroid> = mergeTop100Centroids();

export const DEMO_ZIP_CODES = Object.keys(ZIP_CENTROIDS);
