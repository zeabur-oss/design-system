import { afterEach, beforeEach, expect, jest, mock, test } from "bun:test"
import { createElement as h } from "react"
import { renderToStaticMarkup } from "react-dom/server"

import { useCopy } from "./use-copy"

const writeText = mock(async () => {})
beforeEach(() => {
  jest.useFakeTimers()
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } })
})
afterEach(() => {
  jest.useRealTimers()
  Reflect.deleteProperty(navigator, "clipboard")
})

test("a second copy restarts the time that `copied` stays true", async () => {
  let copy = async () => {}
  const Probe = () => {
    copy = useCopy("value").copy
    return null
  }
  renderToStaticMarkup(h(Probe))
  await copy()
  await copy()
  expect(writeText).toHaveBeenCalledTimes(2)
  expect(jest.getTimerCount()).toBe(1)
})
