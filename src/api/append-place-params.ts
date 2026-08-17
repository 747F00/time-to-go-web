import type { Place } from "../types/api.ts";

export function appendPlaceParams(
  params: URLSearchParams,
  prefix: "departure" | "arrival",
  place: Place
) {
  params.set(`${prefix}_id`, place.id);
  params.set(`${prefix}_name`, place.name);
  params.set(`${prefix}_address`, place.address);

  if (place.longitude !== undefined && place.latitude !== undefined) {
    params.set(`${prefix}_longitude`, place.longitude.toString());
    params.set(`${prefix}_latitude`, place.latitude.toString());
  }
}
