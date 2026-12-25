import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import type { VariantProps } from "class-variance-authority"
import { cn } from "cn"
import XIcon from "~icons/ph/x"

import {
  dialogBackdropVariants,
  dialogBodyVariants,
  dialogCloseButtonVariants,
  dialogContentVariants,
  dialogDescriptionVariants,
  dialogFooterVariants,
  dialogHeaderVariants,
  dialogTitleVariants,
} from "../variants/dialog"
import type { RootProps } from "./popup"

// Not from popup.tsx: an app opens a dialog without a trigger, so code that failed to load would
// leave nothing on the page to press again.
function Dialog(props: RootProps<DialogPrimitive.Root.Props>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

function DialogContent({
  className,
  backdropClassName,
  variant = "default",
  position = "center",
  ...props
}: DialogPrimitive.Popup.Props &
  VariantProps<typeof dialogContentVariants> & { backdropClassName?: string }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className={cn(dialogBackdropVariants(), backdropClassName)} />
      <DialogPrimitive.Popup
        data-slot="dialog-content"
        className={cn(dialogContentVariants({ variant, position, className }))}
        {...props}
      />
    </DialogPrimitive.Portal>
  )
}

function DialogHeader({
  className,
  variant,
  close = true,
  closeLabel = "Close",
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof dialogHeaderVariants> & {
    close?: boolean
    closeLabel?: string
  }) {
  return (
    <div
      data-slot="dialog-header"
      className={cn(dialogHeaderVariants({ variant }), className)}
      {...props}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-1">{children}</div>
      {close ? <DialogCloseButton label={closeLabel} /> : null}
    </div>
  )
}

function DialogTitle({ className, ...props }: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(dialogTitleVariants(), className)}
      {...props}
    />
  )
}

function DialogDescription({ className, ...props }: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(dialogDescriptionVariants(), className)}
      {...props}
    />
  )
}

function DialogBody({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof dialogBodyVariants>) {
  return (
    <div
      data-slot="dialog-body"
      className={cn(dialogBodyVariants({ variant }), className)}
      {...props}
    />
  )
}

function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="dialog-footer" className={cn(dialogFooterVariants(), className)} {...props} />
  )
}

function DialogClose(props: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close {...props} />
}

function DialogCloseButton({ label = "Close", className }: { label?: string; className?: string }) {
  return (
    <DialogPrimitive.Close
      aria-label={label}
      className={cn(dialogCloseButtonVariants(), className)}
    >
      <XIcon className="size-4" aria-hidden="true" />
    </DialogPrimitive.Close>
  )
}

export {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogBody,
  DialogFooter,
  DialogClose,
  DialogCloseButton,
  dialogContentVariants,
}
