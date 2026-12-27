import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cn } from "cn"
import { useEffect } from "react"

import { dialogBackdropVariants } from "../variants/dialog"

function DialogBackdrop({ className }: { className?: string }) {
  return (
    <DialogPrimitive.Backdrop
      className={cn(dialogBackdropVariants(), className)}
      render={(props, { open }) => <Backdrop {...props} open={open} />}
    />
  )
}

function Backdrop({ open, ...props }: React.ComponentProps<"div"> & { open: boolean }) {
  useEffect(() => (open ? hidePage() : undefined), [open])
  return <div {...props} />
}

const hiddenBy = new Map<Element, number>()

/** Base UI hides the page once, as the dialog opens, and leaves the containers of an `aria-live`
 * element open. Content that loads into them later would be read behind the dialog.
 * A page that the app or Base UI already hides stays theirs to show again. */
function hidePage() {
  const pages = [...document.querySelectorAll("main:not([data-base-ui-portal] *)")].filter(
    (page) => hiddenBy.has(page) || page.getAttribute("aria-hidden") !== "true",
  )
  for (const page of pages) {
    hiddenBy.set(page, (hiddenBy.get(page) ?? 0) + 1)
    page.setAttribute("aria-hidden", "true")
  }
  return () => {
    for (const page of pages) {
      const left = (hiddenBy.get(page) ?? 1) - 1
      if (left > 0) hiddenBy.set(page, left)
      else {
        hiddenBy.delete(page)
        page.removeAttribute("aria-hidden")
      }
    }
  }
}

export { DialogBackdrop }
