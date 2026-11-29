/* 포켓티비 서비스 워커: 앱 파일을 저장해 두고 오프라인에서도 열리게 한다.
   파일을 고치면 VERSION을 올려야 사용자 기기에 새 버전이 들어간다. */
var VERSION = 'pockettv-v47';
var APP = [
  './', './index.html', './manifest.webmanifest',
  './css/style.css', './data/pockettv-sprites.json',
  './js/data.js', './js/core.js', './js/life.js', './js/scene.js', './js/sprites.js', './js/screens.js', './js/cloud.js', './js/music.js', './js/talk.js', './js/app.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png'
];
/* 글꼴(Google Fonts, jsDelivr의 Galmuri)은 처음 받을 때 함께 저장 */
var FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(APP); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  var font = FONT_HOSTS.indexOf(url.hostname) >= 0;
  if (url.origin !== location.origin && !font) return; /* 날씨 API 등은 그대로 네트워크 */
  /* 앱 화면(HTML)은 새 버전을 먼저 시도하고, 안 되면 저장본 */
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(function (r) {
      var copy = r.clone(); caches.open(VERSION).then(function (c) { c.put('./index.html', copy); });
      return r;
    }).catch(function () { return caches.match('./index.html'); }));
    return;
  }
  /* 나머지는 정확히 같은 주소(?v= 포함)의 저장본 먼저 → 없으면 받아서 저장 → 오프라인이면 ?v= 무시한 저장본 */
  e.respondWith(caches.match(req).then(function (hit) {
    return hit || fetch(req).then(function (r) {
      if (r.ok || r.type === 'opaque') { var copy = r.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
      return r;
    }).catch(function () { return caches.match(req, { ignoreSearch: true }); });
  }));
});
