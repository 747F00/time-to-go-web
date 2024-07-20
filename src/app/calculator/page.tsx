"use client";

import { useEffect } from "react";
import { toast } from "react-toastify";

import { Loading } from "@/components/base";
import { Calculator, Title } from "@/components/features/calculator";
import { CalculateResult } from "@/components/features/calculator/calculate-result";
import { useCalculator } from "@/hooks";
import { Step, useCalculatorStore } from "@/stores";

export default function CalculatorPage() {
  const { step, calculate, error } = useCalculator();
  const prevStep = useCalculatorStore((state) => state.prevStep);

  useEffect(() => {
    if (error) {
      toast.error(error.response.errors[0].message);
      prevStep();
    }
  }, [error, prevStep]);

  return (
    <>
      <Title />
      {step < Step.Calculating && <Calculator calculate={calculate} />}
      {step === Step.Calculating && (
        <Loading className="fixed inset-y-1/2 m-20" />
      )}
      {step === Step.Result && <CalculateResult />}
    </>
  );
}
