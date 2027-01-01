// 手機速記用的 Service Worker：讓「手機速記」可以加到主畫面、沒網路時也能打開
// 只處理下面這幾個檔案，其他檔案（完整資料庫與大型 .js）不攔截、不快取
const CACHE = 'triz-mobile-v3';
const FILES = ['手機速記.html', 'lib-supabase.js', 'cloud-login.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const base = new URL('./', self.location).href;
const urls = FILES.map(f => new URL(f, base).href);
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(urls)).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  const key = u.origin + u.pathname;
  const hit = urls.find(x => decodeURI(x) === decodeURI(key));
  if (!hit) return;
  // 先抓網路的最新版，失敗才用手機裡的備份；分享進來的網址（?title=…）也對到同一份頁面
  e.respondWith(fetch(req).then(r => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(hit, cp)); } return r; })
    .catch(() => caches.match(hit)));
});
