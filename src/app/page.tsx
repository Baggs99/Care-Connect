import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Find short-term care for your loved one
        </h1>
        <p className="mt-3 text-lg text-slate-600">
          Book trusted respite care stays in minutes
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-xl rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
        <form action="/search" method="get" className="space-y-4">
          <div>
            <label htmlFor="location" className="block text-sm font-medium text-slate-700">
              Location
            </label>
            <input
              id="location"
              name="location"
              type="text"
              placeholder="City or ZIP"
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="start" className="block text-sm font-medium text-slate-700">
                Start date
              </label>
              <input
                id="start"
                name="start"
                type="date"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label htmlFor="end" className="block text-sm font-medium text-slate-700">
                End date
              </label>
              <input
                id="end"
                name="end"
                type="date"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-2.5 font-medium text-white hover:bg-blue-700"
          >
            Search
          </button>
        </form>
      </div>

      <p className="mt-10 text-center text-sm text-slate-500">
        Stays are typically 3–9 days.{" "}
        <Link href="/search" className="text-blue-600 hover:underline">
          Browse all listings
        </Link>
      </p>
    </main>
  );
}
