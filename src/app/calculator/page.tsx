"use client";

import { Loading } from "@/components/base";
import { Calculator, Title } from "@/components/features/calculator";
import { CalculateResult } from "@/components/features/calculator/calculate-result";
import { useCalculator } from "@/hooks";
import { Step } from "@/stores";

export default function CalculatorPage() {
  const { step, calculate } = useCalculator();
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
