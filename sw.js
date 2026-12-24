const cacheName='huangqi-campus-2.3.0-36c226e3bfa1'
const paths=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"]
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(paths.map(path=>new Request(path,{cache:'reload'})))))
})
self.addEventListener('message',e=>{if(e.data==='activate')self.skipWaiting()})
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(names=>Promise.all(names.filter(k=>k.startsWith('huangqi-campus-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
})
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET' || !e.request.url.startsWith(self.registration.scope))return
  e.respondWith(caches.open(cacheName).then(c=>c.match(e.request,{ignoreSearch:true})).then(hit=>hit||fetch(e.request)))
})

