// Se retiraron los anuncios. Este archivo elimina el service worker
// de anuncios que quedó instalado en los navegadores de visitas anteriores.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    self.registration.unregister().then(() =>
      self.clients.matchAll().then((clients) => clients.forEach((c) => c.navigate(c.url)))
    )
  );
});
