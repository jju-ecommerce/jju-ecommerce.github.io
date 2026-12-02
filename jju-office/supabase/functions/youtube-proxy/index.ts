/**
 * youtube-proxy — 「쭈대표 AI 오피스」 v57 유튜브 탭용 Supabase Edge Function
 * ---------------------------------------------------------------------------
 * YouTube Data API v3 를 서버(Edge Function)에서만 호출해 API 키를 브라우저에 노출하지 않습니다.
 * 반환 JSON 은 v56 `__YT_SNAPSHOT__` 스냅샷과 같은 키 이름·같은 의미로 맞춰 두었습니다.
 *  → 프론트의 `ytNormalize()` 에 그대로 넣어도 렌더링이 깨지지 않습니다.
 *
 * 엔드포인트
 *   GET/POST {SUPABASE_URL}/functions/v1/youtube-proxy?mode=channel&handle=@JJU_E-Commerce&maxResults=12&full=1
 *   GET/POST ..../youtube-proxy?mode=search&q=쿠팡%20소싱&maxResults=10
 *   GET      ..../youtube-proxy?mode=health        (쿼터 소모 0 — 연동 상태 배지용)
 *
 * API 키 결정 순서
 *   1) Edge Function 시크릿  YOUTUBE_API_KEY   ← 권장 (브라우저에 키가 내려가지 않음)
 *   2) 요청 헤더  x-yt-api-key                 ← 쭈1 측 'API 키 입력/저장' UI 대응용 (선택)
 *   3) 쿼리      key=...                       ← curl 디버깅용, 로그에 남으므로 비권장
 *   키가 하나도 없으면 HTTP 200 + {ok:false, fallback:true, reason:"missing_api_key"} 를 돌려주고,
 *   프론트는 즉시 기존 `__YT_SNAPSHOT__` 폴백으로 전환합니다. (예외를 던지지 않습니다.)
 *
 * 할당량(2026-12 기준 Google 공식 문서)
 *   · channels.list / playlistItems.list / videos.list = 호출 1회당 1유닛 (합산 일 10,000유닛)
 *   · search.list = 별도 버킷, 하루 100회 (호출당 1회 차감)
 *   채널 1곳(업로드 50편 이하) 1회 갱신 = channels 1 + playlistItems 1 + videos 1 = 3유닛
 *
 * 배포: supabase functions deploy youtube-proxy --no-verify-jwt
 *       supabase secrets set YOUTUBE_API_KEY=...
 */

declare const Deno: {
  env: { get(name: string): string | undefined };
  serve?: (handler: (req: Request) => Promise<Response> | Response) => unknown;
};

const VERSION = "v57.1.0";
const DEFAULT_HANDLE = "@JJU_E-Commerce";
const API_BASE = "https://www.googleapis.com/youtube/v3";
/** 쇼츠 판별 기준(초). 2024-10 이후 쇼츠 최대 길이가 3분이라 180초로 둡니다. */
const SHORTS_MAX_SEC = 180;
const GOOGLE_TIMEOUT_MS = 9000;

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-yt-api-key",
  "Access-Control-Max-Age": "86400",
  "Vary": "Origin",
};

/* ------------------------------------------------------------------ types */

export interface VideoItem {
  id: string;
  title: string;
  views: number | null;
  views_text: string;
  published_text: string;
  published_at_iso: string;
  type: "video" | "shorts";
  url: string;
  thumbnail: string;
  duration_sec: number | null;
  duration_text: string;
  like_count: number | null;
  comment_count: number | null;
}

export interface ChannelPayload {
  ok: true;
  mode: "channel";
  source: "youtube_api_v3";
  version: string;
  fetched_at: string;
  updated_at: string;
  quota_used: number;
  quota: { units: number; search_calls: number; note: string };
  channel: string;
  channel_id: string;
  channel_name: string;
  channel_url: string;
  subscribers: number | null;
  prev_subscribers?: number | null;
  video_count: number | null;
  long_count: number | null;
  shorts_count: number | null;
  sampled_total_views: number | null;
  avg_long_views: number | null;
  top_video: VideoItem | null;
  low_video: VideoItem | null;
  recent_videos: VideoItem[];
  recent_shorts: VideoItem[];
  meta: Record<string, unknown>;
}

interface YtError {
  reason: string;
  message: string;
  status: number;
}

/* ------------------------------------------------------------- small utils */

function jsonResponse(body: unknown, status = 200, extra: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...CORS_HEADERS,
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extra,
    },
  });
}

/** 키 미설정·할당량 초과·네트워크 오류 — 프론트가 곧바로 스냅샷으로 폴백할 수 있는 신호 */
function fallbackResponse(
  reason: string,
  message: string,
  mode: string,
  detail: Record<string, unknown> = {},
  status = 200,
): Response {
  return jsonResponse(
    {
      ok: false,
      fallback: true,
      reason,
      message,
      mode,
      source: "none",
      version: VERSION,
      fetched_at: new Date().toISOString(),
      ...detail,
    },
    status,
  );
}

function readEnv(name: string): string {
  try {
    if (typeof Deno !== "undefined" && Deno && Deno.env && typeof Deno.env.get === "function") {
      return String(Deno.env.get(name) || "").trim();
    }
  } catch (_e) {
    /* 권한 없음 등 — 미설정으로 취급 */
  }
  return "";
}

function toInt(value: unknown, fallback: number, min: number, max: number): number {
  const n = Number(value);
  if (!isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.floor(n)));
}

function parseBool(value: unknown, fallback = false): boolean {
  if (value === null || value === undefined || value === "") return fallback;
  const s = String(value).toLowerCase();
  if (s === "1" || s === "true" || s === "yes" || s === "on") return true;
  if (s === "0" || s === "false" || s === "no" || s === "off") return false;
  return fallback;
}

/** '155' · null → number|null (조회수·구독자 등 API 문자열 숫자) */
function toNum(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(String(value).replace(/,/g, ""));
  return isFinite(n) ? Math.round(n) : null;
}

/** 2800 → '2.8천', 15410 → '1.5만', 154 → '154' */
function koCount(n: number | null): string {
  if (n === null || !isFinite(n)) return "—";
  const abs = Math.abs(n);
  const cut = (v: number) => {
    const s = v >= 100 ? String(Math.round(v)) : String(Math.round(v * 10) / 10);
    return s.replace(/\.0$/, "");
  };
  if (abs >= 100000000) return cut(n / 100000000) + "억";
  if (abs >= 10000) return cut(n / 10000) + "만";
  if (abs >= 1000) return cut(n / 1000) + "천";
  return String(Math.round(n));
}

/** ISO8601 재생시간 'PT1H2M3S' → 초 */
function parseIsoDuration(iso: unknown): number | null {
  const s = String(iso || "");
  const m = s.match(/^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?$/);
  if (!m) return null;
  const d = Number(m[1] || 0);
  const h = Number(m[2] || 0);
  const mi = Number(m[3] || 0);
  const se = Number(m[4] || 0);
  const total = d * 86400 + h * 3600 + mi * 60 + se;
  return isFinite(total) ? Math.round(total) : null;
}

/** 초 → '12:34' / '1:02:03' / '0:45' */
function durationText(sec: number | null): string {
  if (sec === null || !isFinite(sec)) return "";
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const pad = (v: number) => (v < 10 ? "0" + v : String(v));
  return h > 0 ? h + ":" + pad(m) + ":" + pad(s) : m + ":" + pad(s);
}

/** ISO 시각 → '9일 전' (v56 스냅샷의 published_text 와 같은 표기) */
function koAgo(iso: string, nowMs = Date.now()): string {
  const t = Date.parse(iso);
  if (!isFinite(t)) return "";
  const diff = Math.max(0, nowMs - t);
  const min = Math.floor(diff / 60000);
  if (min < 1) return "방금 전";
  if (min < 60) return min + "분 전";
  const hour = Math.floor(min / 60);
  if (hour < 24) return hour + "시간 전";
  const day = Math.floor(hour / 24);
  if (day < 7) return day + "일 전";
  if (day < 30) return Math.floor(day / 7) + "주 전";
  if (day < 365) return Math.floor(day / 30) + "개월 전";
  return Math.floor(day / 365) + "년 전";
}

function videoUrl(id: string, isShorts: boolean): string {
  return isShorts
    ? "https://www.youtube.com/shorts/" + id
    : "https://www.youtube.com/watch?v=" + id;
}

/* -------------------------------------------------------- YouTube 호출부 */

interface ApiCallResult<T> {
  ok: boolean;
  data?: T;
  error?: YtError;
  unit: number;
  url?: string;
}

async function ytGet<T>(
  path: string,
  params: Record<string, string | number | undefined>,
  apiKey: string,
): Promise<ApiCallResult<T>> {
  const search = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .map((k) => k + "=" + encodeURIComponent(String(params[k])))
    .join("&");
  const url = API_BASE + "/" + path + "?" + search;
  const unit = 1;

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), GOOGLE_TIMEOUT_MS);
  try {
    const res = await fetch(url + "&key=" + encodeURIComponent(apiKey), {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: ctrl.signal,
    });
    const text = await res.text();
    let parsed: any = null;
    try {
      parsed = text ? JSON.parse(text) : null;
    } catch (_e) {
      parsed = null;
    }
    if (!res.ok) {
      const err = (parsed && parsed.error) || {};
      const first = (err.errors && err.errors[0]) || {};
      const reason = String(first.reason || err.status || "http_" + res.status);
      return {
        ok: false,
        unit,
        url,
        error: {
          reason,
          message: String(err.message || "YouTube API HTTP " + res.status),
          status: res.status,
        },
      };
    }
    return { ok: true, data: parsed as T, unit, url };
  } catch (e) {
    const aborted = String((e && (e as Error).name) || "").indexOf("Abort") !== -1;
    return {
      ok: false,
      unit,
      url,
      error: {
        reason: aborted ? "timeout" : "network",
        message: aborted ? "YouTube API 응답 시간 초과" : "YouTube API 에 닿지 않습니다",
        status: 0,
      },
    };
  } finally {
    clearTimeout(timer);
  }
}

/* ------------------------------------------------------------- 채널 모드 */

function itemToVideo(item: any, nowMs: number): VideoItem | null {
  if (!item || typeof item !== "object") return null;
  const id = String(item.id || "");
  if (!id) return null;
  const sn = item.snippet || {};
  const st = item.statistics || {};
  const cd = item.contentDetails || {};
  const sec = parseIsoDuration(cd.duration);
  const title = String(sn.title || "");
  const isShorts = (sec !== null && sec > 0 && sec <= SHORTS_MAX_SEC) ||
    /#shorts?\b/i.test(title);
  const views = toNum(st.viewCount);
  const published = String(sn.publishedAt || "");
  const thumbs = sn.thumbnails || {};
  const thumb = String(
    (thumbs.medium && thumbs.medium.url) ||
    (thumbs.high && thumbs.high.url) ||
    (thumbs.default && thumbs.default.url) ||
    "",
  );
  return {
    id,
    title,
    views,
    views_text: views === null ? "" : isShorts ? "조회수 " + koCount(views) + "회" : String(views),
    published_text: published ? koAgo(published, nowMs) : "",
    published_at_iso: published,
    type: isShorts ? "shorts" : "video",
    url: videoUrl(id, isShorts),
    thumbnail: thumb,
    duration_sec: sec,
    duration_text: durationText(sec),
    like_count: toNum(st.likeCount),
    comment_count: toNum(st.commentCount),
  };
}

async function fetchChannelPayload(
  params: URLSearchParams,
  apiKey: string,
): Promise<{ body: unknown; status: number }> {
  const nowMs = Date.now();
  const startedIso = new Date(nowMs).toISOString();
  const handle = String(params.get("handle") || DEFAULT_HANDLE).trim() || DEFAULT_HANDLE;
  const channelId = String(params.get("channelId") || "").trim();
  const maxResults = toInt(params.get("maxResults"), 12, 1, 50);
  const full = parseBool(params.get("full"), false);   /* full=1 이면 업로드 전량을 분류해 롱폼/쇼츠 개수까지 확정 */
  const maxPages = toInt(params.get("pages"), 3, 1, 10);

  let units = 0;
  let listCalls = 0;
  let videoCalls = 0;
  const errors: { step: string; reason: string; message: string }[] = [];

  /* ① channels.list — forHandle 또는 id */
  const filter: Record<string, string | number | undefined> = channelId
    ? { id: channelId }
    : { forHandle: handle.charAt(0) === "@" ? handle : "@" + handle };
  const chRes = await ytGet<any>("channels", {
    part: "snippet,statistics,contentDetails",
    ...filter,
  }, apiKey);
  units += chRes.unit;
  if (!chRes.ok || !chRes.data) {
    const err = chRes.error || { reason: "upstream_error", message: "channels.list 실패", status: 0 };
    if (err.reason === "quotaExceeded") {
      return {
        status: 200,
        body: {
          ok: false, fallback: true, reason: "quota_exceeded", mode: "channel",
          message: "YouTube API 일일 할당량을 모두 사용했습니다. 스냅샷으로 폴백합니다.",
          quota_used: units, source: "none", version: VERSION, fetched_at: startedIso,
        },
      };
    }
    return {
      status: 200,
      body: {
        ok: false, fallback: true, mode: "channel",
        reason: err.reason === "network" || err.reason === "timeout" ? "network_error" : "upstream_error",
        message: err.message, quota_used: units, source: "none", version: VERSION, fetched_at: startedIso,
      },
    };
  }

  const ch = (chRes.data.items || [])[0];
  if (!ch) {
    return {
      status: 200,
      body: {
        ok: false, fallback: true, reason: "channel_not_found", mode: "channel",
        message: "채널을 찾지 못했습니다: " + handle + " (핸들·채널ID 확인 필요)",
        quota_used: units, source: "none", version: VERSION, fetched_at: startedIso,
      },
    };
  }

  const chName = String((ch.snippet && ch.snippet.title) || "");
  const chHandle = String((ch.snippet && (ch.snippet.customUrl || "")) || (handle.charAt(0) === "@" ? handle : "@" + handle));
  const uploads = String(
    (ch.contentDetails && ch.contentDetails.relatedPlaylists &&
      ch.contentDetails.relatedPlaylists.uploads) || "",
  );
  const stats = ch.statistics || {};
  const hiddenSubs = String(stats.hiddenSubscriberCount || "") === "true";
  const subscribers = hiddenSubs ? null : toNum(stats.subscriberCount);
  const videoCount = toNum(stats.videoCount);
  const totalUploads = toNum(stats.videoCount);

  /* ② playlistItems.list — 업로드 최신순 */
  let uploadIds: string[] = [];
  let pageToken = "";
  let uploadTotal: number | null = null;
  if (uploads) {
    const wantAll = full && (totalUploads === null || totalUploads <= 50 * maxPages);
    let page = 0;
    do {
      const plRes = await ytGet<any>("playlistItems", {
        part: "snippet,contentDetails",
        playlistId: uploads,
        maxResults: wantAll ? 50 : Math.max(maxResults, 1),
        pageToken: pageToken || undefined,
      }, apiKey);
      units += plRes.unit;
      listCalls += 1;
      if (!plRes.ok || !plRes.data) {
        const err = plRes.error || { reason: "upstream_error", message: "playlistItems.list 실패" };
        errors.push({ step: "playlistItems", reason: err.reason, message: err.message });
        break;
      }
      const items = plRes.data.items || [];
      for (const it of items) {
        const vid = String(
          (it && it.contentDetails && it.contentDetails.videoId) ||
          (it && it.snippet && it.snippet.resourceId && it.snippet.resourceId.videoId) || "",
        );
        if (vid && uploadIds.indexOf(vid) === -1) uploadIds.push(vid);
      }
      if (uploadTotal === null && plRes.data.pageInfo && plRes.data.pageInfo.totalResults !== undefined) {
        uploadTotal = Number(plRes.data.pageInfo.totalResults);
      }
      pageToken = String(plRes.data.nextPageToken || "");
      page += 1;
      if (!wantAll) break;
    } while (pageToken && page < maxPages);

    if (pageToken && uploadTotal !== null && uploadIds.length < uploadTotal) {
      /* 다음 페이지가 남아 있음 — 롱폼/쇼츠 개수는 '확정'하지 않습니다 */
      errors.push({ step: "playlistItems", reason: "truncated", message: "업로드 목록 일부만 조회됨" });
    }
  }

  /* ③ videos.list — 조회수·길이·좋아요 보강(50개씩) */
  const videos: any[] = [];
  for (let i = 0; i < uploadIds.length; i += 50) {
    const chunk = uploadIds.slice(i, i + 50);
    const vRes = await ytGet<any>("videos", {
      part: "snippet,statistics,contentDetails",
      id: chunk.join(","),
      maxResults: 50,
    }, apiKey);
    units += vRes.unit;
    videoCalls += 1;
    if (!vRes.ok || !vRes.data) {
      const err = vRes.error || { reason: "upstream_error", message: "videos.list 실패" };
      errors.push({ step: "videos", reason: err.reason, message: err.message });
      break;
    }
    for (const v of vRes.data.items || []) videos.push(v);
  }

  /* ④ 스냅샷 호환 객체로 정리 */
  const all: VideoItem[] = [];
  for (const v of videos) {
    const item = itemToVideo(v, nowMs);
    if (item && !all.some((x) => x.id === item.id)) all.push(item);
  }
  all.sort((a, b) => {
    const ta = Date.parse(a.published_at_iso) || 0;
    const tb = Date.parse(b.published_at_iso) || 0;
    return tb - ta;
  });

  const shortsAll = all.filter((v) => v.type === "shorts");
  const longsAll = all.filter((v) => v.type === "video");
  const recentVideos = longsAll.slice(0, maxResults);
  const recentShorts = shortsAll.slice(0, maxResults);

  /* 최고·최저 편 — 조회수를 확보한 영상 중에서(스냅샷과 같은 의미) */
  const withViews = all.filter((v) => v.views !== null);
  const topVideo = withViews.slice().sort((a, b) => (b.views as number) - (a.views as number))[0] || null;
  const lowVideo = withViews.slice().sort((a, b) => (a.views as number) - (b.views as number))[0] || null;

  const sumViews = withViews.reduce((acc, v) => acc + (v.views as number), 0);
  const sampledTotal = withViews.length ? sumViews : null;
  const longViews = longsAll.filter((v) => v.views !== null).map((v) => v.views as number);
  const avgLong = longViews.length
    ? Math.round((longViews.reduce((a, b) => a + b, 0) / longViews.length) * 10) / 10
    : null;

  /* 개수 확정 여부 — 업로드 전량을 실제로 받아 분류했을 때만 숫자를 넣습니다 */
  const complete = uploadTotal !== null
    ? all.length >= uploadTotal
    : all.length > 0 && all.length === uploadIds.length && uploadIds.length > 0 &&
      (videoCount === null || uploadIds.length >= videoCount);
  const countsKnown = full && complete;
  const longCount = countsKnown ? longsAll.length : null;
  const shortsCount = countsKnown ? shortsAll.length : null;

  const body: ChannelPayload = {
    ok: true,
    mode: "channel",
    source: "youtube_api_v3",
    version: VERSION,
    fetched_at: startedIso,
    updated_at: startedIso,
    quota_used: units,
    quota: {
      units,
      search_calls: 0,
      note: "channels 1 + playlistItems " + listCalls + " + videos " + videoCalls + " = " + units +
        "유닛 (일 10,000유닛 무료)",
    },
    channel: chHandle,
    channel_id: String(ch.id || ""),
    channel_name: chName,
    channel_url: "https://www.youtube.com/" + (chHandle.charAt(0) === "@" ? chHandle : "@" + chHandle),
    subscribers,
    video_count: videoCount,
    long_count: longCount,
    shorts_count: shortsCount,
    sampled_total_views: sampledTotal,
    avg_long_views: avgLong,
    top_video: topVideo,
    low_video: lowVideo && (!topVideo || lowVideo.id !== topVideo.id) ? lowVideo : null,
    recent_videos: recentVideos,
    recent_shorts: recentShorts,
    meta: {
      handle,
      channel_id: String(ch.id || ""),
      uploads_playlist_id: uploads,
      max_results: maxResults,
      full: full,
      uploads_total: uploadTotal,
      fetched_items: all.length,
      counts_exact: countsKnown,
      quota_used: units,
      shorts_max_sec: SHORTS_MAX_SEC,
      api_errors: errors,
    },
  };
  return { status: 200, body };
}

/* ------------------------------------------------------------- 검색 모드 */

async function fetchSearchPayload(
  params: URLSearchParams,
  apiKey: string,
): Promise<{ body: unknown; status: number }> {
  const nowMs = Date.now();
  const startedIso = new Date(nowMs).toISOString();
  const q = String(params.get("q") || params.get("query") || "").trim();
  if (!q) {
    return {
      status: 400,
      body: {
        ok: false, fallback: false, reason: "missing_query", mode: "search",
        message: "검색어(q)가 필요합니다.", source: "none", version: VERSION, fetched_at: startedIso,
      },
    };
  }
  const maxResults = toInt(params.get("maxResults"), 10, 1, 25);
  const regionCode = String(params.get("regionCode") || "KR");
  const relevanceLanguage = String(params.get("relevanceLanguage") || "ko");
  const order = String(params.get("order") || "relevance");

  let units = 0;   /* search.list 는 별도 버킷이라 유닛 계산에서 제외합니다 */
  const searchRes = await ytGet<any>("search", {
    part: "snippet",
    type: "video",
    q,
    maxResults,
    regionCode,
    relevanceLanguage,
    order,
    safeSearch: "none",
  }, apiKey);

  if (!searchRes.ok || !searchRes.data) {
    const err = searchRes.error || { reason: "upstream_error", message: "search.list 실패", status: 0 };
    const reason = err.reason === "quotaExceeded"
      ? "search_quota_exceeded"
      : err.reason === "network" || err.reason === "timeout" ? "network_error" : "upstream_error";
    return {
      status: 200,
      body: {
        ok: false, fallback: true, reason, mode: "search", message: err.message,
        source: "none", version: VERSION, fetched_at: startedIso,
        quota_used: 0, quota: { units: 0, search_calls: 1, note: "search.list 별도 버킷(하루 100회)" },
      },
    };
  }

  const hits = (searchRes.data.items || []).filter(
    (it: any) => it && it.id && it.id.videoId,
  );
  const ids = hits.map((it: any) => String(it.id.videoId));
  const detailMap: Record<string, any> = {};
  if (ids.length) {
    const vRes = await ytGet<any>("videos", {
      part: "snippet,statistics,contentDetails",
      id: ids.join(","),
      maxResults: 50,
    }, apiKey);
    units += vRes.unit;
    if (vRes.ok && vRes.data) {
      for (const v of vRes.data.items || []) detailMap[String(v.id)] = v;
    }
  }

  const results = hits.map((hit: any) => {
    const vid = String(hit.id.videoId);
    const detail = detailMap[vid] || { id: vid, snippet: hit.snippet };
    const item = itemToVideo(detail, nowMs) as VideoItem;
    const sn = detail.snippet || hit.snippet || {};
    return {
      video_id: vid,
      title: String(sn.title || ""),
      channel_title: String(sn.channelTitle || ""),
      channel_id: String(sn.channelId || ""),
      published_at: String(sn.publishedAt || ""),
      published_text: item ? item.published_text : "",
      views: item ? item.views : null,
      views_text: item ? item.views_text : "",
      duration_sec: item ? item.duration_sec : null,
      duration_text: item ? item.duration_text : "",
      is_shorts: item ? item.type === "shorts" : false,
      thumbnail: item ? item.thumbnail : "",
      url: videoUrl(vid, item ? item.type === "shorts" : false),
      embed_url: "https://www.youtube-nocookie.com/embed/" + vid + "?autoplay=1&rel=0",
    };
  });

  return {
    status: 200,
    body: {
      ok: true,
      mode: "search",
      source: "youtube_api_v3",
      version: VERSION,
      fetched_at: startedIso,
      updated_at: startedIso,
      query: q,
      region_code: regionCode,
      relevance_language: relevanceLanguage,
      count: results.length,
      quota_used: units,
      quota: {
        units,
        search_calls: 1,
        note: "search.list 별도 버킷 1회(일 100회) + videos.list " + units + "유닛",
      },
      results,
      meta: { max_results: maxResults, order },
    },
  };
}

/* ----------------------------------------------------------- 요청 라우터 */

function pickApiKey(req: Request, url: URL): { key: string; source: string } {
  const envKey = readEnv("YOUTUBE_API_KEY");
  if (envKey) return { key: envKey, source: "env" };
  const header = String(req.headers.get("x-yt-api-key") || "").trim();
  if (header) return { key: header, source: "header" };
  const q = String(url.searchParams.get("key") || "").trim();
  if (q) return { key: q, source: "query" };
  return { key: "", source: "none" };
}

export async function handleRequest(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const mode = String(url.searchParams.get("mode") || "channel").toLowerCase();

  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }
  if (req.method !== "GET" && req.method !== "POST") {
    return jsonResponse(
      { ok: false, reason: "method_not_allowed", message: "GET 또는 POST 만 지원합니다.", version: VERSION },
      405,
    );
  }

  if (mode === "health" || mode === "check") {
    const k = pickApiKey(req, url);
    return jsonResponse({
      ok: true,
      mode: "health",
      version: VERSION,
      key_present: !!k.key,
      key_source: k.source,
      default_handle: DEFAULT_HANDLE,
      quota_policy: {
        unit_budget_per_day: 10000,
        search_calls_per_day: 100,
        channel_refresh_units: 3,
      },
      fetched_at: new Date().toISOString(),
    });
  }

  if (mode !== "channel" && mode !== "search") {
    return jsonResponse(
      {
        ok: false, reason: "bad_mode", version: VERSION,
        message: "mode 는 channel · search · health 중 하나입니다.",
      },
      400,
    );
  }

  const apiKey = pickApiKey(req, url);
  if (!apiKey.key) {
    return fallbackResponse(
      "missing_api_key",
      "YOUTUBE_API_KEY 가 설정되지 않았습니다. 시크릿을 넣거나 x-yt-api-key 헤더로 키를 보내 주세요.",
      mode,
      { quota_used: 0, hint: "supabase secrets set YOUTUBE_API_KEY=..." },
    );
  }

  try {
    const out = mode === "search"
      ? await fetchSearchPayload(url.searchParams, apiKey.key)
      : await fetchChannelPayload(url.searchParams, apiKey.key);
    return jsonResponse(out.body, out.status, { "X-Yt-Key-Source": apiKey.source });
  } catch (e) {
    return fallbackResponse(
      "server_error",
      "youtube-proxy 내부 오류: " + String((e && (e as Error).message) || e),
      mode,
      { quota_used: 0 },
      200,
    );
  }
}

/* Deno 런타임에서만 serve 를 겁니다(테스트에서 node 로 import 해도 안전).
   YT_PROXY_SKIP_SERVE=1 은 자체 스모크 테스트용 스위치이며, 배포 환경에는 설정하지 않습니다. */
if (typeof Deno !== "undefined" && Deno && typeof Deno.serve === "function") {
  const skipServe = (() => {
    try { return readEnv("YT_PROXY_SKIP_SERVE") === "1"; } catch (_e) { return false; }
  })();
  if (!skipServe) Deno.serve(handleRequest);
}
