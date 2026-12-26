import type { VariantProps } from "class-variance-authority"
import { cn } from "cn"
import type { ReactNode } from "react"

import {
  alertActionVariants,
  alertDetailsVariants,
  alertDescriptionVariants,
  alertTitleVariants,
  alertVariants,
} from "../variants/alert"

function Alert({
  className,
  variant,
  details,
  action,
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof alertVariants> & {
    details?: ReactNode
    action?: ReactNode
  }) {
  return (
    <div data-slot="alert" className={cn(alertVariants({ variant }), className)} {...props}>
      {children}
      {details != null && (
        <div data-slot="alert-details" className={alertDetailsVariants()}>
          {details}
        </div>
      )}
      {action != null && (
        <div data-slot="alert-action" className={alertActionVariants()}>
          {action}
        </div>
      )}
    </div>
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-title" className={cn(alertTitleVariants(), className)} {...props} />
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(alertDescriptionVariants(), className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, alertVariants }
