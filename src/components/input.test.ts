import { expect, test } from "bun:test"
import { createElement as h } from "react"
import { renderToStaticMarkup as render } from "react-dom/server"

import { inputVariants } from "../variants/input"
import { Input } from "./input"
import { Textarea } from "./textarea"
import { Select } from "./select"
import { Combobox, ComboboxInput } from "./combobox"

test("mono fields keep phone text and turn off spelling and translation", () => {
  for (const html of [render(h(Input, { mono: true })), render(h(Textarea, { mono: true }))]) {
    expect(html).toContain("font-mono")
    expect(html).toContain("text-base")
    expect(html).toContain("sm:text-sm")
    expect(html).toContain('spellCheck="false"')
    expect(html).toContain('translate="no"')
  }
})

test("the select trigger shows only the selected label, even in a group", () => {
  const html = render(
    h(Select, {
      items: [
        {
          heading: "Project",
          items: [{ value: "a", label: "Tokyo", description: "Current region" }],
        },
      ],
      value: "a",
    }),
  )
  expect(html).toContain("Tokyo")
  expect(html).not.toContain("Current region")
})

test("combobox actions get the caller's names", () => {
  const html = render(
    h(
      Combobox,
      { defaultValue: "a" },
      h(ComboboxInput, { clearLabel: "Clear city", openLabel: "Choose city" }),
    ),
  )
  expect(html).toContain('aria-label="Clear city"')
  expect(html).toContain('aria-label="Choose city"')
})

// base.css takes the outline from fields, so the edge is the only sign of focus.
test("a read-only field shows focus as other fields do", () => {
  expect(inputVariants()).toContain("focus:border-ring")
  expect(inputVariants()).not.toMatch(/read-only:focus:/)
})
