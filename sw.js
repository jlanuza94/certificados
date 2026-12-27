// Guarda la app en el aparato: abre más rápido y sigue funcionando sin internet.
const C='certificados-8a36ea1da3';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all([['./','./'],['app.bin?v=8a36ea1da3','app.bin'],...["lib/jspdf.umd.min.js", "lib/jszip.min.js", "lib/nunito-latin-400-normal.woff2", "lib/nunito-latin-700-normal.woff2", "lib/nunito-latin-800-normal.woff2", "lib/tesseract.min.js"].map(x=>[x,x])].map(async([from,to])=>{const r=await fetch(from,{cache:'no-cache'});if(!r.ok)throw Error(from);await c.put(to,r)}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('certificados-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/\/version\.txt$/.test(u.pathname))return;
 const fixed=/\/(lib|lector)\//.test(u.pathname),save=r=>{if(r.ok){const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(u.origin+u.pathname,x)))}return r};
 e.respondWith(caches.open(C).then(async c=>{const hit=()=>c.match(e.request,{ignoreSearch:true});if(fixed){const h=await hit();if(h)return h;return save(await fetch(e.request))}
  try{return save(await fetch(e.request.url,{cache:'no-cache'}))}catch(x){const h=await hit();if(h)return h;throw x}}))});
