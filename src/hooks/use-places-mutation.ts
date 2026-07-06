import useSWRMutation from "swr/mutation";

import { Place } from "@/types";
import { searchPlaces } from "@/utilities";

type TriggerArgs = {
  latitude: string | number;
  longitude: string | number;
  placename: string;
};

export function usePlacesMutation() {
  return useSWRMutation(
    ["places"] as const,
    async (_, { arg }: { arg: TriggerArgs }) => {
      const { latitude, longitude, placename } = arg;
      return searchPlaces({
        placeName: placename,
        long: longitude,
        lat: latitude,
      });
    }
  );
}
