"use client";

import { MapPinIcon } from "@heroicons/react/24/outline";
import { Temporal } from "@js-temporal/polyfill";
import { useState } from "react";

import {
  Button,
  Combobox,
  ComboboxDescription,
  ComboboxInput,
  ComboboxLabel,
  ComboboxOption,
  ComboboxOptions,
  Field,
  Fieldset,
  Heading,
  Input,
  Label,
  Listbox,
  ListboxLabel,
  ListboxOption,
} from "@/components";
import { Place } from "@/gql/graphql";
import { useDepartureTimeMutation, usePlacesMutation } from "@/hooks";
import { useDebouncedSearch } from "@/hooks/use-debounced-search";

export default function Calculate() {
  const [transportation, setTransportation] = useState<string>();
  const [departure, setDeparture] = useState<Place | null>(null);
  const [arrival, setArrival] = useState<Place | null>(null);
  const [arrivalTime, setArrivalTime] = useState<string>();

  const {
    data: departureTime,
    trigger: queryDepartureTime,
    isMutating: isLoadingDepartureTime,
  } = useDepartureTimeMutation();

  const { data: departureCandidates, trigger: searchDepartures } =
    usePlacesMutation();
  const { data: arrivalCandidates, trigger: searchArrivals } =
    usePlacesMutation();

  const debouncedSearchDepartures = useDebouncedSearch(searchDepartures);
  const debouncedSearchArrivals = useDebouncedSearch(searchArrivals);

  return departureTime ? (
    <div>{departureTime}</div>
  ) : isLoadingDepartureTime ? (
    <div>Loading...</div>
  ) : (
    <main className="flex flex-col gap-8">
      <Heading>몇시까지 가야하나요?</Heading>
      <Fieldset className="flex flex-col gap-6">
        <Field>
          <Label>교통수단</Label>
          <Listbox
            name="transportation"
            value={transportation}
            onChange={(t: string) => setTransportation(t)}
          >
            <ListboxOption value="pubtrans">
              <ListboxLabel>대중교통</ListboxLabel>
            </ListboxOption>
            <ListboxOption value="car" disabled>
              <ListboxLabel>자동차</ListboxLabel>
            </ListboxOption>
            <ListboxOption value="walk" disabled>
              <ListboxLabel>도보</ListboxLabel>
            </ListboxOption>
            <ListboxOption value="bike">
              <ListboxLabel>자전거</ListboxLabel>
            </ListboxOption>
          </Listbox>
        </Field>
        <Field>
          <Label>출발지</Label>
          <Combobox value={departure} onChange={(v) => setDeparture(v)}>
            <ComboboxInput
              displayValue={(item: Place | null) => item?.name ?? ""}
              onChange={(e) => debouncedSearchDepartures(e.target.value)}
            />
            <ComboboxOptions>
              {departureCandidates?.map((p) => (
                <ComboboxOption key={p?.address} value={p}>
                  <MapPinIcon />
                  <ComboboxLabel>{p?.name}</ComboboxLabel>
                  <ComboboxDescription>{p?.address}</ComboboxDescription>
                </ComboboxOption>
              ))}
            </ComboboxOptions>
          </Combobox>
        </Field>
        <Field>
          <Label>도착지</Label>
          <Combobox value={arrival} onChange={(v) => setArrival(v)}>
            <ComboboxInput
              displayValue={(item: Place | null) => item?.name ?? ""}
              onChange={(e) => debouncedSearchArrivals(e.target.value)}
            />
            <ComboboxOptions>
              {arrivalCandidates?.map((p) => (
                <ComboboxOption key={p?.address} value={p}>
                  <MapPinIcon />
                  <ComboboxLabel>{p?.name}</ComboboxLabel>
                  <ComboboxDescription>{p?.address}</ComboboxDescription>
                </ComboboxOption>
              ))}
            </ComboboxOptions>
          </Combobox>
        </Field>
        <Field>
          <Label>도착 시간</Label>
          <Input
            type="datetime-local"
            min={Temporal.Now.plainDateTimeISO().toString({
              smallestUnit: "second",
            })}
            step={60}
            value={arrivalTime}
            onChange={(e) => setArrivalTime(e.target.value)}
          />
        </Field>
      </Fieldset>
      <div className="fixed inset-x-0 bottom-8 px-6">
        <Button
          className="w-full"
          color="purple"
          onClick={() => {
            if (departure && arrival && arrivalTime && transportation) {
              queryDepartureTime({
                departure,
                arrival,
                arrivalTime,
                transportation,
              });
            }
          }}
          disabled={!transportation || !departure || !arrival || !arrivalTime}
        >
          확인
        </Button>
      </div>
    </main>
  );
}
