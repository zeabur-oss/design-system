const baseline = Bun.file("layout-baseline.json")
const { exitCode, stdout } = Bun.spawnSync(
  ["bunx", "--no-install", "oxlint", "-c", "oxlint-layout.json", "--format=json"],
  { stderr: "inherit" },
)
const { diagnostics } = JSON.parse(stdout.toString())
if (exitCode !== 0 && (exitCode !== 1 || !diagnostics.length)) process.exit(exitCode)

const rules = ["zeabur(no-own-spacing)", "zeabur(no-raw-elements)"]
const counts = Object.create(null)
for (const { filename, code, message } of diagnostics) {
  if (!rules.includes(code)) {
    console.error(`${filename}: ${message}`)
    process.exitCode = 1
    continue
  }
  const file = (counts[filename] ??= {})
  file[code] = (file[code] ?? 0) + 1
}

if (process.exitCode) process.exit(1)
const write = process.argv.includes("--write")
const exists = await baseline.exists()
const initial = write && !exists
const previous = exists ? await baseline.json() : {}
const files = [...new Set([...Object.keys(previous), ...Object.keys(counts)])].sort()
for (const filename of files) {
  for (const rule of rules) {
    const before = previous[filename]?.[rule] ?? 0
    const after = counts[filename]?.[rule] ?? 0
    if (initial || before === after || (write && after < before)) continue
    console.error(`${filename} ${rule}: ${before} -> ${after}`)
    process.exitCode = 1
  }
}
if (write && !process.exitCode)
  await Bun.write(baseline, JSON.stringify(counts, [...files, ...rules], 2) + "\n")
