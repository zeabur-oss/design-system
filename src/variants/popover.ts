import { cva } from "class-variance-authority"

export const popoverTriggerVariants = cva("", {
  variants: {
    variant: {
      default: "",
      ghost:
        "rounded-md text-secondary hover:bg-hover hover:text-main aria-expanded:bg-hover aria-expanded:text-main",
      plain: "rounded-md text-secondary hover:text-main",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})
