self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Deixa todas as requisições passarem direto para a rede (evita conflitos com Firebase Auth/Firestore)
  event.respondWith(fetch(event.request));
});
