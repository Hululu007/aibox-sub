/* @header({ searchable: 1, filterable: 1, quickSearch: 1, title: '808影院', '类型': '影视', lang: 'zh' }) */
var DOMAINS = [
    'https://www.ztzssz.com'
];
var HOST = DOMAINS[0];
var UA = 'Mozilla/5.0 (Linux; Android 12; SM-S908U) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36';
var HEADERS = {
    'User-Agent': UA,
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
    'Referer': HOST + '/'
};

// ============ 一级分类（drpy2 标准 class_name/class_url） ============
// 分类页路径：/vodtype/{id}.html，分页 /vodtype/{id}-{page}.html
var CATS = [
    { id: '1', name: '电影' },
    { id: '2', name: '电视剧' },
    { id: '3', name: '综艺' },
    { id: '4', name: '动漫' },
    { id: '20', name: '短剧' },
    { id: '35', name: '动画片' },
    { id: '36', name: '4K电影' },
    { id: '37', name: 'Netflix作品' }
];

// ============ 二级分类（filter 筛选） ============
// ★站点实测：只支持“子分类ID”维度（/vodshow/{子ID}-----------.html）。
//   剧情/地区/语言/年份/字母 这些中文维度在服务端全部返回0条（筛选栏是模板摆设），故不再使用。
//   下面 sub 的 v 即站点真实子分类ID，直接替换一级分类ID即可得到筛选URL。
var SUB_CATS = {
    '1': [{ n: '全部', v: '1' }, { n: '动作片', v: '6' }, { n: '喜剧片', v: '7' },
        { n: '爱情片', v: '8' }, { n: '科幻片', v: '9' }, { n: '恐怖片', v: '10' },
        { n: '剧情片', v: '11' }, { n: '战争片', v: '12' }, { n: '纪录片', v: '21' },
        { n: '香港电影', v: '45' }],
    '2': [{ n: '全部', v: '2' }, { n: '国产剧', v: '13' }, { n: '香港剧', v: '14' },
        { n: '台湾剧', v: '15' }, { n: '日本剧', v: '16' }, { n: '韩国剧', v: '22' },
        { n: '泰国剧', v: '23' }, { n: '欧美剧', v: '24' }, { n: '海外剧', v: '25' }],
    '3': [{ n: '全部', v: '3' }, { n: '大陆综艺', v: '26' }, { n: '日韩综艺', v: '27' },
        { n: '港台综艺', v: '28' }, { n: '欧美综艺', v: '29' }],
    '4': [{ n: '全部', v: '4' }, { n: '国产动漫', v: '30' }, { n: '日韩动漫', v: '31' },
        { n: '港台动漫', v: '32' }, { n: '欧美动漫', v: '33' }, { n: '海外动漫', v: '34' },
        { n: '有声动漫', v: '38' }],
    '20': [{ n: '全部', v: '20' }, { n: '女频恋爱', v: '39' }, { n: '反转爽剧', v: '40' },
        { n: '脑洞悬疑', v: '41' }, { n: '古装仙侠', v: '42' }, { n: '年代穿越', v: '43' },
        { n: '现代都市', v: '44' }],
    '35': [{ n: '全部', v: '35' }],
    '36': [{ n: '全部', v: '36' }],
    '37': [{ n: '全部', v: '37' }, { n: 'Netflix电影', v: '46' }, { n: 'Netflix自制剧', v: '47' }]
};

var CAT_FILTERS = {};
(function () {
    for (var i = 0; i < CATS.length; i++) {
        var c = CATS[i];
        var subs = SUB_CATS[c.id] || [{ n: '全部', v: c.id }];
        CAT_FILTERS[c.id] = [
            { key: 'sub', name: '分类', value: subs }
        ];
    }
})();

// ============ 通用工具 ============
var _domainIdx = 0;

function _host() {
    return DOMAINS[_domainIdx % DOMAINS.length];
}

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
        } catch (e) { }
    }
    return '';
}

async function _getJson(url, timeout) {
    var text = await _get(url, timeout);
    if (!text) return null;
    try { return JSON.parse(text); } catch (e) { return null; }
}

function _pickPic(u) {
    u = (u || '').trim();
    if (!u) return '';
    if (u.indexOf('data:image') === 0) return '';
    if (u.indexOf('logo') !== -1) return '';
    if (u.indexOf('.svg') !== -1) return '';
    if (/placeholder|default\.(png|jpg|gif)|load\.gif/i.test(u)) return '';
    return _abs(u);
}

function _strip(html) {
    return String(html || '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
}

// 双写：标准 drpy2 字段(vod_id/vod_name/vod_pic/vod_remarks) + 模板字段(title/pic_url/desc/url)
// 绝大多数引擎按 vod_name/vod_pic/vod_id 读取；部分老引擎按 title/pic_url/url 读取
function _normalizeItem(title, pic, remarks, url) {
    if (!title) return null;
    var name = _strip(title);
    if (!name) return null;
    var realUrl = (url || name);
    var poster = _pickPic(pic);
    var rem = remarks || '';
    return {
        vod_id: realUrl,
        vod_name: name,
        vod_pic: poster,
        vod_remarks: rem,
        title: name,
        pic_url: poster,
        desc: rem,
        url: realUrl
    };
}

// ============ 列表解析（首页/分类/筛选/搜索通用） ============
// 真实结构（两种，均挂 data-original）：
//   首页/分类：<div class="ewave-vodlist__thumb lazyload" title=".." data-original=".."><a class="thumb-link" href="/voddetail/{id}.html"></a></div>
//   搜索页  ：<a class="v-thumb ewave-vodlist__thumb lazyload" href="/voddetail/{id}.html" title=".." data-original="..">..</a>
function _parseVideoList(html) {
    var videos = [];
    var seen = {};
    if (!html) return videos;
    var patterns = [
        /<div\b[^>]*class\s*=\s*["'][^"']*vodlist__thumb[^"']*["'][^>]*>([\s\S]*?)<\/div>/gi,
        /<a\b[^>]*class\s*=\s*["'][^"']*vodlist__thumb[^"']*["'][^>]*>([\s\S]*?)<\/a>/gi
    ];
    for (var p = 0; p < patterns.length; p++) {
        var re = patterns[p];
        var m;
        while ((m = re.exec(html)) !== null) {
            var tag = m[0];
            var inner = m[1] || '';
            // vid：优先标签自身 href（搜索页<a>），其次内部 a.href（首页/分类<div>）
            var hm = tag.match(/href\s*=\s*["']([^"']*\/voddetail\/(\d+)\.html)["']/i)
                || inner.match(/href\s*=\s*["']([^"']*\/voddetail\/(\d+)\.html)["']/i);
            if (!hm) continue;
            var vid = hm[2];
            if (seen[vid]) continue;
            seen[vid] = 1;

            var title = (tag.match(/\btitle\s*=\s*["']([^"']*)["']/i) || [])[1] || '';
            var poster = (tag.match(/data-original\s*=\s*["']([^"']*)["']/i) || [])[1] || '';
            if (!title) title = (tag.match(/\balt\s*=\s*["']([^"']*)["']/i) || [])[1] || '';
            if (!title) title = (inner.match(/\balt\s*=\s*["']([^"']*)["']/i) || [])[1] || '';
            if (!poster) {
                var di = inner.match(/data-original\s*=\s*["']([^"']*)["']/i) || inner.match(/<img\b[^>]*\bsrc\s*=\s*["']([^"']*)["']/i);
                if (di) poster = di[1];
            }
            // 备注（更新状态）：优先卡片内 pic-text/pic-tag
            var rem = '';
            var rm = inner.match(/<span[^>]*class\s*=\s*["'][^"']*pic-text[^"']*["'][^>]*>([\s\S]*?)<\/span>/i);
            if (rm) rem = _strip(rm[1]);
            if (!rem) {
                var rm2 = tag.match(/<span[^>]*class\s*=\s*["'][^"']*pic-text[^"']*["'][^>]*>([\s\S]*?)<\/span>/i);
                if (rm2) rem = _strip(rm2[1]);
            }

            var name = _strip(title);
            if (!name) continue;
            videos.push({ vod_id: vid, vod_name: name, vod_pic: _pickPic(poster), vod_remarks: rem });
        }
    }
    return videos;
}

function _parseTotalPages(html) {
    var patterns = [
        /class="num"[^>]*>\s*(\d+)\s*\/\s*(\d+)/i,
        /(\d+)\s*\/\s*(\d+)\s*<\/span>/i,
        /\/vodtype\/\d+-(\d+)\.html["'][^>]*>尾页/i,
        /\/vodshow\/[^"'-]+-(\d+)---\.html["'][^>]*>尾页/i
    ];
    for (var i = 0; i < patterns.length; i++) {
        var mm = html.match(patterns[i]);
        if (mm) return parseInt(mm[2] ? mm[2] : mm[1]);
    }
    return 1;
}

// ============ 分类列表（一级 + filter 二级筛选） ============
async function _getCategoryList(tid, page, filter, extend) {
    page = parseInt(page || '1') || 1;
    var cate = null;
    for (var i = 0; i < CATS.length; i++) { if (CATS[i].id === String(tid)) { cate = CATS[i]; break; } }
    if (!cate) return [];

    // ★drpy2 兼容：filter 参数(标准) + extend 参数(神马/老drpy) 都读
    var ext = {};
    if (filter && typeof filter === 'object') {
        for (var k in filter) { if (filter[k] !== '' && filter[k] != null) ext[k] = filter[k]; }
    }
    if (extend) {
        if (typeof extend === 'string') {
            try {
                var e2 = JSON.parse(extend);
                for (var k2 in e2) { if (e2[k2] !== '' && e2[k2] != null) ext[k2] = e2[k2]; }
            } catch (e) { }
        } else {
            for (var k3 in extend) { if (extend[k3] !== '' && extend[k3] != null) ext[k3] = extend[k3]; }
        }
    }

    // 站点实测只支持“子分类ID”筛选：/vodshow/{子ID}-----------.html（分页 -{page} 接在第12段）
    // 兼容历史遗留的 type/area/lang 等中文参数（这些维度站点无数据，不再使用）
    var subV = String(ext.sub || '').trim();
    var useSub = false;
    if (subV && subV !== cate.id) {
        // 校验是否为本站该分类下的合法子ID
        var subs = SUB_CATS[cate.id] || [];
        for (var s = 0; s < subs.length; s++) {
            if (subs[s].v === subV) { useSub = true; break; }
        }
        // 若引擎直接传来数字子ID（未在列表内），也允许使用
        if (!useSub && /^\d+$/.test(subV)) useSub = true;
    }

    // ★站点 vodshow 固定11个横杠（12段）：/vodshow/{id}-----------.html
    //   分页直接接在第12段后：/vodshow/{id}-----------2.html
    //   横杠数必须精确：11个=200有内容，10个=404
    var D11 = '-----------';

    var url;
    if (useSub) {
        url = _host() + '/vodshow/' + subV + D11 + (page > 1 ? String(page) : '') + '.html';
    } else {
        url = _host() + '/vodtype/' + cate.id + (page > 1 ? '-' + page : '') + '.html';
    }

    var html = await _get(url, 12000);
    var vids = _parseVideoList(html);

    // ★兜底：子分类取空时回退到一级分类，避免“暂无内容”
    if (vids.length === 0 && useSub) {
        var u2 = _host() + '/vodtype/' + cate.id + (page > 1 ? '-' + page : '') + '.html';
        var h2 = await _get(u2, 12000);
        vids = _parseVideoList(h2);
    }
    var items = [];
    for (var j = 0; j < vids.length && items.length < 36; j++) {
        var it = vids[j];
        var item = _normalizeItem(it.vod_name, it.vod_pic, it.vod_remarks, it.vod_id);
        if (item) items.push(item);
    }
    return items;
}

// ============ 详情页解析 ============
function _parseTitle(html) {
    var m = html.match(/<h1[^>]*class\s*=\s*["'][^"']*title[^"']*["'][^>]*>([\s\S]*?)<\/h1>/i);
    var inner = m ? m[1] : '';
    if (!inner) {
        var m2 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
        inner = m2 ? m2[1] : '';
    }
    if (!inner) return '';
    var sp = inner.match(/<span[^>]*>([\s\S]*?)<\/span>/i);
    return _strip(sp ? sp[1] : inner);
}

function _parsePoster(html) {
    // 详情页：<div class="ewave-content__thumb"><div class="..vodlist__thumb.." title=".."><img src="load.gif" data-original="真实海报"/></div></div>
    var im = html.match(/<div\b[^>]*class\s*=\s*["'][^"']*(?:content__thumb|vodlist__thumb)[^"']*["'][^>]*>[\s\S]*?<img\b[^>]*data-original\s*=\s*["']([^"']+)["']/i);
    if (im) return im[1];
    var fb = html.match(/<img\b[^>]*data-original\s*=\s*["']([^"']+)["']/i) || html.match(/data-original\s*=\s*["']([^"']+)["']/i);
    return fb ? fb[1] : '';
}

function _collectDataBlock(html) {
    var block = '';
    var re = /<p\b[^>]*class\s*=\s*["'][^"']*data[^"']*["'][^>]*>([\s\S]*?)<\/p>/gi;
    var m;
    while ((m = re.exec(html)) !== null) block += m[1] + '\n';
    return block;
}

// 站点字段形如 <span class="text-muted">类型：</span><a>国产剧</a>，值在 </span> 之后
function _fieldText(block, label) {
    var re = new RegExp(label + '\\s*[：:]\\s*<\\/span>\\s*([\\s\\S]*?)(?=<span\\b|[\\n]|$)', 'i');
    var m = block.match(re);
    if (m) return _strip(m[1]);
    var re2 = new RegExp(label + '\\s*[：:]\\s*([^<\\n]*)', 'i');
    var m2 = block.match(re2);
    return m2 ? _strip(m2[1]) : '';
}

function _parseContent(html) {
    var m = html.match(/<p\b[^>]*class\s*=\s*["'][^"']*desc[^"']*["'][^>]*>([\s\S]*?)<\/p>/i);
    if (!m) return '';
    return _strip(m[1]).replace(/^简介\s*[：:]\s*/, '').replace(/详情\s*$/, '').trim();
}

// 播放源与集数（正序）：nav-tabs 取源名；tab-pane#playlistX 内的 <ul> 取集
function _parsePlaySources(html) {
    var names = {};
    var navM = html.match(/<ul\b[^>]*class\s*=\s*["'][^"']*nav-tabs[^"']*["'][^>]*>([\s\S]*?)<\/ul>/i);
    if (navM) {
        var aRe = /<a\b[^>]*href\s*=\s*["']#playlist([\w]+)["'][^>]*>([\s\S]*?)<\/a>/gi;
        var am;
        while ((am = aRe.exec(navM[1])) !== null) names[am[1]] = _strip(am[2]);
    }

    var fromList = [], urlList = [];
    var pairs = []; // {sid, seg}
    var paneRe = /id\s*=\s*["']playlist([\w]+)["'][^>]*>([\s\S]*?)<\/ul>/gi;
    var pm;
    while ((pm = paneRe.exec(html)) !== null) pairs.push({ sid: pm[1], seg: pm[2] });

    // 兜底：无 tab-pane 时，全局按 sid 分组
    if (!pairs.length) {
        var sources = {};
        var linkRe = /<a\b[^>]*href\s*=\s*["']([^"']*\/vodplay\/(\d+)-(\w+)-(\d+)\.html)["'][^>]*>([\s\S]*?)<\/a>/gi;
        var lm;
        while ((lm = linkRe.exec(html)) !== null) {
            var s = lm[3], n = parseInt(lm[4]);
            if (!sources[s]) sources[s] = {};
            if (!sources[s][n]) sources[s][n] = { name: _strip(lm[5]) || ('第' + n + '集'), url: _abs(lm[1]) };
        }
        var sids0 = Object.keys(sources).sort();
        for (var a = 0; a < sids0.length; a++) {
            var st = sids0[a];
            var ns = Object.keys(sources[st]).map(Number).sort(function (x, y) { return x - y; });
            var arr0 = [];
            for (var b = 0; b < ns.length; b++) arr0.push(sources[st][ns[b]].name + '$' + sources[st][ns[b]].url);
            fromList.push(names[st] || ('线路' + st));
            urlList.push(arr0.join('#'));
        }
        return { fromList: fromList, urlList: urlList };
    }

    for (var p = 0; p < pairs.length; p++) {
        var sid = pairs[p].sid;
        var eps = [];
        var seenNid = {};
        var epRe = /<a\b[^>]*href\s*=\s*["']([^"']*\/vodplay\/(\d+)-(\w+)-(\d+)\.html)["'][^>]*>([\s\S]*?)<\/a>/gi;
        var em;
        while ((em = epRe.exec(pairs[p].seg)) !== null) {
            var nid = parseInt(em[4]);
            if (seenNid[nid]) continue;
            seenNid[nid] = 1;
            eps.push({ n: nid, name: _strip(em[5]) || ('第' + nid + '集'), url: _abs(em[1]) });
        }
        if (!eps.length) continue;
        // 主排序：按 nid 升序（站点原序，对电视剧即 第01集→第N集）
        eps.sort(function (x, y) { return x.n - y.n; });
        // ★局部修正：相邻两项属同一集/期（数字相同），但"下"排在"上"前面时交换，
        //   解决综艺里 "…第1期下" 排在 "…第1期上" 之前的问题
        for (var i = 0; i < eps.length - 1; i++) {
            var na = _epNum(eps[i].name);
            var nb = _epNum(eps[i + 1].name);
            if (na !== null && na === nb) {
                if (_isXia(eps[i].name) && _isShang(eps[i + 1].name)) {
                    var tmp = eps[i]; eps[i] = eps[i + 1]; eps[i + 1] = tmp;
                }
            }
        }
        var urls = [];
        for (var e = 0; e < eps.length; e++) urls.push(eps[e].name + '$' + eps[e].url);
        fromList.push(names[sid] || ('线路' + sid));
        urlList.push(urls.join('#'));
    }
    return { fromList: fromList, urlList: urlList };
}

function _parseDetail(html, id) {
    if (!html) return null;
    var title = _parseTitle(html);
    var poster = _parsePoster(html);
    var dataBlock = _collectDataBlock(html);
    var typeName = _fieldText(dataBlock, '类型');
    var area = _fieldText(dataBlock, '地区');
    var yearRaw = _fieldText(dataBlock, '年份');
    var yearM = yearRaw.match(/(\d{4})/);
    var year = yearM ? yearM[1] : '';
    var actor = _fieldText(dataBlock, '主演');
    var director = _fieldText(dataBlock, '导演');
    var remarks = _fieldText(dataBlock, '更新');
    var content = _parseContent(html);
    var ps = _parsePlaySources(html);
    if (!ps.fromList.length) return null;

    return {
        vod_id: id,
        vod_name: title || '',
        vod_pic: _pickPic(poster),
        vod_year: year,
        vod_area: area,
        vod_actor: actor,
        vod_director: director,
        vod_remarks: remarks,
        vod_content: content || '暂无简介',
        vod_play_from: ps.fromList.join('$$$'),
        vod_play_url: ps.urlList.join('$$$')
    };
}

async function _getDetail(id) {
    if (!id) return null;
    var html = await _get(_host() + '/voddetail/' + id + '.html', 12000);
    return _parseDetail(html, id);
}

// ============ 集名辅助（用于相邻上下集修正） ============
// 提取集名里的序号：优先"第N集/第N期"，否则取集名中的数字（如日期 20260708）
function _epNum(name) {
    var s = String(name || '');
    var m = s.match(/第\s*(\d+)\s*[集期]/);
    if (m) return parseInt(m[1]);
    var m2 = s.match(/(\d{6,})/);   // 日期型 20260708
    if (m2) return parseInt(m2[1]);
    var m3 = s.match(/(\d+)/);
    return m3 ? parseInt(m3[1]) : null;
}
function _isShang(name) { return /上(?!映|线|海|市|车|班|课|学)/.test(String(name || '')) && !/Plus|plus/i.test(String(name || '')); }
function _isXia(name) { return /下(?!载|午|车|班|课|面)/.test(String(name || '')) && !/Plus|plus/i.test(String(name || '')); }

// ============ 播放解析（lazy） ============
// 播放页含 player_aaaa = {...}，其 url 为转义斜杠的 m3u8（JSON.parse 自动还原）
function _extractM3u8(html) {
    if (!html) return '';
    var idx = html.indexOf('player_aaaa');
    if (idx !== -1) {
        var start = html.indexOf('{', idx);
        if (start !== -1) {
            var depth = 0, end = -1, inStr = false, quote = '', esc = false;
            for (var i = start; i < html.length; i++) {
                var ch = html.charAt(i);
                if (inStr) {
                    if (esc) esc = false;
                    else if (ch === '\\') esc = true;
                    else if (ch === quote) inStr = false;
                    continue;
                }
                if (ch === '"' || ch === "'") { inStr = true; quote = ch; continue; }
                if (ch === '{') depth++;
                else if (ch === '}') { depth--; if (depth === 0) { end = i + 1; break; } }
            }
            if (end > start) {
                try {
                    var obj = JSON.parse(html.slice(start, end));
                    if (obj && obj.url) return String(obj.url);
                } catch (e) { }
            }
        }
    }
    // 兜底：直接匹配 m3u8（兼容带反斜杠转义）
    var m2 = html.match(/(https?:\\?\/\\?\/[^"'\\\s]+\.m3u8[^"'\\\s]*)/);
    return m2 ? m2[1].replace(/\\/g, '') : '';
}

// ★播放修复：站点返回的多是 master playlist（相对子路径 + BANDWIDTH=128 异常值），
//   很多内置播放器解析相对路径/异常码率会失败。这里解析出子 playlist 的绝对URL直接返回。
async function _resolveMaster(u) {
    if (!u || u.indexOf('http') !== 0) return u;
    try {
        var txt = await _get(u, 10000);
        if (!txt) return u;
        if (txt.indexOf('EXT-X-STREAM-INF') === -1) return u; // 已是子playlist，直接用
        var lines = txt.split('\n');
        var sub = '';
        for (var i = 0; i < lines.length; i++) {
            var l = String(lines[i]).replace(/\r/g, '').trim();
            if (!l || l.charAt(0) === '#') continue;
            sub = l;
            break;
        }
        if (!sub) return u;
        if (sub.indexOf('http') === 0) return sub;
        // 相对路径 -> 绝对
        if (sub.charAt(0) === '/') {
            var m = u.match(/^(https?:\/\/[^/]+)/);
            return m ? (m[1] + sub) : sub;
        }
        var base = u.substring(0, u.lastIndexOf('/') + 1);
        return base + sub;
    } catch (e) {
        return u;
    }
}

// ============ 搜索 ============
async function _searchPage(kw, page) {
    page = parseInt(page || '1') || 1;
    var enc = encodeURIComponent(kw);

    // 优先尝试 AJAX 建议接口（JSON，数据干净）
    var ajaxUrl = _host() + '/index.php/ajax/suggest?mid=1&wd=' + enc;
    var data = await _getJson(ajaxUrl, 10000);
    if (data && data.code === 1 && data.list && data.list.length) {
        var items = [];
        var seen = {};
        for (var i = 0; i < data.list.length && items.length < 36; i++) {
            var it = data.list[i];
            var nm = String(it.name || '').trim();
            if (!nm || seen[nm]) continue;
            seen[nm] = 1;
            var item = _normalizeItem(nm, _pickPic(it.pic || ''), it.note || '', String(it.id || ''));
            if (item) items.push(item);
        }
        return items;
    }

    // 回退到 HTML 搜索页
    var url = _host() + '/vodsearch/-------------.html?wd=' + enc;
    if (page > 1) url += '&page=' + page;
    var html = await _get(url, 12000);
    if (!html) return [];
    if (/验证码|人机验证|安全验证|just_a_test/.test(html)) return [];
    var vids = _parseVideoList(html);
    var out = [];
    for (var j = 0; j < vids.length && out.length < 36; j++) {
        var it2 = vids[j];
        var itm = _normalizeItem(it2.vod_name, it2.vod_pic, it2.vod_remarks, it2.vod_id);
        if (itm) out.push(itm);
    }
    return out;
}

// ============ 推荐（首页聚合） ============
async function _getHomeList() {
    var items = [];
    var html = await _get(_host() + '/', 12000);
    var vids = _parseVideoList(html);
    var seen = {};
    for (var i = 0; i < vids.length && items.length < 60; i++) {
        var it = vids[i];
        if (seen[it.vod_name]) continue;
        seen[it.vod_name] = 1;
        var item = _normalizeItem(it.vod_name, it.vod_pic, it.vod_remarks, it.vod_id);
        if (item) items.push(item);
    }
    return items;
}

// ============ drpy2 rule ============
var rule = {
    类型: '影视',
    title: '808影院',
    host: HOST,
    homeUrl: '/',
    headers: HEADERS,
    searchable: 1,
    filterable: 1,
    quickSearch: 1,
    timeout: 15000,
    play_parse: true,
    play_json: [],
    class_name: CATS.map(function (c) { return c.name; }).join('&'),
    class_url: CATS.map(function (c) { return c.id; }).join('&'),
    filter: CAT_FILTERS,

    推荐: async function () {
        var list = [];
        try {
            list = await _getHomeList();
        } catch (e) {
            console.log('[808影院] 推荐失败: ' + e);
        }
        console.log('[808影院] 推荐 ' + list.length + ' 条');
        return setResult(list);
    },

    一级: async function (tid, pg, filter, extend) {
        var list = [];
        try {
            list = await _getCategoryList(tid, pg, filter, extend);
        } catch (e) {
            console.log('[808影院] 一级失败: ' + e);
        }
        console.log('[808影院] 一级 tid=' + tid + ' 解析 ' + list.length + ' 条');
        return setResult(list);
    },

    二级: async function (ids) {
        // drpy2 不同版本：ids 可能是数组，也可能是 "id" / "id1$$$id2" / "id#flag" 字符串
        var id = '';
        if (typeof ids === 'string') {
            id = ids.split('$$$')[0].split('#')[0].split(',')[0].split('@')[0];
        } else if (ids && ids[0]) {
            id = String(ids[0]).split('$$$')[0].split('#')[0].split('@')[0];
        }
        id = (id || '').trim();
        if (!id) return {};
        var detail = await _getDetail(id);
        if (!detail) {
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
            console.log('[808影院] 搜索失败: ' + e);
        }
        console.log('[808影院] 搜索 "' + keyword + '" ' + list.length + ' 条');
        return setResult(list);
    },

    // 播放页为网页，解析出 m3u8 直链后直接播放
    lazy: async function (flag, id) {
        var url = String(id || '').trim();
        if (!url) return { parse: 0, url: '', header: HEADERS };
        if (url.indexOf('http') !== 0) {
            url = _host() + (url.indexOf('/') === 0 ? url : '/vodplay/' + url);
        }
        try {
            var html = await _get(url, 12000);
            var m3u8 = _extractM3u8(html);
            if (m3u8) {
                // 解析出真正可播的子playlist绝对地址（解决master相对路径导致播不了）
                var playUrl = await _resolveMaster(m3u8);
                // header 的 Referer 跟随实际播放域名，避免跨域被拒
                var hd = {};
                for (var k in HEADERS) hd[k] = HEADERS[k];
                var dm = playUrl.match(/^(https?:\/\/[^/]+)/);
                if (dm) hd['Referer'] = dm[1] + '/';
                return { parse: 0, url: playUrl, header: hd };
            }
        } catch (e) {
            console.log('[808影院] lazy 解析失败: ' + e);
        }
        return { parse: 0, url: '', header: HEADERS };
    }
};
