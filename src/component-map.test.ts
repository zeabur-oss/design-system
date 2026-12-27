import { expect, test } from "bun:test"
import { resolve } from "node:path"
import { components } from "./component-map"

test("the map accounts for each component export once, including parts", async () => {
  const exported: string[] = []
  for (const file of new Bun.Glob("*.tsx").scanSync(resolve(import.meta.dir, "components"))) {
    const module = await import(`./components/${file}`)
    for (const [name, value] of Object.entries(module)) {
      if (/^[A-Z]/.test(name) && typeof value !== "string") exported.push(name)
    }
  }
  const mapped = Object.entries(components).flatMap(([name, entry]) => [
    name,
    ...(entry.parts ?? []),
  ])
  expect(mapped.sort()).toEqual(exported.sort())
})

test("new components explain why existing ones do not fit", () => {
  const original = new Set(
    `
    ActionTile Alert AppFrame Avatar Badge Button Card ChartContainer Checkbox Collapsible
    Combobox ConfirmContent ContextChip CopyInput Dialog Dock DraftBar Drawer Empty EmptyLine
    Facts Field IconBox Illustration Input Kbd Label ListRow LoadingDots Logo Mark Menu Meter
    MeterStack PageColumn PageHeader Popover RadioGroup Section SectionNav SegmentedBar Select
    Separator Sidebar Skeleton Spinner SplitButton StatGroup SummaryCard SwapText Switch Table
    Tabs Term Textarea Timeline Toaster Toggle ToggleGroup Tooltip
  `
      .trim()
      .split(/\s+/),
  )
  for (const [name, entry] of Object.entries(components)) {
    if (!original.has(name)) expect(entry.why?.trim(), name).toBeTruthy()
  }
})

for (const locale of ["en", "zh-TW", "zh-CN"] as const) {
  test(`the ${locale} component guide matches the map`, async () => {
    const dir = locale === "en" ? "" : locale
    const page = await Bun.file(
      resolve(import.meta.dir, "../docs", dir, "patterns/components.mdx"),
    ).text()
    const rows = page
      .split("\n")
      .filter((line) => line.startsWith("|"))
      .map((line) =>
        line
          .split("|")
          .slice(1, -1)
          .map((cell) => cell.trim()),
      )
      .filter(([, name]) => name.startsWith("`"))
    expect(rows).toEqual(
      Object.entries(components).map(([name, entry]) => {
        const [concept, use] = entry[locale]
        return [concept, `\`${name}\``, use]
      }),
    )
  })
}
