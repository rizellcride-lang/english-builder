const CACHE='english-builder-v24';
const ASSETS=['./','./index.html','./chunk-lab.html','./structure-lab.html','./structure-questions.js','./structure-questions-stage2.js','./structure-questions-stage3.js','./structure-questions-expansion.js','./structure-bank.js','./structure-random.js','./structure-alternatives.js','./structure-expansion.js','./structure-transform.js','./structure-combined.js','./structure-rules.js','./structure-audio.js','./data.js','./study-storage.js','./app.js','./manifest.webmanifest','./icon.png','./icon512.png'];
ASSETS.push('./curriculum-pilot.html','./curriculum-pilot.css','./curriculum-pilot.js','./dist-data/curriculum.json');
const assetUrls=ASSETS.map(path=>new URL(path,self.registration.scope).href);

self.addEventListener('install',e=>e.waitUntil(
  caches.open(CACHE)
    .then(cache=>cache.addAll(assetUrls.map(url=>new Request(url,{cache:'reload'}))))
    .then(()=>self.skipWaiting())
));
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys()
    .then(keys=>Promise.all(keys.filter(k=>/^english-builder-v\d+$/.test(k)&&k!==CACHE).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim())
));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  url.search='';
  url.hash='';
  if(!assetUrls.includes(url.href))return;
  e.respondWith(fetch(e.request).catch(async()=>{
    const cache=await caches.open(CACHE);
    return await cache.match(url.href)||Response.error();
  }));
});
