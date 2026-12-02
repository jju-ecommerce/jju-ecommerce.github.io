/*!
 * yt_api_module.js — 「쭈대표 AI 오피스」 v57 유튜브 탭 연동 모듈
 * ===========================================================================
 *  · v56 app.js / styles.css 를 고치지 않고 <script src="yt_api_module.js" defer> 로 얹기만 하면 됩니다.
 *  · 두 가지 호출 방식을 모두 지원합니다.
 *      ① 브라우저에 입력·저장한 API 키(localStorage 'jju_yt_api_key')로 Google API 직접 호출
 *      ② Supabase Edge Function(youtube-proxy) 경유 호출 — 키는 서버 시크릿에만 존재
 *    둘 다 없거나 실패하면 즉시 v56 `__YT_SNAPSHOT__`(서버 스냅샷 행 → 기기 캐시)으로 폴백합니다.
 *  · 노출 API: window.JjuYouTubeApi
 *      setApiKey / getApiKey / clearApiKey / hasApiKey
 *      fetchChannelData / fetchChannels / searchVideos
 *      buildEmbedUrl / renderInlinePlayer / closeInlinePlayer / extractVideoId
 *      normalizeSnapshot / getSnapshot
 *
 *  작성: 로이 대리 (2026-12-02) · 기준 커밋 744deb1 (v56)
 */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module && module.exports) module.exports = api;
  if (root) root.JjuYouTubeApi = api;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this), function (root) {
  'use strict';

  /* ------------------------------------------------------------------ 설정 */
  var CFG = {
    version: 'v57.1.0',
    defaultHandle: '@JJU_E-Commerce',
    functionName: 'youtube-proxy',
    apiBase: 'https://www.googleapis.com/youtube/v3',
    embedBase: 'https://www.youtube-nocookie.com/embed/',
    shortsMaxSec: 180,          /* 쇼츠 판별 기준(초) — 2024-10 이후 최대 3분 */
    cacheTtlMs: 10 * 60 * 1000, /* 스냅샷 카드와 같은 10분 캐시 */
    timeoutMs: 12000,
    keyLS: 'jju_yt_api_key',
    cacheLS: 'jju_yt_api_cache_v1',
    endpointLS: 'jju_yt_edge_endpoint',
    v56CacheLS: 'jju-office-yt-snapshot-v1',
    snapshotMark: '__YT_SNAPSHOT__'
  };

  /* ------------------------------------------------------------- 유틸리티 */
  function noop() {}

  function nowMs() { return Date.now(); }

  function isoNow() { return new Date().toISOString(); }

  /* localStorage 접근(프라이빗 모드·용량 초과에서도 화면이 멈추지 않게) */
  var memStore = {};
  function lsGet(key) {
    try {
      if (typeof localStorage !== 'undefined' && localStorage) return localStorage.getItem(key);
    } catch (e) { /* 접근 불가 */ }
    return Object.prototype.hasOwnProperty.call(memStore, key) ? memStore[key] : null;
  }
  function lsSet(key, value) {
    try {
      if (typeof localStorage !== 'undefined' && localStorage) { localStorage.setItem(key, value); return true; }
    } catch (e) { /* 저장 실패 → 메모리 폴백 */ }
    memStore[key] = value;
    return false;
  }
  function lsDel(key) {
    try {
      if (typeof localStorage !== 'undefined' && localStorage) localStorage.removeItem(key);
    } catch (e) { /* ignore */ }
    delete memStore[key];
  }

  function parseJson(text) {
    if (text === null || text === undefined) return null;
    if (typeof text === 'object') return text;
    try { return JSON.parse(String(text)); } catch (e) { return null; }
  }

  function enc(v) { return encodeURIComponent(String(v)); }

  function clampInt(v, dflt, min, max) {
    var n = Number(v);
    if (!isFinite(n)) return dflt;
    n = Math.floor(n);
    if (n < min) n = min;
    if (n > max) n = max;
    return n;
  }

  /* fetch + 타임아웃 → { status, ok, json, text } */
  function httpJson(url, opts) {
    opts = opts || {};
    var timeout = opts.timeoutMs || CFG.timeoutMs;
    var hasAbort = typeof AbortController === 'function';
    var ctrl = hasAbort ? new AbortController() : null;
    var timer = null;
    var init = { method: opts.method || 'GET', headers: opts.headers || {} };
    if (ctrl) init.signal = ctrl.signal;
    if (opts.body) init.body = opts.body;

    function run() {
      return fetch(url, init).then(function (res) {
        return res.text().then(function (text) {
          var json = null;
          try { json = text ? JSON.parse(text) : null; } catch (e) { json = null; }
          return { status: res.status, ok: res.ok, json: json, text: text };
        });
      });
    }

    if (!ctrl) {
      return new Promise(function (resolve, reject) {
        timer = setTimeout(function () { reject(makeErr('timeout', '응답 시간 초과')); }, timeout);
        run().then(function (r) { clearTimeout(timer); resolve(r); }, function (e) { clearTimeout(timer); reject(e); });
      });
    }

    return new Promise(function (resolve, reject) {
      timer = setTimeout(function () {
        try { ctrl.abort(); } catch (e) { /* ignore */ }
        reject(makeErr('timeout', '응답 시간 초과'));
      }, timeout);
      run().then(function (r) { clearTimeout(timer); resolve(r); },
        function (e) {
          clearTimeout(timer);
          reject(makeErr((e && e.name) === 'AbortError' ? 'timeout' : 'network',
            (e && e.name) === 'AbortError' ? '응답 시간 초과' : '네트워크에 닿지 않습니다'));
        });
    });
  }

  function makeErr(reason, message) {
    var e = new Error(message || reason);
    e.reason = reason;
    return e;
  }

  /* ------------------------------------------------------- API 키 저장소 */
  function normKey(key) {
    var k = String(key || '').trim();
    if (!k) return '';
    if (/^["']|["']$/g.test(k)) k = k.replace(/^["']|["']$/g, '').trim();
    return k;
  }

  function setApiKey(key) {
    var k = normKey(key);
    if (!k) { clearApiKey(); return ''; }
    lsSet(CFG.keyLS, k);
    return k;
  }
  function getApiKey() { return normKey(lsGet(CFG.keyLS)); }
  function clearApiKey() { lsDel(CFG.keyLS); lsDel(CFG.cacheLS); return true; }
  function hasApiKey() { return !!getApiKey(); }

  /* 키 원문은 절대 반환·로그하지 않습니다. 화면 표시용 마스킹만 제공. */
  function maskKey(key) {
    var k = normKey(key || getApiKey());
    if (!k) return '';
    if (k.length <= 8) return '••••';
    return k.slice(0, 4) + '••••' + k.slice(-4);
  }

  /* --------------------------------------------------------- 채널 핸들 등 */
  function normHandle(h) {
    var s = String(h || '').trim();
    if (!s) return CFG.defaultHandle;
    if (/^https?:\/\//i.test(s)) {
      var m = s.match(/youtube\.com\/(@[A-Za-z0-9._-]+)/i);
      if (m) return m[1];
      var c = s.match(/youtube\.com\/channel\/(UC[A-Za-z0-9_-]+)/i);
      if (c) return c[1];
      return CFG.defaultHandle;
    }
    if (/^UC[A-Za-z0-9_-]{20,}$/.test(s)) return s;   /* 채널 ID 그대로 */
    return s.charAt(0) === '@' ? s : '@' + s;
  }

  function isChannelId(v) { return /^UC[A-Za-z0-9_-]{20,}$/.test(String(v || '')); }

  /* --------------------------------------------------- 스냅샷 해석(폴백) */

  /* '__YT_SNAPSHOT__:{"..."}' · '{"..."}' · 객체 → 객체 */
  function parseSnapshotValue(v) {
    if (!v) return null;
    if (typeof v === 'object') return v;
    var s = String(v).trim();
    if (!s) return null;
    var at = s.indexOf(CFG.snapshotMark);
    if (at >= 0) s = s.slice(at + CFG.snapshotMark.length).replace(/^\s*[:=]?\s*/, '');
    if (s.charAt(0) !== '{' && s.charAt(0) !== '[') return null;
    return parseJson(s);
  }

  /* 1) 호출자가 넘긴 스냅샷 2) window.__YT_SNAPSHOT__ 3) v56 기기 캐시 4) 서버 행 */
  function getSnapshot(opts, done) {
    opts = opts || {};
    var snap = parseSnapshotValue(opts.snapshot);
    if (snap) { done(snap, 'options'); return; }

    if (root) {
      var cands = ['__YT_SNAPSHOT__', 'JjuYtSnapshot', 'JjuYouTubeSnapshot', 'JJU_YT_SNAPSHOT'];
      for (var i = 0; i < cands.length; i++) {
        var c = parseSnapshotValue(root[cands[i]]);
        if (c) { done(c, 'window'); return; }
      }
    }

    var cached = parseJson(lsGet(CFG.v56CacheLS));
    if (cached && cached.raw) {
      var rawSnap = parseSnapshotValue(cached.raw);
      if (rawSnap) { done(rawSnap, 'local_cache'); return; }
    }

    /* 서버 스냅샷 행(office_tasks) — v56 과 같은 테이블을 읽기만 합니다. */
    var url = (opts.supabaseUrl || '').replace(/\/+$/, '');
    var key = opts.supabaseAnonKey || '';
    if (!url || !key || opts.allowServerSnapshot === false) { done(null, 'none'); return; }

    var rest = url + '/rest/v1/office_tasks?select=*&title=like.*' + enc(CFG.snapshotMark) +
      '*&order=updated_at.desc&limit=1';
    httpJson(rest, {
      timeoutMs: Math.min(opts.timeoutMs || CFG.timeoutMs, 8000),
      headers: { apikey: key, Authorization: 'Bearer ' + key, Accept: 'application/json' }
    }).then(function (res) {
      if (!res.ok || !Array.isArray(res.json) || !res.json.length) { done(null, 'none'); return; }
      var row = res.json[0];
      var raw = null;
      var fields = ['detail', 'payload', 'snapshot', 'data', 'meta', 'json', 'value', 'body', 'content', 'note'];
      for (var i = 0; i < fields.length && !raw; i++) raw = parseSnapshotValue(row[fields[i]]);
      if (!raw) raw = parseSnapshotValue(row.title);
      done(raw || null, raw ? 'server_row' : 'none');
    }, function () { done(null, 'none'); });
  }

  /* ---------------------------------------------------- v56 정규화 이식
     app.js v56 의 ytPick / ytNum / ytDec / ytDate / ytItem / ytNormalize 와
     같은 규칙·같은 결과를 내도록 그대로 옮겼습니다(렌더 카드 호환용). */
  function ytPick(obj, names) {
    if (!obj || typeof obj !== 'object') return null;
    var map = {};
    Object.keys(obj).forEach(function (k) {
      map[String(k).toLowerCase().replace(/[\s_-]/g, '')] = obj[k];
    });
    for (var i = 0; i < names.length; i++) {
      var key = String(names[i]).toLowerCase().replace(/[\s_-]/g, '');
      if (Object.prototype.hasOwnProperty.call(map, key)) {
        var v = map[key];
        if (v !== null && v !== undefined && v !== '') return v;
      }
    }
    return null;
  }

  function ytNum(v) {
    if (typeof v === 'number') return isFinite(v) ? Math.round(v) : null;
    if (v === null || v === undefined) return null;
    var s = String(v).replace(/[,\s]/g, '');
    if (!s) return null;
    var m = s.match(/([0-9]+(?:\.[0-9]+)?)\s*(억|만|천|[kKmM])?/);
    if (!m) return null;
    var n = parseFloat(m[1]);
    if (!isFinite(n)) return null;
    var u = m[2] || '';
    if (u === '억') n *= 100000000;
    else if (u === '만') n *= 10000;
    else if (u === '천' || u === 'k' || u === 'K') n *= 1000;
    else if (u === 'm' || u === 'M') n *= 1000000;
    return Math.round(n);
  }

  function ytDec(v) {
    if (v === null || v === undefined || v === '') return null;
    var n = typeof v === 'number' ? v : parseFloat(String(v).replace(/[,\s회]/g, ''));
    return isFinite(n) ? n : null;
  }

  function ytDate(v, now) {
    if (v === null || v === undefined || v === '') return null;
    if (typeof v === 'number') {
      var ms = v < 1e12 ? v * 1000 : v;
      var dn = new Date(ms);
      return isNaN(dn.getTime()) ? null : dn;
    }
    var s = String(v).trim();
    var d = new Date(s);
    if (!isNaN(d.getTime())) return d;
    var m = s.match(/([0-9]+)\s*(분|시간|일|주|개월|달|년)\s*전/);
    if (m) {
      var n = parseInt(m[1], 10);
      var unit = m[2];
      var mult = unit === '분' ? 60000 : unit === '시간' ? 3600000 : unit === '일' ? 86400000
        : unit === '주' ? 7 * 86400000 : (unit === '개월' || unit === '달') ? 30 * 86400000 : 365 * 86400000;
      return new Date((now ? now.getTime() : nowMs()) - n * mult);
    }
    return null;
  }

  function ytItem(v, i, now) {
    if (!v || typeof v !== 'object') return null;
    var title = ytPick(v, ['title', 'name', '제목']) || ('영상 ' + (i + 1));
    var id = ytPick(v, ['videoId', 'video_id', 'id']);
    var url = ytPick(v, ['url', 'link', 'watchUrl', 'watch_url']);
    if (!url && id && /^[\w-]{6,}$/.test(String(id))) url = 'https://www.youtube.com/watch?v=' + enc(String(id));
    var viewsText = ytPick(v, ['viewsText', 'views_text', 'viewsLabel', '조회수표기']);
    var whenRaw = ytPick(v, ['publishedAt', 'published_at', 'publishedText', 'published_text', 'published',
      'uploadDate', 'upload_date', 'date', 'uploadedAt', 'relative', 'when', '게시일', '업로드']);
    var views = ytNum(ytPick(v, ['views', 'viewCount', 'view_count', '조회수', '조회']));
    if (views === null && viewsText) views = ytNum(viewsText);
    var date = ytDate(whenRaw, now);
    return {
      id: id ? String(id) : '',
      title: String(title),
      views: views,
      viewsText: viewsText ? String(viewsText) : '',
      whenText: whenRaw ? String(whenRaw) : '',
      date: date,
      type: String(ytPick(v, ['type', 'kind']) || ''),
      url: url ? String(url) : ''
    };
  }

  function ytNormalize(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    var rootObj = raw;
    var now = new Date();

    var subs = ytNum(ytPick(rootObj, ['subscribers', 'subscriberCount', 'subscriber_count', 'subs', 'subCount', '구독자', '구독자수']));
    var prevSubs = ytNum(ytPick(rootObj, ['prevSubscribers', 'prev_subscribers', 'previousSubscribers', 'previous_subscribers', 'lastSubscribers', '직전구독자']));
    var videoCount = ytNum(ytPick(rootObj, ['videoCount', 'video_count', 'videosCount', 'totalVideos', 'total_video_count', 'videoTotal', '동영상수', '영상수']));
    var longCount = ytNum(ytPick(rootObj, ['longCount', 'long_count', 'longFormCount', 'long_form_count', '롱폼수']));
    var shortsCount = ytNum(ytPick(rootObj, ['shortsCount', 'shorts_count', 'shortCount', 'short_count', '쇼츠수']));
    var totalViews = ytNum(ytPick(rootObj, ['sampledTotalViews', 'sampled_total_views', 'totalViews', 'total_views', 'totalViewCount', 'total_view_count', '표본총조회수', '표본조회수']));
    var avgViews = ytDec(ytPick(rootObj, ['avgLongViews', 'avg_long_views', 'averageViews', 'avgViews', 'average_view_count', '롱폼평균', '평균조회수']));

    var vlist = ytPick(rootObj, ['recentVideos', 'recent_videos', 'videos', 'items', 'latestVideos', 'recent', 'list']);
    if (!Array.isArray(vlist)) {
      var wrap = vlist && typeof vlist === 'object' ? ytPick(vlist, ['items', 'list', 'videos']) : null;
      vlist = Array.isArray(wrap) ? wrap : [];
    }
    var slist = ytPick(rootObj, ['recentShorts', 'recent_shorts', 'shorts', 'shortsList']);
    if (!Array.isArray(slist)) slist = [];

    var videos = vlist.map(function (v, i) { return ytItem(v, i, now); }).filter(function (v) { return !!v; });
    var shorts = slist.map(function (v, i) { return ytItem(v, i, now); }).filter(function (v) { return !!v; });

    if (videoCount === null && (videos.length || shorts.length)) videoCount = videos.length + shorts.length;
    if (longCount === null && videos.length) longCount = videos.length;
    if (shortsCount === null && shorts.length) shortsCount = shorts.length;

    var top = ytItem(ytPick(rootObj, ['topVideo', 'top_video', 'bestVideo', '최고편']), 0, now);
    var low = ytItem(ytPick(rootObj, ['lowVideo', 'low_video', 'worstVideo', '최저편']), 0, now);

    if (!top || !low) {
      var pool = videos.concat(shorts).filter(function (v) { return v.views !== null; });
      var b = null, w = null;
      pool.forEach(function (v) {
        if (!b || v.views > b.views) b = v;
        if (!w || v.views < w.views) w = v;
      });
      if (b && w && b !== w) { top = top || b; low = low || w; }
    }

    var recentAvg = null;
    if (videos.length && videos.every(function (v) { return v.views !== null; })) {
      var sum = 0;
      videos.forEach(function (v) { sum += v.views; });
      recentAvg = Math.round(sum / videos.length);
    }

    var intervalDays = null;
    var withDates = videos.filter(function (v) { return !!v.date; });
    if (withDates.length >= 3) {
      var gaps = 0;
      for (var i = 1; i < withDates.length; i++) gaps += (withDates[i - 1].date - withDates[i].date) / 86400000;
      var avgGap = gaps / (withDates.length - 1);
      if (isFinite(avgGap) && avgGap > 0) intervalDays = Math.round(avgGap * 10) / 10;
    }

    var capturedRaw = ytPick(rootObj, ['capturedAt', 'captured_at', 'snapshotAt', 'snapshot_at', 'updatedAt',
      'updated_at', 'generatedAt', 'measuredAt', 'timestamp', 'at', 'date']);
    var capturedAt = ytDate(capturedRaw, now);
    var channel = ytPick(rootObj, ['channel', 'channelHandle', 'handle']);
    var channelName = ytPick(rootObj, ['channelName', 'channel_name', 'name', 'title']);

    return {
      channel: channel && typeof channel !== 'object' ? String(channel) : '',
      channelName: channelName && typeof channelName !== 'object' ? String(channelName) : '',
      subs: subs,
      prevSubs: prevSubs,
      videoCount: videoCount,
      longCount: longCount,
      shortsCount: shortsCount,
      totalViews: totalViews,
      avgViews: avgViews,
      recentAvg: recentAvg,
      top: top,
      low: low,
      videos: videos,
      shorts: shorts,
      recent: videos,
      intervalDays: intervalDays,
      capturedAt: capturedAt,
      capturedText: capturedAt ? '' : (capturedRaw ? String(capturedRaw) : ''),
      delta: null
    };
  }

  /* --------------------------------------------------- 공통 표기·변환 함수 */
  function koCount(n) {
    if (n === null || n === undefined || !isFinite(n)) return '—';
    var abs = Math.abs(n);
    function cut(v) {
      var s = v >= 100 ? String(Math.round(v)) : String(Math.round(v * 10) / 10);
      return s.replace(/\.0$/, '');
    }
    if (abs >= 100000000) return cut(n / 100000000) + '억';
    if (abs >= 10000) return cut(n / 10000) + '만';
    if (abs >= 1000) return cut(n / 1000) + '천';
    return String(Math.round(n));
  }

  function parseIsoDuration(iso) {
    var s = String(iso || '');
    var m = s.match(/^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?$/);
    if (!m) return null;
    var total = Number(m[1] || 0) * 86400 + Number(m[2] || 0) * 3600 +
      Number(m[3] || 0) * 60 + Number(m[4] || 0);
    return isFinite(total) ? Math.round(total) : null;
  }

  function durationText(sec) {
    if (sec === null || sec === undefined || !isFinite(sec)) return '';
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    function pad(v) { return v < 10 ? '0' + v : String(v); }
    return h > 0 ? h + ':' + pad(m) + ':' + pad(s) : m + ':' + pad(s);
  }

  function koAgo(iso, now) {
    var t = Date.parse(iso);
    if (!isFinite(t)) return '';
    var diff = Math.max(0, (now || nowMs()) - t);
    var min = Math.floor(diff / 60000);
    if (min < 1) return '방금 전';
    if (min < 60) return min + '분 전';
    var hour = Math.floor(min / 60);
    if (hour < 24) return hour + '시간 전';
    var day = Math.floor(hour / 24);
    if (day < 7) return day + '일 전';
    if (day < 30) return Math.floor(day / 7) + '주 전';
    if (day < 365) return Math.floor(day / 30) + '개월 전';
    return Math.floor(day / 365) + '년 전';
  }

  function toNum(v) {
    if (v === null || v === undefined || v === '') return null;
    var n = Number(String(v).replace(/,/g, ''));
    return isFinite(n) ? Math.round(n) : null;
  }

  function videoUrl(id, isShorts) {
    return isShorts ? 'https://www.youtube.com/shorts/' + id
      : 'https://www.youtube.com/watch?v=' + id;
  }

  /* Google videos.list item → v56 스냅샷 video 객체 */
  function apiItemToSnapshot(item, now) {
    if (!item || typeof item !== 'object') return null;
    var id = String(item.id || '');
    if (!id) return null;
    var sn = item.snippet || {};
    var st = item.statistics || {};
    var cd = item.contentDetails || {};
    var sec = parseIsoDuration(cd.duration);
    var title = String(sn.title || '');
    var isShorts = (sec !== null && sec > 0 && sec <= CFG.shortsMaxSec) || /#shorts?\b/i.test(title);
    var views = toNum(st.viewCount);
    var published = String(sn.publishedAt || '');
    var thumbs = sn.thumbnails || {};
    var thumb = String(
      (thumbs.medium && thumbs.medium.url) ||
      (thumbs.high && thumbs.high.url) ||
      (thumbs.default && thumbs.default.url) || ''
    );
    return {
      id: id,
      title: title,
      views: views,
      views_text: views === null ? '' : (isShorts ? '조회수 ' + koCount(views) + '회' : String(views)),
      published_text: published ? koAgo(published, now) : '',
      published_at_iso: published,
      type: isShorts ? 'shorts' : 'video',
      url: videoUrl(id, isShorts),
      thumbnail: thumb,
      duration_sec: sec,
      duration_text: durationText(sec),
      like_count: toNum(st.likeCount),
      comment_count: toNum(st.commentCount)
    };
  }

  /* 채널 JSON(channels.list item) + 영상 목록 → v56 스냅샷 호환 객체 */
  function buildChannelSnapshot(ch, items, opt, meta) {
    opt = opt || {};
    var now = opt.now || nowMs();
    var all = [];
    var seen = {};
    (items || []).forEach(function (it) {
      var v = apiItemToSnapshot(it, now);
      if (v && !seen[v.id]) { seen[v.id] = 1; all.push(v); }
    });
    all.sort(function (a, b) {
      return (Date.parse(b.published_at_iso) || 0) - (Date.parse(a.published_at_iso) || 0);
    });

    var maxResults = clampInt(opt.maxResults, 12, 1, 50);
    var longs = all.filter(function (v) { return v.type !== 'shorts'; });
    var shorts = all.filter(function (v) { return v.type === 'shorts'; });

    var withViews = all.filter(function (v) { return v.views !== null; });
    var top = withViews.slice().sort(function (a, b) { return b.views - a.views; })[0] || null;
    var low = withViews.slice().sort(function (a, b) { return a.views - b.views; })[0] || null;

    var sum = withViews.reduce(function (acc, v) { return acc + v.views; }, 0);
    var longViews = longs.filter(function (v) { return v.views !== null; }).map(function (v) { return v.views; });
    var avgLong = longViews.length
      ? Math.round((longViews.reduce(function (a, b) { return a + b; }, 0) / longViews.length) * 10) / 10
      : null;

    var sn = (ch && ch.snippet) || {};
    var st = (ch && ch.statistics) || {};
    var cd = (ch && ch.contentDetails) || {};
    var hiddenSubs = String(st.hiddenSubscriberCount || '') === 'true';
    var handle = String(opt.handle || CFG.defaultHandle);
    var customUrl = String(sn.customUrl || '');
    var channelRef = customUrl || (handle.charAt(0) === '@' ? handle : '@' + handle);

    var exact = !!(meta && meta.counts_exact);
    var snap = {
      /* v56 과 같은 키 이름 — 그대로 ytNormalize() 에 넣을 수 있습니다 */
      channel: channelRef,
      channel_name: String(sn.title || ''),
      updated_at: new Date(now).toISOString(),
      subscribers: hiddenSubs ? null : toNum(st.subscriberCount),
      video_count: toNum(st.videoCount),
      long_count: exact ? longs.length : null,
      shorts_count: exact ? shorts.length : null,
      sampled_total_views: withViews.length ? sum : null,
      avg_long_views: avgLong,
      top_video: top,
      low_video: low && (!top || low.id !== top.id) ? low : null,
      recent_videos: longs.slice(0, maxResults),
      recent_shorts: shorts.slice(0, maxResults),
      /* 부가 정보(v56 렌더러는 읽지 않는 이름만 사용) */
      channel_id: String((ch && ch.id) || ''),
      channel_url: 'https://www.youtube.com/' + channelRef,
      source: 'youtube_api_v3',
      quota_used: meta ? meta.quota_used : undefined,
      meta: meta || {}
    };
    return snap;
  }

  /* --------------------------------------------- ① 직접 호출(브라우저 키) */
  function googleGet(path, params, apiKey) {
    var qs = Object.keys(params).filter(function (k) {
      return params[k] !== undefined && params[k] !== null && params[k] !== '';
    }).map(function (k) { return k + '=' + enc(params[k]); }).join('&');
    var url = CFG.apiBase + '/' + path + '?' + qs + '&key=' + enc(apiKey);
    return httpJson(url, { headers: { Accept: 'application/json' } }).then(function (res) {
      if (!res.ok) {
        var err = (res.json && res.json.error) || {};
        var first = (err.errors && err.errors[0]) || {};
        var reason = String(first.reason || err.status || ('http_' + res.status));
        var mapped = reason;
        if (reason === 'quotaExceeded' || reason === 'dailyLimitExceeded') mapped = 'quota_exceeded';
        else if (reason === 'keyInvalid' || reason === 'badRequest') mapped = 'invalid_api_key';
        else if (reason === 'ipRefererBlocked' || reason === 'forbidden') mapped = 'key_restricted';
        else if (reason === 'accessNotConfigured') mapped = 'api_not_enabled';
        var e = makeErr(mapped, String(err.message || ('YouTube API HTTP ' + res.status)));
        e.status = res.status;
        throw e;
      }
      return res.json;
    });
  }

  function directChannel(opt) {
    var apiKey = opt.apiKey || getApiKey();
    var now = nowMs();
    var filter = isChannelId(opt.channelId || opt.handle)
      ? { id: opt.channelId || opt.handle }
      : { forHandle: normHandle(opt.handle) };
    var units = 0;
    var listCalls = 0;
    var videoCalls = 0;

    return googleGet('channels', {
      part: 'snippet,statistics,contentDetails',
      id: filter.id, forHandle: filter.forHandle
    }, apiKey).then(function (chRes) {
      units += 1;
      var ch = (chRes && chRes.items && chRes.items[0]) || null;
      if (!ch) throw makeErr('channel_not_found', '채널을 찾지 못했습니다: ' + normHandle(opt.handle));
      var uploads = String((ch.contentDetails && ch.contentDetails.relatedPlaylists &&
        ch.contentDetails.relatedPlaylists.uploads) || '');
      if (!uploads) throw makeErr('no_uploads', '업로드 재생목록을 확인할 수 없습니다.');

      var totalUploads = toNum(ch.statistics && ch.statistics.videoCount);
      var full = opt.full !== false;
      var maxPages = clampInt(opt.pages, 3, 1, 10);
      var wantAll = full && (totalUploads === null || totalUploads <= 50 * maxPages);
      var maxResults = clampInt(opt.maxResults, 12, 1, 50);

      var ids = [];
      var pageToken = '';
      var pageCount = 0;
      var uploadTotal = null;

      function nextPage() {
        return googleGet('playlistItems', {
          part: 'snippet,contentDetails',
          playlistId: uploads,
          maxResults: wantAll ? 50 : maxResults,
          pageToken: pageToken || undefined
        }, apiKey).then(function (plRes) {
          units += 1;
          listCalls += 1;
          var items = (plRes && plRes.items) || [];
          items.forEach(function (it) {
            var vid = String((it.contentDetails && it.contentDetails.videoId) ||
              (it.snippet && it.snippet.resourceId && it.snippet.resourceId.videoId) || '');
            if (vid && ids.indexOf(vid) === -1) ids.push(vid);
          });
          if (uploadTotal === null && plRes && plRes.pageInfo && plRes.pageInfo.totalResults !== undefined) {
            uploadTotal = Number(plRes.pageInfo.totalResults);
          }
          pageToken = String((plRes && plRes.nextPageToken) || '');
          pageCount += 1;
          if (wantAll && pageToken && pageCount < maxPages) return nextPage();
          return null;
        });
      }

      return nextPage().then(function () {
        var items = [];
        var i = 0;

        function nextBatch() {
          if (i >= ids.length) return null;
          var chunk = ids.slice(i, i + 50);
          i += 50;
          return googleGet('videos', {
            part: 'snippet,statistics,contentDetails',
            id: chunk.join(','),
            maxResults: 50
          }, apiKey).then(function (vRes) {
            units += 1;
            videoCalls += 1;
            (vRes && vRes.items || []).forEach(function (v) { items.push(v); });
            return nextBatch();
          });
        }

        return Promise.resolve(nextBatch()).then(function () {
          var complete = uploadTotal !== null
            ? items.length >= uploadTotal
            : (items.length > 0 && items.length === ids.length &&
              (totalUploads === null || ids.length >= totalUploads));
          var meta = {
            handle: normHandle(opt.handle),
            uploads_playlist_id: uploads,
            max_results: maxResults,
            full: full,
            uploads_total: uploadTotal,
            fetched_items: items.length,
            counts_exact: !!(full && complete),
            shorts_max_sec: CFG.shortsMaxSec,
            quota_used: units,
            via: 'direct'
          };
          var snap = buildChannelSnapshot(ch, items, {
            handle: normHandle(opt.handle), maxResults: maxResults, now: now
          }, meta);
          return { data: snap, quota: { units: units, search_calls: 0 }, meta: meta };
        });
      });
    });
  }

  /* -------------------------------------- ② Edge Function 경유 호출 */
  function edgeEndpoint(opt) {
    var url = String(opt.supabaseUrl || '').replace(/\/+$/, '');
    if (opt.endpoint) return String(opt.endpoint).replace(/\/+$/, '');
    if (!url) return '';
    return url + '/functions/v1/' + CFG.functionName;
  }

  function edgeCall(pathParams, opt) {
    var base = edgeEndpoint(opt);
    if (!base) return Promise.reject(makeErr('not_configured', 'Edge Function 주소가 없습니다.'));
    var qs = Object.keys(pathParams).filter(function (k) {
      return pathParams[k] !== undefined && pathParams[k] !== null && pathParams[k] !== '';
    }).map(function (k) { return k + '=' + enc(pathParams[k]); }).join('&');
    var headers = { Accept: 'application/json' };
    if (opt.supabaseAnonKey) {
      headers.apikey = opt.supabaseAnonKey;
      headers.Authorization = 'Bearer ' + opt.supabaseAnonKey;
    }
    /* 서버에 시크릿이 없을 때만 쓰이는 보조 경로 — 브라우저에 키가 있으면 함께 보냅니다. */
    var key = opt.apiKey || getApiKey();
    if (key) headers['x-yt-api-key'] = key;

    return httpJson(base + '?' + qs, { headers: headers }).then(function (res) {
      var body = res.json || {};
      if (body && body.fallback && body.ok === false) {
        throw makeErr(String(body.reason || 'upstream_error'), String(body.message || 'Edge Function 폴백'));
      }
      if (!res.ok) throw makeErr('server_error', 'Edge Function HTTP ' + res.status);
      if (!body || body.ok !== true) throw makeErr(String((body && body.reason) || 'server_error'), 'Edge Function 응답 오류');
      return body;
    });
  }

  /* ------------------------------------------------------ 결과 조립기 */
  function makeResult(fields) {
    var data = fields.data || null;
    var result = {
      ok: !!(data || fields.ok === true),
      live: !!fields.live,
      isFallback: !!fields.isFallback,
      fallbackReason: fields.fallbackReason || null,
      source: fields.source || 'none',
      cached: !!fields.cached,
      channel: fields.channel || '',
      fetchedAt: fields.fetchedAt || null,
      quota: fields.quota || null,
      data: data,
      raw: data,
      normalized: data ? ytNormalize(data) : null,
      error: fields.error || null,
      snapshotFrom: fields.snapshotFrom || null
    };
    return result;
  }

  function readCache(handle) {
    var store = parseJson(lsGet(CFG.cacheLS));
    if (!store || typeof store !== 'object' || !store.items) return null;
    var e = store.items[handle];
    if (!e || !e.data) return null;
    if (nowMs() - Number(e.at || 0) > CFG.cacheTtlMs) return null;
    return e;
  }

  function writeCache(handle, data, source, quota, prevSubs) {
    var store = parseJson(lsGet(CFG.cacheLS));
    if (!store || typeof store !== 'object') store = { items: {} };
    if (!store.items) store.items = {};
    var old = store.items[handle];
    store.items[handle] = {
      at: nowMs(),
      data: data,
      source: source || '',
      quota: quota || null,
      prevSubs: (old && old.data && old.data.subscribers !== undefined && old.data.subscribers !== null)
        ? old.data.subscribers
        : (prevSubs === undefined ? null : prevSubs)
    };
    lsSet(CFG.cacheLS, JSON.stringify(store));
  }

  function prevSubsFor(handle) {
    var store = parseJson(lsGet(CFG.cacheLS));
    if (!store || !store.items || !store.items[handle]) return null;
    var e = store.items[handle];
    if (e.prevSubs !== null && e.prevSubs !== undefined) {
      var p = Number(e.prevSubs);
      return isFinite(p) ? p : null;
    }
    return null;
  }

  /* 한 채널: 캐시 → (직접 API | Edge) → 스냅샷 폴백 */
  function fetchOneChannel(opt) {
    var handle = normHandle(opt.handle);
    var cached = opt.force ? null : readCache(handle);

    if (cached) {
      var data = cached.data;
      var prev = prevSubsFor(handle);
      if (prev !== null && data && (data.prev_subscribers === undefined || data.prev_subscribers === null) &&
        data.subscribers !== null && prev !== data.subscribers) {
        data = shallowClone(data);
        data.prev_subscribers = prev;
      }
      return Promise.resolve(makeResult({
        data: data, live: true, isFallback: false, source: 'cache', cached: true,
        channel: handle, fetchedAt: data.updated_at || null, quota: cached.quota
      }));
    }

    var apiKey = opt.apiKey || getApiKey();
    var canEdge = !!edgeEndpoint(opt);
    var attempt;

    if (apiKey) {
      attempt = directChannel({
        handle: handle, channelId: opt.channelId, apiKey: apiKey,
        maxResults: opt.maxResults, full: opt.full, pages: opt.pages, timeoutMs: opt.timeoutMs
      }).then(function (r) {
        return { data: r.data, source: 'live_direct', quota: r.quota, meta: r.meta };
      });
    } else if (canEdge) {
      attempt = edgeCall({
        mode: 'channel',
        handle: handle,
        channelId: opt.channelId,
        maxResults: clampInt(opt.maxResults, 12, 1, 50),
        full: opt.full === false ? 0 : 1,
        pages: opt.pages
      }, opt).then(function (body) {
        return {
          data: bodyToSnapshot(body),
          source: 'live_edge',
          quota: body.quota || { units: body.quota_used, search_calls: 0 }
        };
      });
    } else {
      attempt = Promise.reject(makeErr('not_configured',
        'API 키도 Edge Function 주소도 없습니다. 스냅샷으로 표시합니다.'));
    }

    /* 브라우저 키가 막혔을 때(키 오류·제한·할당량) 서버 시크릿이 있으면 한 번만 더 시도합니다. */
    if (apiKey && canEdge) {
      attempt = attempt.catch(function (err) {
        var r = err && err.reason;
        if (r === 'invalid_api_key' || r === 'key_restricted' || r === 'api_not_enabled' || r === 'quota_exceeded') {
          return edgeCall({
            mode: 'channel', handle: handle, channelId: opt.channelId,
            maxResults: clampInt(opt.maxResults, 12, 1, 50),
            full: opt.full === false ? 0 : 1, pages: opt.pages
          }, opt).then(function (body) {
            return {
              data: bodyToSnapshot(body), source: 'live_edge',
              quota: body.quota || { units: body.quota_used, search_calls: 0 }
            };
          });
        }
        throw err;
      });
    }

    return attempt.then(function (r) {
      var data = r.data;
      var prev = prevSubsFor(handle);
      if (prev !== null && data.subscribers !== null && data.subscribers !== prev) {
        data.prev_subscribers = prev;
      }
      writeCache(handle, data, r.source, r.quota);
      return makeResult({
        data: data, live: true, isFallback: false, source: r.source,
        channel: handle, fetchedAt: data.updated_at || null, quota: r.quota
      });
    }, function (err) {
      var reason = (err && err.reason) || 'network_error';
      return fallbackResult(opt, handle, reason, (err && err.message) || '');
    });
  }

  /* Edge Function 응답 → 스냅샷 호환 객체(그대로 normalize 가능) */
  function bodyToSnapshot(body) {
    if (!body || typeof body !== 'object') return null;
    var snap = {};
    Object.keys(body).forEach(function (k) { snap[k] = body[k]; });
    /* 결과 메타가 스냅샷 키와 섞이지 않도록 정리 */
    delete snap.results;
    snap.updated_at = body.updated_at || body.fetched_at || isoNow();
    return snap;
  }

  function fallbackResult(opt, handle, reason, message) {
    return new Promise(function (resolve) {
      getSnapshot({
        snapshot: opt.snapshot,
        supabaseUrl: opt.supabaseUrl,
        supabaseAnonKey: opt.supabaseAnonKey,
        allowServerSnapshot: opt.allowServerSnapshot,
        timeoutMs: opt.timeoutMs
      }, function (snap, from) {
        var result = makeResult({
          data: snap || null,
          ok: !!snap,
          live: false,
          isFallback: true,
          /* 스냅샷이 없으면 '왜 폴백했는지'를 no_snapshot 으로 덮지 않고 reason 으로 보존하고,
             snapshotMissing 으로 '스냅샷도 없다'를 따로 알립니다. */
          fallbackReason: reason,
          source: snap ? 'snapshot' : 'none',
          channel: handle,
          fetchedAt: snap ? (snap.updated_at || null) : null,
          snapshotFrom: from,
          error: message || null
        });
        result.snapshotMissing = !snap;
        result.snapshotFrom = from;
        result.message = snap ? '실시간 API 대신 저장된 스냅샷으로 표시합니다.' : '표시할 스냅샷이 아직 없습니다.';
        resolve(result);
      });
    });
  }

  function shallowClone(obj) {
    var out = {};
    Object.keys(obj || {}).forEach(function (k) { out[k] = obj[k]; });
    return out;
  }

  /* -------------------------------------------------- 공개: 채널 데이터 */
  function fetchChannelData(opts) {
    opts = opts || {};
    var handles = [];
    if (Array.isArray(opts.handles)) handles = opts.handles.slice();
    else if (Array.isArray(opts.handle)) handles = opts.handle.slice();
    else if (opts.handle) handles = [opts.handle];
    else handles = [CFG.defaultHandle];

    handles = handles.map(normHandle).filter(function (h, i, arr) { return arr.indexOf(h) === i; });

    if (handles.length === 1) {
      var one = shallowClone(opts);
      one.handle = handles[0];
      return fetchOneChannel(one);
    }

    /* 멀티 채널 — 순차 호출로 할당량 폭주를 막습니다 */
    var results = [];
    var chain = Promise.resolve();
    handles.forEach(function (h) {
      chain = chain.then(function () {
        var one = shallowClone(opts);
        one.handle = h;
        return fetchOneChannel(one).then(function (r) { results.push(r); return null; });
      });
    });
    return chain.then(function () {
      var live = results.filter(function (r) { return !r.isFallback; });
      return {
        ok: results.some(function (r) { return !!r.data; }),
        multi: true,
        channels: results,
        results: results,
        primary: results[0] || null,
        live: live.length > 0,
        isFallback: live.length === 0,
        fallbackReason: live.length ? null : (results[0] && results[0].fallbackReason) || null,
        source: live.length ? live[0].source : 'snapshot',
        normalized: results.map(function (r) { return r.normalized; }),
        raw: results.map(function (r) { return r.raw; }),
        data: results[0] ? results[0].data : null
      };
    });
  }

  function fetchChannels(opts) {
    opts = opts || {};
    var handles = opts.handles || opts.handle || [CFG.defaultHandle];
    var one = shallowClone(opts);
    one.handles = handles;
    return fetchChannelData(one);
  }

  /* ------------------------------------------------------- 공개: 검색 */
  function searchVideos(opts) {
    opts = opts || {};
    var q = String(opts.query || opts.q || '').trim();
    var maxResults = clampInt(opts.maxResults, 10, 1, 25);
    var apiKey = opts.apiKey || getApiKey();
    var base = {
      ok: false, query: q, count: 0, results: [], source: 'none',
      isFallback: false, fallbackReason: null, error: null, quota: null,
      fetchedAt: null, message: ''
    };

    if (!q) {
      base.fallbackReason = 'missing_query';
      base.message = '검색어를 입력해 주세요.';
      return Promise.resolve(base);
    }

    var canEdge = !!edgeEndpoint(opts);
    if (!apiKey && !canEdge) {
      base.isFallback = true;
      base.fallbackReason = 'not_configured';
      base.message = 'API 키를 연결하면 키워드 검색이 켜집니다. 지금은 채널 스냅샷만 표시됩니다.';
      return Promise.resolve(base);
    }

    var attempt;
    if (apiKey) {
      attempt = googleGet('search', {
        part: 'snippet', type: 'video', q: q, maxResults: maxResults,
        regionCode: opts.regionCode || 'KR', relevanceLanguage: opts.relevanceLanguage || 'ko',
        order: opts.order || 'relevance', safeSearch: 'none'
      }, apiKey).then(function (res) {
        var hits = (res && res.items || []).filter(function (it) { return it && it.id && it.id.videoId; });
        var ids = hits.map(function (it) { return String(it.id.videoId); });
        if (!ids.length) return { items: [], quota: { units: 0, search_calls: 1 } };
        return googleGet('videos', {
          part: 'snippet,statistics,contentDetails', id: ids.join(','), maxResults: 50
        }, apiKey).then(function (vRes) {
          var byId = {};
          (vRes && vRes.items || []).forEach(function (v) { byId[String(v.id)] = v; });
          var items = hits.map(function (hit) {
            var vid = String(hit.id.videoId);
            var detail = byId[vid] || { id: vid, snippet: hit.snippet };
            var sn = (detail.snippet) || hit.snippet || {};
            var conv = apiItemToSnapshot(detail, nowMs()) || {};
            return {
              video_id: vid,
              title: String(sn.title || conv.title || ''),
              channel_title: String(sn.channelTitle || ''),
              channel_id: String(sn.channelId || ''),
              published_at: String(sn.publishedAt || ''),
              published_text: conv.published_text || '',
              views: conv.views === undefined ? null : conv.views,
              views_text: conv.views_text || '',
              duration_sec: conv.duration_sec === undefined ? null : conv.duration_sec,
              duration_text: conv.duration_text || '',
              is_shorts: conv.type === 'shorts',
              thumbnail: conv.thumbnail || '',
              url: conv.url || videoUrl(vid, false),
              embed_url: CFG.embedBase + vid + '?autoplay=1&rel=0'
            };
          });
          return { items: items, quota: { units: 1, search_calls: 1 } };
        });
      }).then(function (r) {
        return { results: r.items, quota: r.quota, source: 'live_direct' };
      });
    } else {
      attempt = edgeCall({ mode: 'search', q: q, maxResults: maxResults }, opts).then(function (body) {
        return {
          results: Array.isArray(body.results) ? body.results : [],
          quota: body.quota || { units: body.quota_used, search_calls: 1 },
          source: 'live_edge'
        };
      });
    }

    return attempt.then(function (r) {
      base.ok = true;
      base.results = r.results || [];
      base.count = base.results.length;
      base.source = r.source;
      base.quota = r.quota || null;
      base.fetchedAt = isoNow();
      base.message = base.count ? '' : '검색 결과가 없습니다.';
      return base;
    }, function (err) {
      base.isFallback = true;
      base.fallbackReason = (err && err.reason) || 'network_error';
      base.error = (err && err.message) || '';
      base.message = (base.fallbackReason === 'search_quota_exceeded' || base.fallbackReason === 'quota_exceeded')
        ? '오늘 검색 한도(하루 100회)를 모두 사용했습니다. 내일 다시 시도해 주세요.'
        : base.fallbackReason === 'invalid_api_key'
          ? 'API 키가 유효하지 않습니다. 키를 다시 확인해 주세요.'
          : '검색을 불러오지 못했습니다. ' + (base.error || '');
      return base;
    });
  }

  /* ------------------------------------------------- 인라인 재생 헬퍼 */
  function extractVideoId(input) {
    if (!input) return '';
    var s = String(input).trim();
    if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
    var patterns = [
      /[?&]v=([A-Za-z0-9_-]{11})/,
      /youtu\.be\/([A-Za-z0-9_-]{11})/,
      /\/shorts\/([A-Za-z0-9_-]{11})/,
      /\/embed\/([A-Za-z0-9_-]{11})/,
      /\/live\/([A-Za-z0-9_-]{11})/
    ];
    for (var i = 0; i < patterns.length; i++) {
      var m = s.match(patterns[i]);
      if (m) return m[1];
    }
    return '';
  }

  function buildEmbedUrl(videoId, opts) {
    opts = opts || {};
    var id = extractVideoId(videoId);
    if (!id) return '';
    var q = ['autoplay=' + (opts.autoplay === false ? '0' : '1'), 'rel=0', 'playsinline=1', 'modestbranding=1'];
    if (opts.start && Number(opts.start) > 0) q.push('start=' + Math.floor(Number(opts.start)));
    if (opts.loop) q.push('loop=1', 'playlist=' + id);
    return CFG.embedBase + id + '?' + q.join('&');
  }

  var STYLE_ID = 'jyt-player-style';
  var styleDone = false;
  function ensureStyle() {
    if (typeof document === 'undefined' || !document || !document.createElement) return;
    if (styleDone) return;
    if (document.getElementById && document.getElementById(STYLE_ID)) { styleDone = true; return; }
    var st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = [
      '.jyt-host{display:block;}',
      '.jyt-player{border:1px solid rgba(199,154,59,.45);border-radius:12px;overflow:hidden;background:#111;margin:8px 0 2px;}',
      '.jyt-bar{display:flex;align-items:center;gap:8px;padding:7px 10px;background:rgba(0,0,0,.72);color:#f2e9d8;}',
      '.jyt-title{flex:1 1 auto;min-width:0;font-size:12px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
      '.jyt-close{flex:none;border:0;background:rgba(255,255,255,.14);color:#fff;font-size:11.5px;font-weight:700;border-radius:8px;padding:4px 9px;cursor:pointer;}',
      '.jyt-close:hover{background:rgba(255,255,255,.26);}',
      '.jyt-frame{position:relative;width:100%;aspect-ratio:16/9;background:#000;}',
      '.jyt-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;}',
      '.jyt-overlay{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.72);}',
      '.jyt-overlay .jyt-player{width:min(860px,100%);margin:0;box-shadow:0 18px 50px rgba(0,0,0,.45);}',
      '@supports not (aspect-ratio: 16/9){.jyt-frame{height:0;padding-top:56.25%;}}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
    styleDone = true;
  }

  /* containerEl 에 인라인 재생기를 만들고 {el, videoId, close} 를 돌려줍니다.
     containerEl 이 없으면 화면 전체 오버레이로 띄웁니다(검색 결과용). */
  function renderInlinePlayer(containerEl, videoId, title, opts) {
    opts = opts || {};
    if (typeof document === 'undefined' || !document) return null;
    var id = extractVideoId(videoId);
    if (!id) return null;
    ensureStyle();

    var host = containerEl;
    var overlay = false;
    if (!host || !host.appendChild) {
      host = document.createElement('div');
      host.className = 'jyt-overlay';
      document.body.appendChild(host);
      overlay = true;
    }
    if (host.classList) host.classList.add('jyt-host');

    var prev = host.querySelector ? host.querySelector('.jyt-player') : null;
    if (prev && prev.parentNode) prev.parentNode.removeChild(prev);

    var wrap = document.createElement('div');
    wrap.className = 'jyt-player';

    var bar = document.createElement('div');
    bar.className = 'jyt-bar';
    var tt = document.createElement('span');
    tt.className = 'jyt-title';
    tt.textContent = String(title || '유튜브 영상');
    tt.title = tt.textContent;
    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'jyt-close';
    closeBtn.setAttribute('aria-label', '재생기 닫기');
    closeBtn.textContent = '닫기';
    bar.appendChild(tt);
    bar.appendChild(closeBtn);

    var frame = document.createElement('div');
    frame.className = 'jyt-frame';
    var iframe = document.createElement('iframe');
    iframe.src = buildEmbedUrl(id, opts);
    iframe.setAttribute('title', tt.textContent);
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
    iframe.setAttribute('allowfullscreen', '');
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    frame.appendChild(iframe);

    wrap.appendChild(bar);
    wrap.appendChild(frame);
    host.appendChild(wrap);

    var api = {
      el: wrap,
      videoId: id,
      host: host,
      close: function () {
        if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
        if (overlay && host.parentNode) host.parentNode.removeChild(host);
        if (typeof opts.onClose === 'function') { try { opts.onClose(); } catch (e) { /* ignore */ } }
      }
    };

    function onKey(e) {
      if (e && (e.key === 'Escape' || e.keyCode === 27)) { api.close(); document.removeEventListener('keydown', onKey); }
    }
    closeBtn.addEventListener('click', function () {
      api.close();
      if (document.removeEventListener) document.removeEventListener('keydown', onKey);
    });
    if (overlay) {
      host.addEventListener('click', function (e) { if (e.target === host) api.close(); });
      document.addEventListener('keydown', onKey);
    }
    host.__jytPlayer = api;
    if (typeof opts.onReady === 'function') { try { opts.onReady(api); } catch (e) { /* ignore */ } }
    return api;
  }

  function closeInlinePlayer(containerEl) {
    if (containerEl && containerEl.__jytPlayer) { containerEl.__jytPlayer.close(); return true; }
    if (containerEl && containerEl.querySelector) {
      var p = containerEl.querySelector('.jyt-player');
      if (p && p.parentNode) { p.parentNode.removeChild(p); return true; }
    }
    return false;
  }

  /* ------------------------------------------------------------- 공개 API */
  var api = {
    version: CFG.version,
    config: CFG,
    DEFAULT_HANDLE: CFG.defaultHandle,

    setApiKey: setApiKey,
    getApiKey: getApiKey,
    clearApiKey: clearApiKey,
    hasApiKey: hasApiKey,
    maskKey: maskKey,

    fetchChannelData: fetchChannelData,
    fetchChannels: fetchChannels,
    searchVideos: searchVideos,

    buildEmbedUrl: buildEmbedUrl,
    renderInlinePlayer: renderInlinePlayer,
    closeInlinePlayer: closeInlinePlayer,
    extractVideoId: extractVideoId,

    normalizeSnapshot: ytNormalize,
    getSnapshot: function (opts) {
      return new Promise(function (resolve) {
        getSnapshot(opts, function (snap, from) { resolve({ snapshot: snap, from: from }); });
      });
    },
    setEndpoint: function (url) { lsSet(CFG.endpointLS, String(url || '')); return String(url || ''); },
    getEndpoint: function () { return String(lsGet(CFG.endpointLS) || ''); },
    clearCache: function () { lsDel(CFG.cacheLS); return true; },
    ttlMs: CFG.cacheTtlMs
  };

  return api;
});
