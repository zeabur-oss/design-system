import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cn } from "cn"
import { useLayoutEffect, useRef } from "react"
import { tabsListVariants } from "../variants/tabs"

function Tabs({
  className,
  orientation = "horizontal",
  variant = "page",
  ...props
}: TabsPrimitive.Root.Props & { variant?: "page" }) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      orientation={orientation}
      data-variant={variant}
      className={cn("group/tabs flex data-horizontal:flex-col", className)}
      {...props}
    />
  )
}

// Base UI measures the active tab into `--active-tab-*` and hides the indicator until it has.
const tabsIndicator =
  "slide pointer-events-none absolute bottom-0 left-0 z-0 h-0.5 w-(--active-tab-width) translate-x-(--active-tab-left) bg-brand forced-colors:bg-current tabs-vertical:hidden"

function TabsList({
  className,
  children,
  ruled,
  ...props
}: TabsPrimitive.List.Props & { ruled?: boolean }) {
  const list = useRef<HTMLDivElement>(null)
  // A row that scrolls keeps its chosen tab in view, also when the page opens on a later one.
  useLayoutEffect(() => {
    const row = list.current
    const active = row?.querySelector<HTMLElement>("[data-slot=tabs-trigger][data-active]")
    if (!row || !active || row.scrollWidth <= row.clientWidth) return
    const start = active.offsetLeft - row.scrollLeft
    const end = start + active.offsetWidth
    if (start < 0) row.scrollLeft += start
    else if (end > row.clientWidth) row.scrollLeft += end - row.clientWidth
  })
  const tabs = (
    <TabsPrimitive.List
      ref={list}
      data-slot="tabs-list"
      className={cn(tabsListVariants(), className)}
      {...props}
    >
      <TabsPrimitive.Indicator data-slot="tabs-indicator" className={tabsIndicator} />
      {children}
    </TabsPrimitive.List>
  )
  return ruled ? <div className="border-b border-border">{tabs}</div> : tabs
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "relative z-raised inline-flex h-full shrink-0 items-center justify-center gap-1.5 rounded-sm text-sm font-medium whitespace-nowrap text-secondary transition-colors duration-150 hover:text-main disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-active:text-main [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "tabs-vertical:h-control tabs-vertical:box-border tabs-vertical:w-full tabs-vertical:justify-start tabs-vertical:gap-2 tabs-vertical:rounded-lg tabs-vertical:border tabs-vertical:border-transparent tabs-vertical:px-2 tabs-vertical:type-body tabs-vertical:data-active:rounded-md tabs-vertical:data-active:nav-active",
        className,
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-slot="tabs-content"
      className={cn("flex-1 outline-none reveal-in", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
