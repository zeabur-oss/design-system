import { expect, test } from "bun:test"
import plugin from "./zeabur.js"

const literal = (value) => ({ type: "Literal", value })

function check(rule, filename = "src/view.tsx") {
  const errors = []
  const visitor = plugin.rules[rule].create({
    filename,
    report({ message }) {
      errors.push(message)
    },
  })
  return {
    errors,
    text(value) {
      visitor.Literal(literal(value))
    },
    template(raw) {
      visitor.TemplateElement({ value: { raw } })
    },
    element(name, type) {
      const value = typeof type === "string" ? literal(type) : type
      const attributes = type ? [{ name: { name: "type" }, value }] : []
      visitor.JSXOpeningElement({ name: { name }, attributes })
    },
    attribute(tag, name, value) {
      visitor.JSXAttribute?.({
        parent: { name: { name: tag } },
        name: { name },
        value: typeof value === "string" ? literal(value) : value,
      })
    },
  }
}

test("control height belongs to the control, including native fields", () => {
  const rule = check("no-own-control-height")
  for (const [index, tag] of [
    "button",
    "input",
    "Select",
    "ToggleGroupItem",
    "ComboboxInput",
    "SaveButton",
  ].entries()) {
    const value = ["h-7", "md:min-h-8", "size-9!", "h-10", "h-[31px]", "min-h-(--height)"][index]
    rule.attribute(tag, "className", {
      type: "JSXExpressionContainer",
      expression: { type: "CallExpression", arguments: [literal("flex"), literal(value)] },
    })
  }
  rule.attribute("div", "className", "h-8")
  rule.attribute("Button", "className", "h-control gap-8 size-4")
  expect(rule.errors).toHaveLength(6)
  expect(rule.errors[0]).toContain("h-control")
})

test("only full rounded frames use Card", () => {
  const rule = check("no-own-frame")
  for (const tag of ["div", "section", "ul", "li"])
    rule.attribute(tag, "className", "md:rounded-2xl border border-border")
  rule.attribute("div", "className", "rounded-md border")
  rule.attribute("li", "className", "border-t rounded-lg")
  rule.attribute("button", "className", "rounded-full border")
  expect(rule.errors).toHaveLength(4)
  expect(rule.errors[0]).toContain("Card")
  const frame = check("no-own-frame", "src/components/card.tsx")
  frame.attribute("div", "className", "border rounded-lg")
  expect(frame.errors).toEqual([])
})

test("spacing in class strings and templates belongs to the layout or slot", () => {
  const rule = check("no-own-spacing")
  const tokens = [
    "gap-3",
    "md:hover:gap-x-4!",
    "space-y-1.5",
    "-space-x-px",
    "p-4",
    "pbs-1",
    "[&:has(a)]:!ps-[3px]",
    "sm:-mt-(--offset)",
    "mx-2",
    "m-px",
    "mbe-2",
  ]
  rule.text(tokens.join(" "))
  rule.template("flex gap-y-[calc(1rem+2px)]")
  expect(rule.errors).toEqual(
    [...tokens, "gap-y-[calc(1rem+2px)]"].map((token) => expect.stringContaining(`"${token}"`)),
  )
  expect(rule.errors[0]).toMatch(/Stack.*Inline.*slots/)
})

test("spacing resets, automatic margins and unrelated utilities are allowed", () => {
  const rule = check("no-own-spacing")
  rule.text("gap-0 space-x-0 md:!p-0 -mt-0 mx-auto ms-auto! py-[0px] mb-[auto]")
  rule.template("min-w-0 max-h-8 pointer-events-none placeholder:text-main scroll-mt-4")
  rule.text("my-app m-dash pt-BR p-value")
  expect(rule.errors).toEqual([])
})

test("native controls and headings point to their replacements", () => {
  for (const [tag, component] of Object.entries({
    button: "Button",
    h1: "PageHeader",
    h2: "Section",
    h3: "Section",
    h4: "Section",
    h5: "Section",
    h6: "Section",
    table: "Table",
    input: "Input",
    select: "Select",
    textarea: "Textarea",
    dl: "Facts",
    hr: "Separator",
  })) {
    const rule = check("no-raw-elements")
    rule.element(tag)
    expect(rule.errors).toEqual([expect.stringContaining(component)])
  }
})

test("an input points to the component for its type, or to none", () => {
  const rule = check("no-raw-elements")
  for (const type of ["file", "hidden"]) rule.element("input", type)
  expect(rule.errors).toEqual([])
  for (const type of ["text", "checkbox", "radio"]) rule.element("input", type)
  expect(rule.errors).toEqual([
    expect.stringContaining("Use Input "),
    expect.stringContaining("Use Checkbox "),
    expect.stringContaining("Use RadioGroup "),
  ])
  rule.element("input", { type: "JSXExpressionContainer", expression: literal("hidden") })
  expect(rule.errors).toHaveLength(3)
})

test("lists, paragraphs, labels and component tags keep their meaning", () => {
  const rule = check("no-raw-elements")
  for (const tag of ["ul", "ol", "li", "p", "label", "form", "section", "Button", "Table"])
    rule.element(tag)
  expect(rule.errors).toEqual([])
})
