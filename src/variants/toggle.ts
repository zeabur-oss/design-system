import { cva } from "class-variance-authority"

const base =
  "group/toggle inline-flex min-w-control px-3 text-sm items-center justify-center gap-1.5 font-medium whitespace-nowrap transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"

export const toggleVariants = cva([
  base,
  "h-control rounded-md text-secondary hover:bg-hover hover:text-main aria-pressed:bg-selected aria-pressed:text-main",
])

export const toggleGroupItemVariants = cva(
  [
    base,
    "segment-height shrink-0 rounded border border-transparent text-secondary hover:text-main focus:z-raised aria-pressed:border-border aria-pressed:bg-surface-raised aria-pressed:text-main aria-pressed:shadow-segmented",
  ],
  { variants: { icon: { true: "px-0" } } },
)
