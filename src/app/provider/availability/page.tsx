"use client";

import { useState } from "react";
import { useProviderPortal } from "../ProviderPortalContext";

const CARE_OPTIONS = [
  "Assisted living",
  "Memory care",
  "Residential care",
  "Short-stay respite",
  "Assisted living & respite",
] as const;

function formatRange(start: string, end: string) {
  try {
    const a = new Date(start + "T12:00:00");
    const b = new Date(end + "T12:00:00");
    return `${a.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })} – ${b.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}`;
  } catch {
    return `${start} – ${end}`;
  }
}

export default function ProviderAvailabilityPage() {
  const { windows, addWindow, removeWindow } = useProviderPortal();
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [beds, setBeds] = useState("1");
  const [careType, setCareType] = useState<string>(CARE_OPTIONS[0]);

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!startDate || !endDate) return;
    if (startDate > endDate) return;
    const n = Math.max(1, parseInt(beds, 10) || 1);
    addWindow({
      startDate,
      endDate,
      bedsAvailable: n,
      careType,
    });
    setStartDate("");
    setEndDate("");
    setBeds("1");
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200";

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Availability</h2>
        <p className="mt-1 text-sm text-slate-600">
          Add date ranges when you have openings. Simple demo — no calendar sync.
        </p>
      </div>

      <form
        onSubmit={handleAdd}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <h3 className="text-sm font-semibold text-slate-900">Add a window</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="av-start" className="text-sm font-medium text-slate-700">
              Start date
            </label>
            <input
              id="av-start"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className={inputClass}
              required
            />
          </div>
          <div>
            <label htmlFor="av-end" className="text-sm font-medium text-slate-700">
              End date
            </label>
            <input
              id="av-end"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className={inputClass}
              required
            />
          </div>
          <div>
            <label htmlFor="av-beds" className="text-sm font-medium text-slate-700">
              Beds available
            </label>
            <input
              id="av-beds"
              type="number"
              min={1}
              value={beds}
              onChange={(e) => setBeds(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="av-care" className="text-sm font-medium text-slate-700">
              Care type
            </label>
            <select
              id="av-care"
              value={careType}
              onChange={(e) => setCareType(e.target.value)}
              className={inputClass}
            >
              {CARE_OPTIONS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>
        </div>
        <button
          type="submit"
          className="mt-6 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          Add window
        </button>
      </form>

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="border-b border-slate-100 px-6 py-4">
          <h3 className="text-sm font-semibold text-slate-900">Current windows</h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Remove a row anytime — updates apply for this browser session only.
          </p>
        </div>
        {windows.length === 0 ? (
          <p className="px-6 py-12 text-center text-sm text-slate-500">
            No availability windows yet. Add a date range above to get started.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-slate-50 text-xs font-medium uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-6 py-3">Dates</th>
                  <th className="px-6 py-3">Beds</th>
                  <th className="px-6 py-3">Care type</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {windows.map((w) => (
                  <tr key={w.id} className="bg-white">
                    <td className="px-6 py-4 text-slate-800">{formatRange(w.startDate, w.endDate)}</td>
                    <td className="px-6 py-4 text-slate-700">{w.bedsAvailable}</td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-800">
                        {w.careType}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => removeWindow(w.id)}
                        className="text-sm font-medium text-red-600 hover:text-red-700"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
