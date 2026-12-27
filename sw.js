// Guarda la app en el aparato: abre más rápido y sigue funcionando sin internet.
const C='certificados-091761343e';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','app.bin',...["lib/jspdf.umd.min.js", "lib/jszip.min.js", "lib/nunito-latin-400-normal.woff2", "lib/nunito-latin-700-normal.woff2", "lib/nunito-latin-800-normal.woff2", "lib/tesseract.min.js"]])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('certificados-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const fixed=/\/(lib|lector)\//.test(u.pathname),save=r=>{if(r.ok){const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,x)))}return r};
 e.respondWith(caches.open(C).then(async c=>{const hit=()=>c.match(e.request,{ignoreSearch:true});if(fixed){const h=await hit();if(h)return h;return save(await fetch(e.request))}
  try{return save(await fetch(e.request))}catch(x){const h=await hit();if(h)return h;throw x}}))});
