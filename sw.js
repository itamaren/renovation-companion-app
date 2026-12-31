
const CACHE = 'app-72ddeb60cb4e';
const FILES = ["./","./manifest.webmanifest","./icon-512.png","./assets/index-DZIYcXMc.js","./assets/three.module-BCiSV13w.js","./assets/ibm-plex-sans-hebrew-hebrew-400-normal-kTAPcSoX.woff2","./assets/ibm-plex-sans-hebrew-hebrew-500-normal-ByBzrYrD.woff2","./assets/ibm-plex-sans-hebrew-hebrew-600-normal-4wE9kfmc.woff2","./assets/ibm-plex-sans-hebrew-hebrew-700-normal-DBS2-qqc.woff2","./assets/ibm-plex-sans-hebrew-latin-400-normal-CKymJcb8.woff2","./assets/ibm-plex-sans-hebrew-latin-500-normal-CWxpFCy2.woff2","./assets/ibm-plex-sans-hebrew-latin-600-normal-Dj8glSk4.woff2","./assets/ibm-plex-sans-hebrew-latin-700-normal-m2B2qfXF.woff2","./assets/ibm-plex-sans-hebrew-latin-ext-400-normal-DQCNrpfi.woff2","./assets/ibm-plex-sans-hebrew-latin-ext-500-normal-WMPKMJVk.woff2","./assets/ibm-plex-sans-hebrew-latin-ext-600-normal-DhHd1E59.woff2","./assets/ibm-plex-sans-hebrew-latin-ext-700-normal-l2NHjskH.woff2","./assets/index-uQlJMGPw.css"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  // The page itself comes from the network first, so a new version is picked up when online.
  if (request.mode === 'navigate') e.respondWith(fetch(request).catch(() => caches.match('./')));
  else e.respondWith(caches.match(request).then((hit) => hit ?? fetch(request)));
});
