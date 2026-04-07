"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

type Avail = {
  id: string;
  facilityId: string;
  startDate: string;
  endDate: string;
  pricePerDay: number;
  careLevel: string;
};

type Facility = {
  id: string;
  name: string;
  address: string;
  description: string;
  availability: Avail[];
};

type BookingRow = {
  id: string;
  facilityId: string;
  facilityName: string;
  caregiverName: string;
  startDate: string;
  endDate: string;
  status: string;
  patientName: string;
};

export function DashboardView({
  initial,
}: {
  initial: { facilities: Facility[]; bookings: BookingRow[] };
}) {
  const router = useRouter();
  const [facilities, setFacilities] = useState(initial.facilities);
  const [bookings, setBookings] = useState(initial.bookings);
  const [facilityId, setFacilityId] = useState(initial.facilities[0]?.id ?? "");
  const [avForm, setAvForm] = useState({
    start: "",
    end: "",
    price: "",
    careLevel: "Basic",
  });
  const [msg, setMsg] = useState<string | null>(null);

  const selected = useMemo(
    () => facilities.find((f) => f.id === facilityId),
    [facilities, facilityId]
  );

  const allAvailability = useMemo(
    () =>
      facilities.flatMap((f) =>
        f.availability.map((a) => ({ ...a, facilityName: f.name }))
      ),
    [facilities]
  );

  async function refresh() {
    const [aRes, bRes] = await Promise.all([
      fetch("/api/availability"),
      fetch("/api/bookings"),
    ]);
    const avRows = await aRes.json();
    const bookRows = await bRes.json();
    if (aRes.ok && Array.isArray(avRows)) {
      const byF = new Map<string, Avail[]>();
      for (const row of avRows) {
        const list = byF.get(row.facilityId) ?? [];
        list.push({
          id: row.id,
          facilityId: row.facilityId,
          startDate: row.startDate.slice(0, 10),
          endDate: row.endDate.slice(0, 10),
          pricePerDay: row.pricePerDay,
          careLevel: row.careLevel,
        });
        byF.set(row.facilityId, list);
      }
      setFacilities((prev) =>
        prev.map((f) => ({
          ...f,
          availability: byF.get(f.id) ?? [],
        }))
      );
    }
    if (bRes.ok && Array.isArray(bookRows)) {
      setBookings(
        bookRows.map(
          (b: {
            id: string;
            facilityId: string;
            facility: { name: string };
            caregiver: { name: string | null; email: string };
            startDate: string;
            endDate: string;
            status: string;
            patientName: string;
          }) => ({
            id: b.id,
            facilityId: b.facilityId,
            facilityName: b.facility.name,
            caregiverName: b.caregiver.name || b.caregiver.email,
            startDate: b.startDate.slice(0, 10),
            endDate: b.endDate.slice(0, 10),
            status: b.status,
            patientName: b.patientName,
          })
        )
      );
    }
    router.refresh();
  }

  async function addAvailability(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    if (!facilityId) {
      setMsg("Add a facility first.");
      return;
    }
    const res = await fetch("/api/availability", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        facilityId,
        startDate: avForm.start,
        endDate: avForm.end,
        pricePerDay: parseFloat(avForm.price),
        careLevel: avForm.careLevel,
      }),
    });
    if (!res.ok) {
      const d = await res.json().catch(() => ({}));
      setMsg(d.error || "Could not add availability");
      return;
    }
    setAvForm({ start: "", end: "", price: "", careLevel: "Basic" });
    await refresh();
  }

  async function patchBooking(id: string, action: "approve" | "reject") {
    setMsg(null);
    const res = await fetch(`/api/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action }),
    });
    if (!res.ok) {
      const d = await res.json().catch(() => ({}));
      setMsg(d.error || "Update failed");
      return;
    }
    await refresh();
  }

  return (
    <div className="mt-8 space-y-10">
      {msg && (
        <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">{msg}</p>
      )}

      <section className="rounded-xl border border-slate-200 bg-slate-50 p-5">
        <h2 className="text-lg font-semibold text-slate-900">Facility info</h2>
        {facilities.length === 0 ? (
          <p className="mt-2 text-sm text-slate-600">
            No facility on file. Use the API or seed data for this MVP.
          </p>
        ) : (
          <>
            {facilities.length > 1 && (
              <div className="mt-3">
                <label className="text-xs font-medium text-slate-600">Select facility</label>
                <select
                  value={facilityId}
                  onChange={(e) => setFacilityId(e.target.value)}
                  className="mt-1 block w-full max-w-md rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
                >
                  {facilities.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
            {selected && (
              <div className="mt-4 space-y-2 text-sm text-slate-700">
                <p>
                  <span className="font-medium text-slate-900">Name:</span> {selected.name}
                </p>
                <p>
                  <span className="font-medium text-slate-900">Address:</span> {selected.address}
                </p>
                <p>
                  <span className="font-medium text-slate-900">Description:</span>{" "}
                  {selected.description}
                </p>
              </div>
            )}
          </>
        )}
      </section>

      <section className="rounded-xl border border-slate-200 bg-slate-50 p-5">
        <h2 className="text-lg font-semibold text-slate-900">Add availability</h2>
        <form onSubmit={addAvailability} className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label className="text-xs font-medium text-slate-600">Start</label>
            <input
              type="date"
              required
              value={avForm.start}
              onChange={(e) => setAvForm((s) => ({ ...s, start: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600">End</label>
            <input
              type="date"
              required
              value={avForm.end}
              onChange={(e) => setAvForm((s) => ({ ...s, end: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600">Price / day</label>
            <input
              type="number"
              min={0}
              step={1}
              required
              value={avForm.price}
              onChange={(e) => setAvForm((s) => ({ ...s, price: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600">Care level</label>
            <select
              value={avForm.careLevel}
              onChange={(e) => setAvForm((s) => ({ ...s, careLevel: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              <option value="Basic">Basic</option>
              <option value="Assisted">Assisted</option>
              <option value="Memory Care">Memory Care</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Add Availability
            </button>
          </div>
        </form>
      </section>

      <section className="rounded-xl border border-slate-200 bg-slate-50 p-5">
        <h2 className="text-lg font-semibold text-slate-900">Current availability</h2>
        {allAvailability.length === 0 ? (
          <p className="mt-2 text-sm text-slate-600">No open slots yet.</p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-200 text-sm">
            {allAvailability.map((a) => (
              <li key={a.id} className="py-2 text-slate-700">
                <span className="font-medium text-slate-900">{a.facilityName}</span> —{" "}
                {a.startDate} → {a.endDate} · ${a.pricePerDay}/day · {a.careLevel}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-xl border border-slate-200 bg-slate-50 p-5">
        <h2 className="text-lg font-semibold text-slate-900">Booking requests</h2>
        {bookings.length === 0 ? (
          <p className="mt-2 text-sm text-slate-600">No requests yet.</p>
        ) : (
          <ul className="mt-4 space-y-4">
            {bookings.map((b) => (
              <li
                key={b.id}
                className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-700"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-slate-900">{b.caregiverName}</p>
                    <p className="text-slate-600">
                      {b.facilityName} · Patient: {b.patientName}
                    </p>
                    <p className="text-slate-600">
                      {b.startDate} — {b.endDate}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-wide text-slate-500">
                      {b.status}
                    </p>
                  </div>
                  {b.status === "pending" && (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => patchBooking(b.id, "approve")}
                        className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => patchBooking(b.id, "reject")}
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
