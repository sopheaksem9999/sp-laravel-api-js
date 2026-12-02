---
'@sokpheak/sp-laravel-api': minor
---

Added `changedFields(original, current)`: the top-level fields of `current` whose value differs from `original`, for an update that sends only what changed (`table.patch(id, changedFields(loaded, edited))`). Lists and nested objects compare by value and are returned whole when they differ, a cleared field (`''` or `null`) is a change, and the result is `{}` when nothing changed. A pure function with no dependencies; no existing export or method changes.
