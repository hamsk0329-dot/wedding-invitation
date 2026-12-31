/* 청첩장 Service Worker — 98차 2단계 통합 (Phase 1 로딩 최적화 · Phase 2-C CNN 온디맨드 캐시)
 *
 * 98차 2단계: 셀카 업로드 때만 받는 cnn/* 6파일(ort.wasm.min.js · ort-wasm-simd-threaded.{mjs,wasm} ·
 *   w600k_mbf_int8.onnx · head_98c.json · NOTICE.md)도 같은 출처 GET 이므로 아래 cache-first 로 자동 캐시된다.
 *   첫 화면에서는 cnn/* 를 요청하지 않는다(index.html 이 지연 로드).
 *
 * 목적
 *  - GitHub Pages 는 모든 파일에 Cache-Control: max-age=600(10분)만 주므로, 10분이 지난 재방문마다
 *    파츠·펫·배경을 다시 받는다. Service Worker + Cache API 로 같은 출처 정적 자산을 영구 보관한다.
 *  - Supabase(방명록·스토리 DB/Storage)·YouTube·통계 등 '동적 데이터/외부 API' 는 절대 가로채지도
 *    캐시하지도 않는다 → 방명록·DB 최신성 100% 보장.
 *  - index.html(내비게이션)은 stale-while-revalidate: 캐시본을 즉시 보여 주고, 뒤에서 조건부
 *    재검증(ETag/Last-Modified → 변경 없으면 304)해 바뀐 경우에만 캐시를 갱신한다.
 *    → 다음 방문부터 새 index.html 이 보이고, 새 index.html 의 SD_PNG_VER(?v=...)이 올라가면
 *      파츠·펫·매니페스트 URL 이 새 키가 되어 자동으로 새 파일을 받는다.
 *  - 같은 URL 이 동시에 두 번 요청되면(in-flight coalescing) 네트워크는 1회만 탄다.
 *    → MediaPipe FaceLandmarker/ImageSegmenter 가 같은 wasm 을 동시에 요청해도 1회.
 *  - 버전 관리: 아래 SW_BUILD / CACHE_NAME 을 올리면 activate 에서 옛 캐시(wedding-inv-*)를 지운다.
 *    (릴리스 규칙: sw.js 를 바꿀 때마다 CACHE_NAME 의 rNNsN-날짜를 올린다 → 이번: wedding-inv-r114-20261231 · 114차 v2 얼굴형 3계열 PNG 6장 · manifest v116)
 */
'use strict';

const SW_BUILD = "114-20261231";
const CACHE_PREFIX = "wedding-inv-";
const CACHE_NAME = CACHE_PREFIX + "r" + SW_BUILD;

/* 버전이 고정되어 내용이 절대 바뀌지 않는 CDN 자산만 캐시한다 (패키지/모델 버전 핀). */
const CDN_CACHE_RULES = [
  { host: "cdn.jsdelivr.net", path: /^\/npm\/@mediapipe\/tasks-vision@0\.10\.14\// },
  { host: "cdn.jsdelivr.net", path: /^\/npm\/galmuri@2\.40\.3\// },
  { host: "storage.googleapis.com", path: /^\/mediapipe-models\// }
];

function sdIndexKey() {
  return new URL("index.html", self.registration.scope).href;
}
function sdIsIndexUrl(url) {
  return url.origin === self.location.origin &&
    (url.pathname === new URL(self.registration.scope).pathname || url.pathname === new URL("index.html", self.registration.scope).pathname);
}
function sdIsSameOrigin(url) {
  return url.origin === self.location.origin;
}
function sdIsCacheableCdn(url) {
  for (let i = 0; i < CDN_CACHE_RULES.length; i++) {
    const r = CDN_CACHE_RULES[i];
    if (r.host === url.hostname && r.path.test(url.pathname)) return true;
  }
  return false;
}

self.addEventListener("install", (event) => {
  // 새 버전 SW 는 대기하지 않고 바로 활성화한다 (activate 에서 clients.claim).
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map(k => (k.indexOf(CACHE_PREFIX) === 0 && k !== CACHE_NAME) ? caches.delete(k) : null));
    } catch (_) {}
    try { await self.clients.claim(); } catch (_) {}
  })());
});

/* ---------- 동시 요청 병합(in-flight coalescing) ---------- */
const sdInflight = new Map();
function sdFetchShared(key, getRequest) {
  let job = sdInflight.get(key);
  if (job) return job;
  job = (async () => {
    let res = null;
    try { res = await fetch(getRequest()); } catch (_) { res = null; }
    if (res && res.ok) {
      try {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(key, res.clone());
      } catch (_) {}
    }
    return res;
  })();
  sdInflight.set(key, job);
  job.then(() => {}, () => {}).then(() => {
    if (sdInflight.get(key) === job) sdInflight.delete(key);
  });
  return job;
}

/* ---------- 같은 출처 정적 자산 · 고정 CDN 자산: cache-first ---------- */
async function sdCacheFirst(req, url) {
  const key = url.href;                 // 버전 쿼리(?v=...) 포함 — 버전이 바뀌면 새 키로 받는다
  try {
    const cache = await caches.open(CACHE_NAME);
    const hit = await cache.match(key);
    if (hit) return hit;
  } catch (_) {}
  const res = await sdFetchShared(key, () => req);
  if (res) return res.clone();
  try {
    const cache = await caches.open(CACHE_NAME);
    const again = await cache.match(key);
    if (again) return again;
  } catch (_) {}
  return new Response("", { status: 504, statusText: "Gateway Timeout" });
}

/* ---------- 내비게이션(index.html): stale-while-revalidate ---------- */
async function sdNavResponse(req) {
  const key = sdIndexKey();
  try {
    const cache = await caches.open(CACHE_NAME);
    const hit = await cache.match(key);
    if (hit) return hit;
  } catch (_) {}
  const res = await fetch(req);
  if (res && res.ok) {
    try {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(key, res.clone());
    } catch (_) {}
  }
  return res;
}

async function sdNavRevalidate(req) {
  try {
    const cache = await caches.open(CACHE_NAME);
    const key = sdIndexKey();
    const hit = await cache.match(key);
    if (!hit) return;                   // 캐시에 없으면 sdNavResponse 가 직접 받아 저장한다
    // 조건부 재검증 — 서버가 변경 없음(304)이면 본문 전송 0, 바뀌었으면 새 본문을 받아 비교·갱신
    const res = await fetch(req.url, { cache: "no-cache" });
    if (!res || res.status !== 200) return;
    const oldText = await hit.clone().text();
    const newText = await res.clone().text();
    if (newText !== oldText) await cache.put(key, res.clone());
  } catch (_) {}
}

/* ---------- fetch ---------- */
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;     // POST·PUT·PATCH·DELETE(Supabase 쓰기 등)는 가로채지 않는다
  let url;
  try { url = new URL(req.url); } catch (_) { return; }
  if (req.cache === "only-if-cached") return;    // 페이지의 캐시 워밍용 조회(브라우저 HTTP 캐시 전용)는 건드리지 않는다
  const same = sdIsSameOrigin(url);
  if (!same && !sdIsCacheableCdn(url)) return;   // Supabase · YouTube · 통계 · 폰트 등 외부 API → 항상 네트워크 직행
  if (same && req.mode === "navigate") {
    event.respondWith(sdNavResponse(req));
    event.waitUntil(sdNavRevalidate(req));
    return;
  }
  // index.html 에 대한 비내비게이션 GET(페이지의 캐시 워밍용 fetch)은 가로채지 않는다 —
  // 브라우저 HTTP 캐시에서 바로 읽어 중복 다운로드를 막는다.
  if (same && req.mode !== "navigate" && sdIsIndexUrl(url)) return;
  event.respondWith(sdCacheFirst(req, url));
});

/* ---------- 첫 방문 캐시 워밍: 페이지가 실제로 받은 같은 출처 자원을 캐시에 올려 둔다 ---------- */
self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type !== "sd-warm" || !Array.isArray(data.urls)) return;
  const port = event.ports && event.ports[0];
  event.waitUntil((async () => {
    let added = 0, skipped = 0, failed = 0;
    const cache = await caches.open(CACHE_NAME);
    const urls = [];
    for (let i = 0; i < data.urls.length; i++) {
      try {
        const u = new URL(data.urls[i], self.registration.scope);
        if (u.origin !== self.location.origin) continue;
        if (urls.indexOf(u.href) < 0) urls.push(u.href);
      } catch (_) {}
    }
    const one = async (key) => {
      try {
        if (await cache.match(key)) { skipped++; return; }
        if (key === sdIndexKey()) return;     // index.html 은 페이지가 넘겨준 사본으로 따로 저장한다
        // 방금 페이지가 받아 간 자원이므로 HTTP 캐시에 있으면 그대로(네트워크 0) 쓰도록 force-cache
        const res = await fetch(key, { cache: "force-cache" });
        if (res && res.ok) { await cache.put(key, res.clone()); added++; }
        else failed++;
      } catch (_) { failed++; }
    };
    for (let i = 0; i < urls.length; i += 6) {
      await Promise.all(urls.slice(i, i + 6).map(one));
    }
    // index.html: 페이지가 방금 받은 HTML 원문을 그대로 넘겨주면 그것을 내비게이션 캐시 키로 저장
    try {
      const idxKey = sdIndexKey();
      if (data.index && typeof data.index.text === "string" && data.index.text.length > 1000) {
        if (await cache.match(idxKey)) { skipped++; }
        else {
          await cache.put(idxKey, new Response(data.index.text, {
            status: 200,
            headers: { "Content-Type": "text/html; charset=utf-8" }
          }));
          added++;
        }
      }
    } catch (_) { failed++; }
    if (port) port.postMessage({ type: "sd-warm-done", added, skipped, failed, total: urls.length, cache: CACHE_NAME });
  })());
});
