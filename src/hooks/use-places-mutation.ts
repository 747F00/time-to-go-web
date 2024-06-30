import useSWRMutation from "swr/mutation";

import { graphql } from "@/gql";
import { client } from "@/utilities";

type TriggerArgs = {
  latitude: string;
  longitude: string;
  placeName: string;
};

export function usePlacesMutation() {
  const query = graphql(`
    query Places($long: String, $lat: String, $placeName: String) {
      places(long: $long, lat: $lat, placeName: $placeName) {
        id
        name
        address
      }
    }
  `);
  return useSWRMutation(
    ["places"] as const,
    async (_, { arg }: { arg: TriggerArgs }) => {
      const { latitude, longitude, placeName } = arg;
      const queryResult = await client.request(query, {
        long: latitude,
        lat: longitude,
        placeName,
      });
      return queryResult.places;
    }
  );
}
