# Contributing

## Developer Certificate of Origin

This project uses the [Developer Certificate of Origin 1.1](DCO), not a CLA. Sign off every
commit to certify that you wrote it or otherwise have the right to submit it under the
[Apache License 2.0](LICENSE):

```sh
git commit -s
```

CI rejects pull requests whose non-merge commits lack a `Signed-off-by` line matching the
author. Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/),
for example `feat: add a warn-strong token` or `fix: darken the fail colour in dark mode`.
Use your own name and email. When squashing, preserve other contributors' attribution;
do not add a sign-off on someone else's behalf. Check your branch against its base with:

```sh
git log --format='%h %an <%ae>%n%(trailers:key=Signed-off-by)' <base-rev>..HEAD
```

## Setup and checks

The development shell (`flake.nix`) has Bun and Node.js; run every command in it
(`nix develop`, or `nix develop -c <command>`). Packages are managed with Bun: exact versions, a
committed `bun.lock`, `minimumReleaseAge` of seven days and no install scripts (`bunfig.toml`). Bun
comes from the nixpkgs that `flake.lock` pins, and `packageManager` in `package.json` names the
same version. Each CI job in `.github/workflows/ci.yml` runs `scripts/ci/<job>.sh` in the
development shell; run one the same way locally:

```sh
nix develop -c scripts/ci/check.sh      # bun version, format, lint, types, fallow, shellcheck, jactionlint, nixfmt
nix develop -c scripts/ci/test.sh
nix develop -c scripts/ci/storybook.sh  # bun run build-storybook
```

The dev shell installs a git pre-commit hook (`scripts/hooks/pre-commit`) that checks formatting
before each commit; CI runs the other checks.

Work in Storybook (`bun run storybook`, http://localhost:6006); switch light and dark in its
toolbar.

## Components

Components are on Base UI, in shadcn/ui's style (`cva` variants, `cn`, `data-slot`). Give each job
one form. Add a variant only when it serves a different job.

- **Classes**: a component's classes are `cva` functions in `src/variants/<name>.ts`, one for each
  part (`cardVariants`, `cardRowVariants`). These modules import only `class-variance-authority` and each other (`tone.ts` holds the status tones):
  server-rendered pages call them without React. Lint rejects a `cva` anywhere else.

- **Imports**: siblings as `./<name>` (apps compile these sources with their own `@/` alias, so
  lint rejects `@/` imports); `cn` from `cn`; icons as `~icons/ph/<name>` (Phosphor, one import per
  icon), not `@phosphor-icons/react`.
- **Write a story** in `stories/` showing each use, in light and dark. Stories follow
  the same lint as components.
- Add the component to [the map](src/component-map.ts) and the three `patterns/components.mdx`
  tables. Name the task in the user's words. Say in `why` what existing components cannot do.
  List parts under their parent.
- **Keep it app-free**: no app stores, routes, API calls, analytics or copy in a language. A
  component that needs app state or words takes them as props (the toaster's `theme`,
  `CopyInput`'s `copyLabel`).
- **Look**: Zeabur's dashboard. Text in `text-main`, `text-secondary` and `text-tertiary`. Use frames in
  `border-border`, internal lines in `border-rule` and field edges in `border-input`. Use `bg-plane`
  for a card bar or table head, `bg-muted` for quiet fills, `bg-hover` under the pointer and
  `bg-selected` for the current item. Controls are 32 px high (`h-control`, `size-control` for icons)
  with `rounded-md` corners. A card uses `rounded-lg`. Body text is `type-body`.
  Use `Section` for the heading (`type-heading`) and `Card` for the frame. Follow the
  [title rule](docs/patterns/sections.mdx) for named cards. Motion uses
  the motion utilities, `ease-emphasized` and the four durations (docs/internal/tokens-and-rules.md, "Motion").
- **Only tokens**: no arbitrary value, hex colour or palette class (`zGray-*`, `white`) in a
  component or story, and no inline style but custom properties. Use the token for what the thing
  is (docs/internal/tokens-and-rules.md); when none fits, add one to `src/tokens.css` (light and dark, a
  Tailwind theme variable if it makes a class). The palettes appear only there. `bun run lint`
  checks all of this; a disable comment needs a reason after `--` and is rare.
- **Restyling**: a component does not take colour, spacing, shape or type from a className, including
  when it uses another component. Put the styling in the part that owns it. A button's
  `icon` prop gives it a square hit area. Keep text roles there too, since `cn` does not merge
  `type-*` with Tailwind text sizes.
- **Names are an interface**: apps that import them use the same component,
  prop, variant, token and utility names (`src/compat.test.ts` lists them). Document removals and renames
  in a breaking changeset.
- Menus, popovers and tooltips go through `src/components/popup.tsx`, which loads their Base UI
  code after the first page; do not import `@base-ui/react/{menu,popover,tooltip}` directly
  elsewhere. `dialog.tsx` imports its own, since apps open dialogs without a trigger.
- **Comments** say only what the code cannot: a non-obvious constraint, a browser or library quirk
  and its cause, a workaround. No design rationale, history, measurements or restated code; prefer
  a better name. A decision users need goes in the README, briefly.
- **Nothing private**: this repository is public. No internal URLs, keys, product data or code
  that is not design code.

## Changes reach apps by their pin

Every app pins this repository to a commit, so a change reaches an app only when that app moves
its pin. Before you open a pull request, try the change in the apps that use it (`bun pm pack`
here, then depend on the tarball, or `bun link`).

## Changelog and releases

A pull request that changes what an app sees adds a change file, written for the people who use
the package. `nix develop -c knope document-change` asks for its level and summary and writes it
to `.changeset/`; add more paragraphs under the summary when it needs them:

```md
---
default: minor
---

# `Skeleton` takes `delay="none"`

For a skeleton that replaces a page after the router has already waited.
```

Choose the level by the effect on apps: `major` when an app has to change (`minor` before 1.0),
`minor` for something new, `patch` for a fix. A change only to CI or tooling needs none, even when
its title has `!`; label the pull request `changelog: none` when its title is `feat`, `fix` or
`perf` and apps see no difference. The Changeset check enforces this.

The bot updates `release/next` from changesets on main. Review its dependency table and
wait for the required checks. Edit the source changesets on main to change the notes.
Run **Release pull request** manually for a version override or `prerelease: rc`.
Merging it makes the
bot tag the merge commit, and the tag publishes the package to npm (`next` for a pre-release).

## Vendored files

`vendor/` holds files copied verbatim (see `docs/internal/tokens-and-rules.md`). After changing one, run `bun run test`. When changing workflow or shell files, also run
`jactionlint` and `shellcheck scripts/*.sh`.

## Trademarks

The Zeabur name and logo are not licensed under the Apache License (README, "Trademarks").
Contributions must not add other parties' trademarks or artwork.

## Review

Keep pull requests focused and describe the change, its reason, and the checks you actually
performed. Do not merge until CI passes.
