import { cva } from "class-variance-authority"

// A finger gets 44px each way: the arrow grows in width, its pseudo-element in height.
export const splitButtonVariants = cva(
  "inline-flex shrink-0 gap-px *:data-[slot=button]:rounded-r-none *:data-[slot=menu-trigger]:relative *:data-[slot=menu-trigger]:rounded-l-none *:data-[slot=menu-trigger]:px-0 pointer-coarse:*:data-[slot=menu-trigger]:w-11 pointer-coarse:*:data-[slot=menu-trigger]:after:absolute pointer-coarse:*:data-[slot=menu-trigger]:after:inset-x-0",
  {
    variants: {
      size: {
        xs: "*:data-[slot=menu-trigger]:w-control-xs pointer-coarse:*:data-[slot=menu-trigger]:after:-inset-y-2.5",
        sm: "*:data-[slot=menu-trigger]:w-control-sm pointer-coarse:*:data-[slot=menu-trigger]:after:-inset-y-2",
        default:
          "*:data-[slot=menu-trigger]:w-control-sm pointer-coarse:*:data-[slot=menu-trigger]:after:-inset-y-1.5",
        lg: "*:data-[slot=menu-trigger]:w-control-md pointer-coarse:*:data-[slot=menu-trigger]:after:-inset-y-1",
      },
    },
    defaultVariants: { size: "default" },
  },
)
