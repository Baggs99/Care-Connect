import type {
  AvailabilityWindow,
  ProviderFacility,
  ProviderRequest,
} from "@/types/provider";

export const INITIAL_PROVIDER_FACILITY: ProviderFacility = {
  name: "Maple Grove Care Home",
  street: "42 Broad St",
  city: "Cumberland",
  state: "RI",
  zip: "02864",
  careTypes: ["Assisted living", "Short-stay respite", "Memory care"],
  pricePerDay: 198,
  totalBeds: 12,
  bedsAvailable: 4,
  description:
    "Family-run residential care with 24-hour staffing, home-cooked meals, and quiet outdoor space. We specialize in dignified support for older adults and short respite stays.",
  phone: "(401) 555-0142",
  email: "hello@maplegrovecare.demo",
};

export const INITIAL_AVAILABILITY_WINDOWS: AvailabilityWindow[] = [
  {
    id: "av-1",
    startDate: "2026-04-10",
    endDate: "2026-04-30",
    bedsAvailable: 2,
    careType: "Assisted living",
  },
  {
    id: "av-2",
    startDate: "2026-05-01",
    endDate: "2026-05-20",
    bedsAvailable: 1,
    careType: "Short-stay respite",
  },
  {
    id: "av-3",
    startDate: "2026-06-01",
    endDate: "2026-08-31",
    bedsAvailable: 3,
    careType: "Memory care",
  },
];

export const INITIAL_PROVIDER_REQUESTS: ProviderRequest[] = [
  {
    id: "req-1",
    contactName: "Sarah M. (daughter)",
    requestedStart: "2026-04-14",
    requestedEnd: "2026-04-21",
    careType: "Short-stay respite",
    notes:
      "Looking for a week of respite while I travel. Mom uses a walker and takes morning medications.",
    status: "pending",
  },
  {
    id: "req-2",
    contactName: "James Chen",
    requestedStart: "2026-05-03",
    requestedEnd: "2026-05-17",
    careType: "Assisted living",
    notes: "Evaluating options for my father; would like a tour if possible.",
    status: "pending",
  },
  {
    id: "req-3",
    contactName: "Patricia Lopez",
    requestedStart: "2026-03-01",
    requestedEnd: "2026-03-15",
    careType: "Assisted living",
    notes: "Trial stay — went well, thank you!",
    status: "accepted",
  },
  {
    id: "req-4",
    contactName: "Michael O’Neil",
    requestedStart: "2026-04-01",
    requestedEnd: "2026-04-30",
    careType: "Memory care",
    notes: "Needed secured unit; timing no longer works for our family.",
    status: "declined",
  },
  {
    id: "req-5",
    contactName: "Elena Ruiz",
    requestedStart: "2026-04-20",
    requestedEnd: "2026-04-27",
    careType: "Short-stay respite",
    notes: "Mom is flying in for a week; we’d love the same room as our tour if possible.",
    status: "accepted",
  },
];
