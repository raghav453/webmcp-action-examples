# Changelog

## 2026-12-07 — async tool readiness example

- Added `whenToolsReady()` in `registration.mjs` with `waitForToolsUntil()` feature detection and fallback tests in `tests/actions.test.mjs`.
- Added [docs/async-tool-readiness-example.md](docs/async-tool-readiness-example.md) covering asynchronous route/lazy tool registration and cleanup.

## 2026-11-30 — discovery and usefulness update

- Added immediate browser entry points, task-based navigation and downloadable review resources.
- Added page titles, canonical/social metadata, crawlable HTML and standalone sitemaps.
- Kept experimental support and product status explicit.
- Updated the optional, unmodified polyfill to pinned 0.2.0 and added guided valid/invalid/empty input samples.


## 2026-11-23 — 1.0.1

- Register descriptors when the environment exposes registration alone. Require the complete discovery/execution surface before enabling invocation controls.
- Label registration-only environments explicitly and preserve manual handlers and the optional polyfill experiment.
- Add a registration-lifecycle regression case and verify the updated pages with a recording shim and polyfill 0.1.1.

## 2026-11-19

Initial original resource. Compatibility reference: 13 November 2026 draft; browser implementation differences are explicitly called out.
