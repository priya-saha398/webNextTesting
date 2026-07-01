"use client";

import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/cn";

export function MountedBadge() {
  const mounted = useMounted();

  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-3 py-1 text-xs font-medium",
        mounted
          ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
          : "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300",
      )}
    >
      {mounted ? "Client mounted" : "Hydrating"}
    </span>
  );
}

