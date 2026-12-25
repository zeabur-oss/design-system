import type { ReactNode } from "react"

import CaretDownIcon from "~icons/ph/caret-down"

import { Button } from "./button"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./menu"
import { splitButtonVariants } from "../variants/split-button"

/** A button for the usual way to do something, and a menu with the other ways. */
function SplitButton({
  label,
  description,
  onClick,
  menuLabel,
  variant = "default",
  size = "default",
  loading = false,
  disabled = false,
  children,
}: {
  /** What the button says. The first item of the menu says the same. */
  label: ReactNode
  /** One line about what the button does, shown in the menu. */
  description?: ReactNode
  /** Runs for the button and for the first item. */
  onClick: () => void
  /** The name of the arrow for screen readers, such as "More ways to save". */
  menuLabel: string
  variant?: "default" | "secondary"
  size?: "xs" | "sm" | "default" | "lg"
  /** Shows the loading dots and disables the button and the menu. */
  loading?: boolean
  disabled?: boolean
  /** The other ways: `MenuItem`, and `MenuSeparator` between groups. */
  children: ReactNode
}) {
  return (
    <div data-slot="split-button" className={splitButtonVariants({ size })}>
      <Button
        type="button"
        variant={variant}
        size={size}
        loading={loading}
        disabled={disabled}
        onClick={() => onClick()}
      >
        {label}
      </Button>
      <Menu>
        <MenuTrigger
          aria-label={menuLabel}
          disabled={disabled || loading}
          render={<Button variant={variant} size={size} />}
        >
          <CaretDownIcon aria-hidden="true" />
        </MenuTrigger>
        <MenuContent className="max-w-80">
          <MenuItem description={description} onClick={() => onClick()}>
            {label}
          </MenuItem>
          {children}
        </MenuContent>
      </Menu>
    </div>
  )
}

export { SplitButton }
