import type { Menu as MenuPrimitive } from "@base-ui/react/menu"
import { cn } from "cn"
import { useId, type ReactNode } from "react"
import CheckIcon from "~icons/ph/check"
import { Kbd } from "./kbd"

import {
  PendingRoot,
  PendingTrigger,
  useLoadedPopups,
  useOpen,
  usePopups,
  type RootProps,
  type TriggerProps,
} from "./popup"

function Menu({ open, defaultOpen, onOpenChange, ...props }: RootProps<MenuPrimitive.Root.Props>) {
  const state = useOpen(open, defaultOpen, onOpenChange)
  if (!state.parts) return <PendingRoot setOpen={state.setOpen}>{props.children}</PendingRoot>
  return (
    <state.parts.Menu.Root
      data-slot="menu"
      {...props}
      open={state.open}
      onOpenChange={(next) => state.setOpen(next)}
    />
  )
}

function MenuTrigger({ className, ...props }: TriggerProps<MenuPrimitive.Trigger.Props>) {
  const parts = usePopups()
  if (!parts)
    return (
      <PendingTrigger haspopup="menu" data-slot="menu-trigger" className={className} {...props} />
    )
  return <parts.Menu.Trigger data-slot="menu-trigger" className={className} {...props} />
}

function MenuContent({
  className,
  align = "end",
  ...props
}: MenuPrimitive.Popup.Props & Pick<MenuPrimitive.Positioner.Props, "align">) {
  const parts = usePopups()
  if (!parts) return null
  const { Menu: M } = parts
  return (
    <M.Portal>
      <M.Positioner className="isolate z-popup" align={align} sideOffset={4} collisionPadding={8}>
        <M.Popup
          data-slot="menu-content"
          className={cn(
            "min-w-56 max-h-(--available-height) overflow-y-auto rounded-md border border-border bg-popover p-1 text-sm text-popover-foreground shadow-lg outline-none popup-motion",
            className,
          )}
          {...props}
        />
      </M.Positioner>
    </M.Portal>
  )
}

type RowProps = {
  description?: ReactNode
  shortcut?: string | readonly string[]
  tone?: "destructive"
  children?: ReactNode
}

function useMenuRow({ description, shortcut, tone, children }: RowProps) {
  const id = useId()
  const described = description != null
  const details = id + "-description"
  return {
    "aria-labelledby": described || shortcut ? id : undefined,
    "aria-describedby": described ? details : undefined,
    className: cn(
      "flex min-h-control w-full cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-hover [&_svg]:size-4 [&_svg]:shrink-0",
      tone === "destructive" ? "text-fail-strong" : "text-main",
    ),
    children: (
      <>
        <span className="min-w-0 flex-1">
          <span id={id} className="flex items-center gap-1.5">
            {children}
          </span>
          {described && (
            <span id={details} className="block type-meta wrap-anywhere text-secondary">
              {description}
            </span>
          )}
        </span>
        {shortcut && <Kbd keys={shortcut} />}
      </>
    ),
  }
}

function MenuItem({
  className,
  description,
  shortcut,
  tone,
  children,
  ...props
}: MenuPrimitive.Item.Props & RowProps) {
  const {
    children: content,
    className: classes,
    ...aria
  } = useMenuRow({ description, shortcut, tone, children })
  const { Menu: M } = useLoadedPopups()
  return (
    <M.Item data-slot="menu-item" className={cn(classes, className)} {...aria} {...props}>
      {content}
    </M.Item>
  )
}

function MenuCheckboxItem({
  className,
  description,
  shortcut,
  tone,
  children,
  ...props
}: MenuPrimitive.CheckboxItem.Props & RowProps) {
  const {
    children: content,
    className: classes,
    ...aria
  } = useMenuRow({ description, shortcut, tone, children })
  const { Menu: M } = useLoadedPopups()
  return (
    <M.CheckboxItem
      data-slot="menu-checkbox-item"
      className={cn(classes, className)}
      {...aria}
      {...props}
    >
      <span className="size-4 shrink-0">
        <M.CheckboxItemIndicator>
          <CheckIcon aria-hidden="true" />
        </M.CheckboxItemIndicator>
      </span>
      {content}
    </M.CheckboxItem>
  )
}

function MenuSeparator({ className, ...props }: MenuPrimitive.Separator.Props) {
  const { Menu: M } = useLoadedPopups()
  return (
    <M.Separator
      data-slot="menu-separator"
      className={cn("-mx-1 my-1 h-px bg-rule", className)}
      {...props}
    />
  )
}

function MenuLabel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="menu-label"
      className={cn("px-2.5 pt-2 pb-1 type-label", className)}
      {...props}
    />
  )
}

export { Menu, MenuTrigger, MenuContent, MenuItem, MenuCheckboxItem, MenuSeparator, MenuLabel }
