import { env } from "@/entities";
import { DepartureTimeResult, Place, Transportation } from "@/types/api";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

async function request<T>(
  path: string,
  params: Record<string, string | undefined>,
): Promise<T> {
  const url = new URL(path, env.API_BASE_URL);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      url.searchParams.set(key, value);
    }
  }

  const response = await fetch(url.toString());
  if (!response.ok) {
    const body: unknown = await response.json().catch(() => null);
    const message =
      body !== null &&
      typeof body === "object" &&
      "message" in body &&
      typeof body.message === "string"
        ? body.message
        : "요청을 처리할 수 없어요.";
    throw new ApiError(message, response.status);
  }

  return response.json() as Promise<T>;
}

export function getPlaces(params: {
  placeName: string;
  long?: string;
  lat?: string;
}) {
  return request<Place[]>("/places", params);
}

export function getDepartureTime(params: {
  departure_longitude: string;
  departure_latitude: string;
  departure_id: string;
  departure_name: string;
  departure_address: string;
  arrival_longitude: string;
  arrival_latitude: string;
  arrival_id: string;
  arrival_name: string;
  arrival_address: string;
  arrival_time: string;
  transportation: Transportation;
}) {
  return request<DepartureTimeResult>("/departure-time", params);
}
