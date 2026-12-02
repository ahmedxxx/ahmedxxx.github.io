// Solid synthetic preview. Serves the static demo from one bundled file. Demo data only.
const V = 'solid-demo-v1';
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil((async () => {
  let b64 = ''; for (let i = 0; i < 13; i++) b64 += (await (await fetch('/pk' + String(i).padStart(2, '0') + '.txt', { cache: 'no-store' })).text()).trim();
  const bin = atob(b64); const gz = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) gz[i] = bin.charCodeAt(i);
  const text = await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  const b = JSON.parse(text); const c = await caches.open(V);
  for (const [p, [type, b64]] of Object.entries(b)) {
    const s = atob(b64); const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
    await c.put(new Request(new URL(p, self.location.origin).href), new Response(u, { headers: { 'content-type': type } }));
  }
})()); });
self.addEventListener('activate', (e) => e.waitUntil((async () => { for (const k of await caches.keys()) if (k !== V) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET') return; const u = new URL(r.url); if (u.origin !== self.location.origin) return;
  const p = decodeURI(u.pathname); if (p === '/sw.js' || /^\/pk\d\d\.txt$/.test(p) || p.startsWith('/solid-preview')) return;
  const cands = p.endsWith('/') ? [p + 'index.html'] : [p, p + '/index.html'];
  e.respondWith((async () => { const c = await caches.open(V); for (const k of cands) { const m = await c.match(new URL(k, self.location.origin).href, { ignoreSearch: true }); if (m) return m; } return fetch(r); })());
});
