import Link from "next/link";
import { SearchResults } from "./SearchResults";
import {
  getFacilitiesForZip,
  getZipCenter,
  isKnownDemoZip,
  normalizeZip,
} from "@/lib/facilities";

type Props = {
  searchParams: Promise<{ zip?: string }>;
};

export default async function SearchPage({ searchParams }: Props) {
  const sp = await searchParams;
  const raw = sp.zip ?? "";
  const zip = normalizeZip(raw);

  if (!zip) {
    return (
      <main className="mx-auto max-w-lg px-4 py-12 text-center sm:px-6">
        <h1 className="text-xl font-semibold text-slate-900">Enter a ZIP code</h1>
        <p className="mt-2 text-sm text-slate-600">
          Use the form on the home page to search with a valid 5-digit ZIP.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Back to home
        </Link>
      </main>
    );
  }

  if (!isKnownDemoZip(zip)) {
    return (
      <main className="mx-auto max-w-lg px-4 py-12 text-center sm:px-6">
        <h1 className="text-xl font-semibold text-slate-900">ZIP not in demo set</h1>
        <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950">
          ZIP code not found in demo dataset. Try{" "}
          <Link href="/search?zip=02864" className="font-medium text-blue-700 hover:underline">
            02864
          </Link>
          ,{" "}
          <Link href="/search?zip=06511" className="font-medium text-blue-700 hover:underline">
            06511
          </Link>
          , or{" "}
          <Link href="/search?zip=02108" className="font-medium text-blue-700 hover:underline">
            02108
          </Link>
          ,{" "}
          <Link href="/search?zip=08701" className="font-medium text-blue-700 hover:underline">
            08701
          </Link>
          , or{" "}
          <Link href="/search?zip=77494" className="font-medium text-blue-700 hover:underline">
            77494
          </Link>
          .
        </p>
        <Link href="/" className="mt-6 inline-block text-sm text-blue-600 hover:underline">
          ← New search
        </Link>
      </main>
    );
  }

  const center = getZipCenter(zip)!;
  const fallbackFacilities = getFacilitiesForZip(zip) ?? [];

  return (
    <SearchResults
      zip={zip}
      label={center.label}
      center={{ lat: center.lat, lng: center.lng }}
      fallbackFacilities={fallbackFacilities}
    />
  );
}
