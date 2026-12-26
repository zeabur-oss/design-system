import { cva } from "class-variance-authority"

export const listRowVariants = cva(
  "relative isolate flex min-h-14 min-w-0 flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2.5 type-body wrap-anywhere sm:px-4 has-[a[data-slot=row-link]]:hover:bg-hover",
)
export const listRowMainVariants = cva("flex min-w-0 flex-1 basis-32 items-start sm:basis-48 gap-3")
export const listRowLeadingVariants = cva("flex min-h-5 shrink-0 items-center [&>svg]:size-4")
export const listRowTextVariants = cva("min-w-0 flex-1")
export const listRowTitleVariants = cva("font-medium text-main")
export const listRowLinkVariants = cva("after:absolute after:inset-0")
export const listRowDescriptionVariants = cva(
  "mt-0.5 type-meta text-secondary [&_a]:relative [&_button]:relative",
)
export const listRowMetaVariants = cva("ms-auto min-w-0 type-meta text-secondary")
export const listRowActionsVariants = cva(
  "relative flex min-w-0 flex-wrap items-center gap-1.5 max-sm:has-[>:not([data-icon-only],svg)~:not([data-icon-only],svg)]:w-full max-sm:[&:has(>:not([data-icon-only],svg)~:not([data-icon-only],svg))>:not([data-icon-only],svg)]:flex-1",
)
