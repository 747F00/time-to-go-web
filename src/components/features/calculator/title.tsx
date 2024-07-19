"use client";

import { Heading } from "@/components/base";
import { Step, useCalculatorStore } from "@/stores";

const titles: Record<Step, string> = {
  [Step.ArrivalTime]: "몇시까지 가야하나요?",
  [Step.Arrival]: "어디로 가야하나요?",
  [Step.Departure]: "어디에서 출발하나요?",
  [Step.Transportation]: "어떻게 가나요?",
  [Step.Calculating]: "라쿤이가 계산중이에요...",
  [Step.Result]: "라쿤이가 다 계산했어요!",
};

export function Title() {
  const step = useCalculatorStore((state) => state.step);
  return <Heading>{titles[step]}</Heading>;
}
