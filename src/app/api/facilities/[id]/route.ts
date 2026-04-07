import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const facility = await prisma.facility.findUnique({
    where: { id },
    include: {
      availability: { orderBy: { startDate: "asc" } },
    },
  });

  if (!facility) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const prices = facility.availability.map((a) => a.pricePerDay);
  const minPrice = prices.length ? Math.min(...prices) : 0;

  return NextResponse.json({
    ...facility,
    displayPricePerDay: minPrice,
  });
}
