import { cva } from "class-variance-authority"
import { gap } from "./gap"

export const sectionVariants = cva(`flex min-w-0 flex-col ${gap.content}`)
export const sectionHeadingVariants = cva(`flex min-w-0 flex-wrap items-center ${gap.items}`)
export const sectionTitleVariants = cva("min-w-0 scroll-mt-6 type-heading wrap-anywhere text-main")
export const sectionCountVariants = cva("type-meta text-tertiary tabular-nums")
export const sectionActionVariants = cva("ms-auto flex min-w-0 flex-wrap items-center gap-1.5")
export const sectionNoteVariants = cva("mt-0.5 max-w-prose type-body wrap-anywhere text-secondary")
