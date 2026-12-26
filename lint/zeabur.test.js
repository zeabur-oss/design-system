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
    attribute(tag, name, value) {
      visitor.JSXAttribute?.({
        parent: { name: { name: tag } },
        name: { name },
        value: typeof value === "string" ? literal(value) : value,
      })
    },
  }
}

test("retired tokens and props name the replacement", () => {
  const rule = check("no-retired-names")
  rule.text(
    "sm:hover:bg-v2-surface-hover/50 border-main size-control-sm! var(--v2-border) h-(--type-body-leading)",
  )
  rule.attribute("SaveButton", "variant", "outline")
  rule.attribute("Button", "variant", "muted")
  rule.attribute("SplitButton", "variant", "link")
  rule.attribute("Input", "size", { type: "JSXExpressionContainer" })
  expect(rule.errors).toHaveLength(9)
  for (const [index, replacement] of [
    "bg-hover",
    "border-border",
    "size-control",
    "--border",
    "--text-body--line-height",
    "secondary",
    "ghost",
    "ghost",
    "built-in",
  ].entries())
    expect(rule.errors[index]).toContain(replacement)
  rule.text(
    "text-main border-border bg-plane h-control size-control text-sm var(--sidebar-border) var(--color-border)",
  )
  rule.attribute("Chart", "size", "sm")
  rule.attribute("Button", "variant", "secondary-destructive")
  expect(rule.errors).toHaveLength(9)
})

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
