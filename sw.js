// 앱을 열 때마다 새 화면을 먼저 받고, 인터넷이 안 될 때만 지난 화면을 보여 준다
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request.url,{cache:'no-store'}).then(function(r){
    if(r.ok){var c=r.clone();e.waitUntil(caches.open('work').then(function(k){return k.put(e.request.url,c)}))}
    return r;
  }).catch(function(){return caches.match(e.request.url).then(function(r){return r||Response.error()})}));
});
