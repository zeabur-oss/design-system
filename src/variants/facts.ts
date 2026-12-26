import { cva } from "class-variance-authority"

export const factsVariants = cva("group/facts min-w-0 empty:hidden", {
  variants: {
    compact: {
      true: "flex flex-col gap-2 p-3 sm:p-4",
      false: "divide-y divide-rule sm:grid sm:grid-cols-icon",
    },
  },
  defaultVariants: { compact: false },
})
const row = "flex min-w-0 gap-x-4 type-body wrap-anywhere"
export const factVariants = cva([
  row,
  "group-not-data-compact/facts:min-h-12 group-not-data-compact/facts:flex-col group-not-data-compact/facts:gap-y-0.5 group-not-data-compact/facts:px-3 group-not-data-compact/facts:py-2.5",
  "sm:group-not-data-compact/facts:col-span-2 sm:group-not-data-compact/facts:grid sm:group-not-data-compact/facts:grid-cols-subgrid sm:group-not-data-compact/facts:items-baseline sm:group-not-data-compact/facts:px-4",
  "group-data-compact/facts:items-center",
])
export const factLabelVariants = cva(
  "shrink-0 text-secondary sm:max-w-fact-label group-data-compact/facts:w-16 sm:group-not-data-compact/facts:min-w-16",
)
export const factValueVariants = cva(
  "flex min-w-0 items-center gap-2 text-main group-not-data-compact/facts:flex-wrap group-data-compact/facts:flex-1 group-data-compact/facts:justify-end",
)
export const factActionVariants = cva("ms-auto flex min-w-0 flex-wrap items-center gap-1.5")
