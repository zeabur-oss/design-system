import { cva } from "class-variance-authority"

export const avatarVariants = cva(
  "relative inline-flex size-7 shrink-0 items-center justify-center overflow-hidden bg-avatar align-middle text-xs font-medium text-secondary select-none",
  {
    variants: {
      shape: {
        square: "rounded",
        circle: "rounded-full",
      },
    },
    defaultVariants: { shape: "square" },
  },
)
