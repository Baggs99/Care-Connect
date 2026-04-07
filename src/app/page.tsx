import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-lg px-4 py-16 sm:px-6">
      <p className="text-center text-sm font-medium uppercase tracking-wide text-blue-700">Care Connect</p>
      <h1 className="mt-3 text-center text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        Find care facilities near you
      </h1>
      <p className="mt-3 text-center text-slate-600">
        Enter a ZIP code to see nearby residential care homes on a map (demo data).
      </p>

      <form
        action="/search"
        method="get"
        className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <label htmlFor="zip" className="block text-sm font-medium text-slate-700">
          ZIP code
        </label>
        <input
          id="zip"
          name="zip"
          type="text"
          inputMode="numeric"
          pattern="[0-9]{5}"
          maxLength={5}
          placeholder="e.g. 02864"
          required
          className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-lg tracking-wide text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        />
        <button
          type="submit"
          className="mt-4 w-full rounded-lg bg-blue-600 py-3 text-base font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          Search
        </button>
      </form>

      <p className="mt-8 text-center text-xs text-slate-500">
        Demo ZIPs:{" "}
        <Link href="/search?zip=02864" className="text-blue-600 hover:underline">
          02864
        </Link>
        ,{" "}
        <Link href="/search?zip=06511" className="text-blue-600 hover:underline">
          06511
        </Link>
        ,{" "}
        <Link href="/search?zip=02108" className="text-blue-600 hover:underline">
          02108
        </Link>
        , or any of the 100 most populated ZIPs in the U.S. (e.g.{" "}
        <Link href="/search?zip=08701" className="text-blue-600 hover:underline">
          08701
        </Link>
        ,{" "}
        <Link href="/search?zip=77494" className="text-blue-600 hover:underline">
          77494
        </Link>
        ).
      </p>
    </main>
  );
}
