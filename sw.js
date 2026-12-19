var V='yc-v1',CORE=['./','index.html','icon.png','icon-192.png','manifest.webmanifest'],LIB='https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js';
self.addEventListener('install',function(e){
 e.waitUntil(caches.open(V).then(function(c){
  var jobs=CORE.map(function(u){return c.add(u).catch(function(){})});
  jobs.push(c.add(new Request(LIB,{mode:'no-cors'})).catch(function(){}));
  return Promise.all(jobs)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==V}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
 var r=e.request;if(r.method!=='GET')return;
 var u=new URL(r.url),same=u.origin===location.origin;
 if(!same&&u.href!==LIB)return;
 if(r.mode==='navigate'||u.pathname.slice(-5)==='.html'){
  e.respondWith(fetch(r).then(function(res){var c=res.clone();caches.open(V).then(function(ca){ca.put(r,c)});return res}).catch(function(){
   return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match('index.html')||caches.match('./')})}));return}
 e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(res){var c=res.clone();caches.open(V).then(function(ca){ca.put(r,c)});return res})}));
});
