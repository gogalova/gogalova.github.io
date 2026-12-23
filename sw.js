const scope = self.registration.scope;
const cachePrefix = `ege-english:${scope}:`;
const appCachePrefix = `${cachePrefix}app:`;
const mediaCachePrefix = `${cachePrefix}media:`;
const appCacheName = appCachePrefix + "c7e439cb00ccf65b";
const mediaCacheName = mediaCachePrefix + "1014d12ce1f78bb6";
const pronunciationCacheName = `${cachePrefix}pronunciation-v1`;
const maxPronunciationEntries = 400;
const index = new URL('index.html', scope).href;
const shellRoutes = new Set([scope, index, ...['repeat', 'start'].flatMap((folder) =>
  [folder, `${folder}/`, `${folder}/index.html`].map((path) => new URL(path, scope).href))]);
const assetsPath = new URL('assets/', scope).href;
const pronunciationPath = new URL('pronunciation/', scope).href;
const appFiles = new Set(["opening-boot.js","manifest.webmanifest","icon-192.png","icon-512.png","assets/index-DjJYERei.js","assets/style-DDwugsIb.css","index.html"].map((path) => new URL(path, scope).href).filter((url) => url !== index));
const mediaFiles = new Set(["rpg/armory.webp","rpg/banner-rest.webp","rpg/book-page.webp","rpg/books/covers.webp","rpg/books/hall.webp","rpg/books/leaves.webp","rpg/books/shelf.webp","rpg/books/spotlight/aqua.webp","rpg/books/spotlight/black.webp","rpg/books/spotlight/blue.webp","rpg/books/spotlight/green.webp","rpg/books/spotlight/hall.webp","rpg/books/spotlight/leaf1.webp","rpg/books/spotlight/leaf2.webp","rpg/books/spotlight/leaf3.webp","rpg/books/spotlight/leaf4.webp","rpg/books/spotlight/leaf5.webp","rpg/books/spotlight/leaf6.webp","rpg/books/spotlight/leaf7.webp","rpg/books/spotlight/leaf8.webp","rpg/books/spotlight/ochre.webp","rpg/books/spotlight/orange.webp","rpg/books/spotlight/red.webp","rpg/books/spotlight/shelf.webp","rpg/books/spotlight/violet.webp","rpg/cave.webp","rpg/chest-open.png","rpg/cloud-high.webp","rpg/cloud-low.webp","rpg/controls/common.webp","rpg/controls/epic.webp","rpg/controls/jade.webp","rpg/controls/legendary.webp","rpg/controls/mythic.webp","rpg/controls/paper.webp","rpg/controls/rare.webp","rpg/controls/square-jade.webp","rpg/controls/square-paper.webp","rpg/controls/square-steel.webp","rpg/controls/square-wood.webp","rpg/controls/steel.webp","rpg/controls/super.webp","rpg/controls/wood.webp","rpg/icon-arrow.webp","rpg/icon-blade.webp","rpg/icon-brain.png","rpg/icon-bulb.webp","rpg/icon-chest.webp","rpg/icon-cross.webp","rpg/icon-crystal.webp","rpg/icon-learn.webp","rpg/icon-library.webp","rpg/icon-mimic.webp","rpg/icon-quill.webp","rpg/icon-review.webp","rpg/icon-settings.webp","rpg/icon-slash.webp","rpg/icon-spark.webp","rpg/icon-sparks.webp","rpg/icon-speaker.webp","rpg/icon-stats.webp","rpg/icon-swords.webp","rpg/keep-motion.webp","rpg/library-world.webp","rpg/logo-sword.webp","rpg/logo-wordmark.webp","rpg/logo.webp","rpg/not-jam-serif-15-solid.woff2","rpg/not-jam-serif-15.woff2","rpg/plate-blue.webp","rpg/plate-green.webp","rpg/plate-red.webp","rpg/plate-square.webp","rpg/shop.svg","rpg/smith-coin.png","rpg/smith-master.png","rpg/smith-surprise.png","rpg/smith-think.png","rpg/smith-wink.png","rpg/smith.png","rpg/smith.svg","rpg/streak-banners.webp","rpg/word-card.webp","rpg/yard.webp","assets/answer-correct-Ds5auqB2.mp3","assets/answer-wrong-C_nkAIhk.mp3","assets/battle-DPn5YK9g.mp3","assets/card-hit-1-RYv0INoT.mp3","assets/card-hit-2-CmPkVczD.mp3","assets/card-miss-DG1GvF51.mp3","assets/critical-Bv5s6kd3.mp3","assets/crystal-cast-Bejvhutn.mp3","assets/eclipse-_0uDV_6Y.mp3","assets/flame-WqporSep.mp3","assets/ice-Dwh8omvO.mp3","assets/library-B7wLwu4d.mp3","assets/menu-DQR2NcPC.mp3","assets/mimic-appear-BUFQsTq1.mp3","assets/mimic-hit-CHYXhThK.mp3","assets/mimic-miss-B6xSudJL.mp3","assets/review-CtjrQBcp.mp3","assets/rune-B9xy4Pcr.mp3","assets/scroll-cast-BTB7z9c1.mp3","assets/silver-DVMqr9zO.mp3","assets/slash-sword-Bj61Srrx.mp3","assets/spell-DF3hGb4s.mp3","assets/study-DCVerIAs.mp3","assets/sword-common-01-DTREd9Oe.webp","assets/sword-common-02-LhSarGpu.webp","assets/sword-common-03-BigVXLnN.webp","assets/sword-common-04-LhxqZb96.webp","assets/sword-common-05-CxQYjcVx.webp","assets/sword-common-06-BcpT83Ag.webp","assets/sword-common-07-Dv6C32II.webp","assets/sword-common-08-wbE7MQ0t.webp","assets/sword-common-09-CsmCiaZf.webp","assets/sword-common-10-EvsqhODt.webp","assets/sword-common-11-CopXS9fH.webp","assets/sword-common-12-FF_4CAhX.webp","assets/sword-common-13-DfjS-b5k.webp","assets/sword-common-14-B5X96CF-.webp","assets/sword-common-15-BNODlj8H.webp","assets/sword-epic-01-BWNDWp8J.webp","assets/sword-epic-01-impact-BVIVhfZj.webp","assets/sword-epic-01-slash-B-WTR0Qe.webp","assets/sword-epic-02-impact-C82pe8hk.webp","assets/sword-epic-02-ja0trlTP.webp","assets/sword-epic-02-slash-BlPKbltC.webp","assets/sword-epic-03-BdLiwTaU.webp","assets/sword-epic-03-impact-Ca7vhBt9.webp","assets/sword-epic-03-slash-DhTL2qpB.webp","assets/sword-epic-04-Cpbkb0bO.webp","assets/sword-epic-04-impact-DGBKGa2d.webp","assets/sword-epic-04-slash-ChD2Q4vE.webp","assets/sword-epic-05-impact-DjU0d2_B.webp","assets/sword-epic-05-nMzP1AGa.webp","assets/sword-epic-05-slash-DxcwpRHN.webp","assets/sword-epic-06-Deq5PH2U.webp","assets/sword-epic-06-impact-CsV0OEeG.webp","assets/sword-epic-06-slash-ZHIPUC9Z.webp","assets/sword-epic-07-Ddhxaqi3.webp","assets/sword-epic-07-impact-BG0KARO7.webp","assets/sword-epic-07-slash-ne8uo8Xb.webp","assets/sword-epic-08-Do33ZD6I.webp","assets/sword-epic-08-impact-CS84VdsU.webp","assets/sword-epic-08-slash-cGwOWpB6.webp","assets/sword-epic-09-DOytnuve.webp","assets/sword-epic-09-impact-2hGVPOIO.webp","assets/sword-epic-09-slash-D0XfqwQd.webp","assets/sword-epic-10-QNzBWluz.webp","assets/sword-epic-10-impact-DpTxcLv2.webp","assets/sword-epic-10-slash-CjcVKF5L.webp","assets/sword-legendary-01-CIlJEuh7.webp","assets/sword-legendary-01-impact-CdyFhGQM.webp","assets/sword-legendary-01-slash-BiIcC6zM.webp","assets/sword-legendary-02-Colrvc3s.webp","assets/sword-legendary-02-impact-DrKf2pZr.webp","assets/sword-legendary-02-slash-D7VLfinn.webp","assets/sword-legendary-03-CXrwb-0B.webp","assets/sword-legendary-03-impact-CGFikRko.webp","assets/sword-legendary-03-slash-lgFWoyZ4.webp","assets/sword-legendary-04-DAFWPO39.webp","assets/sword-legendary-04-impact-o4_U9KAZ.webp","assets/sword-legendary-04-slash-D5dbgicC.webp","assets/sword-legendary-05-BozK8Cj5.webp","assets/sword-legendary-05-impact-DDFgP2OX.webp","assets/sword-legendary-05-slash-RijYVf_8.webp","assets/sword-mythic-01-impact-CwjAEjVI.webp","assets/sword-mythic-01-slash-vNmLHopJ.webp","assets/sword-mythic-01-xxgbEnTB.webp","assets/sword-mythic-02-D245RfWC.webp","assets/sword-mythic-02-impact-DH6yRNdu.webp","assets/sword-mythic-02-slash-BcUs89Co.webp","assets/sword-mythic-03-2P7PfLRM.webp","assets/sword-mythic-03-impact-CftfdT_4.webp","assets/sword-mythic-03-slash-DMoH5PLM.webp","assets/sword-mythic-04-Dses38X6.webp","assets/sword-mythic-04-impact-sNA1NY7V.webp","assets/sword-mythic-04-slash-DbxJRsPT.webp","assets/sword-mythic-05-CHYkgrbR.webp","assets/sword-mythic-05-impact-BtU4T-nl.webp","assets/sword-mythic-05-slash-k__A5jxQ.webp","assets/sword-rare-01-es4DfPD-.webp","assets/sword-rare-02-BobDIKmK.webp","assets/sword-rare-03-BtXED5cV.webp","assets/sword-rare-04-aotswHwc.webp","assets/sword-rare-05-BMf7nPOy.webp","assets/sword-rare-06-B-11OJ5Y.webp","assets/sword-rare-07-DLFGklmK.webp","assets/sword-rare-08-CAKoasfi.webp","assets/sword-rare-09-xI92bCd8.webp","assets/sword-rare-10-CPvupXdE.webp","assets/sword-rare-11-Cx-TlyGz.webp","assets/sword-rare-12-CDpjjzyf.webp","assets/sword-rare-13-D_r13zxC.webp","assets/sword-rare-14-on3wsymR.webp","assets/sword-rare-15-DHsaenbT.webp","assets/sword-super-01-BHPAPNOG.webp","assets/sword-super-01-impact-D9FlJETj.webp","assets/sword-super-01-slash-CKf36iRu.webp","assets/sword-super-02-D4ssKEQy.webp","assets/sword-super-02-impact-BdEJibf6.webp","assets/sword-super-02-slash-D9r4R-cu.webp","assets/sword-super-03-B85ZuZHv.webp","assets/sword-super-03-impact-0RcflMHS.webp","assets/sword-super-03-slash-Bz9suYms.webp","assets/sword-super-04-C4Nxpf_u.webp","assets/sword-super-04-impact-Bcm1UTYl.webp","assets/sword-super-04-slash-BzNioSfD.webp","assets/sword-super-05-fOsHxoF1.webp","assets/sword-super-05-impact-JOFddirI.webp","assets/sword-super-05-slash-Cwd0qAun.webp","assets/sword-super-06-BS3KztLT.webp","assets/sword-super-06-impact-9v9_cR1C.webp","assets/sword-super-06-slash-Dbj9YBte.webp","assets/sword-super-07-BXdeqIyv.webp","assets/sword-super-07-impact-Je8JgcPM.webp","assets/sword-super-07-slash-ZN5xrK2S.webp","assets/sword-super-08-Dn4Dtpiv.webp","assets/sword-super-08-impact-BO5Mbx3_.webp","assets/sword-super-08-slash-BXdKgbjL.webp","assets/sword-super-09-DLJjZ7VO.webp","assets/sword-super-09-impact-Dz_tFxyW.webp","assets/sword-super-09-slash-H2CL7pS8.webp","assets/sword-super-10-Brfo7EtX.webp","assets/sword-super-10-impact-CRRqphXU.webp","assets/sword-super-10-slash-z1uwo7ON.webp","assets/ui-back-DpS0GOjU.mp3","assets/ui-click-57LV3__3.mp3","assets/ui-page-B5EOUA_f.mp3","assets/ui-scroll-CzLxFsGW.mp3"].map((path) => new URL(path, scope).href));
const fresh = (url) => new Request(url, { cache: 'reload', redirect: 'error' });

async function previousAppCaches() {
  return (await caches.keys()).filter((name) => name.startsWith(appCachePrefix) && name !== appCacheName);
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const shell = await fetch(fresh(scope));
    const html = shell.ok ? await shell.clone().text() : '';
    if (!html.includes('<main id="app"') || !html.includes(new URL("assets/index-DjJYERei.js", scope).pathname)) {
      throw new Error('The training page could not be saved for offline use.');
    }
    const appCache = await caches.open(appCacheName);
    await appCache.addAll([...appFiles].map(fresh));
    await appCache.put(scope, shell);

    // Media cache is keyed by its own content hash so code-only deploys skip re-downloading 12+ MB.
    const mediaCache = await caches.open(mediaCacheName);
    const present = new Set((await mediaCache.keys()).map(request => request.url));
    const missingMedia = [...mediaFiles].filter(url => !present.has(url));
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
