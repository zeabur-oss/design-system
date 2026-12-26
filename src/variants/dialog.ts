import { cva } from "class-variance-authority"

export const dialogBackdropVariants = cva("fixed inset-0 z-popup bg-overlay overlay-motion")

const popup =
  "fixed z-popup flex flex-col overflow-hidden border-border bg-popover text-popover-foreground shadow-xl outline-none"
const dialog = "left-1/2 w-dialog max-w-md -translate-x-1/2 rounded-lg border dialog-motion"
export const dialogContentVariants = cva([
  popup,
  dialog,
  "top-1/2 max-h-dialog -translate-y-1/2 [&:is(dialog):not([open])]:hidden [&>form]:flex [&>form]:min-h-0 [&>form]:flex-col",
])
export const commandDialogContentVariants = cva([popup, dialog, "top-1/8 max-h-3/4 origin-top"])
export const drawerVariants = cva([
  popup,
  "inset-y-0 end-0 h-dvh w-full border-s sm:max-w-136 ltr:sheet-motion-end rtl:sheet-motion-start",
])

export const dialogHeaderVariants = cva("flex shrink-0 items-start justify-between gap-4 px-6 pt-5")
export const dialogTitleVariants = cva("type-heading wrap-anywhere text-main")
export const dialogDescriptionVariants = cva("type-body wrap-anywhere text-secondary")
export const dialogBodyVariants = cva("min-h-0 min-w-0 flex-1 overflow-y-auto px-6 pt-4 pb-6")
export const dialogFooterVariants = cva(
  "flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-rule bg-muted px-6 py-3",
)
export const dialogCloseButtonVariants = cva(
  "relative flex size-control shrink-0 items-center justify-center rounded-md text-secondary transition-colors hover:bg-hover hover:text-main pointer-coarse:after:absolute pointer-coarse:after:-inset-1.5",
)
