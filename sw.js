// Büro-Tabu: Offline-Speicher
// Nach jeder Änderung an index.html die Versionsnummer erhöhen (v1 -> v2 ...),
// damit alle Handys die neue Fassung laden.
const CACHE = "buero-tabu-v2";
const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./config.js",
  "./fonts/rubik-latin-400-normal.woff2",
  "./fonts/rubik-latin-500-normal.woff2",
  "./fonts/rubik-latin-600-normal.woff2",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Erst aus dem Netz holen (damit Updates ankommen), ohne Netz aus dem Speicher.
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
        return res;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true }).then(r => r || caches.match("./index.html")))
  );
});
