export type Place = {
  id: string;
  name: string;
  address: string;
  longitude: number;
  latitude: number;
};

export type Vehicle = {
  name: string;
  color: string;
  darkColor: string;
  departure: string;
  arrival: string;
};

export type Route = {
  type: string;
  duration: number;
  vehicles: Vehicle[];
};

// Bare LocalDateTime, no offset (e.g. "2026-08-17T08:27:00") — load-bearing
// for Temporal.PlainDateTime.from() in use-calculator.ts. If the backend
// ever adds a timezone/offset here, that call starts throwing.
export type DepartureTimeResult = {
  departureTime: string;
  duration: number;
  routes: Route[];
};

export const Transportation = {
  Pubtrans: "PUBTRANS",
  Bike: "BIKE",
  Car: "CAR",
  Walk: "WALK",
} as const;
export type Transportation = (typeof Transportation)[keyof typeof Transportation];
