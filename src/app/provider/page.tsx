"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useProviderPortal } from "./ProviderPortalContext";

function todayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export default function ProviderDashboardPage() {
  const { facility, windows, requests } = useProviderPortal();

  const stats = useMemo(() => {
    const today = todayISO();
    const pending = requests.filter((r) => r.status === "pending").length;
    const upcomingStays = requests.filter(
      (r) => r.status === "accepted" && r.requestedEnd >= today
    ).length;
    const activeWindows = windows.length;
    return { pending, upcomingStays, activeWindows };
  }, [requests, windows]);

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Your listing</h2>
        <p className="mt-1 text-sm text-slate-600">
          This is how families see you in search (demo preview).
        </p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Facility name
            </dt>
            <dd className="mt-1 font-medium text-slate-900">{facility.name}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Location</dt>
            <dd className="mt-1 text-slate-700">
              {facility.street}, {facility.city}, {facility.state} {facility.zip}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Description
            </dt>
            <dd className="mt-1 text-sm leading-relaxed text-slate-700">{facility.description}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Care types
            </dt>
            <dd className="mt-1 flex flex-wrap gap-2">
              {facility.careTypes.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-800"
                >
                  {t}
                </span>
              ))}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Price / day
            </dt>
            <dd className="mt-1 font-medium text-slate-900">${facility.pricePerDay}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Total beds
            </dt>
            <dd className="mt-1 text-slate-900">{facility.totalBeds}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Beds available now
            </dt>
            <dd className="mt-1 text-slate-900">{facility.bedsAvailable}</dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/provider/profile"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            Edit profile
          </Link>
          <Link
            href="/provider/availability"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm hover:bg-slate-50"
          >
            Manage availability
          </Link>
          <Link
            href="/provider/requests"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm hover:bg-slate-50"
          >
            View requests
          </Link>
        </div>
      </section>

      <section>
        <h2 className="sr-only">Summary</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Link
            href="/provider/requests"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <p className="text-sm font-medium text-slate-500">Pending requests</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">{stats.pending}</p>
            <p className="mt-2 text-xs text-blue-600">Review inquiries →</p>
          </Link>
          <Link
            href="/provider/requests"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <p className="text-sm font-medium text-slate-500">Upcoming stays</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">{stats.upcomingStays}</p>
            <p className="mt-2 text-xs text-blue-600">From accepted requests →</p>
          </Link>
          <Link
            href="/provider/availability"
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <p className="text-sm font-medium text-slate-500">Active availability windows</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">{stats.activeWindows}</p>
            <p className="mt-2 text-xs text-blue-600">Edit windows →</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
