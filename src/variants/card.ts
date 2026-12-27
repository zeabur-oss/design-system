import { cva } from "class-variance-authority"

export const cardVariants = cva(
  "min-w-0 divide-y divide-rule overflow-clip rounded-lg border border-border bg-card text-card-foreground [&>ul]:divide-y [&>ul]:divide-rule [&>ol]:divide-y [&>ol]:divide-rule",
)
export const cardBarVariants = cva(
  "flex min-h-10 flex-wrap items-center gap-x-2 gap-y-1 bg-plane px-3 sm:px-4",
)
export const cardNameVariants = cva("min-w-0 type-body font-medium wrap-anywhere text-main")
export const cardCountVariants = cva("type-meta text-tertiary tabular-nums")
export const cardControlsVariants = cva("ms-auto flex min-w-0 flex-wrap items-center gap-1.5")
export const cardBodyVariants = cva("min-w-0 p-3 sm:p-4")
export const cardFooterVariants = cva("flex flex-wrap items-center gap-2 px-3 py-3 sm:px-4")
export const cardRowVariants = cva(
  "flex min-h-14 min-w-0 items-center gap-x-6 gap-y-2 px-3 py-2.5 type-body wrap-anywhere max-sm:gap-x-4 max-sm:has-[[data-slot=input],[data-slot=combobox-input],textarea,[data-slot=button]~[data-slot=button]:not([data-icon-only])]:flex-wrap sm:px-4",
)
export const cardRowLabelVariants = cva("font-medium text-main")
export const cardRowDescriptionVariants = cva("mt-0.5 type-meta text-secondary")
export const cardRowControlVariants = cva(
  "ms-auto min-w-0 max-w-full shrink-0 empty:hidden max-sm:has-[[data-slot=input],[data-slot=combobox-input],textarea,[data-slot=button]~[data-slot=button]:not([data-icon-only])]:w-full max-sm:[&:has([data-slot=button]~[data-slot=button]:not([data-icon-only]))_[data-slot=button]:not([data-icon-only])]:flex-1",
)
