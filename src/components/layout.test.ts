import { expect, test } from "bun:test"
import { createElement as h } from "react"
import { renderToStaticMarkup as render } from "react-dom/server"

import { Inline, inlineVariants } from "./inline"
import { Stack, stackVariants } from "./stack"
import { pageColumnVariants } from "./page-column"
import { sectionHeadingVariants, sectionVariants } from "../variants/section"

test("both directions use the same spacing for each relationship", () => {
  for (const [gap, utility] of [
    ["text", "gap-0.5"],
    ["icon", "gap-1"],
    ["items", "gap-2"],
    ["content", "gap-3"],
    ["peers", "gap-4"],
    ["blocks", "gap-6"],
  ] as const) {
    expect(stackVariants({ gap })).toBe(`flex min-w-0 flex-col ${utility}`)
    expect(inlineVariants({ gap })).toBe(`flex min-w-0 flex-wrap items-center ${utility}`)
  }
  expect(sectionHeadingVariants()).toBe(inlineVariants({ gap: "items" }))
  expect(sectionVariants()).toBe(stackVariants({ gap: "content" }))
  expect(pageColumnVariants()).toContain("gap-6 px-4 md:px-8")
})

test("render keeps list semantics, form attributes and children", () => {
  const list = render(
    h(Stack, { gap: "peers", render: h("ul", { id: "files" }) }, h("li", null, "app.yaml")),
  )
  expect(list).toMatch(/<ul [^>]*id="files"[^>]*><li>app.yaml<\/li><\/ul>/)
  expect(list).toContain('data-slot="stack"')
  expect(list).toContain("gap-4")
  const form = render(
    h(Inline, { gap: "items", justify: "between", render: h("form", { method: "get" }) }, "Search"),
  )
  expect(form).toMatch(/<form [^>]*method="get"[^>]*>Search<\/form>/)
  expect(form).toContain('data-slot="inline"')
  expect(form).toContain("*:last:ms-auto")
  expect(form).not.toContain(" justify=")
})
