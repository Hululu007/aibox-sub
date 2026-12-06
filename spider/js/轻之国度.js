/*
@header({
  searchable: 1,
  filterable: 0,
  quickSearch: 0,
  lang: 'ds',
  '类型': '小说',
  title: '轻之国度',
  version: '2.0.1'
})
*/

/*
 轻之国度 (lightnovel.fun) 小说源 v2.0.1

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
    version: '2.0.1',

    // 默认走网页代理前缀；App 线路在预处理中按配置覆盖
    host: 'https://www.lightnovel.fun',
    _apiBase: 'https://www.lightnovel.fun/api/pc-proxy',
    _appBase: 'https://api.lightnovel.fun/proxy',

    homeUrl: '/api/bff/book-rank-list-v1',
    url: '/api/bff/book-rank-list-v1',
    class_name: '排行榜&最近更新&新书&轻小说&原创&同人',
    class_url: 'hot&recent&new&lightnovel&original&fanfic',
    searchUrl: '/api/bff/apk-search-result-v1',
    searchable: 1,
    quickSearch: 0,
    filterable: 0,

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
                        key: 'cookie',
                        type: 'cookie',
                        label: '登录凭证（自动回填）',
                        section: 'account',
                        fullWidth: true,
                        description: '点击上方「登录 / 验证」自动获取；也可粘贴完整 Cookie 字符串。'
                    },
                    {
                        key: 'route',
                        type: 'select',
                        label: '接口线路',
                        section: 'advanced',
                        default: 'web',
                        options: [
                            {label: '网页转发（默认）', value: 'web'},
                            {label: 'App 直连', value: 'app'}
                        ],
                        description: '网页线路失败时可切换 App 直连。'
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
                webLogin: {
                    label: '登录 / 验证',
                    url: 'https://www.lightnovel.fun/cn/me',
                    allowedHosts: ['www.lightnovel.fun', 'lightnovel.fun', 'challenges.cloudflare.com'],
                    cookieDomains: ['lightnovel.fun'],
                    cookieNames: ['lk_security_key', 'security_key', 'lk_uid'],
                    requiredCookies: ['lk_security_key'],
                    successUrlPatterns: ['/cn/me', '/user'],
                    resultKey: 'cookie'
                }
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
        return setup.route === 'app' ? rule._appBase : rule._apiBase;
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

        if (!a.key) return {ok: false, message: '请填写 Security Key 或完成登录'};

        try {
            var res = await request(rule._base() + '/api/bff/reader-bootstrap-v1', {
                method: 'POST',
                headers: rule.headers,
                body: JSON.stringify(rule._withAuth({book_id: 0}))
            });
            var j = rule._parse(res);
            if (j && (j.code === 0 || j.data)) return {ok: true};
            return {ok: false, message: '凭证验证失败，请重新登录'};
        } catch (e) {
            return {ok: false, message: '网络不可达或线路错误，请尝试切换接口线路'};
        }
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
        var res;
        if (feedMap[t]) {
            res = await rule._post('/api/bff/' + feedMap[t], {page: page, pageSize: 20, page_size: 20});
        } else {
            res = await rule._post('/api/bff/book-rank-list-v1', {
                rank_type: (t === 'hot' ? 'hot' : t),
                page: page, pageSize: 20, page_size: 20
            });
        }
        return rule._books(res);
    },

    // ---------- 详情 + 目录 ----------

    二级: async function () {
        var bookId = String(this.input).replace(/^book_/, '');
        var res = await rule._post('/api/new-content-read/get-book-detail',
            rule._withAuth({book_id: parseInt(bookId), page: 1, pageSize: 20}));
        var d = rule._data(res);

        var vols = await rule._post('/api/new-content-read/get-book-volumes',
            rule._withAuth(rule._adminPreview({book_id: parseInt(bookId), page: 1, pageSize: 50, page_size: 50})));
        var volList = rule._list(vols);

        // 没有卷信息时退回直接取章节目录
        if (!volList.length) {
            var flat = await rule._post('/api/new-content-read/get-volume-chapters',
                rule._withAuth(rule._adminPreview({book_id: parseInt(bookId), page: 1, pageSize: 50, page_size: 50})));
            volList = [{volume_id: 0, _flat: true, _res: flat}];
        }

        var urls = [];
        for (var i = 0; i < volList.length; i++) {
            var vol = volList[i];
            if (!vol) continue;
            var pageNo = 1;
            while (true) {
                var body = {
                    book_id: parseInt(bookId),
                    page: pageNo,
                    pageSize: 50,
                    page_size: 50
                };
                if (!vol._flat && vol.volume_id) body.volume_id = vol.volume_id;
                var cres = vol._flat && pageNo === 1 ? vol._res
                    : await rule._post('/api/new-content-read/get-volume-chapters',
                        rule._withAuth(rule._adminPreview(body)));

                var chapters = rule._list(cres);
                if (!chapters.length) break;
                for (var j = 0; j < chapters.length; j++) {
                    var c = chapters[j];
                    if (!c || !c.chapter_id) continue;
                    var isLocked = c.locked === 1 || (c.access_type && c.access_type !== 'public');
                    var name = rule._clean(c.title || ('第' + (c.chapter_no || '') + '章'));
                    if (isLocked) name = '🔒' + name;
                    urls.push(name + '$' + 'chapter_' + bookId + '_' + c.chapter_id);
                }
                var total = rule._total(cres);
                if (total <= pageNo * 50) break;
                pageNo++;
                if (pageNo > 40) break;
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
        var res = await rule._post(rule.searchUrl, {
            q: kw,
            keyword: kw,
            scope: '', source: '', primary_tag: '', channel_code: '',
            work_type: '', preset: '', source_type: '', filters: {},
            word_count_bucket: '', status_bucket: '',
            page: parseInt(pg) || 1,
            pageSize: 20,
            sort: 'relevance'
        });
        return rule._books(res);
    },

    // ---------- 正文 ----------

    lazy: async function (flag, id) {
        var m = String(id).match(/^chapter_(\d+)_(\d+)$/);
        if (!m) return {parse: 0, url: id};
        var bookId = m[1], chapterId = m[2];

        var res = await rule._post('/api/new-content-read/get-chapter-paragraphs',
            rule._withAuth({book_id: parseInt(bookId), chapter_id: parseInt(chapterId)}));
        var d = rule._data(res) || {};

        var lines = [];
        var paras = d.paragraphs || d.paragraph_list || [];
        if (Array.isArray(paras)) {
            for (var i = 0; i < paras.length; i++) {
                var t = paras[i] && (paras[i].paragraph_text || paras[i].text || paras[i].content);
                if (t && String(t).trim()) lines.push(String(t).trim());
            }
        }

        // 部分接口把正文放在整段 HTML / 纯文本字段
        if (!lines.length) {
            var whole = d.chapter_content || d.content || d.body || '';
            if (whole) {
                var plain = rule._strip(String(whole).replace(/<\/(p|div|br)>/gi, '\n'));
                lines = plain.split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean);
            }
        }

        var title = rule._clean(d.chapter_title || d.title || '正文');

        if (!lines.length) {
            var why = d.lock_reason || d.preview_reason || '本章未解锁';
            return {
                parse: 0,
                url: 'novel://' + JSON.stringify({
                    title: title,
                    content: '（' + why + '，请在轻之国度 App 或网页解锁后阅读）\n\n' + (d.preview_text || '')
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
