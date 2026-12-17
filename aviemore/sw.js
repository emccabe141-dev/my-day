// Keeps the app working with no signal (e.g. on the A9).
// Online: always fetch the newest copy (and save it). Offline: use the saved copy.
const V='aviemore-v5';
const IMGS=['t-road','t-routine','t-pack','t-games','t-weather','t-photos','resort','grotto','reindeer','reindeer2','shop','elves','panto','panto-crowd','softplay','icerink','breakfast','party','show','ribbon','paper'].map(n=>'./img/'+n+'.jpg');
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./faces.bin',...IMGS];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(
    fetch(e.request,{cache:'no-cache'}).then(r=>{
      if(r.ok){const copy=r.clone();caches.open(V).then(c=>c.put(e.request,copy))}
      return r;
    }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||caches.match('./index.html')))
  );
});
