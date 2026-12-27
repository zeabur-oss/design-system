import { cva } from "class-variance-authority"
import { gap } from "./gap"

export const pageColumnVariants = cva(
  `mx-auto flex w-full min-w-0 flex-col ${gap.blocks} px-4 md:px-8`,
  {
    variants: {
      width: {
        content: "max-w-page-content",
        wide: "max-w-page-wide",
        full: "",
      },
    },
    defaultVariants: { width: "wide" },
  },
)
