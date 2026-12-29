// Keeps this app working offline after the first visit. A new version of this file
// (a new cache name) replaces the old copy the next time the app is opened online.
const CACHE="names-by-the-dozen-bbd4dc309fbe",FILES=["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"]
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("names-by-the-dozen-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return
 e.respondWith(caches.match(req,{ignoreSearch:true}).then(hit=>hit||fetch(req).catch(()=>req.mode==='navigate'?caches.match('./index.html'):Response.error())))
})
