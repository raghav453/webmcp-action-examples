# Async tool readiness and cleanup example

Use `whenToolsReady` from [registration.mjs](../registration.mjs) when tools register after an asynchronous route transition, code split, or fixture load.

On Chrome 160+ and runtimes implementing `document.modelContext.waitForToolsUntil(promise)` from the [current experimental draft](https://webmachinelearning.github.io/webmcp/), passing the setup promise lets an agent wait for dynamic tools without polling. Runtimes without `waitForToolsUntil` still await the work normally.

```js
import { createTools } from '../actions.mjs';
import { registrationContext, registerTools, whenToolsReady } from '../registration.mjs';

const context = registrationContext(document);
if (context) {
  const lifecycle = await whenToolsReady(context, async () => {
    const tools = createTools();
    return registerTools(context, tools);
  });

  window.addEventListener('pagehide', () => lifecycle.abort(), { once: true });
}
```

## Notes

- Passing a callback (`() => ...`) instead of an eagerly thrown expression ensures synchronous setup errors still turn into a rejected promise passed cleanly to `waitForToolsUntil`.
- Keep one `AbortController` per mounted view or route so partial registrations roll back and unmount cleans up every descriptor together.
- Verify the complete browser discovery/execution contract in [testing-and-confirmation.md](testing-and-confirmation.md) and [webmcp-imperative-api-example.md](webmcp-imperative-api-example.md).
