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
  ErrorMessage,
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
import {
  useDebouncedSearch,
  useDepartureTimeMutation,
  usePlacesMutation,
} from "@/hooks";

enum Stage {
  ARRIVAL_TIME,
  ARRIVAL,
  DEPARTURE,
  TRANSPORTATION,
}

type Errors = Map<Stage, string>;

const names: Record<Stage, string> = {
  [Stage.ARRIVAL_TIME]: "arrival_time",
  [Stage.ARRIVAL]: "arrival",
  [Stage.DEPARTURE]: "departure",
  [Stage.TRANSPORTATION]: "transportation",
};

const titles: Record<Stage, string> = {
  [Stage.ARRIVAL_TIME]: "몇시까지 가야하나요?",
  [Stage.ARRIVAL]: "어디로 가야하나요?",
  [Stage.DEPARTURE]: "어디에서 출발하나요?",
  [Stage.TRANSPORTATION]: "어떻게 가나요?",
};

export default function Calculate() {
  const [stage, setStage] = useState<Stage>(Stage.ARRIVAL_TIME);
  const [errors, setErrors] = useState<Errors>(new Map());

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
      <Heading>{titles[stage]}</Heading>
      <Fieldset className="flex flex-col gap-6">
        <Field hidden={stage < Stage.TRANSPORTATION}>
          <Label>교통수단</Label>
          <Listbox
            name={names[Stage.TRANSPORTATION]}
            value={transportation}
            autoFocus={stage === Stage.TRANSPORTATION}
            onChange={(t: string) => setTransportation(t)}
            invalid={errors.has(Stage.TRANSPORTATION)}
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
          {errors.has(Stage.TRANSPORTATION) && (
            <ErrorMessage>{errors.get(Stage.TRANSPORTATION)}</ErrorMessage>
          )}
        </Field>
        <Field hidden={stage < Stage.DEPARTURE}>
          <Label>출발지</Label>
          <Combobox
            name={names[Stage.DEPARTURE]}
            value={departure}
            onChange={(v) => setDeparture(v)}
            invalid={errors.has(Stage.DEPARTURE)}
          >
            <ComboboxInput
              autoFocus={stage === Stage.DEPARTURE}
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
          {errors.has(Stage.DEPARTURE) && (
            <ErrorMessage>{errors.get(Stage.DEPARTURE)}</ErrorMessage>
          )}
        </Field>
        <Field hidden={stage < Stage.ARRIVAL}>
          <Label>도착지</Label>
          <Combobox
            name={names[Stage.ARRIVAL]}
            value={arrival}
            onChange={(v) => setArrival(v)}
            invalid={errors.has(Stage.ARRIVAL)}
          >
            <ComboboxInput
              autoFocus={stage === Stage.ARRIVAL}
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
          {errors.has(Stage.ARRIVAL) && (
            <ErrorMessage>{errors.get(Stage.ARRIVAL)}</ErrorMessage>
          )}
        </Field>
        <Field hidden={stage < Stage.ARRIVAL_TIME}>
          <Label>도착 시간</Label>
          <Input
            type="datetime-local"
            name={names[Stage.ARRIVAL_TIME]}
            value={arrivalTime}
            onChange={(e) => setArrivalTime(e.target.value)}
            autoFocus={stage === Stage.ARRIVAL_TIME}
            invalid={errors.has(Stage.ARRIVAL_TIME)}
            min={Temporal.Now.plainDateTimeISO().toString({
              smallestUnit: "second",
            })}
          />
          {errors.has(Stage.ARRIVAL_TIME) && (
            <ErrorMessage>{errors.get(Stage.ARRIVAL_TIME)}</ErrorMessage>
          )}
        </Field>
      </Fieldset>
      <div className="fixed inset-x-0 bottom-8 px-6">
        <Button
          className="w-full"
          color="purple"
          onClick={() => {
            const errors = new Map<Stage, string>();
            switch (stage) {
              case Stage.TRANSPORTATION:
                if (!transportation) {
                  errors.set(Stage.TRANSPORTATION, "교통수단을 선택해주세요");
                }
              // falls through
              case Stage.DEPARTURE:
                if (!departure) {
                  errors.set(Stage.DEPARTURE, "출발지를 선택해주세요");
                }
              // falls through
              case Stage.ARRIVAL:
                if (!arrival) {
                  errors.set(Stage.ARRIVAL, "도착지를 선택해주세요");
                }
              // falls through
              case Stage.ARRIVAL_TIME:
                if (!arrivalTime) {
                  errors.set(Stage.ARRIVAL_TIME, "도착 시간을 선택해주세요");
                } else if (
                  Temporal.PlainDateTime.compare(
                    Temporal.Now.plainDateTimeISO(),
                    Temporal.PlainDateTime.from(arrivalTime)
                  ) > 0
                ) {
                  errors.set(Stage.ARRIVAL_TIME, "미래 시간을 선택해주세요");
                }
            }
            setErrors(errors);
            if (errors.size > 0) {
              return;
            }

            if (errors.size === 0 && stage < Stage.TRANSPORTATION) {
              setStage(stage + 1);
            }

            if (departure && arrival && arrivalTime && transportation) {
              queryDepartureTime({
                departure,
                arrival,
                arrivalTime,
                transportation,
              });
            }
          }}
        >
          확인
        </Button>
      </div>
    </main>
  );
}
