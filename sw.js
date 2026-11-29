const C='fc-img-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;
 if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!=='https://wetkpzfqgtcljexepgyy.supabase.co'||!u.pathname.startsWith('/storage/v1/object/public/images/'))return;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r.url);if(hit)return hit;
  const res=await fetch(r.url,{mode:'cors',credentials:'omit'});if(res.ok)c.put(r.url,res.clone());return res}).catch(()=>fetch(r)))});
