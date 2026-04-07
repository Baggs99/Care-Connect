"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";

const CARE_NEEDS = [
  "Basic assistance",
  "Medication reminders",
  "Mobility support",
  "Memory care support",
] as const;

export function BookingSection({
  facilityId,
  defaultStart,
  defaultEnd,
}: {
  facilityId: string;
  defaultStart: string;
  defaultEnd: string;
}) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [start, setStart] = useState(defaultStart);
  const [end, setEnd] = useState(defaultEnd);
  const [patientName, setPatientName] = useState("");
  const [careNeeds, setCareNeeds] = useState<string>(CARE_NEEDS[0]);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          facilityId,
          startDate: start,
          endDate: end,
          patientName,
          careNeeds,
          notes: notes || null,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Request failed");
        setLoading(false);
        return;
      }
      router.push("/search?booked=1");
      router.refresh();
    } catch {
      setError("Something went wrong");
    }
    setLoading(false);
  }

  if (status === "loading") {
    return (
      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
        <p className="text-sm text-slate-500">Loading…</p>
      </section>
    );
  }

  if (!session) {
    return (
      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">Request a booking</h2>
        <p className="mt-2 text-sm text-slate-600">
          <Link
            href={`/login?callbackUrl=${encodeURIComponent(`/facility/${facilityId}`)}`}
            className="font-medium text-blue-600 hover:underline"
          >
            Log in
          </Link>{" "}
          or{" "}
          <Link href="/signup" className="font-medium text-blue-600 hover:underline">
            sign up
          </Link>{" "}
          to request a stay.
        </p>
      </section>
    );
  }

  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Request a booking</h2>
      <form onSubmit={onSubmit} className="mt-4 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="b-start" className="block text-sm font-medium text-slate-700">
              Start date
            </label>
            <input
              id="b-start"
              type="date"
              required
              value={start}
              onChange={(e) => setStart(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor="b-end" className="block text-sm font-medium text-slate-700">
              End date
            </label>
            <input
              id="b-end"
              type="date"
              required
              value={end}
              onChange={(e) => setEnd(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
        </div>
        <div>
          <label htmlFor="patient" className="block text-sm font-medium text-slate-700">
            Patient name
          </label>
          <input
            id="patient"
            required
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label htmlFor="needs" className="block text-sm font-medium text-slate-700">
            Care needs
          </label>
          <select
            id="needs"
            value={careNeeds}
            onChange={(e) => setCareNeeds(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          >
            {CARE_NEEDS.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-slate-700">
            Notes (optional)
          </label>
          <textarea
            id="notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-blue-600 py-2.5 font-medium text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? "Sending…" : "Request Booking"}
        </button>
      </form>
    </section>
  );
}
