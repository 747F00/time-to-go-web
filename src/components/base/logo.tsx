import { clsx } from "clsx";

import { Logo as LogoSVG } from "@/assets";

export function Logo({ className }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={clsx(
        className,
        "size-fit self-center rounded-full bg-purple-500/20 p-10"
      )}
    >
      <LogoSVG
        className="size-24 text-purple-500 md:size-48 lg:size-72 "
        width="100%"
        height="100%"
        role="img"
      />
    </div>
  );
}
