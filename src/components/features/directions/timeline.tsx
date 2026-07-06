import { clsx } from "clsx";
import { isNotNil } from "es-toolkit";
import React from "react";
import { FaBus, FaPersonWalking, FaTrainSubway } from "react-icons/fa6";

import { Divider, Strong, Subheading, Text } from "@/components/base";
import { Route, RouteType } from "@/types";
import { formatDurationMinutes } from "@/utilities";

const TRANSIT_ROUTE_TYPES: RouteType[] = ["BUS", "SUBWAY", "EXPRESSBUS", "TRAIN"];

function isTransitRoute(type: RouteType): boolean {
  return TRANSIT_ROUTE_TYPES.includes(type);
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
}: { route: Route } & React.HTMLAttributes<HTMLDivElement>) {
  const transit = isTransitRoute(route.type);
  return (
    <div className={clsx("flex gap-1", className)} {...props}>
      <div
        className={clsx(
          "flex w-11 shrink-0 flex-col items-center justify-center gap-2"
        )}
      >
        {route.type === "WALKING" && <FaPersonWalking />}
        {(route.type === "BUS" || route.type === "EXPRESSBUS") && (
          <FaBus color={route.vehicles?.[0]?.color ?? undefined} />
        )}
        {(route.type === "SUBWAY" || route.type === "TRAIN") && (
          <FaTrainSubway color={route.vehicles?.[0]?.color ?? undefined} />
        )}
        <Text>{formatDurationMinutes(route.duration)}</Text>
      </div>
      <div className="relative w-px py-3.5">
        {transit && (
          <>
            <div
              className="absolute z-10 size-[11px] -translate-x-[5px] -translate-y-[5px] rounded-full border-2 bg-white"
              style={{ borderColor: route.vehicles?.[0]?.color ?? undefined }}
            />
            <div
              className="h-full w-[3px] -translate-x-px rounded-full"
              style={{
                backgroundColor: route.vehicles?.[0]?.color ?? undefined,
              }}
            />
            <div
              className="absolute z-10 size-[11px] -translate-x-[5px] -translate-y-[5px] rounded-full border-2 bg-white"
              style={{ borderColor: route.vehicles?.[0]?.color ?? undefined }}
            />
          </>
        )}
      </div>
      <div className="flex w-full flex-col justify-center gap-2 pl-2">
        {route.type === "WALKING" && <Text>도보 이동</Text>}
        {route.type === "ETC" && <Text>기타 교통</Text>}
        {(route.type === "BUS" || route.type === "EXPRESSBUS") && (
          <>
            <Subheading>{route.vehicles?.[0]?.departure} 승차</Subheading>
            <div className="flex gap-2">
              {route.vehicles?.filter(isNotNil).map((v) => (
                <Strong
                  key={v.name}
                  className="rounded-md border px-1"
                  style={{
                    borderColor: v.color ?? undefined,
                    color: v.color ?? undefined,
                  }}
                >
                  {v.name}
                </Strong>
              ))}
            </div>
            <Divider />
            <Subheading>{route.vehicles?.[0]?.arrival} 하차</Subheading>
          </>
        )}
        {(route.type === "SUBWAY" || route.type === "TRAIN") && (
          <>
            <div className="flex items-center gap-1">
              <Strong
                style={{ color: route.vehicles?.[0]?.color ?? undefined }}
              >
                {route.vehicles?.[0]?.name}
              </Strong>
              <Subheading className="text-nowrap">
                {route.vehicles?.[0]?.departure} 승차
              </Subheading>
            </div>
            <Divider />
            <Subheading>{route.vehicles?.[0]?.arrival} 하차</Subheading>
          </>
        )}
      </div>
    </div>
  );
}
