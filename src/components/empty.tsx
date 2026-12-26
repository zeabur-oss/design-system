import { cn } from "cn"
import type { ReactNode } from "react"
import {
  emptyDescriptionVariants,
  emptyIconVariants,
  emptyLineVariants,
  emptyTitleVariants,
  emptyVariants,
} from "../variants/empty"

function Empty({
  icon,
  title,
  description,
  action,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title" | "children"> & {
  icon: ReactNode
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
}) {
  return (
    <div data-slot="empty" className={cn(emptyVariants(), className)} {...props}>
      <div aria-hidden="true" className={emptyIconVariants()}>
        {icon}
      </div>
      <div className="flex min-w-0 flex-col items-center gap-1.5">
        <h2 className={emptyTitleVariants()}>{title}</h2>
        {description != null && <div className={emptyDescriptionVariants()}>{description}</div>}
      </div>
      {action}
    </div>
  )
}

function EmptyLine({
  children,
  action,
  className,
  ...props
}: React.ComponentProps<"div"> & { action?: ReactNode }) {
  return (
    <div data-slot="empty-line" className={cn(emptyLineVariants(), className)} {...props}>
      <div className="min-w-0 flex-1 basis-48">{children}</div>
      {action}
    </div>
  )
}

export { Empty, EmptyLine, emptyVariants }
