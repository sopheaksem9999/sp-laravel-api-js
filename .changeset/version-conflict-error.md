---
'@sokpheak/sp-laravel-api': minor
---

A version conflict is now its own error category. An HTTP 409, or a `200 { success: false }` envelope with `error_code` 10016 (a stale `expected_version` on a table with a version column in `sp-laravel-api` 1.1.0), throws an `SpApiError` with `code: 'conflict'` instead of `'unknown'`, and `err.currentRecord` holds the row the server has now (`errors.current_record`), or `null`. The stored row is no longer dropped from the error. `SpErrorCode` gains `'conflict'`, so an exhaustive `switch` over it needs a new case. Nothing else changes.
