"use client";

import { isNil } from "es-toolkit";

import { Button, Heading } from "@/components/base";
import {
  TripSummary,
  TripTimeline,
  TripTimelineItem,
} from "@/components/features/directions";
import { useCalculatorStore } from "@/stores";

export default function DirectionsDetailsPage() {
  const routes = useCalculatorStore((state) => state.routes);
  if (isNil(routes)) {
    return <Heading>계산 결과가 없어요!</Heading>;
  }

  return (
    <div className="flex flex-col justify-between gap-8">
      <Heading className="animate-fade-in">생각해본 경로에요</Heading>
      <TripSummary
        className="animate-fade-in"
        routes={routes}
        style={{ animationDelay: `${ANIMATION_DELAY}ms` }}
      />
      <TripTimeline
        className="animate-fade-in"
        style={{ animationDelay: `${ANIMATION_DELAY * 2}ms` }}
      >
        {routes.map((route, i) => (
          <TripTimelineItem
            className="animate-fade-in"
            key={i}
            route={route}
            style={{
              animationDelay: `${
                ANIMATION_DELAY * 3 + i * ANIMATION_DELAY_SHORT
              }ms`,
            }}
          />
        ))}
      </TripTimeline>
      <div className="flex-1" />
      <Button
        className="animate-fade-in"
        plain
        href="/calculator"
        style={{
          animationDelay: `${
            ANIMATION_DELAY * 3 +
            routes.length * ANIMATION_DELAY_SHORT +
            ANIMATION_DELAY_LONG
          }ms`,
        }}
      >
        닫기
      </Button>
    </div>
  );
}

const ANIMATION_DELAY_LONG = 1000;
const ANIMATION_DELAY = 500;
const ANIMATION_DELAY_SHORT = 100;
