importScripts('version.js');
// MultiConvert — fonctionnement hors ligne. La version (version.js) renouvelle le cache à chaque mise à jour.
const CACHE='multiconvert-v'+APP_VERSION;
const SHELL=['./','./index.html','./manifest.webmanifest','./version.js','./mc-core.js','./mc-scale.js','./biblio-partage.js','./biblio-qr.js','./eps-core.js','./nouveautes.js','./nouveautes.json','./footer.js','./portail-barre.js','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('multiconvert')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);
  // Page, version, moteur et nouveautés : réseau d'abord (mises à jour), copie locale si hors ligne
  if(req.mode==='navigate'||/(version\.js|mc-core\.js|nouveautes\.json)$/.test(url.pathname)){
    e.respondWith(fetch(req).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(req.mode==='navigate'?'./index.html':req,cp));return r}).catch(()=>caches.match(req.mode==='navigate'?'./index.html':req)));
    return;
  }
  // Autres fichiers : cache d'abord
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{if(r.ok&&url.origin===location.origin){const cp=r.clone();caches.open(CACHE).then(c=>c.put(req,cp))}return r})));
});
