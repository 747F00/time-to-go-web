import { useEffect, useState } from "react";

import { Coords } from "@/types";

export function usePosition() {
  const [coords, setCoords] = useState<Coords>();

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) =>
        setCoords({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        }),
      () => setCoords(undefined)
    );
  }, []);

  return coords;
}
