import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type SearchFacilityResult = {
  id: string;
  name: string;
  address: string;
  description: string;
  careLevels: string[];
  pricePerDay: number;
  careLevelTag: string;
  mockDistanceMiles: number;
};

function parseDate(s: string | null | undefined): Date | null {
  if (!s) return null;
  const d = new Date(s + "T12:00:00.000Z");
  return Number.isNaN(d.getTime()) ? null : d;
}

function stableDistance(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 997;
  return 3 + (h % 13);
}

export async function searchFacilities(params: {
  location?: string | null;
  start?: string | null;
  end?: string | null;
  careLevels?: string[];
  minPrice?: string | null;
  maxPrice?: string | null;
  maxDistance?: string | null;
}): Promise<SearchFacilityResult[]> {
  const location = params.location?.trim() || "";
  const start = parseDate(params.start ?? null);
  const end = parseDate(params.end ?? null);
  const careLevels = params.careLevels?.filter(Boolean) ?? [];
  const min = params.minPrice ? parseFloat(params.minPrice) : undefined;
  const max = params.maxPrice ? parseFloat(params.maxPrice) : undefined;

  const availabilityFilter: Record<string, unknown> = {};

  if (start && end) {
    availabilityFilter.startDate = { lte: start };
    availabilityFilter.endDate = { gte: end };
  }
  if (careLevels.length > 0) {
    availabilityFilter.careLevel = { in: careLevels };
  }
  const priceFilter: { gte?: number; lte?: number } = {};
  if (min !== undefined && !Number.isNaN(min)) priceFilter.gte = min;
  if (max !== undefined && !Number.isNaN(max)) priceFilter.lte = max;
  if (Object.keys(priceFilter).length > 0) {
    availabilityFilter.pricePerDay = priceFilter;
  }

  const hasAvailabilityConstraints = Object.keys(availabilityFilter).length > 0;

  const availWhere = availabilityFilter as Prisma.AvailabilityWhereInput;

  const where: Prisma.FacilityWhereInput = {};

  if (location) {
    where.OR = [
      { name: { contains: location, mode: "insensitive" } },
      { address: { contains: location, mode: "insensitive" } },
    ];
  }

  if (hasAvailabilityConstraints) {
    where.availability = { some: availWhere };
  }

  const facilities = await prisma.facility.findMany({
    where,
    include: {
      availability: hasAvailabilityConstraints ? { where: availWhere } : true,
    },
    orderBy: { name: "asc" },
  });

  const maxDist = params.maxDistance ? parseInt(params.maxDistance, 10) : NaN;
  const useDist = !Number.isNaN(maxDist) && maxDist > 0;

  const mapped = facilities.map((f) => {
    const avs = f.availability;
    const prices = avs.map((a) => a.pricePerDay);
    const minP = prices.length ? Math.min(...prices) : 0;
    const careTags = [...new Set([...f.careLevels, ...avs.map((a) => a.careLevel)])];
    return {
      id: f.id,
      name: f.name,
      address: f.address,
      description: f.description,
      careLevels: f.careLevels,
      pricePerDay: minP,
      careLevelTag: careTags[0] ?? "Basic",
      mockDistanceMiles: stableDistance(f.id),
    };
  });

  if (useDist) {
    return mapped.filter((r) => r.mockDistanceMiles <= maxDist);
  }
  return mapped;
}
