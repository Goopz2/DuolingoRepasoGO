const CACHE='repaso-go-v26-3-1';
const CORE=['/','/manifest.webmanifest','/app-icon.svg','/sounds/tap.wav','/sounds/correct.mp3','/sounds/wrong.mp3','/sounds/complete.mp3'];

self.addEventListener('install',(event)=>{
  event.waitUntil(caches.open(CACHE).then((cache)=>cache.addAll(CORE)).catch(()=>{}));
  self.skipWaiting();
});

self.addEventListener('activate',(event)=>{
  event.waitUntil(caches.keys().then((keys)=>Promise.all(keys.filter((key)=>key!==CACHE).map((key)=>caches.delete(key)))).then(()=>self.clients.claim()));
});

self.addEventListener('fetch',(event)=>{
  const request=event.request;
  if(request.method!=='GET') return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin || url.pathname.startsWith('/api/')) return;
  // Los videos se piden por pedazos: van directo a la red, sin guardarse.
  if(url.pathname.startsWith('/videos/') || request.headers.has('range')) return;

  if(request.mode==='navigate'){
    event.respondWith(
      fetch(request).then((response)=>{
        if(response.ok && url.pathname==='/'){ const copy=response.clone(); caches.open(CACHE).then((cache)=>cache.put('/',copy)).catch(()=>{}); }
        return response;
      }).catch(()=>caches.match('/'))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached)=>cached || fetch(request).then((response)=>{
      // Durante un despliegue, un archivo que aún no existe responde con la página: eso no se guarda.
      const page=(response.headers.get('content-type')||'').includes('text/html');
      if(response.status===200 && !page){ const copy=response.clone(); caches.open(CACHE).then((cache)=>cache.put(request,copy)).catch(()=>{}); }
      return response;
    }))
  );
});
