import { cva } from "class-variance-authority"

export const inputVariants = cva(
  "h-control w-full px-3 text-base field-text sm:text-sm min-w-0 rounded-md border border-input bg-transparent text-main transition-input duration-150 outline-none placeholder:text-tertiary focus:border-ring focus:ring-1 focus:ring-ring/20 disabled:cursor-not-allowed disabled:bg-muted disabled:text-secondary read-only:cursor-default read-only:bg-muted read-only:text-secondary aria-invalid:border-destructive aria-invalid:focus:ring-destructive/20 file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-main",
  {
    variants: {
      mono: { true: "font-mono" },
      startSlot: { true: "ps-9" },
      endSlot: { true: "pe-10" },
    },
  },
)
