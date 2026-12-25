---
default: patch
---

# A dialog or drawer always opens

`Dialog` and `Drawer` took their Base UI code from the part that loads after the first page. When that load failed, an open dialog stayed invisible and the page said nothing. The code now comes with the component, about 9 KB compressed for a page that already uses `Tooltip`.
