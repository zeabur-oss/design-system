import { expect, test } from "bun:test"
import { createElement as h } from "react"
import { renderToStaticMarkup as render } from "react-dom/server"

import { Button, buttonVariants } from "./button"

test("loading replaces an icon and keeps the button name", () => {
  const html = render(
    h(Button, { icon: true, loading: true, "aria-label": "Save" }, "original icon"),
  )
  expect(html).toContain("size-control")
  expect(html).toContain('aria-label="Save"')
  expect(html).toContain('aria-busy="true"')
  expect(html).not.toContain("original icon")
  expect(buttonVariants({ icon: true })).not.toContain("px-3")
  expect(render(h(Button, { loading: true }, "Save"))).toContain("Save")
})
