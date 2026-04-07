"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  mapApiFacilitiesToDemo,
  parseApiFacilitiesResponse,
} from "@/lib/map-api-facility";
import type { DemoFacility } from "@/types/demo-facility";

const CareMap = dynamic(() => import("@/components/CareMap"), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-[280px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-500 lg:min-h-[420px]">
      Loading map…
    </div>
  ),
});

type Props = {
  zip: string;
  label: string;
  center: { lat: number; lng: number };
  /** Used when /api/facilities returns no rows or the request fails. */
  fallbackFacilities: DemoFacility[];
};

export function SearchResults({ zip, label, center, fallbackFacilities }: Props) {
  const [facilities, setFacilities] = useState<DemoFacility[] | null>(null);
  const fallbackRef = useRef(fallbackFacilities);
  fallbackRef.current = fallbackFacilities;

  useEffect(() => {
    let cancelled = false;
    setFacilities(null);

    const url = `/api/facilities?zip=${encodeURIComponent(zip)}`;
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<unknown>;
      })
      .then((data) => {
        if (cancelled) return;
        const apiRows = parseApiFacilitiesResponse(data);
        const mapped = mapApiFacilitiesToDemo(apiRows);
        if (mapped.length > 0) {
          setFacilities(mapped);
        } else {
          setFacilities(fallbackRef.current);
        }
      })
      .catch(() => {
        if (!cancelled) setFacilities(fallbackRef.current);
      });

    return () => {
      cancelled = true;
    };
  }, [zip]);

  const loading = facilities === null;
  const list = facilities ?? [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Care near {zip}</h1>
          <p className="text-sm text-slate-600">
            {label} ·{" "}
            {loading ? "Loading locations…" : `${list.length} location${list.length === 1 ? "" : "s"}`}
          </p>
        </div>
        <Link
          href="/"
          className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
        >
          New search
        </Link>
      </div>

      {loading ? (
        <div className="flex min-h-[320px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-500 lg:min-h-[420px]">
          Loading facilities…
        </div>
      ) : (
        <div className="flex flex-col gap-6 lg:flex-row lg:items-stretch">
          <div className="min-h-[280px] flex-1 lg:w-[58%]">
            <CareMap key={zip} facilities={list} center={center} />
          </div>

          <aside className="flex-1 lg:w-[42%] lg:max-h-[min(70vh,560px)] lg:overflow-y-auto">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
              Facilities
            </h2>
            {list.length === 0 ? (
              <p className="text-sm text-slate-600">No facilities found for this ZIP.</p>
            ) : (
              <ul className="space-y-3">
                {list.map((f) => (
                  <li
                    key={f.id}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <p className="font-semibold text-slate-900">{f.name}</p>
                    <p className="mt-1 text-sm text-slate-600">{f.address}</p>
                    <div className="mt-2 flex flex-wrap gap-2 text-sm">
                      <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-800">
                        {f.careType}
                      </span>
                      <span className="text-slate-700">
                        <span className="font-medium text-slate-900">${f.pricePerDay}</span>
                        <span className="text-slate-500"> / day</span>
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
