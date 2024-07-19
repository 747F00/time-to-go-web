import useSWRMutation from "swr/mutation";

import { graphql } from "@/gql";
import { client } from "@/utilities";

type TriggerArgs = {
  latitude: string;
  longitude: string;
  placename: string;
};

export function usePlacesMutation() {
  const query = graphql(`
    query Places($latitude: String, $longitude: String, $placename: String) {
      places(long: $longitude, lat: $latitude, placeName: $placename) {
        id
        name
        address
        longitude
        latitude
      }
    }
  `);
  return useSWRMutation(
    ["places"] as const,
    async (_, { arg }: { arg: TriggerArgs }) => {
      const { latitude, longitude, placename } = arg;
      const queryResult = await client.request(query, {
        longitude,
        latitude,
        placename,
      });
      return queryResult.places;
    }
  );
}
