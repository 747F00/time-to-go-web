import returnFetch from "return-fetch";

import { env } from "../entities/env.ts";
import type { Path, Place } from "../types/api.ts";
import { Transportation } from "../types/api.ts";

const apiFetch = returnFetch({
  baseUrl: env.API_ENDPOINT,
  headers: {
    Accept: "application/json",
  },
});

export type SearchPlacesInput = {
  placeName: string;
  long?: number;
  lat?: number;
};

export type GetDepartureTimeInput = {
  departure: Place;
  arrival: Place;
  arrivalTime: string;
  transportation: Transportation;
};

class ApiError extends Error {
  public readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function appendPlaceParams(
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

export function buildDepartureTimeUrl(input: GetDepartureTimeInput): string {
  const params = new URLSearchParams();
  appendPlaceParams(params, "departure", input.departure);
  appendPlaceParams(params, "arrival", input.arrival);
  params.set("arrival_time", input.arrivalTime);
  params.set("transportation", input.transportation);
  return `/departure-time?${params.toString()}`;
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    if (response.status === 403) {
      throw new ApiError(
        "프론트엔드 주소가 백엔드 CORS 허용 목록에 없어요. spring.cors.allowed-origins 설정을 확인해 주세요.",
        response.status
      );
    }

    const body = (await response.json().catch(() => ({}))) as {
      message?: string;
    };
    throw new ApiError(
      body.message ?? `Request failed with status ${response.status}`,
      response.status
    );
  }
  return response.json() as Promise<T>;
}

export async function searchPlaces(input: SearchPlacesInput): Promise<Place[]> {
  const response = await apiFetch(buildSearchPlacesUrl(input));
  return handleResponse<Place[]>(response);
}

export async function getDepartureTime(
  input: GetDepartureTimeInput
): Promise<Path> {
  const response = await apiFetch(buildDepartureTimeUrl(input));
  return handleResponse<Path>(response);
}

export { ApiError };
