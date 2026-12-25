import { expect, test } from "bun:test"
import { createElement as h } from "react"
import { renderToStaticMarkup } from "react-dom/server"

import { Tabs, TabsList, TabsTrigger } from "./tabs"
import { ToggleGroup } from "./toggle-group"

// Base UI chooses the arrow keys by the orientation it is given.
test("vertical tabs are vertical for Base UI", () => {
  const markup = renderToStaticMarkup(
    h(
      Tabs,
      { orientation: "vertical", defaultValue: "a" },
      h(TabsList, null, h(TabsTrigger, { value: "a" }, "A")),
    ),
  )
  expect(markup).toContain('aria-orientation="vertical"')
})

test.each(["horizontal", "vertical"] as const)("a %s toggle group is so for Base UI", (value) => {
  expect(ToggleGroup({ orientation: value }).props).toMatchObject({ orientation: value })
  expect(renderToStaticMarkup(h(ToggleGroup, { orientation: value }))).toContain(
    `data-orientation="${value}"`,
  )
})
