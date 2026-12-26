import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cn } from "cn"
import XIcon from "~icons/ph/x"

import {
  commandDialogContentVariants,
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

type ContentProps = DialogPrimitive.Popup.Props & { backdropClassName?: string }

function DialogContent({ className, ...props }: ContentProps) {
  return (
    <Popup
      data-slot="dialog-content"
      className={cn(dialogContentVariants(), className)}
      {...props}
    />
  )
}

function CommandDialogContent({ className, ...props }: ContentProps) {
  return (
    <Popup
      data-slot="command-dialog-content"
      className={cn(commandDialogContentVariants(), className)}
      {...props}
    />
  )
}

function Popup({ backdropClassName, ...props }: ContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className={cn(dialogBackdropVariants(), backdropClassName)} />
      <DialogPrimitive.Popup {...props} />
    </DialogPrimitive.Portal>
  )
}

function DialogHeader({
  className,
  close = true,
  closeLabel = "Close",
  children,
  ...props
}: React.ComponentProps<"div"> & {
  close?: boolean
  closeLabel?: string
}) {
  return (
    <div data-slot="dialog-header" className={cn(dialogHeaderVariants(), className)} {...props}>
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

function DialogBody({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="dialog-body" className={cn(dialogBodyVariants(), className)} {...props} />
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
  CommandDialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogBody,
  DialogFooter,
  DialogClose,
  DialogCloseButton,
  dialogContentVariants,
}
