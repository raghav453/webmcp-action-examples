// Explicit document.modelContext support. Discovery returns opaque Tool objects in polyfill 0.2.0.
export function registrationContext(doc = globalThis.document) {
  const context = doc?.modelContext;
  return context && typeof context.registerTool === 'function' ? context : null;
}
export function draftContext(doc = globalThis.document) {
  const context = registrationContext(doc);
  return context && typeof context.getTools === 'function' && typeof context.executeTool === 'function' ? context : null;
}
export async function registerTools(context, tools) {
  const lifecycle = new AbortController();
  try { for (const tool of tools) await context.registerTool(tool, { signal:lifecycle.signal }); }
  catch (error) { lifecycle.abort(); throw error; }
  return lifecycle;
}
export async function whenToolsReady(context, work) {
  const ready = Promise.resolve().then(typeof work === 'function' ? work : () => work);
  if (typeof context?.waitForToolsUntil === 'function') context.waitForToolsUntil(ready);
  return ready;
}
export async function invoke(context, name, input, {signal, origin=globalThis.location?.origin} = {}) {
  // Preserve the discovered Tool identity. Reconstructing it loses its registration identity.
  const found = (await context.getTools()).find(tool => tool.name === name && tool.origin === origin);
  if (!found) throw new Error('Tool is not discovered in the expected origin: ' + name);
  const raw = await context.executeTool(found, input, {signal});
  return {raw, origin:found.origin, name:found.name};
}
export async function loadPolyfill() {
  if ('modelContext' in document) return false;
  await new Promise((resolve,reject) => {
    const script=document.createElement('script');script.src='./polyfill.js?v=0.2.0';
    script.onload=resolve;script.onerror=()=>reject(new Error('Polyfill failed to load'));
    document.head.append(script);
  });
  return true;
}
