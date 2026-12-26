import { cn } from "cn"
import type { ReactNode } from "react"
import {
  factActionVariants,
  factLabelVariants,
  factsVariants,
  factValueVariants,
  factVariants,
} from "../variants/facts"

function Facts({
  compact = false,
  className,
  ...props
}: React.ComponentProps<"dl"> & {
  /** Short rows without lines, for one of several cards side by side. */
  compact?: boolean
}) {
  return (
    <dl
      data-slot="facts"
      data-compact={compact || undefined}
      className={cn(factsVariants({ compact }), className)}
      {...props}
    />
  )
}

function Fact({
  label,
  action,
  children,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  label: ReactNode
  action?: ReactNode
}) {
  return (
    <div data-slot="fact" className={cn(factVariants(), className)} {...props}>
      <dt className={factLabelVariants()}>{label}</dt>
      <dd className={factValueVariants()}>
        {children}
        {action != null && <div className={factActionVariants()}>{action}</div>}
      </dd>
    </div>
  )
}

export { Facts, Fact }
