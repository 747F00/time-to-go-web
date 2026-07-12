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
  ErrorMessage,
  Loading,
} from "@/components/base";
import { Place } from "@/types";
import { usePlacesMutation, usePosition } from "@/hooks";

export function PlaceCombobox({
  invalid,
  ...props
}: {
  invalid?: boolean;
} & Omit<Parameters<typeof Combobox<Place>>[0], "children" | "invalid">) {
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
    <Combobox<Place> invalid={invalid} {...props}>
      <ComboboxInput<Place>
        displayValue={(item) => item?.name ?? ""}
        onChange={(e) => debouncedSearch(e.target.value)}
      />
      <ComboboxOptions>
        {isMutating && (
          <div className="flex justify-center py-4">
            <Loading className="size-6" />
          </div>
        )}
        {!isMutating && error && (
          <div className="px-3 py-2">
            <ErrorMessage>{error.message}</ErrorMessage>
          </div>
        )}
        {!isMutating && !error && places?.length === 0 && (
          <div className="px-3 py-2">
            <span className="text-base/6 text-zinc-500 sm:text-sm/6 dark:text-zinc-400">
              검색 결과가 없어요
            </span>
          </div>
        )}
        {!isMutating &&
          !error &&
          places?.map((p) => (
            <ComboboxOption key={p.id} value={p}>
              <FaLocationPin className="mr-1" />
              <ComboboxLabel>{p.name}</ComboboxLabel>
              <ComboboxDescription>{p.address}</ComboboxDescription>
            </ComboboxOption>
          ))}
      </ComboboxOptions>
    </Combobox>
  );
}
