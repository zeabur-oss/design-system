import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import type { VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { inputVariants } from "../variants/input"

function Input({
  className,
  type,
  mono,
  startSlot,
  endSlot,
  ...props
}: Omit<React.ComponentProps<"input">, "size"> & VariantProps<typeof inputVariants>) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(inputVariants({ mono, startSlot, endSlot }), className)}
      {...props}
      spellCheck={mono ? false : props.spellCheck}
      translate={mono ? "no" : props.translate}
    />
  )
}

export { Input, inputVariants }
