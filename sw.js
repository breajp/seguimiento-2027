// Guarda la app para que abra sin conexión. Siempre intenta la red primero,
// así cada versión nueva llega sola.
const CACHE = 'seguimiento-2027-v21';
// Las fotos van en un cache aparte que no se borra con cada versión: cada una tiene un nombre propio y no cambia.
const FOTOS = 'seguimiento-2027-fotos';
const ARCHIVOS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './tema.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(claves.filter((k) => k !== CACHE && k !== FOTOS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const pedido = e.request;
  if (pedido.method !== 'GET' || new URL(pedido.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    // Una foto se sirve desde el teléfono si ya está. Si no, se baja sin apuro, aunque la red ande lenta.
    if (new URL(pedido.url).pathname.includes('/fotos/')) {
      const fotos = await caches.open(FOTOS);
      const guardada = await fotos.match(pedido);
      if (guardada) return guardada;
      try {
        const respuesta = await fetch(pedido);
        if (respuesta.ok) fotos.put(pedido, respuesta.clone());
        return respuesta;
      } catch {
        return Response.error();
      }
    }
    const cache = await caches.open(CACHE);
    try {
      const respuesta = await Promise.race([
        fetch(pedido),
        new Promise((_, rechazar) => setTimeout(() => rechazar(new Error('lenta')), 4000)),
      ]);
      if (respuesta.ok) cache.put(pedido, respuesta.clone());
      return respuesta;
    } catch {
      const guardada = await cache.match(pedido, { ignoreSearch: true });
      if (guardada) return guardada;
      if (pedido.mode === 'navigate') {
        const inicio = await cache.match('./index.html');
        if (inicio) return inicio;
      }
      return Response.error();
    }
  })());
});
