// 先上網拿最新的，拿到就順便存一份；斷網時用存的。安裝時照 assets.json 把圖和聲音先存進手機，離線也能玩。
const C = 'kb-v66';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(async c => {
    let list = { core: ['./', 'index.html', 'rules.js', 'game.js', 'manifest.json'], media: [] };
    try { list = await (await fetch('assets.json', { cache: 'no-store' })).json(); } catch (err) {}
    await c.addAll(list.core);
    // 圖和聲音一個一個存，少一個不影響其他的
    await Promise.all(list.media.map(u => c.add(u).catch(() => {})));
  }));
});
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request, { cache: 'no-store' }).then(r => {
    if (r.ok && !e.request.url.endsWith('ver.txt')) { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
