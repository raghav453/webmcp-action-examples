# Verification record and reproduction

## Current verification — 30 November 2026

The 1.1.0 update uses the unmodified, integrity-checked npm standalone build of polyfill 0.2.0. Isolated headless Chrome 158.0.8127.88 on Windows, at trustworthy localhost, ran with native WebMCP disabled so the library path remained explicit.

Verified: known catalogue result, wrong-type rejection without a stale displayed result, valid empty results, guided inputs, discovery of one selected tool, actual Tool objects, invocation, registration removal, re-registration and rejection of a retained stale Tool with NotFoundError.

The shared playground review path additionally verified refusal, exact literal-text local approval with sent:false, execution abort and review expiry using a shortened 25 ms fixture through the real polyfill. The default 60-second wall-clock expiry was not repeated in this update.

All five resource pages were checked at 390 CSS pixels with no document-wide horizontal overflow. The source-code handler tests passed: 12 shared behavior cases in each demo project. These checks establish the recorded library/browser behavior; native-agent tasks, other browsers, cross-origin delegation, server authorization and production replay protection remain unverified/out of scope.

The earlier dated records are retained below.

Historical review: 23 November 2026 against the 19 November draft. Optional polyfill is 0.1.1. The earlier browser record is retained below.

## Automated handler and contract tests

Run npm test. These tests assert known fixture results, input rejection, cancellation, review payloads, partial-registration rollback and expected-origin selection. The registration/caller tests use mocks and do not establish native browser registration.

## Browser reproduction

1. Run npm start and open the printed trustworthy localhost URL in a clean browser. Record browser/version/OS and visible mode.
2. Run the known catalogue input manually; retain lamp-01 as the expected result. Record it as manual execution.
3. Without replacing an existing API, use native draft support if available, otherwise explicitly select the pinned polyfill experiment. Record that mode separately.
4. Use the tool invocation control. Verify getTools discovered the expected name/origin and executeTool returned the expected fixture result.
5. Test wrong type/unknown field and an empty query result.
6. Invoke the support draft: cancel, approve another exact fictional message, cancel an in-flight review and wait for review expiry. Check no message is sent and refusal/abort adds no approved draft.
7. Remove registration; await document.modelContext.getTools() in a compatible draft runtime and verify the demo names are absent. Re-register/reload and verify no duplicates.
8. Check keyboard-only review, safe rendering of HTML-shaped text, mobile width and visible execution-path labels.

## Evidence scope

Fill the actual browser record after running: browser/version/OS, origin, native/polyfill/manual mode, expected/actual results, discovery, execution, confirmation, cancellation, timeout and cleanup. Native browser-agent compatibility and external agent tasks require separate tests. A successful polyfill run is limited to that library/environment. Production authorization, durable idempotency and recovery are outside these local fictional demos.

See [Chrome setup](https://developer.chrome.com/docs/ai/webmcp) and [draft specification](https://webmachinelearning.github.io/webmcp/).

## Observed browser run

Chrome 157.0.8103.79 on Windows, 19 November 2026, trustworthy localhost. No required native draft API was exposed. The explicit polyfill 0.1.1 mode registered and discovered the intended tools and returned the known catalogue fixture through getTools → executeTool. Manual execution was recorded separately. Playground checks passed for documentation and availability lookup, unknown-property rejection, empty result, exact literal-text review, refusal, local approval with sent:false, 60-second review expiry, registration removal and re-registration without duplicates. Narrow-viewport review showed no horizontal overflow at the observed 468 CSS-pixel width.

This is polyfill/browser-interface evidence. Native browser-agent invocation, cross-origin delegation, real server authorization and durable replay protection remain unverified/out of scope.

## Registration-only compatibility — 23 November 2026

All 12 handler/contract tests passed. In isolated Chrome 158.0.8127.37 on Windows at trustworthy localhost, a recording context with registerTool and getTools, without executeTool, captured the selected catalogue tool on load. Invocation stayed disabled and the manual catalogue returned lamp-01. The explicit polyfill 0.1.1 experiment still invoked the catalogue tool through getTools and executeTool, and registration cleanup disabled invocation.

Registration detection is not execution evidence. The recording shim does not run handlers. Native browser-agent interoperability remains unverified.
