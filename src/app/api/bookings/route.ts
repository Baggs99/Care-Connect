import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

function parseDateOnly(s: string): Date | null {
  const d = new Date(s + "T12:00:00.000Z");
  return Number.isNaN(d.getTime()) ? null : d;
}

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (session.user.role === "provider") {
    const facilities = await prisma.facility.findMany({
      where: { ownerId: session.user.id },
      select: { id: true },
    });
    const ids = facilities.map((f) => f.id);
    const bookings = await prisma.booking.findMany({
      where: { facilityId: { in: ids } },
      include: {
        caregiver: { select: { name: true, email: true } },
        facility: { select: { name: true } },
      },
      orderBy: { startDate: "desc" },
    });
    return NextResponse.json(bookings);
  }

  const bookings = await prisma.booking.findMany({
    where: { caregiverId: session.user.id },
    include: {
      facility: { select: { name: true, address: true } },
    },
    orderBy: { startDate: "desc" },
  });

  return NextResponse.json(bookings);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const facilityId = String(body.facilityId ?? "");
    const start = parseDateOnly(String(body.startDate ?? ""));
    const end = parseDateOnly(String(body.endDate ?? ""));
    const patientName = String(body.patientName ?? "").trim();
    const careNeeds = String(body.careNeeds ?? "").trim();
    const notes = body.notes ? String(body.notes).trim() : null;

    if (!facilityId || !start || !end || !patientName || !careNeeds) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    if (end < start) {
      return NextResponse.json({ error: "Invalid date range" }, { status: 400 });
    }

    const facility = await prisma.facility.findUnique({ where: { id: facilityId } });
    if (!facility) {
      return NextResponse.json({ error: "Facility not found" }, { status: 404 });
    }

    const booking = await prisma.booking.create({
      data: {
        facilityId,
        caregiverId: session.user.id,
        startDate: start,
        endDate: end,
        patientName,
        careNeeds,
        notes,
        status: "pending",
      },
    });

    return NextResponse.json(booking);
  } catch {
    return NextResponse.json({ error: "Failed to create booking" }, { status: 500 });
  }
}
