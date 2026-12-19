"use client";

import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";

import { cn } from "@/lib/utils";

function ToggleGroup({ className, ...props }: React.ComponentProps<typeof ToggleGroupPrimitive.Root>) {
  return <ToggleGroupPrimitive.Root data-slot="toggle-group" className={cn("flex flex-wrap items-center gap-1.5", className)} {...props} />;
}

function ToggleGroupItem({ className, ...props }: React.ComponentProps<typeof ToggleGroupPrimitive.Item>) {
  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      className={cn(
        "inline-flex h-9 min-w-10 items-center justify-center rounded-full border border-line bg-white px-3 text-[13px] font-semibold text-ink-soft transition-colors duration-150 outline-none hover:border-ink hover:text-ink focus-visible:ring-[3px] focus-visible:ring-ring/40 data-[state=on]:border-ink data-[state=on]:bg-ink data-[state=on]:text-white",
        className,
      )}
      {...props}
    />
  );
}

export { ToggleGroup, ToggleGroupItem };
