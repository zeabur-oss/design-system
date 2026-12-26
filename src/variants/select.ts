import { cva } from "class-variance-authority"

export const selectTriggerVariants = cva(
  "button-secondary inline-flex h-control w-fit min-w-30 px-3 text-sm items-center justify-between gap-1.5 rounded-md text-start font-medium whitespace-nowrap transition-colors duration-150 select-none data-disabled:pointer-events-none data-disabled:opacity-50 aria-invalid:ring-1 aria-invalid:ring-destructive",
)
