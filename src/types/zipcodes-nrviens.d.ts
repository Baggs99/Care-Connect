declare module "zipcodes-nrviens" {
  export type ZipLookupResult = {
    zip: string;
    latitude: number;
    longitude: number;
    city: string;
    state: string;
    country?: string;
    fips?: string | number;
    county?: string;
  };

  export function lookup(zip: string): ZipLookupResult | undefined;
}
