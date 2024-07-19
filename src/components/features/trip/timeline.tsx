import { clsx } from "clsx";
import React from "react";
import { FaBus, FaPersonWalking, FaTrainSubway } from "react-icons/fa6";

import { Divider, Strong, Subheading, Text } from "@/components/base";

export type TripVehicleRoute = {
  type: "BUS" | "SUBWAY";
  duration: number;
  departure: string;
  arrival: string;
  transports: {
    name: string;
    color: string;
    darkColor: string;
  }[];
};

export type TripWalkRoute = {
  type: "WALKING";
  duration: number;
};

export type TripRoute = TripVehicleRoute | TripWalkRoute;

export function TripTimelineSummary({
  routes,
  className,
  ...props
}: {
  routes: TripRoute[];
} & React.HTMLAttributes<HTMLDivElement>) {
  const fullDurations = routes.reduce((acc, route) => acc + route.duration, 0);
  return (
    <div
      className={clsx("flex h-5 w-full rounded-full bg-slate-200", className)}
      {...props}
    >
      {routes.map((r, i) =>
        r.type === "WALKING" ? (
          <span className="min-w-3" key={i} />
        ) : (
          <div
            className="relative flex min-w-14 shrink-0 items-center justify-center text-white"
            style={{ flex: (r.duration / fullDurations) * 100 }}
            key={i}
          >
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full p-1.5"
              style={{
                backgroundColor: r.transports[0].color,
              }}
            >
              {r.type === "BUS" && <FaBus />}
              {r.type === "SUBWAY" && <FaTrainSubway />}
            </div>
            <div
              className="flex size-full items-center justify-center whitespace-nowrap p-1 pl-7 text-xs"
              style={{
                backgroundColor: r.transports[0].color,
              }}
            >
              {r.duration}분
            </div>
          </div>
        )
      )}
    </div>
  );
}

export function TripTimeline({
  className,
  children,
  ...props
}: {
  className?: string;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={clsx(
        "relative flex w-full flex-col gap-2",
        "before:absolute before:left-12 before:h-full before:w-px before:bg-gradient-to-b before:from-black before:to-transparent before:to-50% before:bg-[length:1px_4px] before:bg-repeat-y",
        "dark:before:from-white",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function TripTimelineItem({
  route,
  className,
  ...props
}: { route: TripRoute } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={clsx("flex gap-1", className)} {...props}>
      <div
        className={clsx(
          "flex w-11 shrink-0 flex-col items-center justify-center gap-2"
        )}
      >
        {route.type === "WALKING" && <FaPersonWalking />}
        {route.type === "BUS" && <FaBus color={route.transports[0].color} />}
        {route.type === "SUBWAY" && (
          <FaTrainSubway color={route.transports[0].color} />
        )}
        <Text>{route.duration}분</Text>
      </div>
      <div className="relative w-px py-3.5">
        {(route.type === "BUS" || route.type === "SUBWAY") && (
          <>
            <div
              className="absolute z-10 size-[11px] -translate-x-[5px] -translate-y-[5px] rounded-full border-2 bg-white"
              style={{ borderColor: route.transports[0].color }}
            />
            <div
              className="h-full w-[3px] -translate-x-px rounded-full"
              style={{ backgroundColor: route.transports[0].color }}
            />
            <div
              className="absolute z-10 size-[11px] -translate-x-[5px] -translate-y-[5px] rounded-full border-2 bg-white"
              style={{ borderColor: route.transports[0].color }}
            />
          </>
        )}
      </div>
      <div className="flex w-full flex-col justify-center gap-2 pl-2">
        {route.type === "WALKING" && <Text>도보 이동</Text>}
        {route.type === "BUS" && (
          <>
            <Subheading>{route.departure} 승차</Subheading>
            <div className="flex gap-2">
              {route.transports.map((trans) => (
                <Strong
                  key={trans.name}
                  className="rounded-md border px-1"
                  style={{ borderColor: trans.color, color: trans.color }}
                >
                  {trans.name}
                </Strong>
              ))}
            </div>
            <Divider />
            <Subheading>{route.arrival} 하차</Subheading>
          </>
        )}
        {route.type === "SUBWAY" && (
          <>
            <div className="flex items-center gap-1">
              <Strong style={{ color: route.transports[0].color }}>
                {route.transports[0].name}
              </Strong>
              <Subheading>{route.departure} 승차</Subheading>
            </div>
            <Divider />
            <Subheading>{route.arrival} 하차</Subheading>
          </>
        )}
      </div>
    </div>
  );
}
