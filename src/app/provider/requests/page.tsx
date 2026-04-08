"use client";

import { useMemo } from "react";
import { useProviderPortal } from "../ProviderPortalContext";
import type { ProviderRequestStatus } from "@/types/provider";

function todayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatDate(iso: string) {
  try {
    return new Date(iso + "T12:00:00").toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

function StatusBadge({ status }: { status: ProviderRequestStatus }) {
  const styles: Record<ProviderRequestStatus, string> = {
    pending: "bg-amber-50 text-amber-900 ring-amber-200",
    accepted: "bg-emerald-50 text-emerald-900 ring-emerald-200",
    declined: "bg-slate-100 text-slate-700 ring-slate-200",
  };
  const labels: Record<ProviderRequestStatus, string> = {
    pending: "Pending",
    accepted: "Accepted",
    declined: "Declined",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}

export default function ProviderRequestsPage() {
  const { requests, acceptRequest, declineRequest } = useProviderPortal();
  const today = todayISO();

  const sortedPending = useMemo(
    () => requests.filter((r) => r.status === "pending"),
    [requests]
  );

  const other = useMemo(
    () => requests.filter((r) => r.status !== "pending"),
    [requests]
  );

  const upcomingStays = useMemo(
    () =>
      requests
        .filter((r) => r.status === "accepted" && r.requestedEnd >= today)
        .sort((a, b) => a.requestedStart.localeCompare(b.requestedStart)),
    [requests, today]
  );

  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Requests</h2>
        <p className="mt-1 text-sm text-slate-600">
          Sample family inquiries for your demo. Accept or decline to update this session only.
        </p>
      </div>

      <section>
        <h3 className="text-sm font-semibold text-slate-900">Needs your response</h3>
        {sortedPending.length === 0 ? (
          <p className="mt-3 rounded-xl border border-slate-200 bg-white px-4 py-8 text-center text-sm text-slate-500 shadow-sm">
            You’re all caught up — no pending requests right now.
          </p>
        ) : (
          <ul className="mt-4 space-y-4">
            {sortedPending.map((r) => (
              <li
                key={r.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900">{r.contactName}</p>
                    <p className="mt-1 text-sm text-slate-600">
                      {formatDate(r.requestedStart)} – {formatDate(r.requestedEnd)}
                    </p>
                  </div>
                  <StatusBadge status={r.status} />
                </div>
                <p className="mt-2 text-xs font-medium uppercase tracking-wide text-slate-500">
                  Care type
                </p>
                <p className="text-sm text-slate-800">{r.careType}</p>
                <p className="mt-3 text-xs font-medium uppercase tracking-wide text-slate-500">
                  Message
                </p>
                <p className="text-sm leading-relaxed text-slate-700">{r.notes}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => acceptRequest(r.id)}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
                  >
                    Accept
                  </button>
                  <button
                    type="button"
                    onClick={() => declineRequest(r.id)}
                    className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm hover:bg-slate-50"
                  >
                    Decline
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h3 className="text-sm font-semibold text-slate-900">Upcoming stays</h3>
        <p className="mt-1 text-xs text-slate-500">
          Accepted requests with an end date on or after today.
        </p>
        {upcomingStays.length === 0 ? (
          <p className="mt-3 rounded-xl border border-slate-200 bg-white px-4 py-8 text-center text-sm text-slate-500 shadow-sm">
            No upcoming stays yet. Accept a request to see it here.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white shadow-sm">
            {upcomingStays.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                <div>
                  <p className="font-medium text-slate-900">{r.contactName}</p>
                  <p className="text-sm text-slate-600">
                    {formatDate(r.requestedStart)} – {formatDate(r.requestedEnd)} · {r.careType}
                  </p>
                </div>
                <StatusBadge status="accepted" />
              </li>
            ))}
          </ul>
        )}
      </section>

      {other.length > 0 && (
        <section>
          <h3 className="text-sm font-semibold text-slate-900">Past decisions</h3>
          <ul className="mt-4 space-y-3">
            {other.map((r) => (
              <li
                key={r.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 bg-white px-4 py-3 text-sm shadow-sm"
              >
                <span className="font-medium text-slate-800">{r.contactName}</span>
                <span className="text-slate-600">
                  {formatDate(r.requestedStart)} – {formatDate(r.requestedEnd)}
                </span>
                <StatusBadge status={r.status} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
