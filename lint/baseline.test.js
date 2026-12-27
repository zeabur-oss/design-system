import { expect, test } from "bun:test"
import { mkdtempSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

test("the app baseline tracks each file and rule, including removals", async () => {
  const cwd = mkdtempSync(join(tmpdir(), "layout-"))
  const write = (file, text) => Bun.write(join(cwd, file), text)
  const run = (...args) =>
    Bun.spawnSync(["bun", join(import.meta.dir, "baseline.js"), ...args], {
      cwd,
      env: { ...process.env, PATH: `${import.meta.dir}/../node_modules/.bin:${process.env.PATH}` },
    })
  try {
    await write(
      "oxlint-layout.json",
      JSON.stringify({
        jsPlugins: [join(import.meta.dir, "zeabur.js")],
        categories: { correctness: "off" },
        rules: { "zeabur/no-own-spacing": "error", "zeabur/no-raw-elements": "error" },
      }),
    )
    const view = `
      const row = "gap-2"
      const box = cva("flex", { variants: { wide: { true: "md:px-4" } } })
      export const view = <button className={cn(row, box(), "-mt-1", "mx-auto")} />
    `
    await write("view.tsx", view)
    expect(run().success).toBe(false)
    expect(run("--write").success).toBe(true)
    expect(await Bun.file(join(cwd, "layout-baseline.json")).json()).toEqual({
      "view.tsx": { "zeabur(no-own-spacing)": 3, "zeabur(no-raw-elements)": 1 },
    })
    expect(run().success).toBe(true)
    await write("view.tsx", view.replace("button", "Button"))
    await write("other.tsx", "export const other = <button />")
    const changed = run()
    expect(changed.success).toBe(false)
    expect(changed.stderr.toString()).toContain("view.tsx zeabur(no-raw-elements): 1 -> 0")
    expect(changed.stderr.toString()).toContain("other.tsx zeabur(no-raw-elements): 0 -> 1")
    expect(run("--write").success).toBe(false)
    await write("other.tsx", "export const other = <Button />")
    expect(run().success).toBe(false)
    expect(run("--write").success).toBe(true)
    expect(run().success).toBe(true)
    await write("view.tsx", "export const broken = <")
    expect(run("--write").success).toBe(false)
  } finally {
    rmSync(cwd, { recursive: true, force: true })
  }
})
