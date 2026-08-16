import useSWRMutation from "swr/mutation";

import { getDepartureTime } from "@/utilities";

import type { Place, Transportation } from "@/types/api";

type TriggerArgs = {
  departure: Place;
  arrival: Place;
  arrivalTime: string;
  transportation: Transportation;
};

export function useDepartureTimeMutation() {
  return useSWRMutation(
    ["departureTime"] as const,
    async (_, { arg }: { arg: TriggerArgs }) => {
      const { departure, arrival, arrivalTime, transportation } = arg;
      return getDepartureTime({
        departure_longitude: departure.longitude.toString(),
        departure_latitude: departure.latitude.toString(),
        departure_id: departure.id,
        departure_name: departure.name,
        departure_address: departure.address,
        arrival_longitude: arrival.longitude.toString(),
        arrival_latitude: arrival.latitude.toString(),
        arrival_id: arrival.id,
        arrival_name: arrival.name,
        arrival_address: arrival.address,
        arrival_time: arrivalTime,
        transportation,
      });
    },
    { throwOnError: false },
  );
}
