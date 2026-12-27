import { describe, expect, test } from "bun:test"
import { createElement as h } from "react"
import { renderToStaticMarkup } from "react-dom/server"

import { Alert } from "./alert"
import { Empty, EmptyLine } from "./empty"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./collapsible"

describe("Alert role", () => {
  test("has no role unless the caller passes one", () => {
    expect(renderToStaticMarkup(h(Alert, null))).not.toContain("role=")
  })

  test.each(["alert", "status", "note"])("keeps role=%s", (role) => {
    expect(renderToStaticMarkup(h(Alert, { role }))).toContain(`role="${role}"`)
  })
})

test("a failure can announce details and offer recovery", () => {
  const html = renderToStaticMarkup(
    h(
      Alert,
      {
        role: "alert",
        variant: "destructive",
        details: h("details", null, h("summary", null, "Details"), "Access denied"),
        action: h("button", null, "Retry"),
      },
      "Deployment failed",
    ),
  )
  expect(html).toMatch(
    /role="alert".*Deployment failed.*<summary>Details<\/summary>Access denied.*<button>Retry<\/button>/,
  )
})

test("both empty states keep a recovery action", () => {
  const action = h("button", null, "Clear filter")
  const page = renderToStaticMarkup(h(Empty, { title: "No matches", icon: h("svg"), action }))
  const line = renderToStaticMarkup(h(EmptyLine, { action }, "No matches"))
  expect(page).toMatch(/<h2 [^>]*>No matches<\/h2>.*Clear filter/)
  expect(line).toMatch(/No matches.*Clear filter/)
  expect(line).not.toContain("<h2")
})

test("the folding row owns a single caret and keeps Base UI's disclosure state", () => {
  const html = renderToStaticMarkup(
    h(
      Collapsible,
      { defaultOpen: true },
      h(CollapsibleTrigger, { variant: "row" }, "More"),
      h(CollapsibleContent, null, "Details"),
    ),
  )
  expect(html).toMatch(/<button [^>]*aria-expanded="true".*More.*Details/)
  expect(html.match(/<svg\b/g)).toHaveLength(1)
})
