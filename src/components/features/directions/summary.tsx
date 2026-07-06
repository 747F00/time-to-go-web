import { clsx } from "clsx";
import { isNotNil } from "es-toolkit";
import { FaBus, FaTrainSubway } from "react-icons/fa6";

import { Route } from "@/types";
import { formatDurationMinutes } from "@/utilities";

export function TripSummary({
  routes,
  className,
  ...props
}: {
  routes: Route[];
} & React.HTMLAttributes<HTMLDivElement>) {
  const fullDurations = routes.reduce((acc, route) => acc + route.duration!, 0);
  return (
    <div
      className={clsx("flex h-5 w-full rounded-full bg-slate-200", className)}
      {...props}
    >
      {routes.filter(isNotNil).map((r, i) =>
        r.type === "WALKING" ? (
          <span className="min-w-3" key={i} />
        ) : (
          <div
            className="relative flex min-w-14 shrink-0 items-center justify-center text-white"
            style={{ flex: (r.duration! / fullDurations) * 100 }}
            key={i}
          >
            <div
              className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full p-1.5"
              style={{
                backgroundColor: r.vehicles?.[0]?.color ?? "transparent",
              }}
            >
              {(r.type === "BUS" || r.type === "EXPRESSBUS") && <FaBus />}
              {(r.type === "SUBWAY" || r.type === "TRAIN") && <FaTrainSubway />}
            </div>
            <div
              className="flex size-full items-center justify-center whitespace-nowrap p-1 pl-7 text-xs"
              style={{
                backgroundColor: r.vehicles?.[0]?.color ?? "transparent",
              }}
            >
              {formatDurationMinutes(r.duration!)}
            </div>
          </div>
        )
      )}
    </div>
  );
}
