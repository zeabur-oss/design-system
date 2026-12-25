---
default: patch
---

# A read-only field shows focus, and two small fixes

- A read-only `Input`, such as the one in `CopyInput`, shows the same focus edge as other fields.
- After a second copy, the check mark stays for the full 1.5 seconds.
- `SegmentedBar` gives a small part a cell also when the parts before it nearly fill the bar, and an empty part no longer makes the next one cover those before it.
