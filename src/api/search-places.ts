import type { Place } from "../types/api.ts";
import { apiFetch } from "./api-fetch.ts";
import { buildSearchPlacesUrl } from "./build-search-places-url.ts";
import { handleResponse } from "./handle-response.ts";
import type { SearchPlacesInput } from "./types.ts";

export async function searchPlaces(
  input: SearchPlacesInput
): Promise<Place[]> {
  const response = await apiFetch(buildSearchPlacesUrl(input));
  return handleResponse<Place[]>(response);
}
