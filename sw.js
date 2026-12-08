/* =====================================================================
   SERVICE WORKER: el juego abre y funciona SIN internet (después de la
   primera carga) y se puede "Instalar app" desde Chrome.
   - La caché lleva la versión del juego en el nombre (bubududu-<VERSION_JUEGO>).
     index.html registra "sw.js?v=<VERSION_JUEGO>": al subir una versión nueva
     el navegador ve un service worker nuevo, crea su caché y BORRA la vieja.
   - index.html (la página): primero internet (así llegan las versiones nuevas);
     si no hay internet o tarda mucho, la copia guardada.
   - Archivos del juego (llevan ?v=...): primero la copia guardada; si no está,
     internet, y se guarda.
   - NO se guarda nada del modo en línea: ni el servidor de PeerJS (0.peerjs.com),
     ni el Worker de TURN (workers.dev), ni WebSocket/WebRTC (esos ni pasan por aquí).
     Solo se guarda el archivo de la librería PeerJS (cdnjs), para que el juego
     arranque sin internet.
   - Dentro de la app de Android (Capacitor) este archivo NO se usa: ahí los
     archivos ya vienen dentro de la app.
   ===================================================================== */
const VERSION = new URL(self.location.href).searchParams.get('v') || 'sin-version';
const PREFIJO = 'bubududu-';
const CACHE = PREFIJO + VERSION;
const ESPERA_PAGINA_MS = 4000; // si la página tarda más que esto, se usa la copia guardada

// Lo mínimo para abrir: la página, el estilo base y los íconos. El resto lo manda la
// página (la lista de lo que cargó) apenas termina de cargar, y lo demás se guarda al pedirse.
const BASICOS = ['./', 'manifest.webmanifest', 'iconos/icono-192.png', 'iconos/icono-512.png'];

// Librería PeerJS (archivo fijo, versión en la dirección): sí se guarda
const LIBRERIAS = ['https://cdnjs.cloudflare.com/ajax/libs/peerjs/'];

function sePuedeGuardar(url) {
  if (url.origin === self.location.origin) return true;
  return LIBRERIAS.some((l) => url.href.startsWith(l));
}

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(BASICOS).catch(() => {})) // con internet malo no se bloquea la instalación
      .then(() => self.skipWaiting()) // la versión nueva toma el control enseguida
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((nombres) => Promise.all(nombres.filter((n) => n.startsWith(PREFIJO) && n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

// La página manda la lista de archivos que ya cargó (ver js/app/instalable.js)
self.addEventListener('message', (e) => {
  const d = e.data || {};
  if (d.t !== 'guardar' || !Array.isArray(d.urls)) return;
  e.waitUntil(caches.open(CACHE).then(async (c) => {
    for (const u of d.urls) {
      try {
        const url = new URL(u, self.location.href);
        if (!sePuedeGuardar(url) || await c.match(url.href)) continue;
        const r = await fetch(url.href, url.origin === self.location.origin ? {} : { mode: 'no-cors' });
        if (r.ok || r.type === 'opaque') await c.put(url.href, r);
      } catch (err) { /* sin internet: se intentará la próxima vez */ }
    }
  }));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (!sePuedeGuardar(url)) return; // en línea (PeerJS, TURN) y todo lo demás: directo a internet

  // La página: primero internet (con tiempo límite), si no la copia guardada
  if (req.mode === 'navigate') {
    e.respondWith(pagina(req));
    return;
  }
  // Archivos: primero la copia guardada
  e.respondWith(archivo(req));
});

async function pagina(req) {
  const c = await caches.open(CACHE);
  const deInternet = fetch(req).then((r) => {
    if (r.ok) c.put('./', r.clone());
    return r;
  });
  const guardada = await c.match('./');
  if (!guardada) return deInternet.catch(() => new Response('Sin internet. Abre el juego una vez con internet.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }));
  // Lo que llegue primero: internet o (pasado el tiempo límite) la copia guardada
  const tiempo = new Promise((ok) => setTimeout(() => ok(guardada), ESPERA_PAGINA_MS));
  return Promise.race([deInternet.catch(() => guardada), tiempo]);
}

async function archivo(req) {
  const c = await caches.open(CACHE);
  const guardado = await c.match(req);
  if (guardado) return guardado;
  try {
    const r = await fetch(req);
    if (r.ok || r.type === 'opaque') c.put(req, r.clone());
    return r;
  } catch (err) {
    // Sin internet: la misma ruta con otra ?v= (por si quedó de antes)
    const parecido = await c.match(req, { ignoreSearch: true });
    if (parecido) return parecido;
    throw err;
  }
}
