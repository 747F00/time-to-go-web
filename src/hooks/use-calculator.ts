import { Temporal } from "@js-temporal/polyfill";
import { isNotNil } from "es-toolkit";
import { useCallback, useEffect } from "react";

import { Step, useCalculatorStore } from "@/stores";

import { useDepartureTimeMutation } from "./use-departure-time-mutation";

export function useCalculator() {
  const {
    data: result,
    isMutating: isCalculating,
    trigger: getDepartureTime,
  } = useDepartureTimeMutation();

  const step = useCalculatorStore((state) => state.step);
  const nextStep = useCalculatorStore((state) => state.nextStep);
  const setDepartureTime = useCalculatorStore(
    (state) => state.setDepartureTime
  );

  const calculate = useCallback(
    async (args: Parameters<typeof getDepartureTime>[0]) => {
      const departureTime = await getDepartureTime(args);
      if (isNotNil(departureTime)) {
        setDepartureTime(Temporal.PlainDateTime.from(departureTime));
      }
    },
    [getDepartureTime, setDepartureTime]
  );

  useEffect(() => {
    if (result && isCalculating === false) {
      if (step === Step.Calculating) {
        nextStep();
      }
    }
  }, [isCalculating, nextStep, result, step]);

  return { result, step, isCalculating, calculate };
}
