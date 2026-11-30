# Third-party code

`polyfill.js` is the unmodified standalone build from [@w3c/webmcp-polyfill 0.2.0](https://www.npmjs.com/package/@w3c/webmcp-polyfill/v/0.2.0), downloaded from npm and checked against the registry SHA-512 integrity value on 2026-11-30. Copyright 2026 World Wide Web Consortium; Apache-2.0, preserved in [POLYFILL-LICENSE](POLYFILL-LICENSE) and the script's notice. Upstream git revision: `aca68330c92fab07c40969ac9404133e9452712e`.

It loads only after the reader chooses the experimental polyfill mode. It does not replace an existing `document.modelContext`, including a partial one. Version 0.2.0 discovery returns opaque `Tool` objects: pass the discovered instance to `executeTool`. Native browser-agent interoperability and declarative forms are not established by the polyfill test. Original code/docs are MIT licensed.
