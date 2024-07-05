import { Place } from "@/gql/graphql";

import { Transportation } from "./";

export type DepartureTimeQueryInputs = {
  transportation: Transportation;
  departure: Place;
  arrival: Place;
  arrivalTime: string;
};
