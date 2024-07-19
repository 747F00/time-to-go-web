import { clsx } from "clsx";

import { Logo as LogoSVG } from "@/assets";

export function Logo({ className }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={clsx(
        className,
        "self-center rounded-full bg-purple-500/20 p-10"
      )}
    >
      <LogoSVG className="text-purple-500" width="100%" height="100%" />
    </div>
  );
}
