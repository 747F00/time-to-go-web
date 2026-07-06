export const Transportation = {
  Pubtrans: "PUBTRANS",
  Bike: "BIKE",
  Car: "CAR",
  Walk: "WALK",
} as const;

export type Transportation =
  (typeof Transportation)[keyof typeof Transportation];

export type Place = {
  id: string;
  name: string;
  address: string;
  longitude?: number;
  latitude?: number;
};

export type Vehicle = {
  name: string;
  color: string;
  darkColor: string;
  departure: string;
  arrival: string;
};

export type RouteType =
  | "SUBWAY"
  | "BUS"
  | "WALKING"
  | "ETC"
  | "EXPRESSBUS"
  | "TRAIN";

export type Route = {
  type: RouteType;
  duration: number;
  vehicles: Vehicle[];
};

export type Path = {
  departureTime: string;
  duration: number;
  routes: Route[];
};
