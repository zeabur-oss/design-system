import { cn } from "cn"
import type { ReactNode } from "react"
import {
  cardBarVariants,
  cardBodyVariants,
  cardControlsVariants,
  cardCountVariants,
  cardFooterVariants,
  cardNameVariants,
  cardRowControlVariants,
  cardRowDescriptionVariants,
  cardRowLabelVariants,
  cardRowVariants,
  cardVariants,
} from "../variants/card"

function Card({
  title,
  count,
  action,
  footer,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  title?: ReactNode
  count?: ReactNode
  action?: ReactNode
  footer?: ReactNode
}) {
  return (
    <div data-slot="card" className={cn(cardVariants(), className)} {...props}>
      {title ? (
        <div data-slot="card-bar" className={cardBarVariants()}>
          <div className={cardNameVariants()}>{title}</div>
          {count != null && <span className={cardCountVariants()}>{count}</span>}
          {action != null && <div className={cardControlsVariants()}>{action}</div>}
        </div>
      ) : null}
      {children}
      {footer != null && (
        <div data-slot="card-footer" className={cardFooterVariants()}>
          {footer}
        </div>
      )}
    </div>
  )
}

function CardBody({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-body" className={cn(cardBodyVariants(), className)} {...props} />
}

function CardRow({
  as: Row = "div",
  label,
  description,
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLElement> & {
  as?: "div" | "li"
  label: ReactNode
  description?: ReactNode
}) {
  return (
    <Row data-slot="card-row" className={cn(cardRowVariants(), className)} {...props}>
      <div className="min-w-0 flex-1 basis-40">
        <div className={cardRowLabelVariants()}>{label}</div>
        {description != null && <div className={cardRowDescriptionVariants()}>{description}</div>}
      </div>
      <div className={cardRowControlVariants()}>{children}</div>
    </Row>
  )
}

export { Card, CardBody, CardRow }
