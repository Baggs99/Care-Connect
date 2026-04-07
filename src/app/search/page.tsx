import Link from "next/link";
import { searchFacilities } from "@/lib/search-facilities";
import { SearchFilters } from "./SearchFilters";

const CARE_OPTIONS = ["Basic", "Assisted", "Memory Care"] as const;

type Props = {
  searchParams: Promise<{
    location?: string;
    start?: string;
    end?: string;
    careLevels?: string;
    minPrice?: string;
    maxPrice?: string;
    maxDistance?: string;
    booked?: string;
  }>;
};

export default async function SearchPage({ searchParams }: Props) {
  const sp = await searchParams;
  const careLevels = sp.careLevels?.split(",").filter(Boolean) ?? [];

  const facilities = await searchFacilities({
    location: sp.location ?? null,
    start: sp.start ?? null,
    end: sp.end ?? null,
    careLevels: careLevels.length ? careLevels : undefined,
    minPrice: sp.minPrice ?? null,
    maxPrice: sp.maxPrice ?? null,
    maxDistance: sp.maxDistance ?? null,
  });

  return (
    <main className="mx-auto flex min-h-[calc(100vh-3.5rem)] max-w-6xl gap-6 px-4 py-8 sm:px-6">
      <aside className="hidden w-56 shrink-0 lg:block">
        <div className="sticky top-8 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h2 className="text-sm font-semibold text-slate-900">Filters</h2>
          <SearchFilters
            initial={{
              location: sp.location ?? "",
              start: sp.start ?? "",
              end: sp.end ?? "",
              careLevels,
              minPrice: sp.minPrice ?? "",
              maxPrice: sp.maxPrice ?? "",
              maxDistance: sp.maxDistance ?? "",
            }}
            careOptions={[...CARE_OPTIONS]}
            variant="desktop"
          />
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="mb-6 lg:hidden">
          <details className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <summary className="cursor-pointer text-sm font-semibold text-slate-900">
              Filters
            </summary>
            <div className="mt-4">
              <SearchFilters
                initial={{
                  location: sp.location ?? "",
                  start: sp.start ?? "",
                  end: sp.end ?? "",
                  careLevels,
                  minPrice: sp.minPrice ?? "",
                  maxPrice: sp.maxPrice ?? "",
                  maxDistance: sp.maxDistance ?? "",
                }}
                careOptions={[...CARE_OPTIONS]}
                variant="mobile"
              />
            </div>
          </details>
        </div>

        {sp.booked === "1" && (
          <div className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-900">
            Booking request sent. The provider will review and respond soon.
          </div>
        )}

        <h1 className="text-xl font-semibold text-slate-900">Respite stays</h1>
        <p className="mt-1 text-sm text-slate-600">
          {facilities.length} {facilities.length === 1 ? "home" : "homes"} available
        </p>

        <ul className="mt-6 space-y-4">
          {facilities.length === 0 && (
            <li className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center text-slate-600">
              No matches. Try widening your dates or filters, or{" "}
              <Link href="/search" className="text-blue-600 hover:underline">
                view all
              </Link>
              .
            </li>
          )}
          {facilities.map((f) => (
            <li
              key={f.id}
              className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h2 className="font-semibold text-slate-900">{f.name}</h2>
                <p className="mt-1 text-sm text-slate-600">
                  ${f.pricePerDay}/day · {f.mockDistanceMiles} mi ·{" "}
                  <span className="inline-block rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-800">
                    {f.careLevelTag}
                  </span>
                </p>
              </div>
              <Link
                href={`/facility/${f.id}?start=${encodeURIComponent(sp.start ?? "")}&end=${encodeURIComponent(sp.end ?? "")}`}
                className="inline-flex shrink-0 justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                View Details
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
