import type { VariantProps } from "class-variance-authority"
import { useEffect, useId, useRef, useState, type ReactNode } from "react"
import ArrowRightIcon from "~icons/ph/arrow-right"

import {
  confirmChangeVariants,
  confirmChoiceVariants,
  confirmDetailVariants,
  confirmFillVariants,
  confirmLabelVariants,
  confirmListVariants,
  confirmNameVariants,
  confirmRowVariants,
} from "../variants/confirm-dialog"
import { Button } from "./button"
import { Checkbox } from "./checkbox"
import {
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogCloseButton,
  DialogTitle,
} from "./dialog"
import { Input } from "./input"

function ConfirmContent({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const popup = useRef<HTMLDivElement>(null)
  return (
    <DialogContent
      ref={popup}
      initialFocus={() => popup.current?.querySelector<HTMLElement>("[data-confirm-focus]")}
    >
      <DialogBody>
        <div className="flex flex-col gap-4 wrap-anywhere">{children}</div>
      </DialogBody>
      {footer}
    </DialogContent>
  )
}

function ConfirmHeader({
  title,
  description,
  closeLabel,
}: {
  title: ReactNode
  description?: ReactNode
  closeLabel: string
}) {
  return (
    <div data-slot="confirm-header" className="flex items-start justify-between gap-4">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <DialogTitle>{title}</DialogTitle>
        {description != null && <DialogDescription>{description}</DialogDescription>}
      </div>
      <DialogCloseButton label={closeLabel} />
    </div>
  )
}

function ConfirmRow({
  icon,
  label,
  tone,
  children,
  detail,
  control,
  list,
}: {
  icon: ReactNode
  label: ReactNode
  children: ReactNode
  detail?: ReactNode
  control?: ReactNode
  list?: ReactNode
} & VariantProps<typeof confirmLabelVariants>) {
  return (
    <div data-slot="confirm-row" className={confirmRowVariants()}>
      <div className={confirmLabelVariants({ tone })}>
        <span aria-hidden="true">{icon}</span>
        {label}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          {children}
          {detail != null && <div className={confirmDetailVariants()}>{detail}</div>}
        </div>
        {control != null && <div>{control}</div>}
      </div>
      {list && <div className="w-full">{list}</div>}
    </div>
  )
}

function ConfirmChoices({ label, children }: { label: string; children: ReactNode }) {
  return (
    <fieldset data-slot="confirm-choices">
      <legend className="mb-2 type-body font-medium text-main">{label}</legend>
      <div className={confirmListVariants()}>{children}</div>
    </fieldset>
  )
}

function ConfirmChoice({
  label,
  detail,
  ...props
}: {
  label: ReactNode
  detail: ReactNode
} & Pick<React.ComponentProps<typeof Checkbox>, "checked" | "onCheckedChange" | "disabled">) {
  const id = useId()
  return (
    <label htmlFor={id + "-input"} data-slot="confirm-choice" className={confirmChoiceVariants()}>
      <Checkbox
        id={id + "-input"}
        aria-labelledby={id}
        aria-describedby={id + "-detail"}
        {...props}
      />
      <span className="min-w-0">
        <span id={id}>{label}</span>
        <span id={id + "-detail"} className={confirmDetailVariants()}>
          {detail}
        </span>
      </span>
    </label>
  )
}

type ConfirmChange = {
  name: string
  label: string
  before?: string
  after?: string
} & ({ secret: true; hiddenLabel: string } | { secret?: false })

function ConfirmChanges({
  changes,
  beforeLabel,
  afterLabel,
}: {
  changes: readonly ConfirmChange[]
  beforeLabel: string
  afterLabel: string
}) {
  return (
    <ul data-slot="confirm-changes" className={confirmListVariants()}>
      {changes.map((change) => (
        <li key={change.name} className={confirmChangeVariants()}>
          <span className="text-secondary">{change.label}</span>
          <code className="col-span-4 sm:col-span-3" translate="no">
            {change.name}
          </code>
          <span className="col-span-4 col-start-2 flex flex-wrap items-center gap-1.5 sm:col-span-3 sm:col-start-5">
            {change.secret ? (
              change.hiddenLabel
            ) : (
              <>
                {change.before !== undefined && (
                  <span className="text-secondary">
                    <span className="sr-only">{beforeLabel} </span>
                    <del translate="no">{change.before}</del>
                  </span>
                )}
                {change.before !== undefined && change.after !== undefined && (
                  <ArrowRightIcon
                    aria-hidden="true"
                    className="size-4 shrink-0 text-secondary rtl:rotate-180"
                  />
                )}
                {change.after !== undefined && (
                  <span>
                    <span className="sr-only">{afterLabel} </span>
                    <code translate="no">{change.after}</code>
                  </span>
                )}
              </>
            )}
          </span>
        </li>
      ))}
    </ul>
  )
}

type NamePrompt = { name: string; prompt: (name: ReactNode) => ReactNode }

function ConfirmName({
  name,
  prompt,
  value,
  onValueChange,
}: NamePrompt & {
  value: string
  onValueChange: (value: string) => void
}) {
  const input = useRef<HTMLInputElement>(null)
  const label = useId()
  // A choice can add the field after the dialog opens.
  useEffect(() => {
    input.current?.focus()
  }, [])
  return (
    <div data-slot="confirm-name" className={confirmNameVariants()}>
      <div id={label}>
        {prompt(
          <button
            type="button"
            translate="no"
            className={confirmFillVariants()}
            onClick={() => {
              onValueChange(name)
              input.current?.focus()
            }}
          >
            {name}
          </button>,
        )}
      </div>
      <Input
        data-confirm-focus=""
        ref={input}
        aria-labelledby={label}
        autoComplete="off"
        spellCheck={false}
        translate="no"
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
      />
    </div>
  )
}

type FooterButton = { label: ReactNode; onClick: () => void }

type ConfirmFooterProps = {
  cancel: string
  secondary?: FooterButton
  action?: FooterButton & {
    variant?: "default" | "destructive"
    disabled?: boolean
    loading?: boolean
  }
  confirmation?: NamePrompt
}

function ConfirmFooter(props: ConfirmFooterProps) {
  return <Footer key={props.confirmation?.name} {...props} />
}

function Footer({ cancel, secondary, action, confirmation }: ConfirmFooterProps) {
  const [value, setValue] = useState("")
  return (
    <>
      {confirmation && <ConfirmName {...confirmation} value={value} onValueChange={setValue} />}
      <DialogFooter>
        {secondary && (
          <div className="me-auto">
            <Button variant="ghost" onClick={secondary.onClick}>
              {secondary.label}
            </Button>
          </div>
        )}
        <div className="flex flex-wrap justify-end gap-2">
          <DialogClose
            data-confirm-focus={confirmation ? undefined : ""}
            render={<Button variant="ghost" />}
          >
            {cancel}
          </DialogClose>
          {action && (
            <Button
              variant={action.variant}
              disabled={
                action.disabled ||
                (confirmation !== undefined && (!value || value !== confirmation.name))
              }
              loading={action.loading}
              onClick={action.onClick}
            >
              {action.label}
            </Button>
          )}
        </div>
      </DialogFooter>
    </>
  )
}

export {
  ConfirmContent,
  ConfirmHeader,
  ConfirmRow,
  ConfirmChoices,
  ConfirmChoice,
  ConfirmName,
  ConfirmFooter,
  ConfirmChanges,
  type ConfirmChange,
}
