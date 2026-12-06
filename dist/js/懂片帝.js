/* @header({ searchable: 1, filterable: 1, quickSearch: 1, title: '懂片帝', '类型': '影视', lang: 'ds' }) */
// 懂片帝 (dongpian29.com) DS 源
// 站点为 React SPA + 签名 API（x-ai-movie-* 头 + HMAC-SHA256 签名）
// 签名串格式：METHOD\nPATH+QUERY\ntimestamp\nnonce，密钥为前端内置常量
// 数据链路：
//   首页  GET /v1/feed/home?scope=public&mode=preview&sections=3&cards=10
//   分类  GET /v1/browse/catalog?kind={kind}&sort=&window=&genre=&area=&year=&page=&limit=
//   搜索  GET /v1/browse/catalog?q={kw}&page=&limit=
//   详情  GET /v1/catalog/{id}
//   播放  GET /v1/playback/resolve/{episode_token}  → line_options[]
//         直链线路直接可用；resolve_ticket 线路需 POST /v1/playback/resolve-line {ticket}
//
// v1.0.1 修复：列表处理器 一级/搜索 不再调用 setResult（真机沙箱仅在详情上下文提供，
//             会导致分类页与搜索页空白），改为直接返回数组；新增 _log() 安全日志与
//             集名规范化 _epName()；一级/搜索增加空结果重试一次，应对偶发请求失败。
var SITE = 'https://dongpian29.com';
var SIGN_SECRET = '8b9a908a05eac640e1ee06f52acaa741bfe4ba9e004eeffdbeb635e532e06666';
var CLIENT_NAME = 'movie-search-frontend';
var CLIENT_VERSION = '1.0.0';
var BUILD_VERSION = 'dongpiandi-v2026.09.18.3-1b60ec6ec254-web';
var PROTOCOL_VERSION = '2026-07-05.library-v2.playback-v1';
var UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';

// 安全日志：真机沙箱可能不注入 log，直接调用会抛异常导致处理器整体失败
function _log(m) {
    try { if (typeof log === 'function') log(m); } catch (e) { }
}

// 集名规范化：站点/接口给的集名可能是纯数字，统一补成「第N集」；其余原样保留
function _epName(txt, n) {
    var t = String(txt == null ? '' : txt).replace(/[#$]/g, '').replace(/\s+/g, ' ').trim();
    if (!t) return '第' + n + '集';
    if (/^\d+$/.test(t)) return '第' + t + '集';
    return t;
}

var _CRYPTO = null;
function _cryp() {
    if (!_CRYPTO) {
        try { _CRYPTO = require('node:crypto'); } catch (e) { _CRYPTO = require('crypto'); }
    }
    return _CRYPTO;
}
function _nonce() { return _cryp().randomBytes(16).toString('hex'); }
function _hmac(msg) {
    return _cryp().createHmac('sha256', SIGN_SECRET).update(String(msg), 'utf8').digest('hex');
}
function _signHeaders(pathWithQuery) {
    var ts = String(Date.now());
    var nc = _nonce();
    var sig = _hmac(['GET', pathWithQuery, ts, nc].join('\n'));
    return {
        'accept': 'application/json',
        'x-ai-movie-client-name': CLIENT_NAME,
        'x-ai-movie-client-version': CLIENT_VERSION,
        'x-ai-movie-build-version': BUILD_VERSION,
        'x-ai-movie-protocol-version': PROTOCOL_VERSION,
        'x-ai-movie-timestamp': ts,
        'x-ai-movie-nonce': nc,
        'x-ai-movie-signature': sig,
        'User-Agent': UA,
        'Referer': SITE + '/',
        'Origin': SITE
    };
}
function _postSignHeaders(pathWithQuery) {
    var ts = String(Date.now());
    var nc = _nonce();
    var sig = _hmac(['POST', pathWithQuery, ts, nc].join('\n'));
    return {
        'accept': 'application/json',
        'content-type': 'application/json',
        'x-ai-movie-client-name': CLIENT_NAME,
        'x-ai-movie-client-version': CLIENT_VERSION,
        'x-ai-movie-build-version': BUILD_VERSION,
        'x-ai-movie-protocol-version': PROTOCOL_VERSION,
        'x-ai-movie-timestamp': ts,
        'x-ai-movie-nonce': nc,
        'x-ai-movie-signature': sig,
        'User-Agent': UA,
        'Referer': SITE + '/',
        'Origin': SITE
    };
}

var _cache = {};
function _cacheGet(key) {
    var hit = _cache[key];
    if (hit && (Date.now() - hit.ts) < 180000) return hit.value;
    return null;
}
function _cacheSet(key, value) {
    _cache[key] = { ts: Date.now(), value: value };
    return value;
}

async function _apiGet(pathWithQuery) {
    var cached = _cacheGet(pathWithQuery);
    if (cached) return cached;
    try {
        var resp = await fetch(SITE + pathWithQuery, {
            method: 'GET',
            headers: _signHeaders(pathWithQuery)
        });
        if (!resp || resp.status !== 200) {
            _log('懂片帝 GET ' + pathWithQuery + ' status=' + (resp ? resp.status : 'null'));
            return null;
        }
        var txt = await resp.text();
        var json = JSON.parse(txt);
        return _cacheSet(pathWithQuery, json);
    } catch (e) {
        _log('懂片帝 GET 失败 ' + pathWithQuery + ': ' + (e && e.message ? e.message : e));
        return null;
    }
}

async function _apiPost(pathWithQuery, body) {
    try {
        var resp = await fetch(SITE + pathWithQuery, {
            method: 'POST',
            headers: _postSignHeaders(pathWithQuery),
            body: JSON.stringify(body || {})
        });
        if (!resp) return null;
        var txt = await resp.text();
        if (resp.status !== 200 && resp.status !== 201) {
            _log('懂片帝 POST ' + pathWithQuery + ' status=' + resp.status + ' body=' + String(txt).slice(0, 160));
            return null;
        }
        return JSON.parse(txt);
    } catch (e) {
        _log('懂片帝 POST 失败 ' + pathWithQuery + ': ' + (e && e.message ? e.message : e));
        return null;
    }
}

// ============ 列表映射 ============
function _mapCards(cards) {
    var out = [];
    if (!cards || !cards.length) return out;
    for (var i = 0; i < cards.length; i++) {
        var c = cards[i];
        if (!c || !c.id) continue;
        var remarks = c.remarks || '';
        if (!remarks) {
            var bits = [];
            if (c.year) bits.push(String(c.year));
            if (c.area) bits.push(c.area);
            remarks = bits.join(' · ');
        }
        if (!remarks && c.content_kind) remarks = c.content_kind;
        out.push({
            'vod_id': c.id,
            'vod_name': c.title || '',
            'vod_pic': c.poster_url || c.carousel_url || c.backdrop_url || '',
            'vod_remarks': remarks
        });
    }
    return out;
}

function _kindOf(tid) {
    var t = String(tid || '').trim();
    if (!t) return 'movie';
    var map = {
        '电影': 'movie', 'movie': 'movie',
        '电视剧': 'series', '剧集': 'series', 'series': 'series',
        '短剧': 'short_drama', 'short_drama': 'short_drama',
        '动漫': 'anime', 'anime': 'anime',
        '综艺': 'variety', 'variety': 'variety',
        '纪录片': 'documentary', 'documentary': 'documentary',
        '体育': 'sports', 'sports': 'sports'
    };
    return map[t] || t;
}

function _browseQuery(kind, pg, ext, q) {
    var parts = ['kind=' + encodeURIComponent(kind)];
    if (q) parts.push('q=' + encodeURIComponent(q));
    var sort = (ext && ext.sort) ? ext.sort : 'latest';
    parts.push('sort=' + encodeURIComponent(sort));
    if (sort === 'trending') {
        parts.push('window=' + encodeURIComponent((ext && ext.window) ? ext.window : 'week'));
    }
    if (ext && ext.genre) parts.push('genre=' + encodeURIComponent(ext.genre));
    if (ext && ext.area) parts.push('area=' + encodeURIComponent(ext.area));
    if (ext && ext.year) parts.push('year=' + encodeURIComponent(ext.year));
    parts.push('page=' + (pg || 1));
    parts.push('limit=30');
    return '/v1/browse/catalog?' + parts.join('&');
}

// ============ 处理器 ============
async function 推荐() {
    try {
        var data = await _apiGet('/v1/feed/home?scope=public&mode=preview&sections=3&cards=10');
        if (data && data.sections && data.sections.length) {
            var all = [];
            var seen = {};
            for (var i = 0; i < data.sections.length; i++) {
                var cards = data.sections[i].cards || [];
                for (var j = 0; j < cards.length; j++) {
                    var c = cards[j];
                    if (!c || !c.id || seen[c.id]) continue;
                    seen[c.id] = 1;
                    all.push(c);
                }
            }
            var list = _mapCards(all);
            if (list.length) return list;
        }
    } catch (e) { _log('懂片帝推荐失败: ' + e); }
    // 兜底：热播电影
    try {
        var fb = await _apiGet(_browseQuery('movie', 1, { sort: 'trending', window: 'week' }, null));
        if (fb && fb.cards) return _mapCards(fb.cards);
    } catch (e2) { _log('懂片帝推荐兜底失败: ' + e2); }
    return [];
}

async function 一级(tid, pg, filter, extend) {
    var videos = [];
    try {
        var kind = _kindOf(tid);
        var data = await _apiGet(_browseQuery(kind, pg, extend || {}, null));
        if (data && data.cards) videos = _mapCards(data.cards);
        // 偶发空结果重试一次（失败请求不入缓存，重试会真实重连）
        if (!videos.length) {
            var data2 = await _apiGet(_browseQuery(kind, pg, extend || {}, null));
            if (data2 && data2.cards) videos = _mapCards(data2.cards);
        }
    } catch (e) { _log('懂片帝一级失败: ' + e); }
    // 列表类处理器必须直接返回数组，不能调用 setResult（真机沙箱仅详情上下文提供）
    return videos || [];
}

async function 二级(ids) {
    try {
        var vid = String(ids[0] || '').split('/')[0];
        if (!vid) return {};
        var data = await _apiGet('/v1/catalog/' + encodeURIComponent(vid));
        if (!data || !data.id) return {};
        var detail = {
            'vod_id': data.id,
            'vod_name': data.title || '',
            'vod_pic': data.poster_url || '',
            'vod_year': data.year ? String(data.year) : '',
            'vod_area': data.area || '',
            'vod_lang': data.language || '',
            'vod_actor': (data.actors || []).join(','),
            'vod_director': (data.directors || []).join(','),
            'vod_content': String(data.description || '').trim(),
            'vod_remarks': data.remarks || ''
        };
        var genres = data.genres || [];
        if (genres.length) detail['vod_class'] = genres.slice(0, 6).join(',');

        var eps = data.episodes || [];
        var names = [], tokens = [];
        for (var i = 0; i < eps.length; i++) {
            var ep = eps[i];
            if (!ep || !ep.token) continue;
            var label = _epName(ep.title, ep.number || (i + 1));
            names.push(label);
            tokens.push(ep.token);
        }
        if (tokens.length) {
            detail['vod_play_from'] = '懂片帝';
            detail['vod_play_url'] = names.map(function (n, idx) {
                return n + '$' + tokens[idx];
            }).join('#');
        }
        return detail;
    } catch (e) { _log('懂片帝二级失败: ' + e); }
    return {};
}

async function 搜索(wd, quick, pg) {
    var videos = [];
    try {
        var kw = String(wd || '').trim();
        if (!kw) return [];
        var data = await _apiGet(_browseQuery('', pg, {}, kw).replace('kind=&', ''));
        if (data && data.cards) videos = _mapCards(data.cards);
        // 偶发空结果重试一次
        if (!videos.length) {
            var data2 = await _apiGet(_browseQuery('', pg, {}, kw).replace('kind=&', ''));
            if (data2 && data2.cards) videos = _mapCards(data2.cards);
        }
    } catch (e) { _log('懂片帝搜索失败: ' + e); }
    // 列表类处理器必须直接返回数组，不能调用 setResult
    return videos || [];
}

async function lazy(flag, id, flags) {
    var token = String(id || '').trim();
    if (!token) return { 'parse': 0, 'playUrl': '', 'url': '' };
    try {
        var data = await _apiGet('/v1/playback/resolve/' + encodeURIComponent(token));
        var lines = (data && data.line_options) ? data.line_options : [];
        if (!lines.length) return { 'parse': 0, 'playUrl': '', 'url': '' };

        // 线路优先级：直链线路优先（无需登录），票据线路兜底
        // 站点 /v1/playback/resolve-line 需要登录态，未登录会返回
        // 401 playback_user_session_required（该内容需要登录后播放），
        // 因此只在没有直链线路时才尝试票据线路。
        var tickets = [], directs = [];
        for (var i = 0; i < lines.length; i++) {
            var l = lines[i];
            if (!l || !l.url) continue;
            if (String(l.url_kind) === 'resolve_ticket' || String(l.url).indexOf('resolve://') === 0) tickets.push(l);
            else if (String(l.url).indexOf('http') === 0) directs.push(l);
        }

        var playHeader = {
            'User-Agent': UA,
            'Referer': SITE + '/',
            'Origin': SITE
        };

        // 1) 直链线路优先（无需登录，最稳）
        for (var d = 0; d < directs.length; d++) {
            var du = String(directs[d].url);
            if (du.indexOf('http') === 0) {
                return { 'parse': 0, 'playUrl': '', 'url': du, 'header': playHeader };
            }
        }
        // 2) 无直链时回退票据线路（需登录态，未登录会 401）
        for (var t = 0; t < tickets.length; t++) {
            var tk = String(tickets[t].url).replace('resolve://', '');
            var r = await _apiPost('/v1/playback/resolve-line', { 'ticket': tk });
            var url = r && r.line && r.line.url ? String(r.line.url) : '';
            if (url && url.indexOf('http') === 0) {
                return { 'parse': 0, 'playUrl': '', 'url': url, 'header': playHeader };
            }
        }
        return { 'parse': 0, 'playUrl': '', 'url': '' };
    } catch (e) { _log('懂片帝播放解析失败: ' + e); }
    return { 'parse': 0, 'playUrl': '', 'url': '' };
}

var _YEARS = [{ 'n': '全部', 'v': '' }, { 'n': '2026', 'v': '2026' }, { 'n': '2025', 'v': '2025' }, { 'n': '2024', 'v': '2024' }, { 'n': '2023', 'v': '2023' }, { 'n': '2022', 'v': '2022' }, { 'n': '2021', 'v': '2021' }, { 'n': '2020', 'v': '2020' }, { 'n': '2019', 'v': '2019' }, { 'n': '2018', 'v': '2018' }, { 'n': '2017', 'v': '2017' }, { 'n': '2016', 'v': '2016' }, { 'n': '2015', 'v': '2015' }, { 'n': '2014', 'v': '2014' }, { 'n': '2013', 'v': '2013' }, { 'n': '2012', 'v': '2012' }, { 'n': '2011', 'v': '2011' }, { 'n': '2010', 'v': '2010' }];
var _AREAS = [{ 'n': '全部', 'v': '' }, { 'n': '中国大陆', 'v': '中国大陆' }, { 'n': '中国香港', 'v': '中国香港' }, { 'n': '中国台湾', 'v': '中国台湾' }, { 'n': '美国', 'v': '美国' }, { 'n': '韩国', 'v': '韩国' }, { 'n': '日本', 'v': '日本' }, { 'n': '英国', 'v': '英国' }, { 'n': '法国', 'v': '法国' }, { 'n': '德国', 'v': '德国' }, { 'n': '泰国', 'v': '泰国' }, { 'n': '印度', 'v': '印度' }, { 'n': '其他', 'v': '其他' }];
var _GENRES = [{ 'n': '全部', 'v': '' }, { 'n': '喜剧', 'v': '喜剧' }, { 'n': '爱情', 'v': '爱情' }, { 'n': '动作', 'v': '动作' }, { 'n': '科幻', 'v': '科幻' }, { 'n': '恐怖', 'v': '恐怖' }, { 'n': '剧情', 'v': '剧情' }, { 'n': '战争', 'v': '战争' }, { 'n': '犯罪', 'v': '犯罪' }, { 'n': '悬疑', 'v': '悬疑' }, { 'n': '动画', 'v': '动画' }, { 'n': '冒险', 'v': '冒险' }, { 'n': '奇幻', 'v': '奇幻' }, { 'n': '武侠', 'v': '武侠' }, { 'n': '古装', 'v': '古装' }, { 'n': '家庭', 'v': '家庭' }, { 'n': '历史', 'v': '历史' }, { 'n': '传记', 'v': '传记' }, { 'n': '运动', 'v': '运动' }, { 'n': '惊悚', 'v': '惊悚' }, { 'n': '灾难', 'v': '灾难' }, { 'n': '纪录', 'v': '纪录' }, { 'n': '短片', 'v': '短片' }];
var _SORTS = [{ 'n': '最新', 'v': 'latest' }, { 'n': '最热', 'v': 'trending' }];
var _WINDOWS = [{ 'n': '日榜', 'v': 'day' }, { 'n': '周榜', 'v': 'week' }, { 'n': '月榜', 'v': 'month' }];
var _FILTER = {
    '电影': [{ 'key': 'sort', 'name': '排序', 'value': _SORTS }, { 'key': 'window', 'name': '榜单', 'value': _WINDOWS }, { 'key': 'genre', 'name': '类型', 'value': _GENRES }, { 'key': 'area', 'name': '地区', 'value': _AREAS }, { 'key': 'year', 'name': '年份', 'value': _YEARS }],
    '电视剧': [{ 'key': 'sort', 'name': '排序', 'value': _SORTS }, { 'key': 'window', 'name': '榜单', 'value': _WINDOWS }, { 'key': 'genre', 'name': '类型', 'value': _GENRES }, { 'key': 'area', 'name': '地区', 'value': _AREAS }, { 'key': 'year', 'name': '年份', 'value': _YEARS }],
    '短剧': [{ 'key': 'sort', 'name': '排序', 'value': _SORTS }, { 'key': 'window', 'name': '榜单', 'value': _WINDOWS }, { 'key': 'genre', 'name': '类型', 'value': _GENRES }, { 'key': 'area', 'name': '地区', 'value': _AREAS }, { 'key': 'year', 'name': '年份', 'value': _YEARS }],
    '动漫': [{ 'key': 'sort', 'name': '排序', 'value': _SORTS }, { 'key': 'window', 'name': '榜单', 'value': _WINDOWS }, { 'key': 'genre', 'name': '类型', 'value': _GENRES }, { 'key': 'area', 'name': '地区', 'value': _AREAS }, { 'key': 'year', 'name': '年份', 'value': _YEARS }],
    '综艺': [{ 'key': 'sort', 'name': '排序', 'value': _SORTS }, { 'key': 'window', 'name': '榜单', 'value': _WINDOWS }, { 'key': 'genre', 'name': '类型', 'value': _GENRES }, { 'key': 'area', 'name': '地区', 'value': _AREAS }, { 'key': 'year', 'name': '年份', 'value': _YEARS }],
    '纪录片': [{ 'key': 'sort', 'name': '排序', 'value': _SORTS }, { 'key': 'window', 'name': '榜单', 'value': _WINDOWS }, { 'key': 'genre', 'name': '类型', 'value': _GENRES }, { 'key': 'area', 'name': '地区', 'value': _AREAS }, { 'key': 'year', 'name': '年份', 'value': _YEARS }],
    '体育': [{ 'key': 'sort', 'name': '排序', 'value': _SORTS }, { 'key': 'window', 'name': '榜单', 'value': _WINDOWS }, { 'key': 'genre', 'name': '类型', 'value': _GENRES }, { 'key': 'area', 'name': '地区', 'value': _AREAS }, { 'key': 'year', 'name': '年份', 'value': _YEARS }]
};

var rule = {
    类型: '影视',
    title: '懂片帝',
    version: '1.0.1',
    host: 'https://dongpian29.com',
    url: '/v1/browse/catalog',
    headers: {
        'User-Agent': UA,
        'Referer': 'https://dongpian29.com/'
    },
    searchable: 1,
    filterable: 1,
    quickSearch: 1,
    timeout: 20000,
    class_name: '电影&电视剧&短剧&动漫&综艺&纪录片&体育',
    class_url: '电影&电视剧&短剧&动漫&综艺&纪录片&体育',
    filter: {
        '电影': [{ 'key': 'sort', 'name': '排序', 'value': [{ 'n': '最新', 'v': 'latest' }, { 'n': '最热', 'v': 'trending' }] }, { 'key': 'window', 'name': '榜单', 'value': [{ 'n': '日榜', 'v': 'day' }, { 'n': '周榜', 'v': 'week' }, { 'n': '月榜', 'v': 'month' }] }, { 'key': 'genre', 'name': '类型', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '喜剧', 'v': '喜剧' }, { 'n': '爱情', 'v': '爱情' }, { 'n': '动作', 'v': '动作' }, { 'n': '科幻', 'v': '科幻' }, { 'n': '恐怖', 'v': '恐怖' }, { 'n': '剧情', 'v': '剧情' }, { 'n': '战争', 'v': '战争' }, { 'n': '犯罪', 'v': '犯罪' }, { 'n': '悬疑', 'v': '悬疑' }, { 'n': '动画', 'v': '动画' }, { 'n': '冒险', 'v': '冒险' }, { 'n': '奇幻', 'v': '奇幻' }, { 'n': '武侠', 'v': '武侠' }, { 'n': '古装', 'v': '古装' }, { 'n': '家庭', 'v': '家庭' }, { 'n': '历史', 'v': '历史' }, { 'n': '传记', 'v': '传记' }, { 'n': '运动', 'v': '运动' }, { 'n': '惊悚', 'v': '惊悚' }, { 'n': '灾难', 'v': '灾难' }, { 'n': '纪录', 'v': '纪录' }, { 'n': '短片', 'v': '短片' }] }, { 'key': 'area', 'name': '地区', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '中国大陆', 'v': '中国大陆' }, { 'n': '中国香港', 'v': '中国香港' }, { 'n': '中国台湾', 'v': '中国台湾' }, { 'n': '美国', 'v': '美国' }, { 'n': '韩国', 'v': '韩国' }, { 'n': '日本', 'v': '日本' }, { 'n': '英国', 'v': '英国' }, { 'n': '法国', 'v': '法国' }, { 'n': '德国', 'v': '德国' }, { 'n': '泰国', 'v': '泰国' }, { 'n': '印度', 'v': '印度' }, { 'n': '其他', 'v': '其他' }] }, { 'key': 'year', 'name': '年份', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '2026', 'v': '2026' }, { 'n': '2025', 'v': '2025' }, { 'n': '2024', 'v': '2024' }, { 'n': '2023', 'v': '2023' }, { 'n': '2022', 'v': '2022' }, { 'n': '2021', 'v': '2021' }, { 'n': '2020', 'v': '2020' }, { 'n': '2019', 'v': '2019' }, { 'n': '2018', 'v': '2018' }, { 'n': '2017', 'v': '2017' }, { 'n': '2016', 'v': '2016' }, { 'n': '2015', 'v': '2015' }, { 'n': '2014', 'v': '2014' }, { 'n': '2013', 'v': '2013' }, { 'n': '2012', 'v': '2012' }, { 'n': '2011', 'v': '2011' }, { 'n': '2010', 'v': '2010' }] }],
        '电视剧': [{ 'key': 'sort', 'name': '排序', 'value': [{ 'n': '最新', 'v': 'latest' }, { 'n': '最热', 'v': 'trending' }] }, { 'key': 'window', 'name': '榜单', 'value': [{ 'n': '日榜', 'v': 'day' }, { 'n': '周榜', 'v': 'week' }, { 'n': '月榜', 'v': 'month' }] }, { 'key': 'genre', 'name': '类型', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '喜剧', 'v': '喜剧' }, { 'n': '爱情', 'v': '爱情' }, { 'n': '动作', 'v': '动作' }, { 'n': '科幻', 'v': '科幻' }, { 'n': '恐怖', 'v': '恐怖' }, { 'n': '剧情', 'v': '剧情' }, { 'n': '战争', 'v': '战争' }, { 'n': '犯罪', 'v': '犯罪' }, { 'n': '悬疑', 'v': '悬疑' }, { 'n': '动画', 'v': '动画' }, { 'n': '冒险', 'v': '冒险' }, { 'n': '奇幻', 'v': '奇幻' }, { 'n': '武侠', 'v': '武侠' }, { 'n': '古装', 'v': '古装' }, { 'n': '家庭', 'v': '家庭' }, { 'n': '历史', 'v': '历史' }, { 'n': '传记', 'v': '传记' }, { 'n': '运动', 'v': '运动' }, { 'n': '惊悚', 'v': '惊悚' }, { 'n': '灾难', 'v': '灾难' }, { 'n': '纪录', 'v': '纪录' }, { 'n': '短片', 'v': '短片' }] }, { 'key': 'area', 'name': '地区', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '中国大陆', 'v': '中国大陆' }, { 'n': '中国香港', 'v': '中国香港' }, { 'n': '中国台湾', 'v': '中国台湾' }, { 'n': '美国', 'v': '美国' }, { 'n': '韩国', 'v': '韩国' }, { 'n': '日本', 'v': '日本' }, { 'n': '英国', 'v': '英国' }, { 'n': '法国', 'v': '法国' }, { 'n': '德国', 'v': '德国' }, { 'n': '泰国', 'v': '泰国' }, { 'n': '印度', 'v': '印度' }, { 'n': '其他', 'v': '其他' }] }, { 'key': 'year', 'name': '年份', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '2026', 'v': '2026' }, { 'n': '2025', 'v': '2025' }, { 'n': '2024', 'v': '2024' }, { 'n': '2023', 'v': '2023' }, { 'n': '2022', 'v': '2022' }, { 'n': '2021', 'v': '2021' }, { 'n': '2020', 'v': '2020' }, { 'n': '2019', 'v': '2019' }, { 'n': '2018', 'v': '2018' }, { 'n': '2017', 'v': '2017' }, { 'n': '2016', 'v': '2016' }, { 'n': '2015', 'v': '2015' }, { 'n': '2014', 'v': '2014' }, { 'n': '2013', 'v': '2013' }, { 'n': '2012', 'v': '2012' }, { 'n': '2011', 'v': '2011' }, { 'n': '2010', 'v': '2010' }] }],
        '短剧': [{ 'key': 'sort', 'name': '排序', 'value': [{ 'n': '最新', 'v': 'latest' }, { 'n': '最热', 'v': 'trending' }] }, { 'key': 'window', 'name': '榜单', 'value': [{ 'n': '日榜', 'v': 'day' }, { 'n': '周榜', 'v': 'week' }, { 'n': '月榜', 'v': 'month' }] }, { 'key': 'year', 'name': '年份', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '2026', 'v': '2026' }, { 'n': '2025', 'v': '2025' }, { 'n': '2024', 'v': '2024' }, { 'n': '2023', 'v': '2023' }, { 'n': '2022', 'v': '2022' }, { 'n': '2021', 'v': '2021' }, { 'n': '2020', 'v': '2020' }] }],
        '动漫': [{ 'key': 'sort', 'name': '排序', 'value': [{ 'n': '最新', 'v': 'latest' }, { 'n': '最热', 'v': 'trending' }] }, { 'key': 'window', 'name': '榜单', 'value': [{ 'n': '日榜', 'v': 'day' }, { 'n': '周榜', 'v': 'week' }, { 'n': '月榜', 'v': 'month' }] }, { 'key': 'area', 'name': '地区', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '中国大陆', 'v': '中国大陆' }, { 'n': '日本', 'v': '日本' }, { 'n': '美国', 'v': '美国' }, { 'n': '韩国', 'v': '韩国' }, { 'n': '其他', 'v': '其他' }] }, { 'key': 'year', 'name': '年份', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '2026', 'v': '2026' }, { 'n': '2025', 'v': '2025' }, { 'n': '2024', 'v': '2024' }, { 'n': '2023', 'v': '2023' }, { 'n': '2022', 'v': '2022' }, { 'n': '2021', 'v': '2021' }, { 'n': '2020', 'v': '2020' }, { 'n': '2019', 'v': '2019' }, { 'n': '2018', 'v': '2018' }] }],
        '综艺': [{ 'key': 'sort', 'name': '排序', 'value': [{ 'n': '最新', 'v': 'latest' }, { 'n': '最热', 'v': 'trending' }] }, { 'key': 'window', 'name': '榜单', 'value': [{ 'n': '日榜', 'v': 'day' }, { 'n': '周榜', 'v': 'week' }, { 'n': '月榜', 'v': 'month' }] }, { 'key': 'area', 'name': '地区', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '中国大陆', 'v': '中国大陆' }, { 'n': '中国香港', 'v': '中国香港' }, { 'n': '中国台湾', 'v': '中国台湾' }, { 'n': '韩国', 'v': '韩国' }, { 'n': '日本', 'v': '日本' }, { 'n': '美国', 'v': '美国' }, { 'n': '其他', 'v': '其他' }] }, { 'key': 'year', 'name': '年份', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '2026', 'v': '2026' }, { 'n': '2025', 'v': '2025' }, { 'n': '2024', 'v': '2024' }, { 'n': '2023', 'v': '2023' }, { 'n': '2022', 'v': '2022' }, { 'n': '2021', 'v': '2021' }, { 'n': '2020', 'v': '2020' }, { 'n': '2019', 'v': '2019' }, { 'n': '2018', 'v': '2018' }] }],
        '纪录片': [{ 'key': 'sort', 'name': '排序', 'value': [{ 'n': '最新', 'v': 'latest' }, { 'n': '最热', 'v': 'trending' }] }, { 'key': 'window', 'name': '榜单', 'value': [{ 'n': '日榜', 'v': 'day' }, { 'n': '周榜', 'v': 'week' }, { 'n': '月榜', 'v': 'month' }] }, { 'key': 'year', 'name': '年份', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '2026', 'v': '2026' }, { 'n': '2025', 'v': '2025' }, { 'n': '2024', 'v': '2024' }, { 'n': '2023', 'v': '2023' }, { 'n': '2022', 'v': '2022' }, { 'n': '2021', 'v': '2021' }, { 'n': '2020', 'v': '2020' }] }],
        '体育': [{ 'key': 'sort', 'name': '排序', 'value': [{ 'n': '最新', 'v': 'latest' }, { 'n': '最热', 'v': 'trending' }] }, { 'key': 'window', 'name': '榜单', 'value': [{ 'n': '日榜', 'v': 'day' }, { 'n': '周榜', 'v': 'week' }, { 'n': '月榜', 'v': 'month' }] }]
    },
    '推荐': 推荐,
    '一级': 一级,
    '二级': 二级,
    '搜索': 搜索,
    lazy: lazy,
    play_parse: true,
    play_json: []
};