import { expect, test } from "bun:test"
import { createElement as h } from "react"
import { renderToStaticMarkup } from "react-dom/server"

import { group } from "../test-support"
import { SegmentedBar, type BarPart } from "./segmented-bar"

/** Each part's colour with its first and last edge, in cells. */
function cells(values: readonly number[], segments: number) {
  const parts = values.map((value, index): BarPart => ({ value, color: `part${index}` }))
  const markup = renderToStaticMarkup(h(SegmentedBar, { value: 0, parts, segments }))
  const edge = (percent: string) => Math.round((Number(percent) / 100) * (segments - 0.5))
  return [...markup.matchAll(/(part\d) ([\d.]+)% ([\d.]+)%/g)].map((stop) => [
    group(stop),
    edge(group(stop, 2)),
    edge(group(stop, 3)),
  ])
}

test("parts follow the running total", () => {
  expect(cells([0.3, 0.2], 10)).toEqual([
    ["part0", 0, 3],
    ["part1", 3, 5],
  ])
})

test("a small part after a nearly full bar still has a cell", () => {
  expect(cells([0.99, 0.01], 10)).toEqual([
    ["part0", 0, 9],
    ["part1", 9, 10],
  ])
})

test("an empty part does not move the next one back over the parts before it", () => {
  expect(cells([0.01, 0.01, 0, 0.5], 10)).toEqual([
    ["part0", 0, 1],
    ["part1", 1, 2],
    ["part3", 2, 5],
  ])
})

test("with more parts than cells, the first ones keep their share", () => {
  expect(cells([0.9, 0.05, 0.05], 2)).toEqual([["part0", 0, 2]])
})
