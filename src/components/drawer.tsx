import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cn } from "cn"
import type { ReactNode } from "react"

import { dialogBackdropVariants, drawerVariants } from "../variants/dialog"
import {
  Dialog,
  DialogBody,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./dialog"

function Drawer({
  open,
  onOpenChange,
  title,
  description,
  showCloseButton = true,
  closeLabel,
  dismissible = true,
  footer,
  className,
  bodyClassName,
  children,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: ReactNode
  description?: ReactNode
  showCloseButton?: boolean
  closeLabel?: string
  /** Escape and the close button close it regardless. */
  dismissible?: boolean
  footer?: ReactNode
  className?: string
  bodyClassName?: string
  children?: ReactNode
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} disablePointerDismissal={!dismissible}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop className={dialogBackdropVariants()} />
        <DialogPrimitive.Popup data-slot="drawer" className={cn(drawerVariants(), className)}>
          {title == null && description == null && !showCloseButton ? null : (
            <DialogHeader close={showCloseButton} closeLabel={closeLabel}>
              {title === undefined ? null : <DialogTitle>{title}</DialogTitle>}
              {description === undefined ? null : (
                <DialogDescription>{description}</DialogDescription>
              )}
            </DialogHeader>
          )}
          <DialogBody className={bodyClassName}>{children}</DialogBody>
          {footer === undefined ? null : <DialogFooter>{footer}</DialogFooter>}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </Dialog>
  )
}

export { Drawer }
