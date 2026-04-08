import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="text-lg font-semibold tracking-tight text-slate-900">
          Care Connect
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/" className="text-slate-600 hover:text-slate-900">
            Find care
          </Link>
          <Link
            href="/provider"
            className="font-medium text-blue-700 hover:text-blue-800"
          >
            For Providers
          </Link>
        </nav>
      </div>
    </header>
  );
}
