/* @header({ searchable: 1, filterable: 1, quickSearch: 1, title: '好米影院', '类型': '影视', lang: 'zh' }) */
var DOMAINS = [
    'https://www.sy358.com',
    'https://sy358.com'
];
var HOST = DOMAINS[0];
var UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
var HEADERS = {
    'User-Agent': UA,
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Accept-Language': 'zh-CN,zh;q=0.9',
    'Referer': HOST + '/'
};

// 资源站 slug -> 中文线路名（好米影院实测线路 + 常见 MacCMS 资源站）
var SLUG_NAMES = {
    'vip': '秒播资源', 'lzm3u8': '量子资源', 'wjm3u8': '无尽资源',
    'xlm3u8': '新浪资源', 'gsm3u8': '光速资源', 'hym3u8': '虎牙资源',
    'sdm3u8': '闪电资源', 'ckm3u8': 'CK资源', 'fsm3u8': '非凡资源',
    'bfzym3u8': '暴风资源', 'tkm3u8': '天空资源', 'ukm3u8': 'UK资源',
    'kkm3u8': '快看资源', 'dbm3u8': '豆瓣资源', 'hnm3u8': '红牛资源',
    'tpm3u8': '淘片资源', 'pffm3u8': '金牌资源', 'bjm3u8': '八戒资源',
    'mkm3u8': '茅台资源', 'wolong': '卧龙资源', 'heimuer': '黑木耳资源',
    'kuyun': '酷云资源', 'qiyi': '奇艺资源', 'youku': '优酷资源',
    'qq': '腾讯资源', 'mgtv': '芒果资源'
};

// ============ 域名轮换 ============
var _domainIdx = 0;

function _host() {
    return DOMAINS[_domainIdx % DOMAINS.length];
}

function _switchDomain() {
    _domainIdx = (_domainIdx + 1) % DOMAINS.length;
    HEADERS['Referer'] = _host() + '/';
}

// ============ 通用工具 ============
function _abs(u) {
    u = (u || '').trim();
    if (!u) return '';
    if (u.indexOf('//') === 0) return 'https:' + u;
    if (u.indexOf('http') === 0) return u;
    if (u.indexOf('/') === 0) return _host() + u;
    return _host() + '/' + u;
}

async function _get(url, timeout) {
    for (var depth = 0; depth < 2; depth++) {
        try {
            var rsp = await request(url, { headers: HEADERS, timeout: timeout || 8000 });
            if (!rsp) throw new Error('empty');
            var text = typeof rsp === 'string' ? rsp : (rsp.content || rsp.body || rsp.text || '');
            if (text) return text;
            throw new Error('empty');
        } catch (e) {
            _switchDomain();
            try {
                var old = url.split('://')[1] || '';
                var pathIdx = old.indexOf('/');
                if (pathIdx > -1) url = _host() + old.substring(pathIdx);
            } catch (e2) {}
        }
    }
    return '';
}

function _stripTags(s) {
    return String(s || '')
        .replace(/<[^>]*>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/\s+/g, ' ')
        .trim();
}

// ============ 图片提取 ============
function _pickPic(seg) {
    if (!seg) return '';
    var attrs = ['data-original', 'data-src', 'data-lazy-src', 'src'];
    for (var i = 0; i < attrs.length; i++) {
        var re = new RegExp(attrs[i] + '="([^"]+)"');
        var m = seg.match(re);
        if (m && m[1]) {
            var u = m[1].trim();
            if (u.indexOf('/templets') !== -1) continue;
            if (u.indexOf('/static') !== -1) continue;
            if (u.indexOf('logo') !== -1) continue;
            if (u.indexOf('.svg') !== -1) continue;
            if (u.indexOf('data:image') === 0) continue;
            if (/placeholder|default\.(png|jpg|gif)|loading\.(png|jpg|gif)/i.test(u)) continue;
            if (u.indexOf('.png;') !== -1) continue;
            return _abs(u);
        }
    }
    return '';
}

// ============ 卡片解析 ============
function _extractId(href) {
    var m = (href || '').match(/\/sy3vod\/(\d+)\.html/);
    return m ? m[1] : null;
}

function _cleanName(raw) {
    if (!raw) return '';
    return String(raw)
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/\s*[（(]\s*\d{4}\s*[）)]\s*$/, '')
        .trim();
}

function _pickRemarks(title) {
    var m = (title || '').match(/(更新至[^\s]{0,12}|更新到[^\s]{0,12}|更新第[^\s]{0,8}集|全\d+集|全集|已完结|正片|HD中字|HD国语|TC中字|超清|抢先版|完结)/);
    return m ? m[1] : '';
}

function _normalizeItem(vid, title, pic, remarks) {
    if (!vid || !title) return null;
    return {
        title: _cleanName(title),
        pic_url: _abs(pic),
        desc: (remarks || '').trim() || _pickRemarks(title),
        url: vid
    };
}

// 卡片标题提取：兼容 title 属性 / 锚文本 / 标题容器三种模板写法
function _titleFromSeg(seg, vid) {
    // 1) 优先取带 title 属性的影片链接
    var re1 = new RegExp('href="[^"]*\\/sy3vod\\/' + vid + '\\.html"[^>]*?title="([^"]+)"', 'i');
    var m1 = seg.match(re1);
    if (m1 && m1[1]) return _stripTags(m1[1]);
    // 2) 取影片链接的锚文本（跳过纯数字/空文本，如排行榜序号）
    var re2 = new RegExp('<a[^>]+href="[^"]*\\/sy3vod\\/' + vid + '\\.html"[^>]*>([\\s\\S]*?)<\\/a>', 'gi');
    var m2;
    while ((m2 = re2.exec(seg)) !== null) {
        var t2 = _stripTags(m2[1]);
        if (t2 && !/^\d+$/.test(t2)) return t2;
    }
    // 3) 取图片 alt
    var m3 = seg.match(/<img[^>]+alt="([^"]+)"/);
    if (m3 && m3[1] && !/^\d+$/.test(_stripTags(m3[1]))) return _stripTags(m3[1]);
    // 4) 取卡片标题容器
    var m4 = seg.match(/class="[^"]*(?:c1_wz|vod_name|detail-pic-name)[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
    if (m4) return _stripTags(m4[1]);
    return '';
}

// 列表页卡片：c2_list / c1_imglist / 排行榜 / 今日更新（均以 <li> 包裹 /sy3vod/ 链接）
function _parseCards(html, limit) {
    limit = limit || 36;
    var items = [], seen = {};
    if (!html) return items;

    var blockRe = /<li(?:\s|>)([\s\S]*?)<\/li>/g;
    var block, count = 0;
    while ((block = blockRe.exec(html)) !== null && count < limit) {
        var seg = block[1];
        var vid = _extractId(seg);
        if (!vid || seen[vid]) continue;

        var title = _titleFromSeg(seg, vid);
        if (!title) continue;

        var pic = _pickPic(seg);
        var rm = seg.match(/class="[^"]*(?:tc_wz|public-prt|pic-text)[^"]*"[^>]*>([\s\S]*?)<\/p>/);
        var remarks = rm ? _stripTags(rm[1]) : _pickRemarks(title);
        var item = _normalizeItem(vid, title, pic, remarks);
        if (item) { seen[vid] = 1; items.push(item); count++; }
    }

    // 兜底策略：直接按 <a>...</a> 整块解析
    if (!items.length) {
        var re = /<a[^>]+href="([^"]*\/sy3vod\/\d+\.html)"[^>]*>([\s\S]{0,1200}?)<\/a>/g;
        var m;
        while ((m = re.exec(html)) !== null && items.length < limit) {
            var vid2 = _extractId(m[1]);
            if (!vid2 || seen[vid2]) continue;
            var title2 = (m[2].match(/title="([^"]+)"/) || [])[1] ||
                         (m[2].match(/alt="([^"]+)"/) || [])[1] ||
                         _stripTags(m[2]);
            title2 = _stripTags(title2);
            if (!title2 || /^\d+$/.test(title2)) continue;
            var pic2 = _pickPic(m[2]);
            var rm2 = (m[2].match(/class="[^"]*tc_wz[^"]*"[^>]*>([\s\S]*?)<\/p>/) || [])[1];
            seen[vid2] = 1;
            items.push(_normalizeItem(vid2, title2, pic2, _stripTags(rm2)));
        }
    }
    return items;
}

// 搜索页卡片：result_list 结构
function _parseSearchCards(html, limit) {
    limit = limit || 36;
    var items = [], seen = {};
    if (!html) return items;

    var parts = html.split(/<div[^>]+class="[^"]*result_list[^"]*"/);
    for (var i = 1; i < parts.length && items.length < limit; i++) {
        var seg = parts[i];
        var lm = seg.match(/href="([^"]*\/sy3vod\/\d+\.html)"[^>]*>([\s\S]*?)<\/a>/);
        if (!lm) continue;
        var vid = _extractId(lm[1]);
        if (!vid || seen[vid]) continue;

        var tm = seg.match(/class="[^"]*result_title[^"]*"[^>]*>\s*<a[^>]*>([\s\S]*?)<\/a>/);
        var title = tm ? _stripTags(tm[1]) : _stripTags(lm[2]);
        if (!title) continue;

        var pic = _pickPic(seg);
        var sm = seg.match(/状态[:：]\s*<span[^>]*>([\s\S]*?)<\/span>/);
        var remarks = sm ? _stripTags(sm[1]) : _pickRemarks(title);
        var item = _normalizeItem(vid, title, pic, remarks);
        if (item) { seen[vid] = 1; items.push(item); }
    }
    // 兜底：搜索页若改版，退回通用卡片解析
    if (!items.length) return _parseCards(html, limit);
    return items;
}

// ============ 分类（全站分类） ============
var CATS = [
    { id: '1', name: '电影' },
    { id: '2', name: '电视剧' },
    { id: '3', name: '综艺' },
    { id: '4', name: '动漫' },
    { id: '30', name: '短剧' },
    { id: '5', name: '动作片' },
    { id: '6', name: '爱情片' },
    { id: '7', name: '科幻片' },
    { id: '8', name: '恐怖片' },
    { id: '9', name: '战争片' },
    { id: '10', name: '喜剧片' },
    { id: '11', name: '纪录片' },
    { id: '12', name: '剧情片' },
    { id: '28', name: '悬疑片' },
    { id: '29', name: '犯罪片' },
    { id: '13', name: '国产剧' },
    { id: '14', name: '港剧' },
    { id: '15', name: '欧美剧' },
    { id: '16', name: '韩剧' },
    { id: '32', name: '台湾剧' },
    { id: '33', name: '日本剧' },
    { id: '34', name: '海外剧' },
    { id: '42', name: '泰剧' },
    { id: '60', name: '亚洲剧' },
    { id: '45', name: '国产综艺' },
    { id: '46', name: '日韩综艺' },
    { id: '47', name: '港台综艺' },
    { id: '48', name: '欧美综艺' },
    { id: '49', name: '国产动漫' },
    { id: '50', name: '日韩动漫' },
    { id: '51', name: '欧美动漫' },
    { id: '52', name: '动漫电影' },
    { id: '53', name: '港台动漫' },
    { id: '54', name: '海外动漫' },
    { id: 'top', name: '排行榜' },
    { id: 'new', name: '今日更新' }
];

// 「类型」二级分类（选择后 tid 会被替换）
var SUB_CATS = {
    '1': [['动作片', '5'], ['爱情片', '6'], ['科幻片', '7'], ['恐怖片', '8'], ['战争片', '9'], ['喜剧片', '10'], ['纪录片', '11'], ['剧情片', '12'], ['悬疑片', '28'], ['犯罪片', '29']],
    '2': [['国产剧', '13'], ['港剧', '14'], ['欧美剧', '15'], ['韩剧', '16'], ['台湾剧', '32'], ['日本剧', '33'], ['海外剧', '34'], ['泰剧', '42'], ['亚洲剧', '60']],
    '3': [['国产综艺', '45'], ['日韩综艺', '46'], ['港台综艺', '47'], ['欧美综艺', '48']],
    '4': [['国产动漫', '49'], ['日韩动漫', '50'], ['欧美动漫', '51'], ['动漫电影', '52'], ['港台动漫', '53'], ['海外动漫', '54']]
};

var CAT_FILTERS = {};
(function () {
    var areas = ['大陆', '香港', '台湾', '日本', '韩国', '欧美', '泰国', '其他'];
    var letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
                   'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', '0-9'];
    var years = [];
    for (var y = 2026; y >= 2006; y--) years.push(String(y));
    var allOpt = [{ n: '全部', v: '' }];
    function opts(list) {
        return allOpt.concat(list.map(function (x) {
            return { n: x[0], v: x[1] };
        }));
    }
    CATS.forEach(function (c) {
        var fields = [];
        if (SUB_CATS[c.id]) fields.push({ key: 'class', name: '类型', value: opts(SUB_CATS[c.id]) });
        fields.push({ key: 'area', name: '地区', value: opts(areas.map(function (a) { return [a, a]; })) });
        fields.push({ key: 'year', name: '年份', value: opts(years.map(function (y) { return [y, y]; })) });
        fields.push({ key: 'letter', name: '字母', value: opts(letters.map(function (l) { return [l, l]; })) });
        fields.push({ key: 'order', name: '排序', value: [
            { n: '默认', v: '' },
            { n: '最新', v: 'time' },
            { n: '评分', v: 'score' },
            { n: '最热', v: 'hit' }
        ] });
        CAT_FILTERS[c.id] = fields;
    });
})();

// 分类 / 筛选地址
function _catQuery(tid, ext, page) {
    ext = ext || {};
    var qs = ['searchtype=5'];
    if (tid) qs.push('tid=' + encodeURIComponent(tid));
    qs.push('page=' + (page || 1));
    if (ext.area) qs.push('area=' + encodeURIComponent(ext.area));
    if (ext.year) qs.push('year=' + encodeURIComponent(ext.year));
    if (ext.letter) qs.push('letter=' + encodeURIComponent(ext.letter));
    if (ext.order) qs.push('order=' + encodeURIComponent(ext.order));
    return '/search.php?' + qs.join('&');
}

async function _getCategoryList(tid, ext, page) {
    ext = ext || {};
    page = page || 1;
    var url;
    if (tid === 'top') {
        url = _host() + '/top.html';
    } else if (tid === 'new') {
        // 今日更新页不带封面，改用“按更新排序”的全站列表（含封面）
        url = _host() + _catQuery('', { order: 'time' }, page);
    } else {
        var realTid = String(ext.class || tid || '').trim();
        var hasFilter = !!(ext.area || ext.year || ext.letter || ext.order);
        if (hasFilter && realTid) {
            url = _host() + _catQuery(realTid, ext, page);
        } else {
            url = _host() + '/sy3list/' + realTid + (page > 1 ? '-' + page : '') + '.html';
        }
    }
    var html = await _get(url, 8000);
    if (!html) return [];
    var list;
    if (tid === 'top') {
        // 排行榜页每段仅前 4 名带封面（其后为纯文字长榜），优先保留带封面条目
        list = _parseCards(html, 200);
        var withPic = list.filter(function (x) { return x.pic_url; });
        if (withPic.length) list = withPic;
        list = list.slice(0, 36);
    } else {
        list = _parseCards(html, 36);
    }
    return list;
}

// ============ 播放页解析 ============
// 播放页内联脚本：var vid="..";var vfrom="..";var now="..";var pn="..";
function _parsePlayer(html) {
    if (!html) return null;
    var now = (html.match(/var\s+now\s*=\s*['"]([^'"]*)['"]/) || [])[1] || '';
    var pn = (html.match(/var\s+pn\s*=\s*['"]([^'"]*)['"]/) || [])[1] || '';
    var from = (html.match(/var\s+vfrom\s*=\s*['"]([^'"]*)['"]/) || [])[1] || '';
    if (!now) {
        // 兼容 MacPlayer 的 player_xxx JSON 写法
        var m = html.match(/var\s+player_\w+\s*=\s*(\{[\s\S]*?\})\s*[;<]/);
        if (m) {
            try {
                var data = JSON.parse(m[1]);
                now = data.url || '';
                pn = data.from || data.flag || pn;
            } catch (e) {}
        }
        if (!now) now = (html.match(/"url"\s*:\s*"([^"]+)"/) || [])[1] || '';
    }
    now = String(now).replace(/\\\//g, '/').trim();
    return { url: now, pn: String(pn).toLowerCase(), from: String(from) };
}

async function _getPlayUrl(epUrl) {
    var html = await _get(epUrl, 5000);
    var info = _parsePlayer(html);
    if (info && info.url) return _abs(info.url);
    return '';
}

async function _getLineSlug(epUrl) {
    var html = await _get(epUrl, 5000);
    var info = _parsePlayer(html);
    return info ? info.pn : '';
}

// ============ 线路命名 ============
function _isBadLineName(name) {
    var n = _stripTags(name).toLowerCase();
    if (!n) return true;
    if (n === 'play' || n === '播放' || n === 'player' || n === '线路' || n === '播放源') return true;
    if (/^线路\s*\d*$/.test(n)) return true;
    if (/^\d+$/.test(n)) return true;
    return false;
}

function _cleanLineName(name) {
    var n = _stripTags(name);
    if (!n) return '';
    // "秒播资源播放" -> "秒播资源"
    n = n.replace(/播放$/, '').trim();
    n = n.replace(/^[（(]\s*|\s*[）)]$/g, '');
    var slug = n.toLowerCase();
    if (SLUG_NAMES[slug]) return SLUG_NAMES[slug];
    return n;
}

function _dedupeLineNames(names) {
    var finalNames = [];
    var used = {};
    for (var i = 0; i < names.length; i++) {
        var n = names[i];
        if (!n || used[n]) {
            var k = i + 1;
            var fallback = '线路' + k;
            while (used[fallback]) { k++; fallback = '线路' + k; }
            n = fallback;
        }
        used[n] = 1;
        finalNames.push(n);
    }
    return finalNames;
}

// ============ 详情页 ============
// 线路名与剧集分块解析
function _parsePlayGroups(html) {
    var groups = [];
    if (!html) return groups;

    // 播放列表区块按 tab 顺序排列
    var parts = html.split(/<div[^>]+class="[^"]*tab-content[^"]*"[^>]+id="tab_con_playlist_(\d+)"/);
    for (var i = 1; i < parts.length; i += 2) {
        var idx = parts[i];
        var seg = parts[i + 1] || '';
        var cut = seg.search(/<div[^>]+class="[^"]*more-content[^"]*"/);
        if (cut > -1) seg = seg.substring(0, cut);

        var eps = [];
        var seen = {};
        var epRe = /<a[^>]+href="([^"]*\/sy3player\/[^"?]+)"[^>]*>([\s\S]*?)<\/a>/g;
        var em;
        while ((em = epRe.exec(seg)) !== null) {
            var url = _abs(em[1]);
            if (seen[url]) continue;
            var name = _stripTags(em[2]) || '播放';
            seen[url] = 1;
            eps.push({ name: name, url: url, num: _epNum(em[1]) });
        }
        if (eps.length) {
            eps.sort(function (a, b) { return a.num - b.num; });
            groups.push({ idx: idx, eps: eps });
        }
    }

    // 兜底：单线路 / 无 tab-content 结构时，按 sid 分组
    if (!groups.length) {
        var allRe = /<a[^>]+href="([^"]*\/sy3player\/(\d+)-(\d+)-(\d+)\.html)"[^>]*>([\s\S]*?)<\/a>/g;
        var tmp = {}, order = [], am;
        while ((am = allRe.exec(html)) !== null) {
            var sid = am[3];
            if (!tmp[sid]) { tmp[sid] = []; order.push(sid); }
            tmp[sid].push({ name: _stripTags(am[5]) || '播放', url: _abs(am[1]), num: parseInt(am[4], 10) || 0 });
        }
        order.forEach(function (sid) {
            tmp[sid].sort(function (a, b) { return a.num - b.num; });
            groups.push({ idx: '', eps: tmp[sid] });
        });
    }
    return groups;
}

function _epNum(href) {
    var m = (href || '').match(/\/sy3player\/\d+-\d+-(\d+)(?:-\d+)?\.html/);
    return m ? (parseInt(m[1], 10) || 0) : 0;
}

async function _getDetail(vid) {
    var html = await _get(_host() + '/sy3vod/' + vid + '.html', 8000);
    if (!html) return null;

    // 标题
    var name = '';
    var hm = html.match(/<h1[^>]*>[\s\S]*?title="([^"]+)"/);
    if (hm) name = _cleanName(hm[1]);
    if (!name) {
        var sm = html.match(/<h1[^>]*>[\s\S]*?<span>([\s\S]*?)<\/span>/);
        if (sm) name = _cleanName(sm[1]);
    }
    if (!name) {
        var tm = html.match(/<title>([^<]+)<\/title>/);
        if (tm) name = _cleanName(tm[1].split(/[_\-|]/)[0]);
    }

    // 封面
    var pic = '';
    var pm = html.match(/<div[^>]+class="[^"]*(?:leftimg|detail-info-imgbg|img_wrapper)[^"]*"[^>]*>([\s\S]{0,600}?)<\/div>/);
    if (pm) pic = _pickPic(pm[1]);
    if (!pic) {
        var bgm = html.match(/background-image:\s*url\(([^)]+)\)/);
        if (bgm) pic = _abs(bgm[1]);
    }
    if (!pic) pic = _pickPic(html.substring(0, 40000));

    // 元信息
    var actor = _stripTags((html.match(/主演[:：]\s*<span>([\s\S]*?)<\/span>/) || [])[1] || '');
    var director = _stripTags((html.match(/导演[:：]\s*<span>([\s\S]*?)<\/span>/) || [])[1] || '');
    var area = _stripTags((html.match(/地区[:：]\s*<span>([\s\S]*?)<\/span>/) || [])[1] || '');
    var year = _stripTags((html.match(/年份[:：]\s*<span>([\s\S]*?)<\/span>/) || [])[1] || '');
    if (!year) {
        var ym = html.match(/[（(]\s*(\d{4})\s*[）)]/) || html.match(/\b(19\d{2}|20\d{2})\b/);
        if (ym) year = ym[1];
    }
    var remarks = _stripTags((html.match(/状态[:：]\s*<span>\s*<span[^>]*>([\s\S]*?)<\/span>/) || [])[1] || '');
    if (!remarks) remarks = _pickRemarks(name);

    // 简介
    var content = '';
    var cm = html.match(/<meta\s+name="description"\s+content="([^"]+)"/);
    if (cm) content = cm[1].replace(/^[\s\S]*?剧情[:：]/, '').trim();
    if (!content) {
        var sm2 = html.match(/class="[^"]*yplx_c3[^"]*"[^>]*>[\s\S]*?<span>([\s\S]*?)<\/span>/);
        if (sm2) content = _stripTags(sm2[1]);
    }
    if (!content) content = _stripTags((html.match(/class="[^"]*yplx_c3[^"]*"[^>]*>[\s\S]*?<span>([\s\S]*?)<\/span>/) || [])[1] || '');
    content = content.substring(0, 300);

    // 线路名 + 剧集
    var tabNames = {};
    var tabRe = /switch="tab_con_playlist_(\d+)"[^>]*>\s*<a[^>]*>([\s\S]*?)<\/a>/g;
    var tmatch;
    while ((tmatch = tabRe.exec(html)) !== null) {
        tabNames[tmatch[1]] = _cleanLineName(tmatch[2]);
    }

    var groups = _parsePlayGroups(html);
    var rawNames = [];
    for (var i = 0; i < groups.length; i++) {
        var g = groups[i];
        var detected = tabNames[g.idx] || '';
        if (_isBadLineName(detected)) detected = '';
        // 兜底：探测该线路首集播放页的 pn（只探前 3 条，控制耗时）
        if (!detected && g.eps.length && i < 3) {
            try {
                var slug = await _getLineSlug(g.eps[0].url);
                if (slug && !_isBadLineName(slug)) detected = SLUG_NAMES[slug] || slug;
            } catch (e) { /* 探测失败不阻塞 */ }
        }
        rawNames.push(detected);
    }
    var finalNames = _dedupeLineNames(rawNames);

    // 组装 vod_play_from / vod_play_url
    var playFromParts = [], playUrlParts = [];
    for (var j = 0; j < groups.length; j++) {
        var epParts = groups[j].eps.map(function (e) { return e.name + '$' + e.url; });
        playFromParts.push(finalNames[j] || ('线路' + (j + 1)));
        playUrlParts.push(epParts.join('#'));
    }

    return {
        vod_id: vid,
        vod_name: name || ('视频' + vid),
        vod_pic: pic,
        vod_year: year,
        vod_area: area,
        vod_actor: actor,
        vod_director: director,
        vod_remarks: remarks,
        vod_content: content || '暂无简介',
        vod_play_from: playFromParts.join('$$$') || '默认',
        vod_play_url: playUrlParts.join('$$$')
    };
}

// ============ 搜索 ============
async function _searchPage(kw, pg) {
    var page = parseInt(pg || '1', 10) || 1;
    var url = _host() + '/search.php?searchword=' + encodeURIComponent(kw) + '&page=' + page;
    var html = await _get(url, 6000);
    if (!html) return [];
    return _parseSearchCards(html, 36);
}

// ============ drpy rule ============
var rule = {
    类型: '影视',
    title: '好米影院',
    host: HOST,
    homeUrl: '/',
    headers: HEADERS,
    searchable: 1,
    filterable: 1,
    quickSearch: 1,
    timeout: 10000,
    play_parse: true,
    play_json: [],
    class_name: CATS.map(function (c) { return c.name; }).join('&'),
    class_url: CATS.map(function (c) { return c.id; }).join('&'),
    filter: CAT_FILTERS,

    推荐: async function () {
        var list = [];
        try {
            var html = await _get(_host() + '/', 8000);
            list = _parseCards(html, 60);
        } catch (e) {
            console.log('[好米] 推荐失败: ' + e);
        }
        console.log('[好米] 推荐 ' + list.length + ' 条');
        return setResult(list);
    },

    一级: async function (tid, pg, filter, extend) {
        var page = parseInt(pg || '1', 10) || 1;
        var ext = {};
        if (extend) {
            if (typeof extend === 'string') {
                try { ext = JSON.parse(extend); } catch (e) { ext = {}; }
            } else ext = extend;
        }
        var list = [];
        try {
            list = await _getCategoryList(tid, ext, page);
            // 空结果自动降级重试（order -> letter -> year -> area -> class）
            if (!list.length) {
                var drops = ['order', 'letter', 'year', 'area', 'class'];
                for (var d = 0; d < drops.length; d++) {
                    if (!ext[drops[d]]) continue;
                    var ext2 = {};
                    for (var k in ext) if (k !== drops[d]) ext2[k] = ext[k];
                    list = await _getCategoryList(tid, ext2, page);
                    if (list.length) break;
                }
            }
        } catch (e) {
            console.log('[好米] 一级失败: ' + e);
        }
        console.log('[好米] 一级 tid=' + tid + ' page=' + page + ' 解析 ' + list.length + ' 条');
        return setResult(list);
    },

    二级: async function (ids) {
        var id = String((ids && ids[0]) || '').split('@@')[0].split('#')[0];
        if (!id) return {};
        var detail = await _getDetail(id);
        if (!detail || !detail.vod_play_url) {
            return { vod_id: id, vod_name: '未知影片', vod_content: '获取失败或影片不存在' };
        }
        return detail;
    },

    搜索: async function (wd, quick, pg) {
        var keyword = String(wd || '').trim();
        if (!keyword) return setResult([]);
        var list = [];
        try {
            list = await _searchPage(keyword, pg);
        } catch (e) {
            console.log('[好米] 搜索失败: ' + e);
        }
        console.log('[好米] 搜索 "' + keyword + '" 第' + (pg || 1) + '页 ' + list.length + ' 条');
        return setResult(list);
    },

    lazy: async function (flag, id) {
        var url = String(id || '').trim();
        if (!url) return { parse: 0, url: '', header: HEADERS };
        var real = url;
        try {
            if (url.indexOf('/sy3player/') !== -1) {
                var m3u8 = await _getPlayUrl(url);
                if (m3u8) real = m3u8;
            }
        } catch (e) {
            console.log('[好米] lazy 解析失败: ' + e);
        }
        return {
            parse: 0,
            url: real,
            header: {
                'User-Agent': UA,
                'Referer': _host() + '/',
                'Origin': _host()
            }
        };
    }
};