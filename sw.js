// Keeps the planner usable without a connection once it has been opened.
const C='egypt-planner-v2';
const ST=Array.from({length:89},(_,i)=>'stills/s'+String(i+1).padStart(2,'0')+'.jpg');
const PDF='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all([c.add('./'),c.addAll(ST).catch(()=>{}),fetch(new Request(PDF,{mode:'no-cors'})).then(r=>c.put(PDF,r)).catch(()=>{})])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put('./',cp));return res}).catch(()=>caches.match('./')));return}
 if(r.url===PDF){e.respondWith(caches.match(PDF).then(m=>m||fetch(r)));return}
 const u=new URL(r.url);if(u.origin===location.origin){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res})))}});
