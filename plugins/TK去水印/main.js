import { ui, host, event } from '@aibox/sdk';
const hostUi = host.ui;

// ============================================================
// TK去水印 · 移植自海阔小程序「TK去水印APP」v10（作者 zhao）
// Config / API 两层逻辑保持原样，仅把同步 request/batchFetch 改为 host.network.fetch。
// ============================================================

const LAYZZ_TOKEN = 'rzwewdzrckc-auther-523dddWEed';
const UA = 'Mozilla/5.0 (Linux; Android 12; 22021211RC) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/99.0.4844.88 Mobile Safari/537.36';

const Config = {
  Wave1Size: 1,
  Wave1Timeout: 5000,
  Wave2Timeout: 9000,
  ParseTimeout: 9000,
  platforms: [
    { key: 'douyin', name: '抖音', hosts: ['v.douyin.com', 'www.douyin.com', 'douyin.com', 'iesdouyin.com'] },
    { key: 'kuaishou', name: '快手', hosts: ['v.kuaishou.com', 'www.kuaishou.com', 'kuaishou.com', 'chenzhongtech.com'] },
    { key: 'xiaohongshu', name: '小红书', hosts: ['xhslink.com', 'xiaohongshu.com', 'rednote.com'] },
    { key: 'bilibili', name: '哔哩哔哩', hosts: ['b23.tv', 'bilibili.com', 'bili2233.cn'] },
    { key: 'weibo', name: '微博', hosts: ['weibo.com', 'weibo.cn', 't.cn'] },
    { key: 'toutiao', name: '今日头条', hosts: ['toutiao.com', 'ixigua.com'] },
    { key: 'pipixia', name: '皮皮虾', hosts: ['pipix.com', 'ippzone.com'] },
    { key: 'zuiyou', name: '最右', hosts: ['izuiyou.com', 'xiaochuankeji.cn'] },
    { key: 'pear', name: '梨视频', hosts: ['pearvideo.com'] },
    { key: 'huoshan', name: '火山', hosts: ['huoshan.com', 'amemv.com'] }
  ],
  apis: {
    layzz: { name: 'Layzz', build: (u) => 'https://proxy.layzz.cn/lyz/getAnalyse?token=' + LAYZZ_TOKEN + '&link=' + encodeURIComponent(u) },
    hzb: { name: 'HZB', build: (u) => 'https://env-00jxt61dcse3.dev-hz.cloudbasefunction.cn/uil?a=' + encodeURIComponent(u) },
    spapi: { name: 'Spapi', build: (u) => 'https://api.spapi.cn/get?appkey=8f182a87bcb916a1882d16916dc41a18&url=' + encodeURIComponent(u) },
    bugpk: { name: 'BugPk', build: (u) => 'https://api.bugpk.com/api/short_videos?url=' + encodeURIComponent(u) },
    zm: { name: 'ZM', build: (u) => 'https://api.zm.io.vn/v1/social/autolink?apikey=rb2FQm&url=' + encodeURIComponent(u) }
  },
  chain: { pear: ['layzz', 'hzb'], huoshan: ['layzz', 'hzb'] },
  defaultChain: ['layzz', 'bugpk', 'hzb'],
  deepChain: ['spapi', 'zm'],
  prefKeys: ['auto', 'layzz', 'bugpk', 'hzb', 'spapi', 'zm']
};

Config.prefName = (k) => (k === 'auto' ? '自动' : (Config.apis[k] ? Config.apis[k].name : k));

Config.pickUrl = function (text) {
  const m = String(text || '').match(/https?:\/\/[^\s"'<>（）()【】\u4e00-\u9fa5]+/g);
  if (!m || !m.length) return '';
  let best = m[0];
  for (const s of m) if (s.length > best.length) best = s;
  return best.replace(/[，。、；：！？,.;:!?]+$/, '');
};

Config.platformOf = function (url) {
  const u = String(url || '').toLowerCase();
  for (const p of Config.platforms) for (const h of p.hosts) if (u.indexOf(h) >= 0) return p;
  return null;
};

Config.cleanUrl = (u) => String(u || '').replace('/playwm/', '/play/').replace('playwm', 'play');
Config.hasWatermark = (u) => { const s = String(u || '').toLowerCase(); return s.indexOf('/mps/logo/') >= 0 || s.indexOf('/playwm/') >= 0; };

// ------------------------------------------------------------
// API：各接口响应 → 统一结构
// ------------------------------------------------------------
const isArr = Array.isArray;
function empty(reason) {
  return { ok: false, api: '', apiName: '', title: '', cover: '', video: '', images: [], music: '', backup: [], live: [], quality: '', kind: '', reason: reason || '' };
}
function kindOf(o) { if (o.live.length) return 'live'; if (o.video) return 'video'; if (o.images.length) return 'image'; return ''; }
function pushImages(out, im) {
  if (isArr(im)) { for (const x of im) { const u = typeof x === 'string' ? x : (x && (x.url || x.image)); if (u) out.images.push(String(u)); } }
  else if (typeof im === 'string' && im) out.images.push(im);
}

const converters = {
  layzz(j) {
    if (String(j.code) !== '0001') return empty(j.message || ('code=' + j.code));
    const d = j.data || {}; const out = empty(); out.ok = true;
    out.title = d.desc || ''; out.cover = d.cover || ''; out.music = d.music || '';
    out.video = Config.cleanUrl(d.playAddr || '');
    if (isArr(d.videos)) {
      for (const v of d.videos) {
        const u = typeof v === 'string' ? v : (v && (v.url || v.playAddr)) || '';
        if (!u) continue;
        if (!out.video) out.video = Config.cleanUrl(u); else out.backup.push({ url: Config.cleanUrl(u), label: '' });
      }
    }
    pushImages(out, d.pics);
    return out;
  },
  hzb(j) {
    if (String(j.code) !== '200' && String(j.status) !== '101') return empty(j.message || (typeof j.data === 'string' ? j.data : ('code=' + j.code)));
    const d = j.data || {}; const out = empty(); out.ok = true;
    out.title = d.title || d.desc || ''; out.cover = d.image || d.cover || '';
    out.video = Config.cleanUrl(d.url || d.video || d.playAddr || '');
    pushImages(out, d.images);
    return out;
  },
  spapi(j) {
    if (String(j.status) !== '101') return empty(j.msg || ('status=' + j.status));
    const d = j.data || {}; const out = empty(); out.ok = true;
    out.title = d.title || ''; out.cover = d.image || '';
    out.video = Config.cleanUrl(d.video || d.url || '');
    pushImages(out, d.images);
    return out;
  },
  bugpk(j) {
    if (String(j.code) !== '200') return empty(j.msg || ('code=' + j.code));
    const d = j.data || {}; const out = empty(); out.ok = true;
    out.title = d.title || d.desc || ''; out.cover = d.cover || '';
    out.video = Config.cleanUrl(d.url || ''); out.quality = d.quality || '';
    if (d.music && d.music.url) out.music = d.music.url;
    pushImages(out, d.images);
    if (isArr(d.live_photo)) for (const lp of d.live_photo) if (lp && lp.image) out.live.push({ image: lp.image, video: Config.cleanUrl(lp.video || '') });
    if (isArr(d.video_backup)) for (const b of d.video_backup) if (b && b.url) out.backup.push({ url: Config.cleanUrl(b.url), label: b.quality || b.label || '' });
    return out;
  },
  zm(j) {
    if (j.error) return empty(j.message || '接口报错');
    const ms = isArr(j.medias) ? j.medias.filter((m) => m && m.url) : [];
    if (!ms.length) return empty('没有 medias');
    const out = empty(); out.ok = true; out.title = j.title || ''; out.cover = j.thumbnail || '';
    let best = null; let bestScore = -Infinity;
    for (const m of ms) {
      const q = String(m.quality || ''); let s = 0;
      if (q.indexOf('no_watermark') >= 0) s += 100; else if (q.indexOf('watermark') >= 0) s -= 100;
      s += (m.data_size || 0) / 1e6; if (m.type === 'video') s += 10;
      if (s > bestScore) { bestScore = s; best = m; }
    }
    out.video = Config.cleanUrl(best.url); out.quality = best.quality || '';
    for (const m of ms) if (m !== best) out.backup.push({ url: Config.cleanUrl(m.url), label: m.quality || '' });
    return out;
  }
};

async function callApi(key, link, timeoutMs) {
  const api = Config.apis[key];
  const t0 = Date.now();
  let r;
  if (!api) r = empty('接口不存在：' + key);
  else {
    try {
      const res = await host.network.fetch({ url: api.build(link), method: 'GET', headers: { 'User-Agent': UA }, timeoutMs });
      const text = res && res.bodyEncoding === 'utf8' ? String(res.body || '') : '';
      if (!text) r = empty('请求超时或无响应（HTTP ' + (res && res.status) + '）');
      else {
        let j = null; try { j = JSON.parse(text); } catch (e) { j = null; }
        if (!j) r = empty('返回不是 JSON：' + text.replace(/\s+/g, ' ').substring(0, 60));
        else r = converters[key](j);
      }
    } catch (e) {
      r = empty((e && e.message) || '请求失败');
    }
  }
  r.images = Array.from(new Set(r.images));
  r.kind = kindOf(r);
  if (r.ok && !r.kind) { r.ok = false; r.reason = '没有解析出直链或图集'; }
  r.api = key; r.apiName = Config.prefName(key);
  return { key, r, ms: Date.now() - t0 };
}

const hasVideo = (r) => r.ok && (!!r.video || r.live.length > 0);
const hasMedia = (r) => hasVideo(r) || (r.ok && r.images.length > 0);

async function runWave(keys, link, timeoutMs, wave, tried) {
  const results = await Promise.all(keys.map((k) => callApi(k, link, timeoutMs)));
  for (const x of results) tried.push({ api: x.key, apiName: x.r.apiName, ok: x.r.ok, reason: x.r.reason, ms: x.ms, wave });
  return results.map((x) => x.r);
}

// 与原版 API.parse 同语义：单接口 / 深挖 / Wave1 命中即返回 / Wave1 只有图先返回 / Wave2 兜底
async function parse(text, preferKey, deep) {
  const url = Config.pickUrl(text);
  if (!url) return { ok: false, data: empty('没找到链接'), tried: [], platform: '', cost: 0, url: '' };
  const plat = Config.platformOf(url);
  const platName = plat ? plat.name : '未知平台';
  let chain = preferKey && preferKey !== 'auto' ? [preferKey] : (Config.chain[plat ? plat.key : ''] || Config.defaultChain);
  const t0 = Date.now();
  const tried = [];
  const done = (ok, data, extra) => Object.assign({ ok, data, tried, platform: platName, cost: Date.now() - t0, url }, extra || {});

  if (chain.length === 1) {
    const [r] = await runWave(chain, url, Config.ParseTimeout, 1, tried);
    return r.ok ? done(true, r) : done(false, empty('该接口解析失败'));
  }
  if (deep) {
    const keys = chain.slice(Config.Wave1Size).concat(Config.deepChain.filter((k) => chain.indexOf(k) < 0));
    const rs = await runWave(keys, url, Config.Wave2Timeout, 2, tried);
    const hit = rs.find(hasVideo);
    return hit ? done(true, hit, { deepDone: true }) : done(false, empty('补抓未拿到视频/实况'), { deepDone: true });
  }
  const w1 = await runWave(chain.slice(0, Config.Wave1Size), url, Config.Wave1Timeout, 1, tried);
  const hit1 = w1.find(hasVideo);
  if (hit1) return done(true, hit1);
  let bestImage = w1.find(hasMedia) || null;
  if (bestImage) return done(true, bestImage, { needDeep: true });
  const w2 = await runWave(chain.slice(Config.Wave1Size), url, Config.Wave2Timeout, 2, tried);
  const hit2 = w2.find(hasVideo);
  if (hit2) return done(true, hit2);
  for (const r of w2) if (hasMedia(r) && (!bestImage || r.images.length > bestImage.images.length)) bestImage = r;
  return bestImage ? done(true, bestImage) : done(false, empty('全部接口失败'));
}

// ============================================================
// 界面状态
// ============================================================
let revision = 0;
const state = { input: '', apiKey: 'auto', loading: false, result: null };

function contentKeyOf(r) { return 'tkqsy:' + (r.url || '').replace(/[^A-Za-z0-9]/g, '').slice(-48); }

async function doParse(preferKey, deep) {
  if (!Config.pickUrl(state.input)) { await hostUi.toast({ message: '请先粘贴带 https:// 的分享链接', kind: 'warning' }); return; }
  state.loading = true;
  try { state.result = await parse(state.input, preferKey || state.apiKey, !!deep); }
  finally { state.loading = false; }
}

function videoRequest() { return { userAgent: UA }; }

async function openVideo(index) {
  const res = state.result; if (!res) return;
  const info = res.data;
  const lines = [];
  if (info.video) lines.push({ name: '无水印' + (info.quality ? ' ' + info.quality : ''), url: info.video });
  info.backup.forEach((b, i) => lines.push({ name: b.label || ('备选 ' + (i + 1)), url: b.url }));
  info.live.forEach((lv, i) => { if (lv.video) lines.push({ name: '实况 ' + (i + 1), url: lv.video }); });
  if (!lines.length) return;
  await host.viewer.open({
    schemaVersion: 1, kind: 'video', contentKey: contentKeyOf(res), title: info.title || 'TK去水印', coverUrl: info.cover || undefined,
    history: { mode: 'none' },
    sources: lines.slice(0, 8).map((l, i) => ({ key: 'line' + i, name: l.name, episodes: [{ key: 'ep0', title: l.name, source: { kind: 'url', url: l.url, mode: 'direct', request: videoRequest() } }] })),
    initialSourceIndex: Math.min(index || 0, Math.min(lines.length, 8) - 1),
    autoplay: true
  });
}

async function openImages(which) {
  const res = state.result; if (!res) return;
  const info = res.data;
  const pics = which === 'live' ? info.live.map((l) => l.image) : info.images;
  if (!pics.length) return;
  await host.viewer.open({
    schemaVersion: 1, kind: 'comic', contentKey: contentKeyOf(res) + ':' + which, title: info.title || '图集', history: { mode: 'none' },
    chapters: [{ key: which, title: which === 'live' ? '实况图' : '图集', source: { kind: 'images', images: pics.slice(0, 500).map((u) => ({ url: u, request: videoRequest() })) } }]
  });
}

async function downloadVideo() {
  const res = state.result; if (!res || !res.data.video) return;
  const info = res.data;
  const r = await host.downloads.create({
    schemaVersion: 1, kind: 'video', contentKey: contentKeyOf(res), episodeKey: 'main', title: info.title || 'TK去水印视频', episodeName: '无水印',
    coverUrl: info.cover || undefined,
    source: { kind: 'url', url: info.video, mode: 'direct', request: videoRequest() }
  });
  await hostUi.toast({ message: r && r.duplicate ? '已在下载列表中' : '已加入下载', kind: 'success' });
}

// ============================================================
// 渲染
// ============================================================
function controls() {
  return ui.section({
    key: 'ctl', title: 'TK去水印', subtitle: '粘贴抖音 / 快手 / B站 / 小红书等分享文本',
    children: [
      ui.textField({ key: 'ctl-input', label: '分享文本或链接', hint: '直接粘贴整段分享文案，如「复制打开抖音，看看…」', value: state.input, minLines: 2, maxLines: 5, clearable: true, submitLabel: '解析', onChanged: event('input'), onSubmitted: event('parse') }),
      ui.text({ key: 'ctl-api-label', text: '解析接口', textStyle: 'labelMedium', color: 'onSurfaceVariant' }),
      ui.chipGroup({ key: 'ctl-api', value: state.apiKey, options: Config.prefKeys.map((k) => ({ value: k, label: Config.prefName(k) })), onChanged: event('api') }),
      ui.row({ key: 'ctl-actions', gap: 'sm', children: [
        ui.button({ key: 'btn-parse', label: state.loading ? '解析中…' : '解析', icon: 'wand-sparkles', variant: 'filled', onTap: event('parse') }),
        ui.button({ key: 'btn-clear', label: '清除', icon: 'x', variant: 'text', onTap: event('clear') })
      ] })
    ]
  });
}

function resultNodes() {
  const res = state.result;
  if (state.loading) return [ui.loadingState({ key: 'loading', message: '正在请求解析接口…' })];
  if (!res) return [ui.emptyState({ key: 'empty', icon: 'clipboard-paste', title: '还没有解析', message: '粘贴分享文本后点「解析」' })];
  const nodes = [];
  const info = res.data;
  const tried = res.tried.map((t) => (t.ok ? '✓' : '✗') + t.apiName + '[波' + t.wave + '](' + t.ms + 'ms)').join('  ');

  if (!(res.ok && info.ok)) {
    nodes.push(ui.errorState({ key: 'fail', title: '解析失败', message: (res.platform ? '平台：' + res.platform + '。' : '') + (info.reason || ''), onRetry: event('parse') }));
    res.tried.forEach((t, i) => nodes.push(ui.listTile({ key: 'fail-' + i + '-' + t.api, icon: 'refresh-cw', title: '✗ ' + t.apiName + '  ' + t.ms + 'ms', subtitle: (t.reason || '无返回') + ' · 点此单独重试', onTap: event('retryApi', { api: t.api }) })));
    nodes.push(ui.notice({ key: 'fail-tips', tone: 'info', title: '常见原因', message: '1. 链接不完整，重新复制（需带 https://）\n2. 接口被平台封禁，换其它接口\n3. 小红书目前免费接口普遍失效\n4. 作品已删除或设为私密' }));
    return nodes;
  }

  const kindName = { video: '视频', image: '图集', live: '实况图文' }[info.kind] || '作品';
  const wm = info.kind === 'video' ? (Config.hasWatermark(info.video) ? ' · 仍含水印特征' : ' · 无水印') : '';
  nodes.push(ui.notice({ key: 'ok', tone: 'success', title: '解析成功 ' + res.platform + ' · ' + kindName + ' · ' + info.apiName + wm, message: '耗时 ' + (res.cost / 1000).toFixed(1) + 's' + (info.quality ? ' · 画质 ' + info.quality : '') }));
  if (info.title) nodes.push(ui.text({ key: 'title', text: info.title, textStyle: 'bodyLarge' }));
  if (info.cover) nodes.push(ui.image({ key: 'cover', url: info.cover, aspectRatio: 0.75, radius: 'card', fit: 'cover', preview: true }));

  if (res.needDeep) nodes.push(ui.notice({ key: 'deep', tone: 'warning', title: '已先给出图集', message: '需要视频或实况视频时可补抓（约 12 秒）', action: { label: '补抓视频/实况', onTap: event('deep') } }));

  const actions = [];
  if (info.video || info.live.some((l) => l.video)) actions.push(ui.button({ key: 'act-play', label: '播放', icon: 'play', variant: 'filled', onTap: event('play', { index: 0 }) }));
  if (info.video) actions.push(ui.button({ key: 'act-dl', label: '下载', icon: 'download', variant: 'tonal', onTap: event('download') }));
  if (info.images.length) actions.push(ui.button({ key: 'act-pics', label: '图集 ' + info.images.length + ' 张', icon: 'images', variant: 'tonal', onTap: event('pics', { which: 'images' }) }));
  if (info.live.length) actions.push(ui.button({ key: 'act-live', label: '实况图 ' + info.live.length + ' 组', icon: 'aperture', variant: 'tonal', onTap: event('pics', { which: 'live' }) }));
  if (actions.length) nodes.push(ui.wrap({ key: 'acts', gap: 'sm', children: actions }));

  const extraLines = [];
  const base = info.video ? 1 : 0;
  info.backup.forEach((b, i) => extraLines.push(ui.listTile({ key: 'bk-' + i, icon: 'film', title: b.label || ('备选 ' + (i + 1)), subtitle: '用原生播放器播放该档', showChevron: true, onTap: event('play', { index: base + i }) })));
  info.live.forEach((lv, i) => { if (lv.video) extraLines.push(ui.listTile({ key: 'lv-' + i, icon: 'aperture', title: '实况视频 ' + (i + 1), showChevron: true, onTap: event('play', { index: base + info.backup.length + i }) })); });
  if (extraLines.length) nodes.push(ui.section({ key: 'lines', title: '其它画质 / 实况', children: extraLines.slice(0, 7) }));

  if (tried) nodes.push(ui.text({ key: 'tried', text: '各接口耗时：' + tried, textStyle: 'bodySmall', color: 'onSurfaceVariant' }));
  return nodes;
}

function buildDocument(context) {
  return {
    schemaVersion: 1,
    revision: String(++revision),
    surfaceId: context.surfaceId,
    root: ui.scroll({ key: 'root', padding: 'md', gap: 'lg', children: [controls()].concat(resultNodes()) })
  };
}

export async function render(context) {
  return buildDocument(context);
}

export async function onEvent(value, context) {
  const name = value && value.name;
  const p = (value && value.payload) || {};
  try {
    if (name === 'input') state.input = String(p.value || '');
    else if (name === 'api') state.apiKey = String(p.value || 'auto');
    else if (name === 'clear') { state.input = ''; state.result = null; }
    else if (name === 'parse') await doParse();
    else if (name === 'retryApi') await doParse(String(p.api || ''));
    else if (name === 'deep') await doParse('auto', true);
    else if (name === 'play') await openVideo(Number(p.index || 0));
    else if (name === 'pics') await openImages(String(p.which || 'images'));
    else if (name === 'download') await downloadVideo();
  } catch (e) {
    await hostUi.toast({ message: (e && e.message) || '操作失败', kind: 'error' });
  }
  return null;
}

export async function dispose() {
  state.result = null;
}
