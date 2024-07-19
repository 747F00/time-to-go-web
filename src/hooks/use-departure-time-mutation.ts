import useSWRMutation from "swr/mutation";

import { graphql } from "@/gql";
import { Place, Transportation } from "@/gql/graphql";
import { client } from "@/utilities";

type TriggerArgs = {
  departure: Place;
  arrival: Place;
  arrivalTime: string;
  transportation: Transportation;
};

export function useDepartureTimeMutation() {
  const query = graphql(`
    query DepartureTime(
      $departure: PlaceInput
      $arrival: PlaceInput
      $arrivalTime: String
      $transportation: Transportation
    ) {
      departureTime(
        departure: $departure
        arrival: $arrival
        arrivalTime: $arrivalTime
        transportation: $transportation
      ) {
        departureTime
        duration
        routes {
          type
          duration
          vehicles {
            name
            color
            darkColor
            departure
            arrival
          }
        }
      }
    }
  `);
  return useSWRMutation(
    ["departureTime"] as const,
    async (_, { arg }: { arg: TriggerArgs }) => {
      const { departure, arrival, arrivalTime, transportation } = arg;
      const queryResult = await client.request(query, {
        departure,
        arrival,
        arrivalTime,
        transportation,
      });
      return queryResult.departureTime;
    },
    { throwOnError: false }
  );
}
