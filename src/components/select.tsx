import { Select as SelectPrimitive } from "@base-ui/react/select"
import { cn } from "cn"
import { useId, type ReactNode } from "react"
import CaretDownIcon from "~icons/ph/caret-down"
import CheckIcon from "~icons/ph/check"
import { selectTriggerVariants } from "../variants/select"

interface SelectItem<Value extends string = string> {
  value: Value
  label: ReactNode
  /** When the label is in another language than the page's (a language's own name). */
  lang?: string
  description?: ReactNode
  /** Providing the reason also disables the choice. */
  disabledReason?: string
}

type SelectGroup<Value extends string = string> = {
  heading: ReactNode
  items: readonly SelectItem<Value>[]
}

function Choice({ item }: { item: SelectItem }) {
  const id = useId()
  const described = item.description != null || item.disabledReason != null
  return (
    <SelectPrimitive.Item
      value={item.value}
      lang={item.lang}
      disabled={item.disabledReason != null}
      aria-labelledby={id}
      aria-describedby={described ? id + "-description" : undefined}
      className="flex min-h-control cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 outline-none select-none data-disabled:cursor-not-allowed data-disabled:text-secondary data-highlighted:bg-hover data-selected:bg-selected"
    >
      <span className="min-w-0 flex-1">
        <SelectPrimitive.ItemText id={id} className="block truncate">
          {item.label}
        </SelectPrimitive.ItemText>
        {described && (
          <span id={id + "-description"} className="block type-meta wrap-anywhere text-secondary">
            {item.description}
            {item.disabledReason != null && <span className="block">{item.disabledReason}</span>}
          </span>
        )}
      </span>
      <SelectPrimitive.ItemIndicator className="flex shrink-0 text-main">
        <CheckIcon className="size-4" aria-hidden="true" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function Select<Value extends string>({
  items,
  value,
  onValueChange,
  disabled,
  name,
  id,
  className,
  translate,
  "aria-label": ariaLabel,
}: {
  items: readonly SelectItem<Value>[] | readonly SelectGroup<Value>[]
  value: Value
  onValueChange?: (value: Value) => void
  disabled?: boolean
  name?: string
  id?: string
  className?: string
  translate?: "yes" | "no"
  "aria-label"?: string
}) {
  return (
    <SelectPrimitive.Root
      items={items}
      value={value}
      onValueChange={(next) => {
        if (next !== null) onValueChange?.(next)
      }}
      disabled={disabled}
      name={name}
    >
      <SelectPrimitive.Trigger
        data-slot="select-trigger"
        id={id}
        aria-label={ariaLabel}
        translate={translate}
        className={cn(selectTriggerVariants(), className)}
      >
        <SelectPrimitive.Value className="min-w-0 truncate" />
        <SelectPrimitive.Icon className="flex shrink-0 text-secondary">
          <CaretDownIcon className="size-4" aria-hidden="true" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Positioner
          className="isolate z-popup outline-none"
          sideOffset={6}
          collisionPadding={8}
          alignItemWithTrigger={false}
        >
          <SelectPrimitive.Popup
            data-slot="select-content"
            translate={translate}
            className="max-h-(--available-height) min-w-(--anchor-width) max-w-(--available-width) overflow-y-auto rounded-lg border border-border bg-popover p-1 text-sm text-popover-foreground shadow-md outline-none popup-motion"
          >
            <SelectPrimitive.List className="flex flex-col gap-0.5">
              {items.map((item, index) =>
                "items" in item ? (
                  <SelectPrimitive.Group key={index}>
                    <SelectPrimitive.GroupLabel className="px-3 pt-2 pb-1 type-meta wrap-anywhere text-secondary">
                      {item.heading}
                    </SelectPrimitive.GroupLabel>
                    {item.items.map((choice) => (
                      <Choice key={choice.value} item={choice} />
                    ))}
                  </SelectPrimitive.Group>
                ) : (
                  <Choice key={item.value} item={item} />
                ),
              )}
            </SelectPrimitive.List>
          </SelectPrimitive.Popup>
        </SelectPrimitive.Positioner>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  )
}

export { Select, selectTriggerVariants, type SelectItem, type SelectGroup }
