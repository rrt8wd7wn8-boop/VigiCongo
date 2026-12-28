const CACHE = "vigicongo-v1";
const PAGE = "./index.html";

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.add(new Request(PAGE, { cache: "reload" }))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

// La page enregistrée s'ouvre tout de suite ; la mise à jour se fait ensuite
self.addEventListener("fetch", e => {
  if (e.request.mode !== "navigate") return;
  const maj = fetch(e.request).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(PAGE, r.clone());
    return r;
  });
  e.waitUntil(maj.catch(() => {}));
  e.respondWith(caches.match(PAGE).then(p => p || maj));
});
