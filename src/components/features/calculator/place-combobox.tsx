"use client";

import { debounce } from "es-toolkit";
import { useMemo } from "react";
import { FaLocationPin } from "react-icons/fa6";

import {
  Combobox,
  ComboboxDescription,
  ComboboxLabel,
  ComboboxOption,
  ErrorMessage,
} from "@/components/base";
import { Place } from "@/types";
import { usePlacesMutation, usePosition } from "@/hooks";

export function PlaceCombobox({
  invalid,
  ...props
}: {
  invalid?: boolean;
} & Omit<
  Parameters<typeof Combobox<Place>>[0],
  "children" | "invalid" | "options" | "displayValue" | "filter" | "onQueryChange"
>) {
  const coords = usePosition();

  const {
    data: places,
    error,
    isMutating,
    trigger: search,
  } = usePlacesMutation();

  const debouncedSearch = useMemo(
    () =>
      debounce((placeName: string) => {
        const args: { placeName: string; latitude?: number; longitude?: number } =
          { placeName };
        if (coords !== undefined) {
          args.longitude = coords.longitude;
          args.latitude = coords.latitude;
        }
        return search(args);
      }, 300),
    [search, coords]
  );

  return (
    <>
      <Combobox<Place>
        invalid={invalid}
        options={places ?? []}
        displayValue={(item) => item?.name ?? ""}
        filter={() => true}
        onQueryChange={debouncedSearch}
        {...props}
      >
        {(p) => (
          <ComboboxOption key={p.id} value={p}>
            <FaLocationPin className="mr-1" />
            <ComboboxLabel>{p.name}</ComboboxLabel>
            <ComboboxDescription>{p.address}</ComboboxDescription>
          </ComboboxOption>
        )}
      </Combobox>
      {/* ponytail: base Combobox has no dropdown slot for loading/empty states since the v4 refactor; add one if that UX is needed */}
      {!isMutating && error && <ErrorMessage>{error.message}</ErrorMessage>}
    </>
  );
}
