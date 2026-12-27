# Tokens and rules

For people who change the Zeabur Design System. How to use it is in the [README](../../README.md).

Every size, colour, shadow, motion and layer in a component is a token in `src/tokens.css` (light
and dark), and `bun run lint` enforces it. When a design needs something new, add a token (or a
variant) first.

## Token families

| Family            | Use                                                                                                                                                                                                                                                      |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Text              | Use `text-main` for content, `text-secondary` for explanations and `text-tertiary` for hints. Use `text-on-primary` on primary actions.                                                                                                                  |
| Type              | `type-title` 24/32, `type-name` 20/28, `type-heading` 16/24, `type-body` 13/20, `type-meta` 12/16, `type-label` and `type-micro` 11/16, `type-nano` 10/14, `type-kbd` 10/15, `type-figure` 20/28. `type-mono` uses 12px and inherits line height.        |
| Surfaces          | `bg-background` for the page, `bg-chrome` for the shell, `bg-card` for a frame, `bg-plane` for headers and tracks, `bg-surface-raised` for the raised segment. Use `bg-muted` at rest, `bg-hover` under the pointer and `bg-selected` for a current row. |
| Edges             | `border-border` around a frame, `border-rule` or `divide-rule` inside, `border-input` on a field. A `Card` owns the 8px outer corners.                                                                                                                   |
| Actions           | `button-primary`, `button-secondary`, `button-secondary-destructive` and `button-destructive` supply the raised surfaces. Use `brand` for links and `ring` for focus.                                                                                    |
| Status            | `ok`, `progress`, `warn`, `fail`, `idle` for dots, with `-soft` for a fill and `-strong` for text. `danger` keeps its strength in both themes. `destructive` lightens in dark mode.                                                                      |
| Charts and meters | `chart-1` through `chart-5` for series. Use `track`, `hatch-line` and `usage-normal`, `usage-warning`, `usage-severe`, `usage-reserved` for meters.                                                                                                      |
| Navigation        | `rail`, `nav-current`, `nav-active`, `nav-active-sub` and `nav-accent-bar` for the tree and its current row.                                                                                                                                             |
| Shadows           | `shadow-xs` for a raised item, `shadow-md` or `shadow-lg` for a popup, `shadow-xl` or `shadow-2xl` for a modal.                                                                                                                                          |
| Layers            | `z-raised` 10, `z-popup` 50, `z-tooltip` 60.                                                                                                                                                                                                             |
| Layout            | `w-sidebar`, `w-dialog`, `max-h-dialog`, `max-h-listbox`, `max-w-page-content` and `max-w-page-wide` set shared bounds.                                                                                                                                  |

Use `--text-<role>` and `--text-<role>--line-height` in CSS. Tailwind's `text-sm` matches
`type-body` and `text-xs` matches `type-meta`. Use one spelling per component because `cn`
does not merge a type role with a Tailwind size.

## Controls

- `--spacing-control` is 2rem. Use `h-control`, `size-control` or `min-w-control`.
  A text control uses `px-3 gap-1.5 rounded-md text-sm` and 16px icons.
  Editable fields use `text-base field-text sm:text-sm`. On phones this is 16px text, which
  stops iOS from zooming in, drawn at the size of body text. A mono field uses
  `font-mono` and disables spelling and translation. Put errors in `FieldError`.
- Use one default Button for the main action, secondary for other actions and ghost in rows
  and bars. Use secondary-destructive to ask about a removal and destructive to carry it out.
  An icon-only button takes `icon` and an accessible name. The class generator takes `{ icon: true }`.
- A segmented `ToggleGroup` switches views. Its track includes padding and border in the 32px
  height and wraps when needed. A single choice stays pressed. Page navigation uses
  `Tabs variant="page"` with a 41px track. Add `ruled` to `TabsList` when the surrounding bar has no line.
- `Select` takes flat choices or groups with `heading` and `items`. Each choice can have a
  `description`. A `disabledReason` disables it and explains why. Translate the combobox actions
  with `clearLabel` and `openLabel`.
- `MenuItem` and `MenuCheckboxItem` take `description`, `shortcut` and `tone="destructive"`.
  Put a disabled action's reason in its description. The row grows to fit the text.
- A `Badge` is 20px tall with 12px text. Its `variant` defaults to `neutral` and accepts the five status names.

The palettes (`zGray-*`, `zViolet-*`, `zOrangered-*`, as RGB triplets and Tailwind colours) and
Tailwind's `white` and `black` are what the tokens are made of. They stay available to apps, but
only `src/tokens.css` names them.

## What the lint forbids

`bun run lint` (Oxlint, `.oxlintrc.json`) fails on any of these:

- **`shadcn/no-restyle`** ([@shadcn/lint](https://github.com/shadcn-ui/lint)): a className on a
  component may change its layout only (margin, position, flex and grid placement); its colour,
  spacing, shape and type belong to the component. Contracts allow `RadioGroup` a gap and
  `TableCell` a colour and `type-mono`. A treatment a page needs becomes a variant here.
- **`shadcn/no-raw-colors`**: no Tailwind palette colour (`bg-red-500`) and no colour the theme
  does not declare.
- **`zeabur/no-own-control-height`** flags local control heights. Use the shared control or `h-control` on a native input.
- **`zeabur/no-own-frame`** flags a full border and large corners on a plain wrapper. Use `Card`.
- **`zeabur/no-palette-classes`** (`lint/zeabur.js`): no palette colour of Zeabur's either
  (`bg-zGray-800`, `text-zViolet-700`, `text-white`): name what it is for with a semantic token.
- **`zeabur/no-unguarded-motion`**: no `transition-transform`, `transition-all`, `animate-spin` or
  another class that moves or resizes without `motion-safe:` (or `motion-reduce:`); the motion
  utilities carry their own reduced form.
- **`shadcn/no-arbitrary-values`**: no `text-[0.8125rem]`, `z-[60]`, `ease-[…]`, `w-[min(…)]`.
  Use a token, or add one.
- **`shadcn/no-inline-styles`**: no `style` but custom properties carrying a computed value
  (`--value`, `--cell`, `--dot-delay`) that a class reads; no `<style>` element (a strict Content
  Security Policy refuses it).
- **`shadcn/no-unknown-classes`**: no class Tailwind cannot generate (it reads the theme through
  `.storybook/preview.css`, set as `tailwind.css` in `components.json`).
- **`shadcn/require-static-classes`**: a component's className must be readable: string literals,
  conditions and `cn()` of them, or the `className` prop passed on.
- **`no-restricted-imports`**: `@base-ui/react/<part>`, never the root barrel (an app would bundle
  every part); no Radix, Headless UI or Motion (the components are on Base UI, motion is CSS); no
  `@/` imports (apps compile these sources with their own alias).
- **Oxlint's correctness rules**, with the React and jsx-a11y plugins, as errors (except
  `jsx-a11y/prefer-tag-over-role`, which asks for `<img>` on a span that draws an inline SVG, and
  `label-has-associated-control` on `Label`, which gets its control from its caller); a disable
  comment that disables nothing fails too.

Apps run the same rules on their code (the Zeabur OSS app's `.oxlintrc.json` uses this setup with
`componentImports: ["^@zeabur-oss/design-system/components/"]`). The package exports the `zeabur/*`
rules as `@zeabur-oss/design-system/lint` for an app's `jsPlugins`. Start with the rules in
[`.oxlintrc.json`](../../.oxlintrc.json). Only apps opt in to
[`no-own-spacing` and `no-raw-elements`](../../README.md#opt-in-to-app-lint).

## Motion

Motion says where something came from or went. One curve, `ease-emphasized`, and four durations:

| Pattern                                           | Class                                                                                                                                                                                   | Open, close         |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| Menu, popover, select, combobox                   | `popup-motion` (fades, grows from 0.97 at its anchor)                                                                                                                                   | 250, 150            |
| Tooltip, after a 300ms delay; the next is instant | `tooltip-motion`                                                                                                                                                                        | 150, 80             |
| Dialog                                            | `dialog-motion` and the backdrop's `overlay-motion`                                                                                                                                     | 250, 150            |
| Drawer and dock                                   | `sheet-motion-start`, `sheet-motion-end`, `sheet-motion-bottom`                                                                                                                         | 350, 250            |
| Toast                                             | Sonner, retimed in `Toaster`                                                                                                                                                            | 350, 150            |
| Collapsible, the tabs indicator, the sidebar      | `collapse-motion`, `slide`                                                                                                                                                              | 250 both ways       |
| A status or label that changes                    | `SwapText` (`swap-in`: rises 4px out of a 2px blur)                                                                                                                                     | 150, on change only |
| A number that changes                             | `SwapText variant="number"` (`reveal-in`, fades)                                                                                                                                        | 150, on change only |
| A switch's thumb, a chevron                       | `motion-safe:transition-transform duration-quick` or `duration-fast`                                                                                                                    | 150, 250            |
| Loading                                           | `Skeleton`: shows after 300ms, so a quick load never flashes it; `delay="none"` when something has already waited                                                                       |                     |
| Another page (a service, a project)               | `page-transition` on the main panel, the router's `pageViewTransition` (`usePageTransition` where the browser has no typed view transitions): the old page fades, the new one rises 4px | 150, 250            |
| A tab's panel                                     | `TabsContent` (`reveal-in`, fades)                                                                                                                                                      | 150, on change only |

Only the main panel moves between pages: the sidebar, the header bar, a change of tab or filter in
the address, and the first page loaded stay still. Do not animate logs, terminals, editors, polled
data or charts, anything that changes while someone types, or focus. Animate
layout (height, width) only in `collapse-motion`, `slide` and the sidebar. No delay before a close
and no overshoot.

With `prefers-reduced-motion: reduce`, transitions keep opacity and colour (up to 150ms) and drop
translate, scale, rotation, blur and size; `src/base.css` ends every animation after one frame.
Each motion utility carries its reduced form; anything else that moves is written
`motion-safe:` (the lint checks). An element Base UI does not mount takes `usePresence`, which
sets the same `data-starting-style` / `data-ending-style` and keeps it mounted until its exit
ends.

## Files in the package

| Path                       | Contents                                                                                                                                        |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `index.css`                | The whole stylesheet for a React app: shadcn/ui's base styles, fonts, then `tokens.css`; `dark:` by `.dark`                                     |
| `tokens.css`               | `src/tokens.css`, `src/utilities.css` and `src/base.css`, for any Tailwind CSS v4 build                                                         |
| `fonts.css`                | `@font-face` for Geist and Geist Mono (`vendor/geist`)                                                                                          |
| `src/tokens.css`           | Palettes, semantic and component tokens, status, the shadcn/ui mapping, type scale, motion, shadows, layers, named sizes and the Tailwind theme |
| `src/utilities.css`        | Type roles, button surfaces, navigation rows, motion, patterns, brand masks                                                                     |
| `src/base.css`             | The page's ground and text, focus rings, selection, scrollbars, reduced motion                                                                  |
| `src/components/`          | The components (`@zeabur-oss/design-system/components/<name>`)                                                                                  |
| `src/variants/`            | The components' classes as `cva` functions, without React (`@zeabur-oss/design-system/variants/<name>`)                                         |
| `vendor/shadcn/shadcn.css` | shadcn/ui's base styles (keyframes, `data-*` variants)                                                                                          |
| `vendor/geist/`            | Geist and Geist Mono, their licence                                                                                                             |
| `vendor/zeabur/`           | The Zeabur logo and mark (see "Trademarks")                                                                                                     |
| `stories/`                 | Storybook stories: each component, and the tokens (Foundations)                                                                                 |

## Vendored files

Files in `vendor/` are copied verbatim and change only as a whole:

- `vendor/geist`: from the `geist` npm package, release in `vendor/geist/VENDORED`.
- `vendor/shadcn`: shadcn/ui's `shadcn/tailwind.css`, release in `vendor/shadcn/VENDORED`.
- `vendor/zeabur`: the logo and mark from Zeabur's dashboard and zeabur.com; `src/brand.test.ts`
  checks that the components and the masks draw them unchanged.
