import * as React from "react"
import { Field as FieldPrimitive } from "@base-ui/react/field"
import type { VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { textareaVariants } from "../variants/textarea"

function Textarea({
  className,
  mono,
  ...props
}: React.ComponentProps<"textarea"> & VariantProps<typeof textareaVariants>) {
  return (
    <FieldPrimitive.Control
      render={<textarea />}
      data-slot="textarea"
      className={cn(textareaVariants({ mono }), className)}
      // The control renders the textarea, which takes these as they are.
      {...(props as FieldPrimitive.Control.Props)}
      spellCheck={mono ? false : props.spellCheck}
      translate={mono ? "no" : props.translate}
    />
  )
}

export { Textarea }
