import { cva } from "class-variance-authority"

import { toneChip } from "./tone"

export const badgeVariantStyles = {
  neutral: "bg-muted text-secondary",
  ...toneChip,
}

export const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded border border-transparent px-1.5 text-xs font-medium whitespace-nowrap transition-colors has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 aria-invalid:border-destructive [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: badgeVariantStyles,
    },
    defaultVariants: { variant: "neutral" },
  },
)
