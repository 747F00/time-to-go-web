import useSWRMutation from "swr/mutation";

import { searchPlaces } from "@/utilities";

type TriggerArgs = {
  placeName: string;
  latitude?: number;
  longitude?: number;
};

export function usePlacesMutation() {
  return useSWRMutation(
    ["places"] as const,
    async (_, { arg }: { arg: TriggerArgs }) => {
      const { placeName, latitude, longitude } = arg;
      return searchPlaces({
        placeName,
        long: longitude,
        lat: latitude,
      });
    }
  );
}
