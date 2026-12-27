import { cn } from "cn"
import { useId, type ReactNode } from "react"
import {
  sectionActionVariants,
  sectionCountVariants,
  sectionHeadingVariants,
  sectionNoteVariants,
  sectionTitleVariants,
  sectionVariants,
} from "../variants/section"

function Section({
  title,
  id,
  level = 2,
  count,
  note,
  action,
  children,
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title: ReactNode
  level?: 1 | 2 | 3 | 4 | 5 | 6
  count?: ReactNode
  note?: ReactNode
  action?: ReactNode
}) {
  const generated = useId()
  const headingId = id ?? generated
  const Heading = `h${level}` as const
  return (
    <section
      data-slot="section"
      aria-labelledby={headingId}
      className={cn(sectionVariants(), className)}
      {...props}
    >
      <header>
        <div className={sectionHeadingVariants()}>
          <Heading id={headingId} className={sectionTitleVariants()}>
            {title}
          </Heading>
          {count != null && <span className={sectionCountVariants()}>{count}</span>}
          {action != null && <div className={sectionActionVariants()}>{action}</div>}
        </div>
        {note != null && <div className={sectionNoteVariants()}>{note}</div>}
      </header>
      {children}
    </section>
  )
}

export { Section }
