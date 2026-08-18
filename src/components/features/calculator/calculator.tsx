import { Temporal } from "@js-temporal/polyfill";
import { useCallback } from "react";
import { Controller, useForm } from "react-hook-form";

import {
  Button,
  ErrorMessage,
  Field,
  Fieldset,
  Input,
  Label,
} from "@/components/base";
import {
  PlaceCombobox,
  TransportationListbox,
} from "@/components/features/calculator";
import { Place, Transportation } from "@/types";
import { Step, useCalculatorStore } from "@/stores";

import type { SubmitHandler } from "react-hook-form";

type Inputs = {
  transportation: Transportation;
  departure: Place;
  arrival: Place;
  arrivalTime: string;
};

export function Calculator({
  calculate,
}: {
  calculate: (data: Inputs) => void;
}) {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<Inputs>({
    defaultValues: {
      transportation: Transportation.Pubtrans,
      arrivalTime: "",
    },
  });

  const calculator = useCalculatorStore();

  const onSubmit: SubmitHandler<Inputs> = useCallback(
    (data) => {
      calculator.nextStep();
      if (calculator.step === Step.Transportation) {
        calculate(data);
      }
    },
    [calculate, calculator]
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Fieldset className="flex flex-col gap-6">
        <Field hidden={calculator.step < Step.Transportation}>
          <Label>교통수단</Label>
          <Controller
            name="transportation"
            control={control}
            rules={{
              required:
                calculator.step >= Step.Transportation &&
                "교통수단을 선택해주세요",
            }}
            render={({
              field: { onChange, value },
              fieldState: { invalid },
            }) => (
              <TransportationListbox
                invalid={invalid}
                value={value}
                onChange={(v) => {
                  onChange(v);
                  calculator.setTransportation(v as Transportation);
                }}
              />
            )}
          />
          {"transportation" in errors && (
            <ErrorMessage>{errors.transportation?.message}</ErrorMessage>
          )}
        </Field>
        <Field hidden={calculator.step < Step.Departure}>
          <Label>출발지</Label>
          <Controller
            name="departure"
            control={control}
            rules={{
              required:
                calculator.step >= Step.Departure && "출발지를 선택해주세요",
            }}
            render={({
              field: { onChange, ...field },
              fieldState: { invalid },
            }) => (
              <PlaceCombobox
                invalid={invalid}
                onChange={(v: Place | null) => {
                  if (v) {
                    onChange(v);
                    calculator.setDeparture(v);
                  }
                }}
                {...field}
              />
            )}
          />
          {"departure" in errors && (
            <ErrorMessage>{errors.departure?.message}</ErrorMessage>
          )}
        </Field>
        <Field hidden={calculator.step < Step.Arrival}>
          <Label>도착지</Label>
          <Controller
            name="arrival"
            control={control}
            rules={{
              required:
                calculator.step >= Step.Arrival && "도착지를 선택해주세요",
            }}
            render={({
              field: { onChange, ...field },
              fieldState: { invalid },
            }) => (
              <PlaceCombobox
                invalid={invalid}
                onChange={(v: Place | null) => {
                  if (v) {
                    onChange(v);
                    calculator.setArrival(v);
                  }
                }}
                {...field}
              />
            )}
          />
          {"arrival" in errors && (
            <ErrorMessage>{errors.arrival?.message}</ErrorMessage>
          )}
        </Field>
        <Field hidden={calculator.step < Step.ArrivalTime}>
          <Label>도착 시간</Label>
          <Controller
            name="arrivalTime"
            control={control}
            rules={{
              required:
                calculator.step >= Step.ArrivalTime &&
                "도착 시간을 선택해주세요",
              validate: {
                isFuture: (v) =>
                  Temporal.PlainDateTime.compare(
                    Temporal.PlainDateTime.from(v),
                    Temporal.Now.plainDateTimeISO()
                  ) > 0 || "미래 시간을 선택해주세요",
              },
            }}
            render={({
              field: { onChange, ...field },
              fieldState: { invalid },
            }) => (
              <Input
                type="datetime-local"
                invalid={invalid}
                step="any"
                onChange={(e) => {
                  onChange(e.target.value);
                  calculator.setArrivalTime(
                    Temporal.PlainDateTime.from(e.target.value)
                  );
                }}
                {...field}
              />
            )}
          />
          {"arrivalTime" in errors && (
            <ErrorMessage>{errors.arrivalTime?.message}</ErrorMessage>
          )}
        </Field>
      </Fieldset>
      <div className="fixed inset-x-0 bottom-8 px-6">
        <Button type="submit" className="w-full" color="purple">
          확인
        </Button>
      </div>
    </form>
  );
}
