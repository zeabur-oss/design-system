# Changelog

All notable changes to this project are documented here. Versions follow [Semantic Versioning](https://semver.org/); each section comes from the change files in `.changeset/` (CONTRIBUTING.md, "Changelog and releases").

## 0.2.1 (2026-12-28)

### Features

#### Arrange components with `Stack` and `Inline`

Choose a gap by what it separates. Apps can opt in to `zeabur/no-own-spacing` and
`zeabur/no-raw-elements` and record existing violations while they migrate. `component-map` lists
what each component is for.

## 0.2.0 (2026-12-27)

### Breaking Changes

#### Use Section for section titles and Card for the frame

This release breaks existing layouts. Replace SectionHeader and SectionLabel with Section.
Use its note for a short explanation. Put a Card inside only when the content needs a frame.
Replace Container and TableContainer with Card. Give it a title only to name one of several
items or to hold controls for that card. Pass count, action and footer directly. Replace
CardContent with CardBody for free content. Drop size, list and alignment options.

PageColumn spaces sections by 24 px. Put CardRow, Facts, a list of ListRow items, StatGroup
or Table directly inside Card. Use ListRow as a div when the parent supplies the list item.
Move the table height to scrollClassName and set sticky on TableHeader.

Use DialogContent for a short decision, CommandDialogContent for search and Drawer for review.
Remove overlay sizes, variants and position. CollapsibleTrigger draws its own caret.
Use Empty with icon, title, description and action for a page, or EmptyLine for a section.
Replace the problem alert with a destructive Alert. The other severities are neutral, info and warn.
On a phone, a CardRow or ListRow keeps one button, a switch or a Select on the right. A field,
or two or more buttons, fill the next line. Text in fields is as large as body text there.

Move AlertAction to the action prop and pass diagnostic content as details. Keep live roles on Alert.

Use IconBox tone for tile colours. Remove its size, from and to props. Drop Illustration seed
and the Skeleton card variant.
Regenerate server templates from the matching modules in variants.

### Fixes

#### Screen readers stay in an open dialog while the page behind it loads

With a `Dialog` or `Drawer` open, content that loaded into the page afterwards could still be read behind it when the page had an `aria-live` element. The page's `main` element is hidden from screen readers now until the dialog closes.

## 0.1.9 (2026-12-26)

### Features

#### Compose confirmation dialogs with `components/confirm-dialog`

Use `ConfirmContent` inside `Dialog` for decisions that need a short explanation, a list of choices or a review of changed values. `ConfirmFooter` keeps the buttons and optional name field in view. The action waits for an exact match.

On small screens, `CardRow` no longer leaves a gap when its control renders nothing.

### Fixes

#### Arrow keys follow the direction of vertical tabs and toggle groups

`Tabs` and `ToggleGroup` with `orientation="vertical"` looked vertical but moved with the left and right keys. The up and down keys move between their items now.

#### A dialog or drawer always opens

`Dialog` and `Drawer` took their Base UI code from the part that loads after the first page. When that load failed, an open dialog stayed invisible and the page said nothing. The code now comes with the component, about 9 KB compressed for a page that already uses `Tooltip`.

#### On a phone, the buttons of `DraftBar` are below its text

Below 640 px, the buttons have a row of their own, aligned to the right. Before, two buttons beside the text could leave it about 75 px on a phone, so the label wrapped and the names of the changes were cut off.

#### A read-only field shows focus, and two small fixes

- A read-only `Input`, such as the one in `CopyInput`, shows the same focus edge as other fields.
- After a second copy, the check mark stays for the full 1.5 seconds.
- `SegmentedBar` gives a small part a cell also when the parts before it nearly fill the bar, and an empty part no longer makes the next one cover those before it.

#### The labels in `SummaryCard` are easier to read

`SummaryCardFact` draws its label in `text-secondary`, which has a contrast above 4.5:1 on the card in light and dark.

## 0.1.8 (2026-12-25)

### Features

#### `SplitButton` offers other ways to do the same thing

The button runs the usual action. The arrow beside it opens a menu with the other ways, and an item runs as soon as it is chosen. The first item always repeats the button.

`MenuItem` takes a `description`, one line under the item that says what it does. A primary button that opens a menu now keeps its hover look while the menu is open.

## 0.1.7 (2026-12-24)

### Fixes

#### A key press right after the page loads reaches the focused menu or popover trigger

The trigger lost its focus for a moment when the popups' code arrived. A key pressed in that moment did nothing.

## 0.1.6 (2026-11-21)

### Features

#### Every `cva` is in `variants/`

`@zeabur-oss/design-system/variants/<name>` now has the classes of `Avatar`, `Collapsible`,
`Empty`, `PageColumn`, `Popover`, `SectionHeader`, `Select`, `Sidebar`, `Skeleton`, `Table`, `Tabs`,
`Textarea`, `Timeline` and `Toggle` as well, so a server-rendered page can call them without React.
The components still export the same names.

#### One tone module; `Banner` is gone, and synonym variants are removed

The status tones are one module, `variants/tone.ts`, shared by `Alert`, `Badge`, `Stat`,
`SummaryCard`, `TimelineItem` and `Meter`. Every look has one name now.

Rename these in your app:

| Before                                                                 | After                                                      |
| ---------------------------------------------------------------------- | ---------------------------------------------------------- |
| `Banner`, `BannerTitle`, `BannerDescription`, `bannerVariants`         | `Alert`, `AlertTitle`, `AlertDescription`, `alertVariants` |
| `<Banner>` (default)                                                   | `<Alert variant="info">`                                   |
| `<Banner variant="tips">`                                              | `<Alert>`                                                  |
| `<Banner variant="warn">`                                              | `<Alert variant="warn">`                                   |
| `<Button variant="primary">`, `buttonVariants({ variant: "primary" })` | `variant="default"`                                        |
| `<Badge variant="destructive">`                                        | `<Badge variant="fail">`                                   |
| `<TimelineItem tone="neutral">`                                        | `<TimelineItem tone="idle">` (the default)                 |

`Banner` drew its icon at the left edge; `Alert` puts it in a grid column, a few pixels
different. `Alert` gives its icon the text colour in the neutral variant, where `Banner` `tips`
used the secondary colour.

## 0.1.5 (2026-11-19)

### Fixes

#### Touch targets are at least 24 px, and focus shows on every button

`Checkbox` and `Radio` have a 24 by 24 px hit area, the dock tab close button, the dock resize
handle and the sidebar copy button grow to 24 px, and the chart tooltip and legend rows key by
data key instead of position.

Buttons and triggers no longer carry a dead `outline-none` class, so the focus ring of
`base.css` is the one cue. Fields, menus, listboxes and popups keep theirs.

## 0.1.4 (2026-11-10)

### Features

#### `Banner` and `Alert` use one amber for `warn`, and `Alert` has no default role

`Banner` `warn` is now amber, the same as `Alert` `warn`. Red stays for failure. The `notice`
variant is removed from `Banner` and `Alert`; use `warn`.

`Alert` no longer sets `role="alert"`. Pass `role="status"` or `role="alert"` when the content
appears after the page loaded and must be announced.

## 0.1.3 (2026-11-04)

### Features

#### `themeStore(key)` keeps the light, dark or system choice

Import it from `@zeabur-oss/design-system/theme`. It returns `followSystemTheme`, `setTheme`,
`cycleTheme` and the `useTheme` hook, and stores the choice in `localStorage` under the key you
pass. The `ThemeChoice` type is exported too.

## 0.1.2 (2026-11-01)

### Features

- The package is published to npm as `@zeabur-oss/design-system`, from each version tag
- `Skeleton` takes `delay="none"` for a skeleton that shows at once. Such as one that replaces a page after the router has already waited.

### Fixes

- A popup whose trigger is swapped while it opens keeps focus inside it, past Base UI's focus guards

## 0.1.0 (2026-10-26)

First release: React components on Base UI and Tailwind CSS, with Zeabur's tokens and fonts.
