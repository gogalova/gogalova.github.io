const scope = self.registration.scope;
const cachePrefix = `ege-english:${scope}:`;
const appCachePrefix = `${cachePrefix}app:`;
const mediaCachePrefix = `${cachePrefix}media:`;
const appCacheName = appCachePrefix + "4ab84d5918e3e189";
const mediaCacheName = mediaCachePrefix + "4934230e8874e78f";
const pronunciationCacheName = `${cachePrefix}pronunciation-v1`;
const maxPronunciationEntries = 400;
const index = new URL('index.html', scope).href;
const shellRoutes = new Set([scope, index, ...['repeat', 'start'].flatMap((folder) =>
  [folder, `${folder}/`, `${folder}/index.html`].map((path) => new URL(path, scope).href))]);
const assetsPath = new URL('assets/', scope).href;
const pronunciationPath = new URL('pronunciation/', scope).href;
const appFiles = new Set(["opening-boot.js","manifest.webmanifest","icon-192.png","icon-512.png","assets/index-B9O1qsSj.js","assets/style-CrBUTpFi.css","index.html"].map((path) => new URL(path, scope).href).filter((url) => url !== index));
const mediaFiles = new Set(["rpg/armory.webp","rpg/banner-rest.webp","rpg/book-page.webp","rpg/cave.webp","rpg/chest-open.png","rpg/cloud-high.webp","rpg/cloud-low.webp","rpg/controls/common.webp","rpg/controls/epic.webp","rpg/controls/jade.webp","rpg/controls/legendary.webp","rpg/controls/mythic.webp","rpg/controls/paper.webp","rpg/controls/rare.webp","rpg/controls/square-jade.webp","rpg/controls/square-paper.webp","rpg/controls/square-steel.webp","rpg/controls/square-wood.webp","rpg/controls/steel.webp","rpg/controls/super.webp","rpg/controls/wood.webp","rpg/icon-arrow.webp","rpg/icon-blade.webp","rpg/icon-brain.png","rpg/icon-bulb.webp","rpg/icon-chest.webp","rpg/icon-cross.webp","rpg/icon-crystal.webp","rpg/icon-learn.webp","rpg/icon-library.webp","rpg/icon-mimic.webp","rpg/icon-quill.webp","rpg/icon-review.webp","rpg/icon-settings.webp","rpg/icon-slash.webp","rpg/icon-spark.webp","rpg/icon-sparks.webp","rpg/icon-speaker.webp","rpg/icon-stats.webp","rpg/icon-swords.webp","rpg/keep-motion.webp","rpg/library-world.webp","rpg/logo-sword.webp","rpg/logo-wordmark.webp","rpg/logo.webp","rpg/not-jam-serif-15-solid.woff2","rpg/not-jam-serif-15.woff2","rpg/plate-blue.webp","rpg/plate-green.webp","rpg/plate-red.webp","rpg/plate-square.webp","rpg/shop.svg","rpg/smith-coin.png","rpg/smith-master.png","rpg/smith-surprise.png","rpg/smith-think.png","rpg/smith-wink.png","rpg/smith.png","rpg/smith.svg","rpg/streak-banners.webp","rpg/swords/sword-common-01.webp","rpg/swords/sword-common-02.webp","rpg/swords/sword-common-03.webp","rpg/swords/sword-common-04.webp","rpg/swords/sword-common-05.webp","rpg/swords/sword-common-06.webp","rpg/swords/sword-common-07.webp","rpg/swords/sword-common-08.webp","rpg/swords/sword-common-09.webp","rpg/swords/sword-common-10.webp","rpg/swords/sword-common-11.webp","rpg/swords/sword-common-12.webp","rpg/swords/sword-common-13.webp","rpg/swords/sword-common-14.webp","rpg/swords/sword-common-15.webp","rpg/swords/sword-epic-01-impact.webp","rpg/swords/sword-epic-01-slash.webp","rpg/swords/sword-epic-01.webp","rpg/swords/sword-epic-02-impact.webp","rpg/swords/sword-epic-02-slash.webp","rpg/swords/sword-epic-02.webp","rpg/swords/sword-epic-03-impact.webp","rpg/swords/sword-epic-03-slash.webp","rpg/swords/sword-epic-03.webp","rpg/swords/sword-epic-04-impact.webp","rpg/swords/sword-epic-04-slash.webp","rpg/swords/sword-epic-04.webp","rpg/swords/sword-epic-05-impact.webp","rpg/swords/sword-epic-05-slash.webp","rpg/swords/sword-epic-05.webp","rpg/swords/sword-epic-06-impact.webp","rpg/swords/sword-epic-06-slash.webp","rpg/swords/sword-epic-06.webp","rpg/swords/sword-epic-07-impact.webp","rpg/swords/sword-epic-07-slash.webp","rpg/swords/sword-epic-07.webp","rpg/swords/sword-epic-08-impact.webp","rpg/swords/sword-epic-08-slash.webp","rpg/swords/sword-epic-08.webp","rpg/swords/sword-epic-09-impact.webp","rpg/swords/sword-epic-09-slash.webp","rpg/swords/sword-epic-09.webp","rpg/swords/sword-epic-10-impact.webp","rpg/swords/sword-epic-10-slash.webp","rpg/swords/sword-epic-10.webp","rpg/swords/sword-legendary-01-impact.webp","rpg/swords/sword-legendary-01-slash.webp","rpg/swords/sword-legendary-01.webp","rpg/swords/sword-legendary-02-impact.webp","rpg/swords/sword-legendary-02-slash.webp","rpg/swords/sword-legendary-02.webp","rpg/swords/sword-legendary-03-impact.webp","rpg/swords/sword-legendary-03-slash.webp","rpg/swords/sword-legendary-03.webp","rpg/swords/sword-legendary-04-impact.webp","rpg/swords/sword-legendary-04-slash.webp","rpg/swords/sword-legendary-04.webp","rpg/swords/sword-legendary-05-impact.webp","rpg/swords/sword-legendary-05-slash.webp","rpg/swords/sword-legendary-05.webp","rpg/swords/sword-mythic-01-impact.webp","rpg/swords/sword-mythic-01-slash.webp","rpg/swords/sword-mythic-01.webp","rpg/swords/sword-mythic-02-impact.webp","rpg/swords/sword-mythic-02-slash.webp","rpg/swords/sword-mythic-02.webp","rpg/swords/sword-mythic-03-impact.webp","rpg/swords/sword-mythic-03-slash.webp","rpg/swords/sword-mythic-03.webp","rpg/swords/sword-mythic-04-impact.webp","rpg/swords/sword-mythic-04-slash.webp","rpg/swords/sword-mythic-04.webp","rpg/swords/sword-mythic-05-impact.webp","rpg/swords/sword-mythic-05-slash.webp","rpg/swords/sword-mythic-05.webp","rpg/swords/sword-rare-01.webp","rpg/swords/sword-rare-02.webp","rpg/swords/sword-rare-03.webp","rpg/swords/sword-rare-04.webp","rpg/swords/sword-rare-05.webp","rpg/swords/sword-rare-06.webp","rpg/swords/sword-rare-07.webp","rpg/swords/sword-rare-08.webp","rpg/swords/sword-rare-09.webp","rpg/swords/sword-rare-10.webp","rpg/swords/sword-rare-11.webp","rpg/swords/sword-rare-12.webp","rpg/swords/sword-rare-13.webp","rpg/swords/sword-rare-14.webp","rpg/swords/sword-rare-15.webp","rpg/swords/sword-super-01-impact.webp","rpg/swords/sword-super-01-slash.webp","rpg/swords/sword-super-01.webp","rpg/swords/sword-super-02-impact.webp","rpg/swords/sword-super-02-slash.webp","rpg/swords/sword-super-02.webp","rpg/swords/sword-super-03-impact.webp","rpg/swords/sword-super-03-slash.webp","rpg/swords/sword-super-03.webp","rpg/swords/sword-super-04-impact.webp","rpg/swords/sword-super-04-slash.webp","rpg/swords/sword-super-04.webp","rpg/swords/sword-super-05-impact.webp","rpg/swords/sword-super-05-slash.webp","rpg/swords/sword-super-05.webp","rpg/swords/sword-super-06-impact.webp","rpg/swords/sword-super-06-slash.webp","rpg/swords/sword-super-06.webp","rpg/swords/sword-super-07-impact.webp","rpg/swords/sword-super-07-slash.webp","rpg/swords/sword-super-07.webp","rpg/swords/sword-super-08-impact.webp","rpg/swords/sword-super-08-slash.webp","rpg/swords/sword-super-08.webp","rpg/swords/sword-super-09-impact.webp","rpg/swords/sword-super-09-slash.webp","rpg/swords/sword-super-09.webp","rpg/swords/sword-super-10-impact.webp","rpg/swords/sword-super-10-slash.webp","rpg/swords/sword-super-10.webp","rpg/word-card.webp","rpg/yard.webp","assets/answer-correct-Ds5auqB2.mp3","assets/answer-wrong-C_nkAIhk.mp3","assets/battle-DPn5YK9g.mp3","assets/card-hit-1-RYv0INoT.mp3","assets/card-hit-2-CmPkVczD.mp3","assets/card-miss-DG1GvF51.mp3","assets/library-B7wLwu4d.mp3","assets/menu-DQR2NcPC.mp3","assets/mimic-appear-BUFQsTq1.mp3","assets/mimic-hit-CHYXhThK.mp3","assets/mimic-miss-B6xSudJL.mp3","assets/review-CtjrQBcp.mp3","assets/slash-sword-Bj61Srrx.mp3","assets/spell-DF3hGb4s.mp3","assets/study-DCVerIAs.mp3","assets/ui-back-DpS0GOjU.mp3","assets/ui-click-57LV3__3.mp3","assets/ui-page-B5EOUA_f.mp3","assets/ui-scroll-CzLxFsGW.mp3"].map((path) => new URL(path, scope).href));
const fresh = (url) => new Request(url, { cache: 'reload', redirect: 'error' });

async function previousAppCaches() {
  return (await caches.keys()).filter((name) => name.startsWith(appCachePrefix) && name !== appCacheName);
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const shell = await fetch(fresh(scope));
    const html = shell.ok ? await shell.clone().text() : '';
    if (!html.includes('<main id="app"') || !html.includes(new URL("assets/index-B9O1qsSj.js", scope).pathname)) {
      throw new Error('The training page could not be saved for offline use.');
    }
    const appCache = await caches.open(appCacheName);
    await appCache.addAll([...appFiles].map(fresh));
    await appCache.put(scope, shell);

    // Media cache is keyed by its own content hash so code-only deploys skip re-downloading 12+ MB.
    const mediaCache = await caches.open(mediaCacheName);
    const missingMedia = [];
    for (const url of mediaFiles) {
      if (!(await mediaCache.match(url))) missingMedia.push(url);
    }
    if (missingMedia.length) {
      await mediaCache.addAll(missingMedia.map((url) => new Request(url, { redirect: 'error' })));
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const all = await caches.keys();
    const oldApp = all.filter((name) => name.startsWith(appCachePrefix) && name !== appCacheName);
    const oldMedia = all.filter((name) => name.startsWith(mediaCachePrefix) && name !== mediaCacheName);
    const legacy = all.filter((name) => name.startsWith(cachePrefix)
      && !name.startsWith(appCachePrefix) && !name.startsWith(mediaCachePrefix) && name !== pronunciationCacheName);
    // Keep one preceding app cache for tabs already open in a lesson.
    await Promise.all([
      ...oldApp.slice(0, -1).map((name) => caches.delete(name)),
      ...oldMedia.map((name) => caches.delete(name)),
      ...legacy.map((name) => caches.delete(name)),
    ]);
    await self.clients.claim();
  })());
});

async function cachePronunciation(request, response) {
  if (!response.ok || response.redirected) return;
  const cache = await caches.open(pronunciationCacheName);
  await cache.put(request, response);
  const keys = await cache.keys();
  if (keys.length > maxPronunciationEntries) {
    await Promise.all(keys.slice(0, keys.length - maxPronunciationEntries).map((key) => cache.delete(key)));
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  url.search = '';

  if (url.href.startsWith(pronunciationPath)) {
    event.respondWith((async () => {
      try {
        const cache = await caches.open(pronunciationCacheName);
        const saved = await cache.match(url.href);
        if (saved) return saved;
        const response = await fetch(request);
        if (response.ok) event.waitUntil(cachePronunciation(url.href, response.clone()));
        return response;
      } catch {
        return Response.error();
      }
    })());
    return;
  }

  const navigation = request.mode === 'navigate' && shellRoutes.has(url.href);
  const isApp = appFiles.has(url.href);
  const isMedia = mediaFiles.has(url.href);
  const previousAsset = !isApp && !isMedia && url.href.startsWith(assetsPath);
  if (!navigation && !isApp && !isMedia && !previousAsset) return;

  event.respondWith((async () => {
    let network;
    if (navigation) {
      try {
        network = await fetch(request, { cache: 'no-cache' });
        if (network.status < 500) return network;
      } catch {
        // Use the matching offline shell when the network is unreachable.
      }
    }
    try {
      if (isMedia) {
        const savedMedia = await caches.match(url.href, { cacheName: mediaCacheName });
        if (savedMedia && !savedMedia.redirected) return savedMedia;
      }
      const saved = await caches.match(navigation ? scope : url.href, { cacheName: appCacheName });
      if (saved && !saved.redirected) return saved;
      if (previousAsset) {
        const olderCaches = await previousAppCaches();
        const previous = olderCaches[olderCaches.length - 1];
        const older = previous && await caches.match(url.href, { cacheName: previous });
        if (older && !older.redirected) return older;
      }
    } catch {
      // If local storage is unavailable, the online page can still open.
    }
    return navigation ? network ?? Response.error() : fetch(request);
  })());
});
