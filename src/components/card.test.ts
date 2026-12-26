import { expect, test } from "bun:test"
import { createElement as h } from "react"
import { renderToStaticMarkup as render } from "react-dom/server"

import { Card, CardBody, CardRow } from "./card"
import { Fact, Facts } from "./facts"
import { ListRow } from "./list-row"
import { Section } from "./section"
import { Table, TableHeader } from "./table"

test("a section names its region and can stand alone", () => {
  const html = render(
    h(Section, { id: "files", level: 3, title: "Files", count: 0, note: "Upload a file." }),
  )
  expect(html).toContain('aria-labelledby="files"')
  expect(html).toMatch(/<h3 id="files"[^>]*>Files<\/h3>.*>0<.*Upload a file/)
  expect(html).not.toContain('data-slot="card"')
  expect(render(h(Section, { title: "Files" }))).toMatch(/aria-labelledby="([^"]+)".*<h2 id="\1"/)
})

test("only named cards draw a bar, with controls above the body and footer below", () => {
  expect(render(h(Card, null, "Free"))).not.toContain("card-bar")
  expect(render(h(Card, { title: "" }))).not.toContain("card-bar")
  const html = render(
    h(
      Card,
      { title: "app.yaml", count: 0, action: h("button", null, "Copy"), footer: "Saved" },
      h(CardBody, null, "replicas: 2"),
    ),
  )
  expect(html).toMatch(
    /card-bar.*bg-plane.*app.yaml.*>0<.*Copy.*card-body.*replicas: 2.*card-footer.*Saved/,
  )
})

test("mixed rows have one list item each and actions outside the link", () => {
  const html = render(
    h(
      Card,
      null,
      h(
        "ul",
        null,
        h(CardRow, { as: "li", label: "Region" }, "Taipei"),
        h(ListRow, {
          title: "Web",
          href: "/web",
          description: "Ready",
          meta: "Today",
          actions: h("button", null, "Stop"),
        }),
        h("li", null, h(ListRow, { as: "div", title: "Worker" })),
      ),
    ),
  )
  expect(html.match(/<li\b/g)).toHaveLength(3)
  expect(html).toMatch(/<a [^>]*href="\/web"[^>]*>Web<\/a>.*Ready.*Today.*<button>Stop<\/button>/)
  expect(html).toContain('<div data-slot="list-row"')
})

test("facts preserve long labels, values and actions in a definition list", () => {
  const html = render(
    h(
      Facts,
      null,
      h(Fact, { label: "Connection string", action: h("button", null, "Copy") }, "web.example.com"),
      h(Fact, { label: "連接埠" }, "8080"),
    ),
  )
  expect(html).toMatch(
    /<dl .*<dt [^>]*>Connection string<\/dt><dd .*web.example.com.*Copy.*連接埠.*8080/,
  )
  expect(html).not.toContain("truncate")
})

test("a sticky header stays inside the table's only scroll owner", () => {
  const html = render(
    h(Card, null, h(Table, { scrollClassName: "max-h-64" }, h(TableHeader, { sticky: true }))),
  )
  expect(html.match(/overflow-(?:[xy]-)?auto/g)).toHaveLength(1)
  expect(html).toMatch(/max-h-64.*<table .*<thead [^>]*bg-plane[^>]*sticky/)
})
