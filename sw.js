/* Yeni Nesil Okuma – service worker
   İlke: İnternet varken her şey her zaman internetten gelir (site bugünkü gibi çalışır).
   Kayıtlı kopya yalnızca bağlantı yoksa kullanılır. YouTube gibi dış adreslere dokunulmaz. */
const SURUM = 'yno-v1';
const DOSYALAR = [
"./",
"index.html",
"manifest.webmanifest",
"css/style.css",
"img/abbasi.jpg",
"img/bogaz.jpg",
"img/camlibel.jpg",
"img/camlica.jpg",
"img/debussy.jpg",
"img/hececiler/camlibel.jpg",
"img/hececiler/koryurek.jpg",
"img/hececiler/orhon.jpg",
"img/hececiler/ortac.jpg",
"img/hececiler/ozansoy.jpg",
"img/iskele.jpg",
"img/kandilli.jpg",
"img/libade.jpg",
"img/nevai.jpg",
"img/sanat/anadolumuz.jpg",
"img/sanat/baglama.jpg",
"img/sanat/bahce-yeni.jpg",
"img/sanat/beyaz-kelebek-yeni.jpg",
"img/sanat/binbir-bahar-yeni.jpg",
"img/sanat/cicek.jpg",
"img/sanat/cini-yeni.jpg",
"img/sanat/dagda-gezen-ayaklar.jpg",
"img/sanat/duz-cadde.jpg",
"img/sanat/kadin-heykeli-yeni.jpg",
"img/sanat/kolumuzdan-tutarak.jpg",
"img/sanat/koylu-yeni.jpg",
"img/sanat/mabed-yeni.jpg",
"img/sanat/mozaik-yeni.jpg",
"img/sanat/orkestra.jpg",
"img/sanat/raks-yeni.jpg",
"img/sanat/sulus-yeni.jpg",
"img/sanat/yol-yeni.jpg",
"img/sanat/zeybek-yeni.jpg",
"img/tanpinar.jpg",
"img/wagner.jpg",
"js/app.js",
"js/data.js",
"js/gorseller.js",
"js/odak.js",
"js/sanat-data.js",
"ses/orkestra-firtina.mp3",
"img/ikon/ikon-192.png",
"img/ikon/ikon-512.png",
"img/ikon/ikon-maskable-512.png",
"img/ikon/apple-touch-icon.png",
"js/pwa.js"
];
const YAZI_TIPI = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SURUM).then(c => Promise.all(DOSYALAR.map(f => c.add(f).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== SURUM).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || r.headers.has('range')) return;
  const url = new URL(r.url);
  const ayni = url.origin === self.location.origin;
  if (!ayni && !YAZI_TIPI.test(r.url)) return; // YouTube vb. tarayıcıya bırakılır
  e.respondWith(
    /* cache: 'no-cache' → her istekte sunucuya sorulur; değişiklik varsa yenisi gelir */
    (r.mode === 'navigate' ? fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(r, { cache: ayni ? 'no-cache' : 'default' })).then(yanit => {
      if (yanit && (yanit.ok || yanit.type === 'opaque')) { const k = yanit.clone(); caches.open(SURUM).then(c => c.put(r, k)); }
      return yanit;
    }).catch(() => caches.match(r, { ignoreSearch: ayni }).then(k => k || (r.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});
