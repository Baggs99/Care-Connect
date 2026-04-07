import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

function parseDateOnly(s: string): Date | null {
  const d = new Date(s + "T12:00:00.000Z");
  return Number.isNaN(d.getTime()) ? null : d;
}

export async function GET(req: Request) {
  const session = await auth();
  const { searchParams } = new URL(req.url);
  const facilityId = searchParams.get("facilityId");

  if (facilityId) {
    const rows = await prisma.availability.findMany({
      where: { facilityId },
      orderBy: { startDate: "asc" },
    });
    return NextResponse.json(rows);
  }

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (session.user.role !== "provider") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const facilities = await prisma.facility.findMany({
    where: { ownerId: session.user.id },
    select: { id: true },
  });
  const ids = facilities.map((f) => f.id);
  const rows = await prisma.availability.findMany({
    where: { facilityId: { in: ids } },
    include: { facility: { select: { name: true } } },
    orderBy: { startDate: "asc" },
  });

  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "provider") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const facilityId = String(body.facilityId ?? "");
    const start = parseDateOnly(String(body.startDate ?? ""));
    const end = parseDateOnly(String(body.endDate ?? ""));
    const pricePerDay = parseFloat(String(body.pricePerDay ?? ""));
    const careLevel = String(body.careLevel ?? "Basic").trim();

    if (!facilityId || !start || !end || Number.isNaN(pricePerDay)) {
      return NextResponse.json({ error: "Invalid fields" }, { status: 400 });
    }
    if (end < start) {
      return NextResponse.json({ error: "End date before start" }, { status: 400 });
    }

    const facility = await prisma.facility.findFirst({
      where: { id: facilityId, ownerId: session.user.id },
    });
    if (!facility) {
      return NextResponse.json({ error: "Facility not found" }, { status: 404 });
    }

    const row = await prisma.availability.create({
      data: {
        facilityId,
        startDate: start,
        endDate: end,
        pricePerDay,
        careLevel,
      },
    });

    return NextResponse.json(row);
  } catch {
    return NextResponse.json({ error: "Failed to add availability" }, { status: 500 });
  }
}
