import { expect, test } from "bun:test"
import { badgeVariants, badgeVariantStyles } from "../variants/badge"

test("a badge uses the metadata scale and only status variants", () => {
  expect(Object.keys(badgeVariantStyles)).toEqual([
    "neutral",
    "ok",
    "progress",
    "warn",
    "fail",
    "idle",
  ])
  expect(badgeVariants()).toContain("h-5")
  expect(badgeVariants()).toContain("text-xs")
  expect(badgeVariants()).toContain("bg-muted")
})
