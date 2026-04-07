import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { DashboardView } from "./DashboardView";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login?callbackUrl=/dashboard");
  if (session.user.role !== "provider") redirect("/");

  const facilities = await prisma.facility.findMany({
    where: { ownerId: session.user.id },
    include: {
      availability: { orderBy: { startDate: "asc" } },
    },
    orderBy: { name: "asc" },
  });

  const facilityIds = facilities.map((f) => f.id);
  const bookings = await prisma.booking.findMany({
    where: { facilityId: { in: facilityIds } },
    include: {
      caregiver: { select: { name: true, email: true } },
      facility: { select: { name: true } },
    },
    orderBy: { startDate: "desc" },
  });

  const payload = {
    facilities: facilities.map((f) => ({
      id: f.id,
      name: f.name,
      address: f.address,
      description: f.description,
      availability: f.availability.map((a) => ({
        id: a.id,
        facilityId: a.facilityId,
        startDate: a.startDate.toISOString().slice(0, 10),
        endDate: a.endDate.toISOString().slice(0, 10),
        pricePerDay: a.pricePerDay,
        careLevel: a.careLevel,
      })),
    })),
    bookings: bookings.map((b) => ({
      id: b.id,
      facilityId: b.facilityId,
      facilityName: b.facility.name,
      caregiverName: b.caregiver.name || b.caregiver.email,
      startDate: b.startDate.toISOString().slice(0, 10),
      endDate: b.endDate.toISOString().slice(0, 10),
      status: b.status,
      patientName: b.patientName,
    })),
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold text-slate-900">Provider dashboard</h1>
      <p className="mt-1 text-sm text-slate-600">Manage your home and booking requests.</p>
      <DashboardView initial={payload} />
    </main>
  );
}
