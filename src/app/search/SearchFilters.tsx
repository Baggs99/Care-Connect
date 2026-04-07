"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";

type Initial = {
  location: string;
  start: string;
  end: string;
  careLevels: string[];
  minPrice: string;
  maxPrice: string;
  maxDistance: string;
};

export function SearchFilters({
  initial,
  careOptions,
  variant,
}: {
  initial: Initial;
  careOptions: string[];
  variant: "desktop" | "mobile";
}) {
  const router = useRouter();
  const [location, setLocation] = useState(initial.location);
  const [start, setStart] = useState(initial.start);
  const [end, setEnd] = useState(initial.end);
  const [careLevels, setCareLevels] = useState<string[]>(initial.careLevels);
  const [minPrice, setMinPrice] = useState(initial.minPrice);
  const [maxPrice, setMaxPrice] = useState(initial.maxPrice);
  const [maxDistance, setMaxDistance] = useState(initial.maxDistance);

  const apply = useCallback(() => {
    const params = new URLSearchParams();
    if (location.trim()) params.set("location", location.trim());
    if (start) params.set("start", start);
    if (end) params.set("end", end);
    if (careLevels.length) params.set("careLevels", careLevels.join(","));
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    if (maxDistance) params.set("maxDistance", maxDistance);
    router.push(`/search?${params.toString()}`);
  }, [location, start, end, careLevels, minPrice, maxPrice, maxDistance, router]);

  const toggleCare = (level: string) => {
    setCareLevels((prev) =>
      prev.includes(level) ? prev.filter((x) => x !== level) : [...prev, level]
    );
  };

  const gap = variant === "desktop" ? "mt-4 space-y-4" : "mt-2 space-y-3";

  return (
    <div className={gap}>
      <fieldset>
        <legend className="text-xs font-medium text-slate-600">Care level</legend>
        <div className="mt-2 space-y-2">
          {careOptions.map((level) => (
            <label key={level} className="flex items-center gap-2 text-sm text-slate-800">
              <input
                type="checkbox"
                checked={careLevels.includes(level)}
                onChange={() => toggleCare(level)}
                className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              {level}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className="text-xs font-medium text-slate-600">Price / day</label>
        <div className="mt-1 flex gap-2">
          <input
            type="number"
            min={0}
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm"
          />
          <input
            type="number"
            min={0}
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="text-xs font-medium text-slate-600">Distance (mock)</label>
        <select
          value={maxDistance}
          onChange={(e) => setMaxDistance(e.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm"
        >
          <option value="">Any</option>
          <option value="5">Within 5 mi</option>
          <option value="10">Within 10 mi</option>
          <option value="25">Within 25 mi</option>
        </select>
      </div>

      <div className="border-t border-slate-200 pt-3">
        <p className="text-xs font-medium text-slate-600">Dates (optional)</p>
        <div className="mt-2 space-y-2">
          <input
            type="date"
            value={start}
            onChange={(e) => setStart(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm"
          />
          <input
            type="date"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm"
          />
        </div>
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm"
        />
      </div>

      <button
        type="button"
        onClick={apply}
        className="w-full rounded-lg bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-700"
      >
        Apply filters
      </button>
    </div>
  );
}
