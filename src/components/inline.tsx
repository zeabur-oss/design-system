import { useRender } from "@base-ui/react/use-render"
import type { VariantProps } from "class-variance-authority"
import { cn } from "cn"
import type { Gap } from "../variants/gap"
import { inlineVariants } from "../variants/inline"

function Inline({
  gap,
  justify,
  render,
  className,
  ...props
}: useRender.ComponentProps<"div"> & VariantProps<typeof inlineVariants> & { gap: Gap }) {
  return useRender({
    defaultTagName: "div",
    render,
    props: { ...props, className: cn(inlineVariants({ gap, justify, className })) },
    state: { slot: "inline", gap },
  })
}

export { Inline, inlineVariants }
