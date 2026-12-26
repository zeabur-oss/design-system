import { cva } from "class-variance-authority"

export const skeletonVariants = cva("rounded bg-track", {
  variants: {
    delay: {
      default: "animate-skeleton",
      none: "animate-skeleton-now",
    },
  },
  defaultVariants: { delay: "default" },
})
