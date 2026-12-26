---
default: minor
---

# Use Section for section titles and Card for the frame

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
