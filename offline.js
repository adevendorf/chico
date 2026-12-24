// The release and script list are maintained by node scripts/version.cjs.
const release = '31174fe05a62'
const scripts = ["art.js","cases.js","neighborhood.js","harbor.js","sky.js","adventures.js","campaign.js","profiles.js","difficulty.js","extras.js","game.js","device.js"]
const version = 'chico-v' + release
const assets = [
  ...Array.from({length:6},(_,i) => './music/case'+i+'.wav'),'./chico.webmanifest', './chico-192.png', './chico-512.png',
  ...scripts.map(name => './' + name + '?' + release)]
const home = new URL('./index.html', self.registration.scope).href
const urls = new Set(assets.map(file => new URL(file, self.registration.scope).href))

self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(version)
  await cache.addAll([home, ...assets].map(url => new Request(url, {cache:'reload'})))
  await self.skipWaiting()
})()))

self.addEventListener('activate', event => event.waitUntil((async () => {
  await self.clients.claim()
  for (const key of await caches.keys()) {
    if (key.startsWith('chico-v') && key !== version) await caches.delete(key)
  }
})()))

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  url.search = ''
  if (request.mode === 'navigate' && (url.href === home || url.href === self.registration.scope)) {
    // Always look for the latest script tags online. Offline, use one complete release.
    event.respondWith(fetch(request, {cache:'no-store'}).catch(async () =>
      (await caches.open(version)).match(home)))
  } else if (urls.has(request.url)) {
    event.respondWith(caches.open(version).then(async cache =>
      (await cache.match(request)) || fetch(request)))
  }
})
