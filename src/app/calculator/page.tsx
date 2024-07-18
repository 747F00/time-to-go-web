"use client";

import { MapPinIcon } from "@heroicons/react/24/outline";
import { Temporal } from "@js-temporal/polyfill";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  Button,
  Combobox,
  ComboboxDescription,
  ComboboxInput,
  ComboboxLabel,
  ComboboxOption,
  ComboboxOptions,
  Dialog,
  DialogActions,
  DialogTitle,
  ErrorMessage,
  Field,
  Fieldset,
  Heading,
  Input,
  Label,
  Listbox,
  ListboxLabel,
  ListboxOption,
  Loading,
  Logo,
  Strong,
  Text,
} from "@/components/base";
import { Place, Transportation } from "@/gql/graphql";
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
  const router = useRouter();

  const [stage, setStage] = useState<Stage>(Stage.ARRIVAL_TIME);
  const [errors, setErrors] = useState<Errors>(new Map());

  const [isRetryDialogOpen, setIsRetryDialogOpen] = useState(false);

  const [transportation, setTransportation] = useState<Transportation>();
  const [departure, setDeparture] = useState<Place | null>(null);
  const [arrival, setArrival] = useState<Place | null>(null);
  const [arrivalTime, setArrivalTime] = useState<string>();

  const {
    data: departureTime,
    trigger: queryDepartureTime,
    isMutating: isLoadingDepartureTime,
    reset: resetDepartureTime,
    error: departureTimeError,
  } = useDepartureTimeMutation();

  const { data: departureCandidates, trigger: searchDepartures } =
    usePlacesMutation();
  const { data: arrivalCandidates, trigger: searchArrivals } =
    usePlacesMutation();

  const debouncedSearchDepartures = useDebouncedSearch(searchDepartures);
  const debouncedSearchArrivals = useDebouncedSearch(searchArrivals);

  useEffect(() => {
    if (departureTimeError) {
      console.dir(departureTimeError);
      toast.error(departureTimeError.response.errors[0].message);
    }
  }, [departureTimeError]);

  return departureTime ? (
    <main className="flex flex-col gap-8">
      <Heading className="animate-fade-in">라쿤이가 다 계산했어요!</Heading>
      <Logo className="fixed inset-y-1/2 m-20 animate-fade-out" />
      <Text className="animate-fade-in-[1000ms]">
        <Strong>{departure?.name}</Strong>에서 출발해
      </Text>
      <Text className="animate-fade-in-[2000ms]">
        <Strong>{arrival?.name}</Strong>에
      </Text>
      <Text className="animate-fade-in-[3000ms]">
        <Strong>
          {transportation === Transportation.Pubtrans
            ? "대중교통"
            : transportation === Transportation.Car
            ? "차"
            : transportation === Transportation.Walk
            ? "두 발"
            : transportation === Transportation.Bike
            ? "자전거"
            : null}
        </Strong>
        을 타고
      </Text>
      <Text className="animate-fade-in-[4000ms]">
        <Strong>
          {Temporal.PlainDateTime.from(arrivalTime!).toLocaleString()}
        </Strong>
        까지 도착하기 위해서는
      </Text>
      <Text className="animate-fade-in-[5000ms]">
        <Strong>
          {Temporal.PlainDateTime.from(departureTime).toLocaleString()}
        </Strong>
        에 출발해야 해요!
      </Text>
      <Logo className="m-10 animate-fade-in-[6000ms]" />
      <div className="fixed inset-x-0 bottom-8 px-6 animate-fade-in-[6000ms]">
        <Button
          className="w-full"
          href="/calculator"
          color="purple"
          onClick={() => setIsRetryDialogOpen(true)}
        >
          알겠어요
        </Button>
      </div>
      <Dialog
        open={isRetryDialogOpen}
        onClose={() => setIsRetryDialogOpen(false)}
      >
        <DialogTitle>다시 계산해볼까요?</DialogTitle>
        <DialogActions>
          <Button
            plain
            onClick={() => {
              setIsRetryDialogOpen(false);
              router.replace("/");
            }}
          >
            아니요
          </Button>
          <Button
            color="purple"
            onClick={() => {
              resetDepartureTime();
              setStage(Stage.ARRIVAL_TIME);
              setIsRetryDialogOpen(false);

              setTransportation(undefined);
              setDeparture(null);
              setArrival(null);
              setArrivalTime(undefined);
            }}
          >
            네
          </Button>
        </DialogActions>
      </Dialog>
    </main>
  ) : isLoadingDepartureTime ? (
    <main className="flex flex-col gap-8">
      <Heading>라쿤이가 계산중이에요...</Heading>
      <Loading className="fixed inset-y-1/2 m-20" />
    </main>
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
            onChange={(t: Transportation) => setTransportation(t)}
            invalid={errors.has(Stage.TRANSPORTATION)}
          >
            <ListboxOption value={Transportation.Pubtrans}>
              <ListboxLabel>대중교통</ListboxLabel>
            </ListboxOption>
            <ListboxOption value={Transportation.Car} disabled>
              <ListboxLabel>자동차</ListboxLabel>
            </ListboxOption>
            <ListboxOption value={Transportation.Walk} disabled>
              <ListboxLabel>도보</ListboxLabel>
            </ListboxOption>
            <ListboxOption value={Transportation.Bike}>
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
