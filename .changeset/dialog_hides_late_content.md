---
default: patch
---

# Screen readers stay in an open dialog while the page behind it loads

With a `Dialog` or `Drawer` open, content that loaded into the page afterwards could still be read behind it when the page had an `aria-live` element. The page's `main` element is hidden from screen readers now until the dialog closes.
