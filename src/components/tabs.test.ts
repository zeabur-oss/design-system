import { expect, test } from "bun:test"
import { createElement as h } from "react"
import { renderToStaticMarkup as render } from "react-dom/server"

import { Tabs, TabsList, TabsTrigger } from "./tabs"

test("the optional page rule sits outside the tab track", () => {
  const html = render(
    h(
      Tabs,
      { variant: "page", defaultValue: "a" },
      h(
        TabsList,
        { ruled: true, "aria-label": "Pages" },
        h(TabsTrigger, { value: "a" }, "Overview"),
      ),
    ),
  )
  expect(html).toContain('class="border-b border-border"><div')
  expect(html).toContain('aria-label="Pages"')
  expect(html).toContain("h-10.25")
  expect(html).not.toContain("shadow-segmented")
})
