"use client"

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"
import { cn } from "cn"

import { toggleGroupItemVariants } from "../variants/toggle"

function ToggleGroup<Value extends string>({
  className,
  multiple,
  onValueChange,
  ...props
}: ToggleGroupPrimitive.Props<Value>) {
  return (
    <ToggleGroupPrimitive<Value>
      data-slot="toggle-group"
      multiple={multiple}
      onValueChange={(next, event) => {
        if (!multiple && next.length === 0) return event.cancel()
        onValueChange?.(next, event)
      }}
      className={cn(
        "flex min-h-control w-fit max-w-full flex-wrap items-stretch gap-0.5 rounded-md border border-border bg-plane p-0.5 data-vertical:flex-col",
        className,
      )}
      {...props}
    />
  )
}

function ToggleGroupItem({
  className,
  icon,
  ...props
}: TogglePrimitive.Props & { icon?: boolean }) {
  return (
    <TogglePrimitive
      data-slot="toggle-group-item"
      className={cn(toggleGroupItemVariants({ icon }), className)}
      {...props}
    />
  )
}

export { ToggleGroup, ToggleGroupItem }
