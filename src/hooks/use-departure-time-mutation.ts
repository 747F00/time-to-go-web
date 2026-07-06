import useSWRMutation from "swr/mutation";

import { Path, Place, Transportation } from "@/types";
import { getDepartureTime } from "@/utilities";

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
      const result = await getDepartureTime({
        departure,
        arrival,
        arrivalTime,
        transportation,
      });
      return result;
    },
    { throwOnError: false }
  );
}

export type { Path };
