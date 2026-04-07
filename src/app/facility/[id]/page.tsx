import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { BookingSection } from "./BookingSection";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ start?: string; end?: string }>;
};

export default async function FacilityPage({ params, searchParams }: Props) {
  const { id } = await params;
  const sp = await searchParams;

  const facility = await prisma.facility.findUnique({
    where: { id },
    include: { availability: { orderBy: { startDate: "asc" } } },
  });

  if (!facility) notFound();

  const prices = facility.availability.map((a) => a.pricePerDay);
  const displayPrice = prices.length ? Math.min(...prices) : 0;
  const careLabel =
    [...new Set([...facility.careLevels, ...facility.availability.map((a) => a.careLevel)])].join(
      ", "
    ) || "Basic";

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <Link href="/search" className="text-sm text-blue-600 hover:underline">
        ← Back to search
      </Link>

      <article className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <h1 className="text-2xl font-bold text-slate-900">{facility.name}</h1>
        <p className="mt-2 text-slate-600">{facility.address}</p>
        <p className="mt-4 text-lg font-medium text-slate-900">
          From ${displayPrice}/day
        </p>
        <p className="mt-2 text-sm text-slate-600">
          Care levels: <span className="font-medium text-slate-800">{careLabel}</span>
        </p>
        <div className="mt-4 border-t border-slate-200 pt-4">
          <h2 className="text-sm font-semibold text-slate-900">About</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{facility.description}</p>
        </div>
      </article>

      <BookingSection
        facilityId={facility.id}
        defaultStart={sp.start ?? ""}
        defaultEnd={sp.end ?? ""}
      />
    </main>
  );
}
