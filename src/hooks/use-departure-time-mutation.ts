import useSWRMutation from "swr/mutation";

import { graphql } from "@/gql";
import { Place } from "@/gql/graphql";
import { client } from "@/utilities";

type TriggerArgs = {
  departure: Place;
  arrival: Place;
  arrivalTime: string;
  transportation: string;
};

export function useDepartureTimeMutation() {
  const query = graphql(`
    query DepartureTime(
      $departure: PlaceInput
      $arrival: PlaceInput
      $arrivalTime: String
      $trans: String
    ) {
      departureTime(
        departure: $departure
        arrival: $arrival
        arrivalTime: $arrivalTime
        trans: $trans
      )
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
        trans: transportation,
      });
      return queryResult.departureTime;
    }
  );
}
