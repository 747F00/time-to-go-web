import { appendPlaceParams } from "./append-place-params.ts";
import type { GetDepartureTimeInput } from "./types.ts";

export function buildDepartureTimeUrl(
  input: GetDepartureTimeInput
): string {
  const params = new URLSearchParams();
  appendPlaceParams(params, "departure", input.departure);
  appendPlaceParams(params, "arrival", input.arrival);
  params.set("arrival_time", input.arrivalTime);
  params.set("transportation", input.transportation);

  return `/departure-time?${params.toString()}`;
}
