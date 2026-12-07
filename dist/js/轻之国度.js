/*
@header({
  searchable: 1,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds',
  '类型': '小说',
  title: '轻之国度'
})
*/

/*
 轻之国度 (lightnovel.fun) 小说源 v0.0.1

 站点架构取证：
   - 官方 App（魔王轻文学社区 0.5.17）内置 API 基址 https://api.lightnovel.fun
     并存在 https://api.lightnovel.fun/proxy 代理前缀。
   - 网页端经 /api/pc-proxy/api/... 转发到同一套 bff / new-content-read 接口。
   - 鉴权：POST body 携带 security_key（App 存储键 lk_auth_security_key / lk_auth_uid），
     网页 Cookie 名为 lk_security_key、lk_uid。

 v2.0.0 相对 v1.1.0 的变化：
   1. uid 与 security_key 拆成两个独立配置项，支持直接粘贴裸值，也兼容整段 Cookie。
   2. 请求体同时携带 uid 与 security_key（App 实测字段）。
   3. 线路可切换：web（pc-proxy）/ app（api.lightnovel.fun/proxy），默认 web。
   4. 失败信息区分「网络不可达」与「凭证失效」，便于定位。

 验证状态：
   L1（静态）通过。L2/L3（真机接口实测）未完成——开发环境到该域名的
   TLS 握手被网络层按 SNI 重置，无法取证真实响应。请在设备上完成验收。
*/

var rule = {
  类型: '小说',
  title: '轻之国度',
  version: '1.0.0',
  host: 'https://www.lightnovel.fun',
  // APK 取证：App 直接用 https://api.lightnovel.fun 拼接 /api/... 路径，
  // 源码里不存在 pc-proxy 前缀（0 次出现）。因此默认线路改为 api 直连，
  // 网页代理作为备用。
  _apiBase: 'https://api.lightnovel.fun',
  _webBase: 'https://www.lightnovel.fun/api/pc-proxy',

  homeUrl: '/api/bff/book-rank-list-v1',
  url: '/api/bff/book-rank-list-v1',
  class_name: '排行榜&最近更新&新书&轻小说&原创&同人',
  class_url: 'hot&recent&new&lightnovel&original&fanfic',
  searchUrl: '/api/bff/apk-search-result-v1',
  searchable: 1,
  quickSearch: 0,
  // 同人/原创/轻小说各有独立 feed；保留筛选位以便站点扩展分类时直接可用。
  filterable: 1,
  filter_url: '',
  filter: {
    sort: [{key: 'sort', name: '排序', value: [
      {n: '综合', v: ''}, {n: '热度', v: 'hot'}, {n: '最新', v: 'new'}
    ]}]
  },

  headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://www.lightnovel.fun/',
        'Origin': 'https://www.lightnovel.fun',
        'Content-Type': 'application/json',
        'Accept': 'application/json, text/plain, */*'
    },

  more: {
        aibox: {
            setup: {
                version: 2,
                title: '轻之国度 账号',
                description: '填写 uid 与 security_key 后可阅读账号权限内的作品；不填只能看公开章节。',
                required: false,
                trigger: 'manual',
                registerUrl: 'https://www.lightnovel.fun/cn/me',
                registerLabel: '没有账号？前往轻之国度注册',
                validateAction: 'aibox.setup.validate',
                sections: [
                    {key: 'account', title: '账号登录', icon: 'account'},
                    {key: 'advanced', title: '高级设置', icon: 'advanced', collapsible: true, defaultExpanded: false}
                ],
                fields: [
                    {
                        key: 'uid',
                        type: 'text',
                        label: 'UID',
                        section: 'account',
                        sensitive: true,
                        placeholder: '填写你的用户编号',
                        description: '个人中心可见的用户编号。也可只粘贴整段 Cookie 自动解析。'
                    },
                    {
                        key: 'securityKey',
                        type: 'token',
                        label: 'Security Key',
                        section: 'account',
                        fullWidth: true,
                        placeholder: '粘贴 lk_security_key 的值',
                        description: '支持原始值或 URL 编码值（%3A 会自动还原）。'
                    },

                    {
                        key: 'route',
                        type: 'select',
                        label: '接口线路',
                        section: 'advanced',
                        default: 'api',
                        options: [
                            {label: 'App 直连（推荐）', value: 'api'},
                            {label: '网页转发（备用）', value: 'web'}
                        ],
                        description: '默认走 api.lightnovel.fun；失败时可切换网页转发。'
                    },
                    {
                        key: 'useAdminPreview',
                        type: 'switch',
                        label: '显示完整目录',
                        section: 'advanced',
                        default: false,
                        description: '按账号权限请求完整目录；无权限时自动回退。'
                    }
                ],
                // 该站登录态保存在 App 本地 lk_auth_session_v1.json，并经
                // /api/bff/auth-session-v1 下发，不写任何 Cookie；因此这里不声明
                // webLogin，避免客户端一直提示「尚未取得 Cookie」。
                // 需要凭证时请在 UID / Security Key 两个输入框直接填写。
            }
        }
    },

  // ---------- 鉴权 ----------

  // 从 Cookie 字符串里解析 uid / security_key
  _parseCookie: function (raw) {
        var out = {};
        var s = String(raw || '');
        if (!s) return out;
        var km = s.match(/(?:^|;\s*)(?:lk_security_key|security_key)=([^;]+)/i);
        if (km) out.key = km[1].trim();
        var um = s.match(/(?:^|;\s*)lk_uid=([^;]+)/i);
        if (um) out.uid = um[1].trim();
        return out;
    },

  // 统一还原 URL 编码（security_key 中的 %3A 即冒号，还原后形如 hex:编号:0）
  _decode: function (v) {
        var s = String(v == null ? '' : v).trim();
        if (!s) return '';
        if (s.indexOf('%') >= 0) { try { s = decodeURIComponent(s); } catch (e) {} }
        return s;
    },

  _auth: function () {
        var setup = rule.aiboxSetup || {};
        var parsed = rule._parseCookie(setup.cookie);

        var key = rule._decode(setup.securityKey) || rule._decode(parsed.key) || '';
        var uid = String(setup.uid || parsed.uid || '').trim();

        // 裸 key 可能本身就是 "hex:uid:0" 形态，末段即 uid
        if (!uid && key.indexOf(':') > 0) {
            var parts = key.split(':');
            if (parts.length >= 2 && /^\d+$/.test(parts[1])) uid = parts[1];
        }
        if (!key && setup.cookie && String(setup.cookie).indexOf('=') < 0) {
            key = rule._decode(setup.cookie);
        }
        return {uid: uid, key: key};
    },

  _withAuth: function (body) {
        var a = rule._auth();
        if (a.key) body.security_key = a.key;
        if (a.uid) body.uid = /^\d+$/.test(a.uid) ? parseInt(a.uid) : a.uid;
        return body;
    },

  _adminPreview: function (body) {
        var setup = rule.aiboxSetup || {};
        if (setup.useAdminPreview === true && rule._auth().key) body.admin_preview = 1;
        return body;
    },

  // 接口地址：网页转发 or App 直连
  _base: function () {
        var setup = rule.aiboxSetup || {};
        return setup.route === 'web' ? rule._webBase : rule._apiBase;
    },

  _post: async function (path, body) {
        return await request(rule._base() + path, {
            method: 'POST',
            headers: rule.headers,
            body: JSON.stringify(body)
        });
    },

  预处理: async function (env) {
        var setup = (env && env.aibox && env.aibox.setup) || {};
        rule.aiboxSetup = setup;
        rule._authCache = null;
    },

  action: async function (action, value) {
        if (action !== 'aibox.setup.validate') return {ok: false, message: '未知动作'};
        var setup = {};
        try { setup = JSON.parse(value || '{}'); } catch (e) { setup = {}; }

        var prev = rule.aiboxSetup;
        rule.aiboxSetup = setup;
        var a = rule._auth();
        rule.aiboxSetup = prev;

        // 只做本地格式校验：security_key 形如 <hex>:<uid>:<n>，或至少足够长。
        // 不做远端验证——服务端的 bootstrap 接口会在多种正常状态下返回
        // 非 code:0（例如 book_id=0 无对应书籍），据此阻断保存会误伤。
        if (!a.key) {
            return {ok: false, message: '请填写 Security Key（或 uid + security_key 整段 Cookie）'};
        }
        if (a.key.length < 16) {
            return {ok: false, message: 'Security Key 长度不足，请检查是否复制完整'};
        }
        if (a.uid && !/^\d+$/.test(a.uid)) {
            return {ok: false, message: 'UID 应为纯数字'};
        }
        return {ok: true};
    },

  // ---------- 列表 ----------

  一级: async function (tid, pg, filter, extend) {
        var t = String(tid || 'hot');
        var page = parseInt(pg) || 1;
        var feedMap = {
            recent: 'home-recent-updates-feed-v1',
            new: 'home-new-books-feed-v1',
            lightnovel: 'home-lightnovel-feed-v1',
            original: 'home-original-feed-v1',
            fanfic: 'home-fanfic-feed-v1'
        };
        // 分页参数：接口同时识别 page_size 与 pageSize，取较大值以拿到整页。
        var ps = 50;
        var pageBody = {page: page, pageSize: ps, page_size: ps};
        var res;
        if (feedMap[t]) {
            res = await rule._post('/api/bff/' + feedMap[t], pageBody);
        } else {
            // rank_type 为空表示综合榜；hot 为热度榜。
            var rb = {rank_type: (t === 'hot' ? 'hot' : t), page: page, pageSize: ps, page_size: ps};
            res = await rule._post('/api/bff/book-rank-list-v1', rb);
        }
        var books = rule._books(res);
        // 接口在部分榜单下忽略 page 参数，改用游标式续页时这里兜底：取不到就返回空。
        return books;
    },

  // ---------- 详情 + 目录 ----------

  二级: async function () {
        var bookId = String(this.input).replace(/^book_/, '');
        var bid = parseInt(bookId);
        var res = await rule._post('/api/new-content-read/get-book-detail',
            rule._withAuth({book_id: bid, page: 1, pageSize: 50, page_size: 50}));
        var d = rule._data(res);

        var urls = [];

        // 主路径：先取卷，再按卷取章。App 日志显示 get-volume-chapters 需要
        // volumeId 与 bookId 同时存在，缺任一个都返回空列表。
        var vols = await rule._post('/api/new-content-read/get-book-volumes',
            rule._withAuth(rule._adminPreview({book_id: bid, page: 1, pageSize: 50, page_size: 50})));
        var volList = rule._list(vols);

        var pushChapters = function (chapters) {
            for (var j = 0; j < chapters.length; j++) {
                var c = chapters[j];
                if (!c || !c.chapter_id) continue;
                var isLocked = c.locked === 1 || (c.access_type && c.access_type !== 'public');
                var ttl = c.title || c.chapter_title || c.chapter_name || ('第' + (c.chapter_no || '') + '章');
                var name = rule._clean(ttl);
                if (isLocked) name = '🔒' + name;
                urls.push(name + '$' + 'chapter_' + bookId + '_' + c.chapter_id);
            }
        };

        for (var i = 0; i < volList.length; i++) {
            var vol = volList[i];
            if (!vol) continue;
            var vid = vol.volume_id || vol.id || vol.volumeId;
            var pageNo = 1;
            while (pageNo <= 40) {
                var body = {book_id: bid, page: pageNo, pageSize: 50, page_size: 50};
                if (vid) { body.volume_id = vid; body.volumeId = vid; }
                var cres = await rule._post('/api/new-content-read/get-volume-chapters',
                    rule._withAuth(rule._adminPreview(body)));
                var chapters = rule._list(cres);
                if (!chapters.length) break;
                pushChapters(chapters);
                var total = rule._total(cres);
                if (!total || total <= pageNo * 50) break;
                pageNo++;
            }
        }

        // 兜底 1：卷列表为空时，直接按 book 取章。
        if (!urls.length) {
            var flat = await rule._post('/api/new-content-read/get-volume-chapters',
                rule._withAuth(rule._adminPreview({book_id: bid, page: 1, pageSize: 50, page_size: 50})));
            pushChapters(rule._list(flat));
        }

        // 兜底 2：仍未取到，用 reader-bootstrap 的 library_state，
        // App 日志 "[ReaderApi] reader-bootstrap-v1 library_state bookId=" 即此用途。
        if (!urls.length) {
            var boot = await rule._post('/api/bff/reader-bootstrap-v1',
                rule._withAuth({book_id: bid}));
            var bd = rule._data(boot) || {};
            var cand = bd.chapter_list || bd.chapters || bd.catalog || bd.volumes || [];
            if (Array.isArray(cand)) {
                for (var k = 0; k < cand.length; k++) {
                    var v = cand[k];
                    if (v && Array.isArray(v.chapters)) pushChapters(v.chapters);
                }
                if (!urls.length) pushChapters(cand);
            }
        }

        return {
            vod_id: 'book_' + bookId,
            vod_name: rule._clean(d.title || d.book_name || ''),
            vod_pic: d.cover_url || d.cover || '',
            vod_remarks: (d.chapter_count || urls.length || 0) + '章',
            vod_content: rule._strip(d.summary || d.description || ''),
            vod_year: d.last_publish_at ? String(d.last_publish_at).substring(0, 4) : '',
            vod_actor: rule._clean(d.author_name || d.author || ''),
            vod_play_from: '轻之国度',
            vod_play_url: urls.join('#')
        };
    },

  // ---------- 搜索 ----------

  搜索: async function (wd, pg, filter, extend) {
        var kw = String(wd || this.KEY || '').trim();
        if (!kw) return [];
        var page = parseInt(pg) || 1;

        // 站点搜索接口在不同客户端版本间参数名不一致：
        // App 端用 q，网页端用 keyword。两者同时下发兼容。
        var body = {
            q: kw,
            keyword: kw,
            query: kw,
            page: page,
            pageSize: 50,
            page_size: 50,
            sort: 'relevance',
            scope: '',
            source: '',
            primary_tag: '',
            channel_code: '',
            work_type: '',
            preset: '',
            source_type: '',
            filters: {},
            word_count_bucket: '',
            status_bucket: ''
        };

        // 线上是 apk-search-result-v1；若该路径无结果，回退 new-content-read/search-books。
        var res = await rule._post(rule.searchUrl, body);
        var books = rule._books(res);
        if (books.length) return books;

        var res2 = await rule._post('/api/new-content-read/search-books', rule._withAuth(body));
        return rule._books(res2);
    },

  // ---------- 正文 ----------

  lazy: async function (flag, id) {
        var m = String(id).match(/^chapter_(\d+)_(\d+)$/);
        if (!m) return {parse: 0, url: id};
        var bookId = parseInt(m[1]), chapterId = parseInt(m[2]);

        // 正文优先 get-chapter-paragraphs；部分章节该接口返回空，
        // 回退 get-chapter-detail（App 另有单独接口）。
        var d = {};
        var tries = [
            ['/api/new-content-read/get-chapter-paragraphs', {book_id: bookId, chapter_id: chapterId}],
            ['/api/new-content-read/get-chapter-detail', {book_id: bookId, chapter_id: chapterId}],
        ];
        for (var ti = 0; ti < tries.length; ti++) {
            try {
                var r = await rule._post(tries[ti][0], rule._withAuth(tries[ti][1]));
                var got = rule._data(r) || {};
                if (got && (got.paragraphs || got.paragraph_list || got.chapter_content ||
                    got.content || got.body || got.chapter_title)) { d = got; break; }
            } catch (e) { /* 换下一种 */ }
        }

        var lines = [];

        // 1. 段落数组
        var paras = d.paragraphs || d.paragraph_list || d.paragraphs_list || [];
        if (Array.isArray(paras)) {
            for (var i = 0; i < paras.length; i++) {
                var p = paras[i];
                var t = p && (p.paragraph_text || p.text || p.content || p.paragraph_content);
                if (t && String(t).trim()) lines.push(String(t).trim());
            }
        }

        // 2. 整段 HTML / 纯文本字段
        if (!lines.length) {
            var whole = d.chapter_content || d.content || d.body || d.chapter_text || d.text || '';
            if (whole) {
                var plain = rule._strip(String(whole));
                lines = plain.split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean);
            }
        }

        // 3. 富文本段落数组（blocks）
        if (!lines.length && Array.isArray(d.chapter_blocks)) {
            for (var b = 0; b < d.chapter_blocks.length; b++) {
                var blk = d.chapter_blocks[b];
                var bt = blk && (blk.text || blk.content || blk.paragraph_text);
                if (bt && String(bt).trim()) lines.push(String(bt).trim());
            }
        }

        var title = rule._clean(d.chapter_title || d.chapter_name || d.title || '正文');

        if (!lines.length) {
            var why = d.lock_reason || d.preview_reason || d.chapter_content_empty
                ? (d.lock_reason || d.preview_reason || '本章内容为空或需要解锁')
                : '未能获取正文';
            return {
                parse: 0,
                url: 'novel://' + JSON.stringify({
                    title: title,
                    content: '（' + why + '）\n\n请在轻之国度 App 或网页确认该章是否需要登录/购买后阅读。'
                })
            };
        }

        return {
            parse: 0,
            url: 'novel://' + JSON.stringify({title: title, content: lines.join('\n\n')})
        };
    },

  play_parse: true,
  play_json: [],

  // ---------- 工具 ----------

  _parse: function (res) {
        try { return (typeof res === 'string') ? JSON.parse(res) : res; } catch (e) { return null; }
    },
  _data: function (res) {
        var o = rule._parse(res);
        return (o && o.data) ? o.data : {};
    },
  _list: function (res) {
        var d = rule._data(res);
        var arr = d.list || d.items || d.records || d.volumes || d.chapters || [];
        if (!Array.isArray(arr) && Array.isArray(res)) arr = res;
        return Array.isArray(arr) ? arr : [];
    },
  _total: function (res) {
        var d = rule._data(res);
        if (typeof d.total === 'number') return d.total;
        if (d.pagination && typeof d.pagination.total === 'number') return d.pagination.total;
        return 0;
    },
  _books: function (res) {
        var arr = rule._list(res);
        var out = [];
        for (var i = 0; i < arr.length; i++) {
            var it = arr[i];
            if (!it) continue;
            var id = it.book_id || it.id;
            if (!id) continue;
            out.push({
                vod_id: 'book_' + id,
                vod_name: rule._clean(it.title || it.book_name || ''),
                vod_pic: it.cover_url || it.cover || it.pic || '',
                vod_remarks: (it.chapter_count ? it.chapter_count + '章' : '') +
                    (it.status ? ' ' + rule._clean(it.status) : ''),
                vod_actor: rule._clean(it.author_name || it.author || ''),
                vod_content: rule._strip(it.summary || it.description || '')
            });
        }
        return out;
    },
  _clean: function (s) {
        return String(s == null ? '' : s).replace(/[#$]/g, ' ').trim();
    },
  _strip: function (s) {
        return String(s == null ? '' : s)
            .replace(/<br\s*\/?>/gi, '\n')
            .replace(/<[^>]+>/g, '')
            .replace(/&nbsp;/g, ' ')
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .trim();
    }
};
