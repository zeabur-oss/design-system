import { Button as ButtonPrimitive } from "@base-ui/react/button"
import type { VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { buttonVariants } from "../variants/button"

import { LoadingDots } from "./spinner"

function Button({
  className,
  variant = "default",
  icon = false,
  loading = false,
  disabled,
  children,
  ...props
}: ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & {
    /** Shows the loading dots and disables the button. */
    loading?: boolean
  }) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-icon-only={icon || undefined}
      className={cn(buttonVariants({ variant, icon, className }), loading && "cursor-wait")}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? <LoadingDots /> : null}
      {loading && icon ? null : children}
    </ButtonPrimitive>
  )
}

export { Button, buttonVariants }
