const version='chico-v7'
const files=['./','./index.html','./chico.webmanifest','./chico-192.png','./chico-512.png','./art.js','./cases.js','./neighborhood.js','./harbor.js','./sky.js','./adventures.js','./campaign.js','./profiles.js','./difficulty.js','./game.js','./device.js']
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(cache=>cache.addAll(files))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('chico-v')&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!files.some(f=>new URL(f,self.registration.scope).href===e.request.url))return
 e.respondWith(caches.open(version).then(async cache=>(await cache.match(e.request))||fetch(e.request)))
})
