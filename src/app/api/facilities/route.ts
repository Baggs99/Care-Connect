type MockFacility = {
  id: string;
  name: string;
  city: string;
  state: string;
  zip: string;
  bedsAvailable: number;
  lat: number;
  lng: number;
};

/** Static mock data — no database or env vars required. */
const MOCK_FACILITIES: MockFacility[] = [
  {
    id: "ri-02864-1",
    name: "Sunrise Care Home",
    city: "Cumberland",
    state: "RI",
    zip: "02864",
    bedsAvailable: 3,
    lat: 41.9312,
    lng: -71.3885,
  },
  {
    id: "ri-02864-2",
    name: "Harbor View Senior Residence",
    city: "Cumberland",
    state: "RI",
    zip: "02864",
    bedsAvailable: 1,
    lat: 41.924,
    lng: -71.401,
  },
  {
    id: "ri-02864-3",
    name: "Cedar Lane Memory Support",
    city: "Cumberland",
    state: "RI",
    zip: "02864",
    bedsAvailable: 5,
    lat: 41.918,
    lng: -71.395,
  },
  {
    id: "ri-02864-4",
    name: "Diamond Hill Rest Home",
    city: "Cumberland",
    state: "RI",
    zip: "02864",
    bedsAvailable: 2,
    lat: 41.922,
    lng: -71.382,
  },
  {
    id: "ri-02903-1",
    name: "Providence River Care Home",
    city: "Providence",
    state: "RI",
    zip: "02903",
    bedsAvailable: 4,
    lat: 41.826,
    lng: -71.418,
  },
  {
    id: "ct-06511-1",
    name: "Elm City Assisted Living",
    city: "New Haven",
    state: "CT",
    zip: "06511",
    bedsAvailable: 6,
    lat: 41.308,
    lng: -72.925,
  },
  {
    id: "ma-02108-1",
    name: "Beacon Hill Care Residence",
    city: "Boston",
    state: "MA",
    zip: "02108",
    bedsAvailable: 0,
    lat: 42.36,
    lng: -71.055,
  },
  {
    id: "ma-02108-2",
    name: "Charles Street Respite House",
    city: "Boston",
    state: "MA",
    zip: "02108",
    bedsAvailable: 2,
    lat: 42.357,
    lng: -71.062,
  },
];

function normalizeZipParam(value: string | null): string | null {
  if (value == null || value === "") return null;
  const digits = value.replace(/\D/g, "");
  if (digits.length < 5) return null;
  return digits.slice(0, 5);
}

export async function GET(req: Request) {
  console.log("Mock facilities API hit");

  const { searchParams } = new URL(req.url);
  const zipFilter =
    normalizeZipParam(searchParams.get("zip")) ??
    normalizeZipParam(searchParams.get("location"));

  const data = zipFilter
    ? MOCK_FACILITIES.filter((f) => f.zip === zipFilter)
    : MOCK_FACILITIES;

  return Response.json(data);
}
