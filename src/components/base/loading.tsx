import { clsx } from "clsx";

import { Logo } from "@/components/base";

export function Loading({ className }: { className?: string }) {
  return <Logo className={clsx(className, "animate-elastic-spin")} />;
}
