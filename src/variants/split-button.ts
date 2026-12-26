import { cva } from "class-variance-authority"

// A finger gets 44px each way: the arrow grows in width, its pseudo-element in height.
export const splitButtonVariants = cva(
  "inline-flex shrink-0 gap-px *:data-[slot=button]:rounded-e-none *:data-[slot=menu-trigger]:relative *:data-[slot=menu-trigger]:rounded-s-none pointer-coarse:*:data-[slot=menu-trigger]:after:-inset-y-1.5 pointer-coarse:*:data-[slot=menu-trigger]:w-11 pointer-coarse:*:data-[slot=menu-trigger]:after:absolute pointer-coarse:*:data-[slot=menu-trigger]:after:inset-x-0",
)
