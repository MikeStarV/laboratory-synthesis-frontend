import { createHash } from 'node:crypto'
import { readdir, readFile, writeFile } from 'node:fs/promises'

const dist = new URL('../dist/', import.meta.url)
const assets = (await readdir(new URL('assets/', dist))).sort().map((file) => `assets/${file}`)
const images = (await readdir(new URL('media/', dist))).sort()
  .filter((file) => /\.(jpg|svg)$/.test(file)).map((file) => `media/${file}`)
const precache = [
  'index.html', 'app.webmanifest', 'icons/synthesis-192.png', 'icons/synthesis-512.png',
  ...assets, ...images,
]
const hash = createHash('sha256')
for (const file of precache) hash.update(await readFile(new URL(file, dist)))
const version = hash.digest('hex').slice(0, 16)

await writeFile(new URL('service-worker.js', dist), `const prefix = 'synthesis-' + self.registration.scope + '-';
const cacheName = prefix + '${version}';
const files = ${JSON.stringify(precache)};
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
`)
