import { cn } from "cn"
import type { ReactNode } from "react"
import {
  listRowActionsVariants,
  listRowDescriptionVariants,
  listRowLeadingVariants,
  listRowLinkVariants,
  listRowMainVariants,
  listRowMetaVariants,
  listRowTextVariants,
  listRowTitleVariants,
  listRowVariants,
} from "../variants/list-row"

function ListRow({
  as: Row = "li",
  leading,
  title,
  href,
  description,
  meta,
  actions,
  className,
  ...props
}: Omit<React.HTMLAttributes<HTMLElement>, "title" | "children"> & {
  as?: "li" | "div"
  leading?: ReactNode
  title: ReactNode
  href?: string
  description?: ReactNode
  meta?: ReactNode
  actions?: ReactNode
}) {
  return (
    <Row data-slot="list-row" className={cn(listRowVariants(), className)} {...props}>
      <div className={listRowMainVariants()}>
        {leading != null && <span className={listRowLeadingVariants()}>{leading}</span>}
        <div className={listRowTextVariants()}>
          <div className={listRowTitleVariants()}>
            {href == null ? (
              title
            ) : (
              <a data-slot="row-link" href={href} className={listRowLinkVariants()}>
                {title}
              </a>
            )}
          </div>
          {description != null && <div className={listRowDescriptionVariants()}>{description}</div>}
        </div>
      </div>
      {meta != null && <div className={listRowMetaVariants()}>{meta}</div>}
      {actions != null && <div className={listRowActionsVariants()}>{actions}</div>}
    </Row>
  )
}

export { ListRow }
