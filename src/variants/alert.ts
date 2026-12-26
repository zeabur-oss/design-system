import { cva } from "class-variance-authority"
import { toneNotice } from "./tone"

export const alertVariants = cva(
  "group/alert grid w-full min-w-0 gap-1 rounded-lg border px-4 py-3 text-start type-body wrap-anywhere has-[>svg]:grid-cols-icon has-[>svg]:gap-x-2.5 *:min-w-0 *:[svg]:mt-0.5 *:[svg]:size-4",
  {
    variants: {
      variant: {
        neutral: toneNotice.neutral,
        info: toneNotice.info,
        warn: toneNotice.warn,
        destructive: toneNotice.fail,
      },
    },
    defaultVariants: { variant: "neutral" },
  },
)

const content = "group-has-[>svg]/alert:col-start-2"
export const alertTitleVariants = cva([
  content,
  "font-medium [&_a]:underline [&_a]:underline-offset-3",
])
export const alertDescriptionVariants = cva([
  content,
  "text-pretty text-secondary [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-main [&_p:not(:last-child)]:mb-3",
])
export const alertDetailsVariants = cva([content, "text-main"])
export const alertActionVariants = cva([content, "mt-1 flex flex-wrap items-center gap-2"])
