import { useRender } from "@base-ui/react/use-render"
import { cn } from "cn"
import type { Gap } from "../variants/gap"
import { stackVariants } from "../variants/stack"

function Stack({
  gap,
  render,
  className,
  ...props
}: useRender.ComponentProps<"div"> & { gap: Gap }) {
  return useRender({
    defaultTagName: "div",
    render,
    props: { ...props, className: cn(stackVariants({ gap, className })) },
    state: { slot: "stack", gap },
  })
}

export { Stack, stackVariants }
