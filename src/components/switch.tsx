"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cn } from "cn"

function Switch({ className, ...props }: SwitchPrimitive.Root.Props) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-lg border border-switch-track-border bg-switch-track shadow-switch-track transition-colors duration-150 after:absolute after:-inset-x-2 after:-inset-y-1.5 h-7 w-11 data-checked:border-switch-on-border data-checked:bg-linear-to-b data-checked:from-switch-on-from data-checked:to-switch-on-to aria-invalid:border-destructive data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none absolute top-0.5 start-0.5 block rounded-md border border-switch-thumb-border bg-linear-to-b from-switch-thumb-from to-switch-thumb-to shadow-switch-thumb motion-safe:transition-transform motion-safe:duration-quick motion-safe:ease-emphasized size-5.5 data-checked:translate-x-4 rtl:data-checked:-translate-x-4"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
