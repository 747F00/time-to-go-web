import useSWRMutation from "swr/mutation";

import { getPlaces } from "@/utilities";

type TriggerArgs = {
  latitude: string;
  longitude: string;
  placename: string;
};

export function usePlacesMutation() {
  return useSWRMutation(
    ["places"] as const,
    async (_, { arg }: { arg: TriggerArgs }) => {
      const { latitude, longitude, placename } = arg;
      return getPlaces({
        placeName: placename,
        long: longitude,
        lat: latitude,
      });
    },
    { throwOnError: false },
  );
}
