import type { Place, Transportation } from "../types/api.ts";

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
