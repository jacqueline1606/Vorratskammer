// Offline-Unterstützung: App-Dateien werden zwischengespeichert, damit Wildvorrat
// auch im Keller ohne Empfang startet. Bei Netz wird im Hintergrund aktualisiert.
const CACHE = 'wildvorrat-v4';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
const OPTIONAL = ['./fb/firebase-app.js', './fb/firebase-auth.js', './fb/firebase-firestore.js', './lib/jsQR.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES).then(() => Promise.all(OPTIONAL.map(f => c.add(f).catch(() => {}))))));
  self.skipWaiting();
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  // Firebase-Datenverbindungen nie zwischenspeichern
  if (u.hostname.endsWith('googleapis.com') && !u.hostname.startsWith('fonts.')) return;
  if (u.hostname.includes('firebase') || u.hostname.includes('identitytoolkit')) return;
  e.respondWith(caches.match(e.request).then(hit => {
    const net = fetch(e.request).then(r => {
      if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => hit);
    return hit || net;
  }));
});
