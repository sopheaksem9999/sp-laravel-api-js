---
'@sokpheak/sp-laravel-api': minor
---

Added a `limit` option to `table.list` queries for reads that are not pages (a lookup by key, a top 10, a preview). `list({ where, limit: 10 })` sends `limit=10` and no `per_page`, so the host runs a plain `LIMIT` with no `COUNT(*)`. `limit` with `perPage` or `page` throws `unencodable_value`; `limit` with `cursor` is allowed, and `total` stays off unless you pass `total: true`. Without `limit` nothing changes: `per_page` is still sent as before.
