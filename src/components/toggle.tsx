import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { cn } from "cn"
import { toggleVariants } from "../variants/toggle"

function Toggle({ className, ...props }: TogglePrimitive.Props) {
  return (
    <TogglePrimitive data-slot="toggle" className={cn(toggleVariants(), className)} {...props} />
  )
}

export { Toggle, toggleVariants }
