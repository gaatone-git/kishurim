// כישורים לחיים: עבודה בלי אינטרנט. כשיש חיבור תמיד טוענים את הגרסה החדשה.
const CACHE='kishurim-20261218-075400';
const SHELL=['./','index.html','geo.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const own=u.origin===location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!own&&!font)return;
  e.respondWith((async()=>{const c=await caches.open(CACHE);
    try{const net=await fetch(r);if(net&&net.ok)c.put(r.mode==='navigate'?'index.html':r,net.clone());return net}
    catch(err){return (await c.match(r.mode==='navigate'?'index.html':r,{ignoreSearch:true}))||(await c.match('index.html'))||Response.error()}})())});
