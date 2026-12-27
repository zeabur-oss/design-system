import { cva } from "class-variance-authority"
import { gap } from "./gap"

export const inlineVariants = cva("flex min-w-0 flex-wrap items-center", {
  variants: {
    gap,
    justify: { between: "*:last:ms-auto" },
  },
})
