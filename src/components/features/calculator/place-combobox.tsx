"use client";

import { debounce } from "es-toolkit";
import { useMemo } from "react";
import { FaLocationPin } from "react-icons/fa6";

import {
  Combobox,
  ComboboxDescription,
  ComboboxInput,
  ComboboxLabel,
  ComboboxOption,
  ComboboxOptions,
} from "@/components/base";
import { Place } from "@/types/api";
import { usePlacesMutation, usePosition } from "@/hooks";

const SEOUL_COORDINATE = { latitude: "37.5519", longitude: "126.9918" };

export function PlaceCombobox({
  invalid,
  onChange,
  ...props
}: {
  invalid?: boolean;
} & Omit<Parameters<typeof Combobox<Place>>[0], "onChange"> & {
    onChange?: (value: Place) => void;
  }) {
  const coords = usePosition();

  const { data: places, trigger: search } = usePlacesMutation();

  const debouncedSearch = useMemo(
    () =>
      debounce(
        (placename: string, latitude?: number, longitude?: number) =>
          // If latitude and longitude are not provided, use Seoul's coordinates as default
          search({
            latitude: latitude?.toString() ?? SEOUL_COORDINATE.latitude,
            longitude: longitude?.toString() ?? SEOUL_COORDINATE.longitude,
            placename,
          }),
        300
      ),
    [search]
  );

  return (
    <Combobox
      invalid={invalid}
      // ponytail: drops Headless UI's null (cleared input) so the form keeps its
      // last selection; wire null through if clearing a place ever needs to reset the field
      onChange={(value) => value && onChange?.(value)}
      {...props}
    >
      <ComboboxInput
        displayValue={(item: Place | null) => item?.name ?? ""}
        onChange={(e) =>
          debouncedSearch(e.target.value, coords?.latitude, coords?.longitude)
        }
      />
      <ComboboxOptions>
        {places?.map((p) => (
          <ComboboxOption key={p?.address} value={p}>
            <FaLocationPin className="mr-1" />
            <ComboboxLabel>{p?.name}</ComboboxLabel>
            <ComboboxDescription>{p?.address}</ComboboxDescription>
          </ComboboxOption>
        ))}
      </ComboboxOptions>
    </Combobox>
  );
}
