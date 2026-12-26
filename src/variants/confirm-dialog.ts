import { cva } from "class-variance-authority"

export const confirmRowVariants = cva(
  "flex flex-wrap items-start gap-3 border-v2-border py-3 type-body wrap-anywhere text-main first:pt-0 last:pb-0 not-first:border-t",
)

export const confirmLabelVariants = cva(
  "flex w-30 shrink-0 items-start gap-2 *:first:mt-0.5 *:first:shrink-0 [&_svg]:size-4",
  {
    variants: { tone: { default: "text-secondary", warn: "text-warn-strong" } },
    defaultVariants: { tone: "default" },
  },
)

export const confirmDetailVariants = cva("mt-0.5 block type-meta text-secondary")
export const confirmListVariants = cva(
  "divide-y divide-v2-border rounded-lg border border-v2-border type-body wrap-anywhere text-main",
)
export const confirmChoiceVariants = cva(
  "flex cursor-pointer items-start gap-2.5 p-3 has-disabled:cursor-not-allowed",
)
export const confirmChangeVariants = cva(
  "grid grid-cols-5 items-baseline gap-x-2 gap-y-1 px-3 py-2.5 sm:grid-cols-7",
)
export const confirmNameVariants = cva(
  "flex shrink-0 flex-col gap-1.5 border-t border-v2-border px-6 py-4 type-body text-main",
)
export const confirmFillVariants = cva(
  "min-h-6 max-w-full cursor-pointer rounded-sm text-left font-mono font-semibold wrap-anywhere underline decoration-dotted underline-offset-4",
)
