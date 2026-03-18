self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("ugadi-akshi").then(cache => cache.addAll([
      "./", "index.html", "manifest.json", "icon-192.png", "icon-512.png"
      // You can add assets like images here if you want them offline!
    ]))
  )
});
self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});