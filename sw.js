
var V='41',C='arc-'+V,F=['./','manifest.webmanifest','sprites.js?v='+V,'music.js?v='+V,'game.js?v='+V,'song.js?v='+V,'img/a.webp?v='+V,'img/b.webp?v='+V,'img/bg-reve.webp?v='+V,'img/bg-mare.webp?v='+V,'img/bg-alba.webp?v='+V,'img/btn.webp?v=13','img/icon-192.png','img/icon-180.png','fonts/russo-one-latin-400-normal.woff2','fonts/mr-dafoe-latin-400-normal.woff2','fonts/audiowide-latin-400-normal.woff2','fonts/figtree-latin-600-normal.woff2'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('arc-')===0&&n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||r.url.indexOf(self.registration.scope)!==0)return;
 if(r.mode==='navigate')e.respondWith(fetch(r).then(function(a){if(a.ok){var b=a.clone();caches.open(C).then(function(c){c.put('./',b)})}return a}).catch(function(){return caches.match('./')}));
 else e.respondWith(caches.match(r).then(function(a){return a||fetch(r)}))});
