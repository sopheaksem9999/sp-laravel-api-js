---
'@sokpheak/sp-laravel-api': minor
---

`table.update(id, body, { expectedVersion })` and `table.patch(...)` send `expected_version` for a table with a `versionColumn`, so a stale write throws the `conflict` error (stored row in `currentRecord`) instead of overwriting. Added the `isConflict(e)` type guard and the `UpdateOptions` type. Without the option nothing changes.
