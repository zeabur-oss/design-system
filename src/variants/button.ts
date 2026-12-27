import { cva } from "class-variance-authority"

export const buttonVariantStyles = {
  default: "button-primary",
  secondary: "button-secondary",
  ghost:
    "text-secondary hover:bg-hover hover:text-main aria-expanded:bg-hover aria-expanded:text-main",
  destructive: "button-destructive",
  "secondary-destructive": "button-secondary-destructive",
}

export const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md text-sm font-medium whitespace-nowrap transition-colors duration-150 select-none disabled:pointer-events-none disabled:opacity-50 aria-invalid:ring-1 aria-invalid:ring-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: buttonVariantStyles,
      icon: { true: "size-control", false: "h-control px-3" },
    },
    defaultVariants: {
      variant: "default",
      icon: false,
    },
  },
)
