import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { searchFacilities } from "@/lib/search-facilities";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const result = await searchFacilities({
    location: searchParams.get("location"),
    start: searchParams.get("start"),
    end: searchParams.get("end"),
    careLevels: searchParams.get("careLevels")?.split(",").filter(Boolean),
    minPrice: searchParams.get("minPrice"),
    maxPrice: searchParams.get("maxPrice"),
    maxDistance: searchParams.get("maxDistance"),
  });
  return NextResponse.json(result);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "provider") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    const address = String(body.address ?? "").trim();
    const description = String(body.description ?? "").trim();
    const careLevels = Array.isArray(body.careLevels) ? body.careLevels.map(String) : [];

    if (!name || !address) {
      return NextResponse.json({ error: "Name and address required" }, { status: 400 });
    }

    const facility = await prisma.facility.create({
      data: {
        name,
        address,
        description: description || "No description yet.",
        careLevels: careLevels.length ? careLevels : ["Basic"],
        ownerId: session.user.id,
      },
    });

    return NextResponse.json(facility);
  } catch {
    return NextResponse.json({ error: "Failed to create facility" }, { status: 500 });
  }
}
