import { debounce } from "es-toolkit";
import { useMemo } from "react";

import { usePosition } from "./";

interface SearchParams {
  latitude: string;
  longitude: string;
  placename: string;
}

export function useDebouncedSearch<T>(
  searchFunction: (params: SearchParams) => Promise<T>
) {
  const coords = usePosition();
  return useMemo(() => {
    const debouncedFunction = debounce(async (placename: string) => {
      if (!coords?.latitude || !coords?.longitude) {
        return;
      }
      return await searchFunction({
        latitude: coords.latitude.toString(),
        longitude: coords.longitude.toString(),
        placename,
      });
    }, 500);
    return debouncedFunction;
  }, [coords?.latitude, coords?.longitude, searchFunction]);
}
