import { Temporal } from "@js-temporal/polyfill";
import { create } from "zustand";

import { Place, Route, Transportation } from "@/types/api";

export enum Step {
  ArrivalTime,
  Arrival,
  Departure,
  Transportation,
  Calculating,
  Result,
}

type CalculatorStates = {
  step: Step;

  departure: Place | null;
  departureTime: Temporal.PlainDateTime | null;
  arrival: Place | null;
  arrivalTime: Temporal.PlainDateTime | null;
  transportation: Transportation | null;
  routes: Route[] | null;
};

type CalculatorActions = {
  prevStep: () => void;
  nextStep: () => void;

  setDeparture: (departure: Place | null) => void;
  setDepartureTime: (departureTime: Temporal.PlainDateTime) => void;
  setArrival: (arrival: Place | null) => void;
  setArrivalTime: (arrivalTime: Temporal.PlainDateTime) => void;
  setTransportation: (transportation: Transportation) => void;
  setRoutes: (routes: Route[]) => void;

  clear: () => void;
};

type CalculatorStore = CalculatorStates & CalculatorActions;

export const useCalculatorStore = create<CalculatorStore>()((set) => ({
  step: Step.ArrivalTime,
  departure: null,
  arrival: null,
  departureTime: null,
  arrivalTime: null,
  transportation: null,
  routes: null,

  prevStep: () => set(({ step }) => ({ step: step - 1 })),
  nextStep: () => set(({ step }) => ({ step: step + 1 })),

  setDeparture: (departure) => set({ departure }),
  setDepartureTime: (departureTime) => set({ departureTime }),
  setArrival: (arrival) => set({ arrival }),
  setArrivalTime: (arrivalTime) => set({ arrivalTime }),
  setTransportation: (transportation) => set({ transportation }),
  setRoutes: (routes) => set({ routes }),

  clear: () =>
    set({
      step: Step.ArrivalTime,
      departure: null,
      arrival: null,
      departureTime: null,
      arrivalTime: null,
      transportation: null,
      routes: null,
    }),
}));
