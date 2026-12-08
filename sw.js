// Service worker: guarda la web para poder leerla sin conexión.
const CACHE='eryndor-v171';
const ASSETS=['./','index.html','css/style.css','js/app.js','manifest.webmanifest','icons/icon.svg','icons/icon-192.png','icons/icon-512.png',
 'data/videos.js','data/mundo.js','data/historia.js','data/gods.js','data/pueblos.js','data/naciones.js','data/mapa.js','data/etiquetas.js','data/cargas.js','data/credos.js','data/gentilicios.js','data/economia.js','data/cultura.js','data/juego.js','data/personaje.js','data/heraldica.js','js/heraldica.js','js/extras.js','js/ficha.js','js/origen.js','js/ficha-pdf.js','js/nube.js','js/vendor/supabase.umd.js','js/cuaderno.js','js/vendor/jspdf.umd.min.js','js/equipo.js','data/monedas.js','data/master.enc.js','img/mapa-biomas.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  if(/\.mp4$/i.test(u.pathname)||e.request.headers.has('range'))return; // el vídeo va directo, sin caché // vídeos de YouTube: siempre en línea
  // red primero (para ver cambios nada más publicarlos), caché como respaldo sin conexión
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
