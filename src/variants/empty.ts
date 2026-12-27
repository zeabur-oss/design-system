import { cva } from "class-variance-authority"

export const emptyVariants = cva(
  "flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 px-6 py-12 text-center text-balance wrap-anywhere",
)
export const emptyIconVariants = cva("text-tertiary [&>svg]:size-10")
export const emptyTitleVariants = cva("type-heading text-main")
export const emptyDescriptionVariants = cva(
  "max-w-sm type-body text-secondary [&_a]:underline [&_a]:underline-offset-4",
)
export const emptyLineVariants = cva(
  "flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 px-3 py-3 type-body wrap-anywhere text-secondary sm:px-4",
)
