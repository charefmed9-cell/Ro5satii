const V='ds-v1'; // غيّر الرقم عند تعديل data.js أو lib.js أو images.js
const FILES=['./','index.html','data.js','lib.js','images.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:'reload'}))))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ds-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
const save=res=>{if(res.ok){const copy=res.clone();caches.open(V).then(c=>c.put(r,copy))}return res},hit=()=>caches.match(r,{ignoreSearch:true});
if(r.mode==='navigate'){const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),4000);e.respondWith(fetch(r.url,{signal:ctl.signal}).then(save).catch(async()=>await hit()||caches.match('index.html')).finally(()=>clearTimeout(t)))}
else e.respondWith(hit().then(c=>c||fetch(r).then(save)))});
