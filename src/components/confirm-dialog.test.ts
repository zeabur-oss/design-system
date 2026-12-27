import { expect, test } from "bun:test"
import { createElement as h } from "react"
import { renderToStaticMarkup } from "react-dom/server"

import {
  ConfirmChoice,
  ConfirmChanges,
  ConfirmFooter,
  ConfirmRow,
  type ConfirmChange,
} from "./confirm-dialog"
import { Dialog } from "./dialog"

function changes(...items: ConfirmChange[]) {
  return renderToStaticMarkup(
    h(ConfirmChanges, { changes: items, beforeLabel: "Old value", afterLabel: "New value" }),
  )
}

test("neither secret reaches the markup", () => {
  const html = changes({
    label: "Change",
    name: "API_KEY",
    before: "old-token",
    after: "new-token",
    secret: true,
    hiddenLabel: "Hidden",
  })
  expect(html).toContain("API_KEY")
  expect(html).toContain("Hidden")
  expect(html).not.toMatch(/old-token|new-token/)
})

test("a removed value and an added value keep their labels", () => {
  const html = changes(
    { label: "Remove", name: "OLD", before: "60" },
    { label: "Add", name: "NEW", after: "300" },
  )
  expect(html).toMatch(/OLD.*Old value.*<del[^>]*>60.*NEW.*New value.*>300</)
})

test("a warning stays between the rows around it", () => {
  const row = (label: string, tone?: "warn") =>
    h(ConfirmRow, { label, tone, icon: null, children: label + " details" })
  const html = renderToStaticMarkup(
    h("div", null, row("First"), row("Unknown", "warn"), row("Last")),
  )
  expect(html).toMatch(/First details.*Unknown details.*Last details/)
})

test("asking for a name disables the action on open", () => {
  const action = { label: "Remove", onClick: () => {} }
  const footer = (name?: string) =>
    renderToStaticMarkup(
      h(
        Dialog,
        { open: true },
        h(ConfirmFooter, {
          cancel: "Cancel",
          action,
          confirmation: name ? { name, prompt: (button) => button } : undefined,
        }),
      ),
    )
  expect(footer("orders")).toMatch(/<button [^>]* disabled=""[^>]*>Remove/)
  expect(footer()).not.toContain(' disabled=""')
})

test("a disabled choice keeps its explanation", () => {
  const html = renderToStaticMarkup(
    h(ConfirmChoice, { label: "Delete disk", detail: "A backup is running.", disabled: true }),
  )
  expect(html).toMatch(/aria-describedby="([^"]+)".*id="\1"[^>]*>A backup is running\./)
  expect(html).toContain("disabled")
})
