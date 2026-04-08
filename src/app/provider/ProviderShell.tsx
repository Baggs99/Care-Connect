"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ProviderPortalProvider } from "./ProviderPortalContext";

const NAV = [
  { href: "/provider", label: "Dashboard" },
  { href: "/provider/profile", label: "Profile" },
  { href: "/provider/availability", label: "Availability" },
  { href: "/provider/requests", label: "Requests" },
] as const;

function ProviderSubnav() {
  const pathname = usePathname();

  return (
    <nav className="mb-8 border-b border-slate-200" aria-label="Provider sections">
      <ul className="flex flex-wrap gap-1 sm:gap-6">
        {NAV.map(({ href, label }) => {
          const activeLink =
            href === "/provider" ? pathname === "/provider" : pathname === href;

          return (
            <li key={href}>
              <Link
                href={href}
                className={`inline-block border-b-2 px-1 py-3 text-sm font-medium transition-colors sm:px-0 ${
                  activeLink
                    ? "border-blue-600 text-blue-700"
                    : "border-transparent text-slate-600 hover:text-slate-900"
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function DemoBadge() {
  return (
    <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-900">
      Demo mode
    </span>
  );
}

export function ProviderShell({ children }: { children: React.ReactNode }) {
  return (
    <ProviderPortalProvider>
      <div className="min-h-[calc(100vh-3.5rem)] bg-slate-50/80">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-blue-700">Providers</p>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                Facility portal
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Manage your listing, availability, and family inquiries.
              </p>
            </div>
            <DemoBadge />
          </div>
          <ProviderSubnav />
          {children}
        </div>
      </div>
    </ProviderPortalProvider>
  );
}
