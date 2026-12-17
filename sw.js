/* Calorie Tools service worker — caches the app's own files so it works offline.
   It only ever fetches files from this same folder; it never sends your data anywhere. */
const CACHE = 'calorie-tools-v16';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './jsQR.js', './vendor/zxing-reader.js', './vendor/zxing_reader.wasm', './vendor/firebase.js', './vendor/foods.js', './vendor/clip/labels.js', './vendor/clip/ort.wasm.min.js', './vendor/clip/ort-wasm-simd-threaded.mjs', './vendor/fonts/courier-prime-latin-400-normal.woff2', './vendor/fonts/courier-prime-latin-700-normal.woff2', './vendor/fonts/special-elite-latin-400-normal.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Network-first for the page (so updates arrive), cache fallback when offline.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/__/')) return;   // sign-in pages: always straight from the network
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
// Tapping a reminder notification opens (or focuses) the app.
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(list => {
    for (const c of list) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./index.html');
  }));
});
