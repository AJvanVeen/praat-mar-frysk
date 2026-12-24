const VERSION = 'v3';
const FILES = ['./','app.js','data.js','rubik.woff2','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const AUDIO = ["acht", "asjebleaft", "beppe", "broer", "buter-brea-en-griene-tsiis", "dat-is-moai", "dat-is-myn-broer", "de-apel", "de-auto", "de-boat", "de-bole", "de-bus", "de-buter", "de-fisk", "de-fyts", "de-kofje", "de-molke", "de-rein", "de-sinne-skynt", "de-sinne", "de-snie", "de-strjitte", "de-tee", "de-trein", "de-tsiis", "de-wyn", "dit-is-myn-mem", "do", "doch-de-groetnis-thus", "en-mei-dy", "fiif", "fjouwer", "freed", "fryslan", "giesto-mei", "gjin-probleem", "goed-tankjewol", "goeie", "goejun", "goemiddei", "goemoarn", "goenacht", "graach", "hasto-bern", "hasto-tiid", "heit", "hjoed-is-it-freed", "hjoed", "hoe-ald-bisto", "hoe-giet-it", "hoe-hjitsto", "hoe-let-giet-de-bus", "hoe-let-is-it", "hoefolle-kostet-dat", "ien", "ik-begryp-it-net", "ik-bin-femke-en-do", "ik-bin-jelle", "ik-fyn-it-hjir-moai", "ik-gean-mei-de-trein", "ik-hald-fan-dy", "ik-hald-fan-lezen", "ik-haw-honger", "ik-haw-it-drok", "ik-haw-toarst", "ik-haw-twa-bern", "ik-hjit-femke", "ik-kom-ut-ljouwert", "ik-lear-frysk", "ik-praat-in-bytsje-frysk", "ik-wenje-yn-snits", "ik-wit-it-net", "ik-wol-graach-betelje", "ik-wol-graach-kofje", "ik-wurkje-yn-dokkum", "ik-yt-gjin-fleis", "ik", "in-bier-asjebleaft", "is-it-fier", "it-aai", "it-bern", "it-fleis", "it-giet-goed", "it-iis", "it-is-hjoed-kald", "it-is-lekker", "it-is-moai-waar", "it-is-tichteby", "it-is-trije-oere", "it-kostet-seis-euro", "it-reint", "it-spyt-my", "it-stasjon", "it-waait-hurd", "it-waar", "it-wetter", "it-wie-gesellich", "ja", "juster", "kald", "kinne-jo-my-helpe", "kinsto-dat-nochris-sizze", "kinsto-my-helpe", "lekker-ite", "lofts", "mei-ik-de-rekken", "mei-molke-asjebleaft", "mem", "moandei", "moarn-wurdt-it-waarm", "moarn", "myn-beppe-wennet-yn-sleat", "myn-bern-is-fiif-jier", "myn-heit-hjit-piter", "nee", "njoggen", "noflike-jun", "oant-de-oare-kear", "oant-moarn", "oant-sjen", "oant-sneon", "pake", "praat-mar-frysk", "praat-wat-stadiger-asjebleaft", "rjochts", "san", "seis", "snein", "sneon", "sunder-suker", "suster", "tankjewol", "tige-tank", "tiisdei", "tongersdei", "trije", "tsien", "tsjoch", "twa", "wa-bisto", "wa-is-dat", "wat-betsjut-dat", "wat-dochsto", "wat-in-waar", "wat-seisto", "wat-wolsto-drinke", "wer-is-it-huske", "wer-is-it-stasjon", "wer-komsto-wei", "wer-wennesto", "woansdei", "wolkom", "wolsto-kofje-of-tee", "wolsto-noch-wat-drinke"];
const CACHE = 'praat-mar-frysk-' + VERSION;
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll([...FILES, ...AUDIO.map(a => `audio/${a}.mp3`)].map(u => new Request(u, {cache: 'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('praat-mar-frysk-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(e.request.mode === 'navigate' ? './' : u.pathname, {ignoreSearch: true});
    if (!hit) return fetch(e.request);
    // Safari speelt geluid alleen af als een deelverzoek een 206-antwoord krijgt
    const r = /^bytes=(\d*)-(\d*)$/.exec(e.request.headers.get('range') || '');
    if (!r) return hit;
    const b = await hit.arrayBuffer(), n = b.byteLength;
    const from = r[1] ? +r[1] : Math.max(0, n - +r[2]), to = r[1] && r[2] ? Math.min(+r[2], n - 1) : n - 1;
    if (from > to) return new Response(null, {status: 416, headers: {'Content-Range': `bytes */${n}`}});
    return new Response(b.slice(from, to + 1), {status: 206, headers: {'Content-Type': hit.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${from}-${to}/${n}`, 'Content-Length': String(to - from + 1), 'Accept-Ranges': 'bytes'}});
  })());
});
