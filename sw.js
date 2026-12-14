// Ankaa Academy service worker: the app opens and lessons play without a connection.
// Pages: network first, cached copy when offline. App files (scripts, drawings, fonts, icons):
// served from cache and refreshed in the background. Accounts (Supabase) are never cached.
const CACHE = "ankaa-academy-v1";
const SCOPE = self.registration.scope;                 // e.g. https://…/ankaa-academy/ or …/staging/
const SHELL = ["./", "index.html", "manifest.webmanifest", "assets/icon-192.png", "assets/ankaa-emblem.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new URL(u, SCOPE).href))).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameApp = url.href.startsWith(SCOPE);
  const fonts = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!sameApp && !fonts) return;                                   // Supabase and anything else: straight to network
  if (sameApp && !SCOPE.includes("/staging/") && url.pathname.includes("/staging/")) return;   // live worker leaves the test version alone
  if (/admin\.html$/.test(url.pathname)) return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); return r; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match(new URL("index.html", SCOPE).href))));
    return;
  }
  e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => {
    const net = fetch(req).then(r => { if (r && (r.ok || r.type === "opaque")) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  })));
});
