import { cva } from "class-variance-authority"

export const tabsListVariants = cva(
  "group/tabs-list relative flex h-10.25 w-full items-center gap-3.5 overflow-x-auto overflow-y-hidden text-secondary scrollbar-none sm:gap-6 [[data-compact]_&]:gap-3.5 group-data-horizontal/tabs:scroll-fade-x tabs-vertical:h-fit tabs-vertical:w-fit tabs-vertical:flex-col tabs-vertical:items-stretch tabs-vertical:gap-1 tabs-vertical:overflow-visible",
)
