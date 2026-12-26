import { cva } from "class-variance-authority"

export const factsVariants = cva(
  "min-w-0 divide-y divide-rule empty:hidden sm:grid sm:grid-cols-icon",
)
export const factVariants = cva(
  "flex min-h-12 min-w-0 flex-col gap-x-4 gap-y-0.5 px-3 py-2.5 type-body wrap-anywhere sm:col-span-2 sm:grid sm:grid-cols-subgrid sm:items-baseline sm:px-4",
)
export const factLabelVariants = cva("text-secondary sm:min-w-16 sm:max-w-fact-label")
export const factValueVariants = cva("flex min-w-0 flex-wrap items-center gap-2 text-main")
export const factActionVariants = cva("ms-auto flex min-w-0 flex-wrap items-center gap-1.5")
