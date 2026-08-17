import type { SearchPlacesInput } from "./types.ts";

export function buildSearchPlacesUrl(input: SearchPlacesInput): string {
  const params = new URLSearchParams();
  params.set("placeName", input.placeName);

  if (input.long !== undefined) {
    params.set("long", input.long.toString());
  }
  if (input.lat !== undefined) {
    params.set("lat", input.lat.toString());
  }

  return `/places?${params.toString()}`;
}
