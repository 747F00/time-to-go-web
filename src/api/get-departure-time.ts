import type { Path } from "../types/api.ts";
import { apiFetch } from "./api-fetch.ts";
import { buildDepartureTimeUrl } from "./build-departure-time-url.ts";
import { handleResponse } from "./handle-response.ts";
import type { GetDepartureTimeInput } from "./types.ts";

export async function getDepartureTime(
  input: GetDepartureTimeInput
): Promise<Path> {
  const response = await apiFetch(buildDepartureTimeUrl(input));
  return handleResponse<Path>(response);
}
