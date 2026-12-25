import { expect, test } from "bun:test"

import { inputVariants } from "../variants/input"

// base.css takes the outline from fields, so the edge is the only sign of focus.
test("a read-only field shows focus as other fields do", () => {
  expect(inputVariants()).toContain("focus:border-ring")
  expect(inputVariants()).not.toMatch(/read-only:focus:/)
})
