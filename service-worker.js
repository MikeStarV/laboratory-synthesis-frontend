const prefix = 'synthesis-' + self.registration.scope + '-';
const cacheName = prefix + 'a24ed8349878d8ac';
const files = ["index.html","app.webmanifest","icons/synthesis-192.png","icons/synthesis-512.png","assets/index-CeGajNai.js","assets/index-DJbj069G.css","media/acetylene_synthesis.jpg","media/chloroform_synthesis.jpg","media/ether_synthesis.jpg","media/iodoform_synthesis.jpg","media/laboratory_syntheses_default.svg"];
const index = new URL('index.html', self.registration.scope).href;

self.addEventListener('install', (event) => {
  const requests = files.map((file) => new Request(new URL(file, self.registration.scope), { cache: 'reload' }));
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(requests)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((key) => key.startsWith(prefix) && key !== cacheName).map((key) => caches.delete(key))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const path = request.url.slice(self.registration.scope.length);
  const entry = request.mode === 'navigate' && (path === '' || path === 'index.html') ? index : request.url;
  if (entry !== index && !files.includes(path)) return;
  event.respondWith(caches.open(cacheName).then(async (cache) => (await cache.match(entry)) || fetch(request)));
});
