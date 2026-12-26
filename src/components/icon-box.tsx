import { cn } from "cn"

function IconBox({
  tone = "neutral",
  className,
  children,
}: {
  tone?: "neutral" | "violet" | "orangered" | "green"
  className?: string
  children: React.ReactNode
}) {
  if (tone === "neutral")
    return (
      <span
        data-slot="icon-box"
        aria-hidden="true"
        className={cn(
          "inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card type-body font-medium text-main [&_svg]:size-5 [&_svg]:text-secondary",
          className,
        )}
      >
        {children}
      </span>
    )
  return (
    <span
      data-slot="icon-box"
      aria-hidden="true"
      style={
        {
          "--from": `var(--tile-${tone}-from)`,
          "--to": `var(--tile-${tone}-to)`,
        } as React.CSSProperties
      }
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center bg-linear-to-b from-(--from) to-(--to) shadow-icon-box",
        "size-10 rounded-lg [&_svg]:size-6",
        className,
      )}
    >
      <span className="relative inline-flex items-center justify-center drop-shadow-tile-icon">
        <span className="absolute inset-0 inline-flex items-center justify-center text-on-primary/30">
          {children}
        </span>
        <span className="relative inline-flex items-center justify-center text-on-primary mask-fade-down">
          {children}
        </span>
      </span>
    </span>
  )
}

export { IconBox }
