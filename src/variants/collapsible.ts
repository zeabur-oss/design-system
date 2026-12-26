import { cva } from "class-variance-authority"

export const collapsibleTriggerVariants = cva(
  "relative flex items-center gap-1.5 text-start type-body font-medium text-secondary transition-colors hover:text-main disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        disclosure:
          "min-h-control w-fit rounded-md [&:not([data-panel-open])>svg:first-child]:-rotate-90 rtl:[&:not([data-panel-open])>svg:first-child]:rotate-90 pointer-coarse:after:absolute pointer-coarse:after:-inset-y-1.5 pointer-coarse:after:inset-x-0",
        row: "min-h-11 w-full data-panel-open:[&>svg:first-child]:rotate-180 px-3 py-2 hover:bg-hover focus-visible:-outline-offset-2! sm:px-4",
      },
    },
    defaultVariants: { variant: "disclosure" },
  },
)

export const collapsibleCaretVariants = cva(
  "size-4 shrink-0 motion-safe:transition-transform motion-safe:duration-fast motion-safe:ease-emphasized",
)
