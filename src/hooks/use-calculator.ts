import { Temporal } from "@js-temporal/polyfill";
import { isNotNil } from "es-toolkit";
import { useCallback, useEffect } from "react";

import { Step, useCalculatorStore } from "@/stores";
import { Transportation } from "@/types";

import { useDepartureTimeMutation } from "./use-departure-time-mutation";

export function useCalculator() {
  const {
    data: result,
    isMutating: isCalculating,
    trigger: getDepartureTime,
    error,
  } = useDepartureTimeMutation();

  const step = useCalculatorStore((state) => state.step);
  const nextStep = useCalculatorStore((state) => state.nextStep);
  const setDepartureTime = useCalculatorStore(
    (state) => state.setDepartureTime
  );
  const setRoutes = useCalculatorStore((state) => state.setRoutes);

  const calculate = useCallback(
    async (args: Parameters<typeof getDepartureTime>[0]) => {
      const arrivalTime = Temporal.PlainDateTime.from(
        args.arrivalTime
      ).toString();
      const result = await getDepartureTime({
        departure: args.departure,
        arrival: args.arrival,
        arrivalTime,
        transportation: Transportation.Pubtrans,
      });
      if (isNotNil(result?.departureTime)) {
        setDepartureTime(Temporal.PlainDateTime.from(result.departureTime));
      }
      if (isNotNil(result?.routes)) {
        setRoutes(result.routes.filter(isNotNil));
      }
    },
    [getDepartureTime, setDepartureTime, setRoutes]
  );

  useEffect(() => {
    if (result && isCalculating === false) {
      if (step === Step.Calculating) {
        nextStep();
      }
    }
  }, [isCalculating, nextStep, result, step]);

  return { result, step, isCalculating, calculate, error };
}
