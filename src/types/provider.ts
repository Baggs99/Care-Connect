export type ProviderFacility = {
  name: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  careTypes: string[];
  pricePerDay: number;
  totalBeds: number;
  bedsAvailable: number;
  description: string;
  phone: string;
  email: string;
};

export type AvailabilityWindow = {
  id: string;
  startDate: string;
  endDate: string;
  bedsAvailable: number;
  careType: string;
};

export type ProviderRequestStatus = "pending" | "accepted" | "declined";

export type ProviderRequest = {
  id: string;
  contactName: string;
  requestedStart: string;
  requestedEnd: string;
  careType: string;
  notes: string;
  status: ProviderRequestStatus;
};
