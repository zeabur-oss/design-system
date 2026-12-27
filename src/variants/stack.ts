import { cva } from "class-variance-authority"
import { gap } from "./gap"

export const stackVariants = cva("flex min-w-0 flex-col", { variants: { gap } })
