# Register, discover and remove a WebMCP tool

Reviewed 2026-11-30. The optional runtime is pinned [polyfill 0.2.0](../THIRD-PARTY.md); the reference API is [document.modelContext in the current draft](https://webmachinelearning.github.io/webmcp/). Browser implementations must be checked separately.

Registration needs `registerTool`. Discovery and invocation additionally need `getTools` and `executeTool`. A registration-only environment can record descriptors without executing a callback; it must retain the manual fallback.

```js
import { createTools } from '../actions.mjs';
import { draftContext, registerTools, invoke } from '../registration.mjs';

const context = draftContext(document);
if (!context) throw new Error('Invocation API unavailable in this environment');
const lifecycle = await registerTools(context, [createTools()[0]]);
const result = await invoke(context, 'search_catalog', { query: 'lamp' });
console.log(result.raw); // serialized response from the recorded runtime
lifecycle.abort(); // remove this registration
```

Version 0.2.0 discovery returns opaque `Tool` objects. Pass the discovered instance to `executeTool`; do not reconstruct it from its name or JSON fields. An old Tool rejects after removal even when a new registration reuses the same name. The helper preserves the discovered object and selects the expected origin. Cross-origin delegation is outside this demo's verification.

Keep separate cancellation lifetimes: registration ends on teardown, while a caller can abort one execution. The demo cancels pending local work on pagehide and registration removal. Check actual discovery after cleanup, then register again without duplicates. For asynchronous route or lazy-module registration, see [async-tool-readiness-example.md](async-tool-readiness-example.md).

[Browser evidence](../VERIFICATION.md) distinguishes handler tests, registration shims, explicit polyfill execution and unverified native-agent behavior. Older navigator.modelContext/unregisterTool snippets target another revision.
