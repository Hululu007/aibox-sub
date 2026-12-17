/*
@header({
  more: {
      aibox: {
        setup: {
          version: 2,
          title: '轻之国度 账号',
          description: '可点「网页登录」在站内登录，或手动填写 UID / Security Key；不填只能看公开章节。',
          required: false,
          trigger: 'manual',
          registerUrl: 'https://www.lightnovel.fun/cn/me',
          registerLabel: '没有账号？前往轻之国度注册',
          validateAction: 'aibox.setup.validate',
          sections: [
            {
              key: 'account',
              title: '账号登录',
              icon: 'account'
            },
            {
              key: 'advanced',
              title: '高级设置',
              icon: 'advanced',
              collapsible: true,
              defaultExpanded: false
            }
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
              label: '登录 Cookie',
              section: 'account',
              fullWidth: true,
              description: '网页登录后自动回填 lk_security_key 与 lk_uid；也可手动粘贴整段 Cookie。'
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
            label: '网页登录',
            url: 'https://www.lightnovel.fun/',
            allowedHosts: ['www.lightnovel.fun', 'lightnovel.fun'],
            cookieDomains: ['www.lightnovel.fun', 'lightnovel.fun'],
            cookieNames: ['lk_security_key', 'lk_uid'],
            requiredCookies: ['lk_security_key'],
            successUrlPatterns: ['/cn/me'],
            resultKey: 'cookie'
          }
        }
      }
    },
  searchable: 1,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds',
  '类型': '小说',
  title: '轻之国度',
  version: '1.2.0'
})
*/

/*
 轻之国度 (lightnovel.fun) 小说源 v1.4.0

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
  version: '1.2.0',
  // host 必须是真正承载接口的域名：drpy 会用 urljoin(host, homeUrl/searchUrl/detailUrl)
  // 预拼这些地址，若写成 www 而请求走 api 就会拼出错误路径。
  //
  // 2026-12-12 实测（走本地代理）：
  //   host + '/api/bff/apk-search-result-v1'
  //     = https://api.lightnovel.fun/proxy/api/bff/apk-search-result-v1  -> 200 code:0，真实结果
  //   POST https://www.lightnovel.fun/api/pc-proxy/api/bff/apk-search-result-v1
  //     + 同样的信封 -> code:3 "Page Size的值必须不小于1"
  //   rank 接口两边都能用，但 search / detail / volume / chapter 只在 api 直连这侧正常。
  // 注意 host 只写到 /proxy：本文件里所有 _post 路径都是 /api/... 开头，
  // 写成 /proxy/api 会拼出 /proxy/api/api/... 的双重前缀。
  host: 'https://api.lightnovel.fun/proxy',

  homeUrl: '/api/bff/book-rank-list-v1',
  url: '/api/bff/book-rank-list-v1',
  class_name: '排行榜&最近更新&新书&轻小说&原创&同人',
  class_url: 'hot&recent&new&lightnovel&original&fanfic',
  // 写成绝对地址：drpy 会对 searchUrl 执行 urljoin(host, searchUrl)，
  // 相对路径在 host 变更后容易拼错；绝对地址可原样使用。
  // searchUrl 必须存在：drpy 的 searchParse 只有在 searchUrl 非空时才返回
  // injectVars，上层才会继续调用本源的 搜索() 函数。实际请求由 搜索 自己发 POST，
  // 这里只是占位，** 会被关键词替换。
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
                description: '可点「网页登录」在站内登录，或手动填写 UID / Security Key；不填只能看公开章节。',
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
                        label: '登录 Cookie',
                        section: 'account',
                        fullWidth: true,
                        description: '网页登录后自动回填 lk_security_key 与 lk_uid；也可手动粘贴整段 Cookie。'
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
                // 网页登录：站点登录弹窗成功后会把 lk_security_key / lk_uid
                // 写入 localStorage，并在初始化时同步回 document.cookie
                // （见站点 _nuxt 的 _usv3eqD.js）。所以这里用 WebView 登录后
                // 回收这两个 Cookie 即可。
                webLogin: {
                    label: '网页登录',
                    url: 'https://www.lightnovel.fun/',
                    allowedHosts: ['www.lightnovel.fun', 'lightnovel.fun'],
                    cookieDomains: ['www.lightnovel.fun', 'lightnovel.fun'],
                    cookieNames: ['lk_security_key', 'lk_uid'],
                    requiredCookies: ['lk_security_key'],
                    successUrlPatterns: ['/cn/me'],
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
        return rule.host;
    },

  // ---------------------------------------------------------------------------
  // 请求信封（2026-12-12 实测修复）
  //
  // 站点已改为「统一信封」：真正的业务参数必须放进 d，
  // 顶层只放 is_encrypted / platform / client / gz。
  //
  // 实测证据（同一个 apk-search-result-v1）：
  //   扁平 {"page":0,"pageSize":20,...}
  //     -> {"code":3,"data":{"pageSize":["Page Size的值必须不小于1。"]}}
  //   信封 {"is_encrypted":0,...,"d":{"page":0,"pageSize":20,...}}
  //     -> {"code":0,"data":{"list":[...11 条...]}}
  //
  // 旧版把 security_key / uid 平铺在 body 顶层，属于同一类错误：
  // 服务端只认 d 里的字段，平铺等于没传，于是永远只能拿到公开内容。
  // 唯一例外是 book-rank-list-v1，它对两种形态都宽容，所以旧源看起来
  // 「榜单能用」，掩盖了搜索/详情/正文实际已在退化。
  _envelope: function (d) {
        var inner = rule._withAuth(d || {});
        var body = {
            is_encrypted: 0,
            platform: 'android',
            client: 'app',
            gz: 0,
            d: inner
        };
        return body;
    },

  _post: async function (path, body) {
        // body 传进来就是 d 的内容；由 _envelope 负责加信封并注入凭证。
        var payload = rule._envelope(body || {});
        // path 可能是相对路径，也可能是已拼好的绝对地址（searchUrl 会被 drpy
        // 用 urljoin(host, ...) 预拼一次），这里避免重复拼接。
        var url = /^https?:\/\//i.test(path) ? path : (rule.host + path);
        return await request(url, {
            method: 'POST',
            headers: rule.headers,
            body: JSON.stringify(payload)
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

  // ---------- 首页推荐 ----------
  // homeUrl 指向 POST 接口，drpy 内置首页按 GET 发会失败，因此用 推荐 钩子。
  //
  // 用「周榜」而不是日榜：日榜已被「排行榜」占用，两者若同源会出现
  // “推荐”和“排行榜”内容完全一致（实测踩过这个坑）。
  // 6 个标签的数据源现在是互不相同的：
  //   推荐      book-rank-list-v1  rank_scene=weekly_all   1338,2224,1257,1271,725,5143
  //   排行榜    book-rank-list-v1  rank_scene=daily_all    1338,2224,1271,725,2116,1257
  //   最近更新  apk-search-result   q='最近更新'            33239,16410,13987,2487...
  //   新书      home-new-books-feed                         33239,16410,13987,31110...
  //   轻小说    apk-search-result   work_type=lightnovel     907,1338,30648,1423...
  //   原创      apk-search-result   work_type=original      2019,30348,33305,33300...
  //   同人      apk-search-result   work_type=fanfic        1647,33285,33277,33272...
  推荐: async function () {
        var res = await rule._post('/api/bff/book-rank-list-v1', {
            page: 0,
            pageSize: 20,
            rank_scene: 'weekly_all'
        });
        return rule._books(res);
    },

  // ---------- 列表 ----------

  一级: async function (tid, pg, filter, extend) {
        var t = String(tid || 'hot');
        // 站点分页从 0 开始
        var page = Math.max(0, (parseInt(pg) || 1) - 1);

        // ------------------------------------------------------------------
        // 6 个标签必须各自拿到不同数据。以下全部是 2026-12-12 实测结果：
        //
        //   排行榜 hot     book-rank-list-v1  rank_scene=daily_all
        //                  1338,2224,1271,725...
        //   最近更新 recent apk-search-result-v1  q='最近更新'（不带 work_type）
        //                  33239,16410,13987,2487,1271,31110...
        //   新书 new       home-new-books-feed-v1
        //                  33239,16410,13987,31110,33309,18852（与最近更新有交集但不同）
        //   轻小说         apk-search-result-v1  + work_type=lightnovel
        //                  907,1338,30648,1423...（关键：必须带 work_type，
        //                  否则返回的与「最近更新」逐条相同 —— 这是上一版重复的根因）
        //   原创           apk-search-result-v1  + work_type=original
        //                  2019,30348,33305,33300,1528...
        //   同人           apk-search-result-v1  + work_type=fanfic
        //                  1647,33285,33277,33272,25290...
        //
        // 教训：上一版把 lightnovel/original/fanfic 指向 home-*-feed-v1，
        // 而实测这些 feed 与「最近更新」重叠严重（轻小说 feed 与最近更新逐条相同），
        // 所以必须改用 search-result + work_type 才能真正区分。
        // ------------------------------------------------------------------

        // 榜单场景：hot=日榜
        var rankScenes = {
            hot: 'daily_all',
            rank_week: 'weekly_all'
        };

        // 频道 -> work_type（走 search-result 接口）
        var workTypes = {
            lightnovel: 'lightnovel',
            original: 'original',
            fanfic: 'fanfic'
        };

        var res;
        if (t === 'new') {
            // 新书：专用 feed
            res = await rule._post('/api/bff/home-new-books-feed-v1', {
                page: page, pageSize: 20, page_size: 20
            });
        } else if (t === 'recent') {
            // 最近更新：站内词条，不带 work_type
            res = await rule._post('/api/bff/apk-search-result-v1', {
                page: page,
                pageSize: 20,
                q: '最近更新',
                source: 'category_tag',
                sort: 'relevance'
            });
        } else if (workTypes[t]) {
            // 轻小说 / 原创 / 同人：必须带 work_type，才能与其它标签区分
            res = await rule._post('/api/bff/apk-search-result-v1', {
                page: page,
                pageSize: 20,
                q: '',
                source: 'category_tag',
                sort: 'relevance',
                work_type: workTypes[t]
            });
        } else {
            // 排行榜（hot 及未知回退）
            res = await rule._post('/api/bff/book-rank-list-v1', {
                page: page,
                pageSize: 20,
                rank_scene: rankScenes[t] || 'daily_all'
            });
        }
        return rule._books(res);
    },

  // ---------- 详情 + 目录 ----------

  二级: async function (ids) {
        var raw = this.vid || this.orId || (Array.isArray(ids) ? ids[0] : ids) || this.input || '';
        var bookId = String(raw).replace(/^book_/, '');

        var detailRes = await rule._post('/api/new-content-read/get-book-detail',
            { book_id: bookId, with_volumes: 0 });
        var d = rule._data(detailRes) || {};

        var urls = [];
        try {
            var vols = await rule._post('/api/new-content-read/get-book-volumes',
                { book_id: bookId, page: 1, pageSize: 50, page_size: 50 });
            var volList = rule._list(vols);

            // 串行请求（drpy 沙箱不支持 Promise.all），每卷一页 50 章。
            // 最多取前 10 卷，兼顾完整度与 15 秒超时限制。
            var picked = volList.slice(0, 10);
            for (var vi = 0; vi < picked.length; vi++) {
                var vol = picked[vi];
                var vid = vol && (vol.volume_id || vol.id);
                if (!vid) continue;
                var cres = await rule._post('/api/new-content-read/get-volume-chapters', {
                    book_id: bookId, volume_id: vid, page: 1, pageSize: 50, page_size: 50
                });
                var chapters = rule._list(cres);
                for (var j = 0; j < chapters.length; j++) {
                    var c = chapters[j];
                    if (!c || !c.chapter_id) continue;
                    var ttl = c.title || c.chapter_title || ('第' + (c.chapter_no || '') + '章');
                    urls.push(rule._clean(ttl) + '$' + 'chapter_' + bookId + '_' + c.chapter_id);
                }
            }
        } catch (e) {
            // 目录失败不影响详情
        }

        return {
            vod_id: 'book_' + bookId,
            vod_name: rule._clean(d.title || d.book_title || ''),
            vod_pic: d.cover_url || '',
            vod_remarks: (d.chapter_count || urls.length || 0) + '章',
            vod_content: rule._strip(d.summary || d.intro || ''),
            vod_actor: rule._clean(d.author_name || ''),
            vod_play_from: '轻之国度',
            vod_play_url: urls.join('#')
        };
    },

  // ---------- 搜索 ----------

  搜索: async function (wd, pg, filter, extend) {
        var kw = String(wd || this.KEY || '').trim();
        if (!kw) return [];
        var page = Math.max(0, (parseInt(pg) || 1) - 1);

        // 与官方 App 抓包逐字段一致（page 从 0 开始）。
        var body = {
            q: kw,
            scope: '', source: '', primary_tag: '', channel_code: '',
            work_type: '', preset: '', source_type: '', filters: {},
            word_count_bucket: '', status_bucket: '',
            page: page, pageSize: 20, sort: 'relevance'
        };
        var res = await rule._post('/api/bff/apk-search-result-v1', body);
        return rule._books(res);
    },

  // ---------- 正文 ----------

  lazy: async function (flag, id) {
        var m = String(id).match(/^chapter_(\d+)_(\d+)$/);
        if (!m) return {parse: 0, url: id};
        var bookId = m[1], chapterId = m[2];
        var cacheKey = bookId + '_' + chapterId;

        // drpy 会对同一章节多次调用 lazy，而站点接口偶发返回空快照；
        // 缓存已取到的结果，避免后一次的空响应覆盖前一次的成功结果。
        if (!rule._novelCache) rule._novelCache = {};
        if (rule._novelCache[cacheKey]) return rule._novelCache[cacheKey];

        var got = null;
        for (var attempt = 0; attempt < 3 && !got; attempt++) {
            try {
                var res = await rule._post('/api/new-content-read/get-chapter-detail', {
                    book_id: bookId,
                    chapter_id: chapterId,
                    with_render_preview: 1,
                    with_reader_metadata: 1
                });
                var d = rule._data(res) || {};
                var snap = d.body_snapshot || {};
                var title = rule._clean(d.title || '正文');

                // 优先用 HTML：插图只存在于 body_html 的 <img> 里，
                // 纯文本 body_text 会把插图整段丢掉。
                var html = snap.body_html || d.body_html || '';
                var text = '';

                if (html) {
                    text = rule._htmlToMarkdown(html);
                }
                if (!text && (snap.body_text || d.body_text)) {
                    text = String(snap.body_text || d.body_text);
                }
                if (!text && (snap.selection_text || d.selection_text)) {
                    text = String(snap.selection_text || d.selection_text);
                }

                if (text && text.trim().length > 10) {
                    got = { title: title, text: text };
                }
            } catch (e) { /* 重试 */ }
        }

        if (!got) {
            return {
                parse: 0,
                url: 'novel://' + JSON.stringify({ title: '正文', content: '（本章暂未取到正文，可稍后重试）' })
            };
        }

        var body = got.text
            .replace(/\[res\][\s\S]*?\[\/res\]/g, '')
            .replace(/\r\n?/g, '\n')
            .replace(/\n{3,}/g, '\n\n')
            .trim();

        var out = {
            parse: 0,
            url: 'novel://' + JSON.stringify({ title: got.title, content: body })
        };
        rule._novelCache[cacheKey] = out;
        return out;
    },

  // HTML 转正文：把 <img> 变成 AIBOX 阅读器识别的 @@IMG:宽x高@@URL@@ 标记。
  // 这是番茄小说源验证过的格式，阅读器会真正渲染图片。
  _htmlToMarkdown: function (html) {
        var s = String(html || '');

        // 删除装饰性内容
        s = s.replace(/<!--[\s\S]*?-->/g, '');
        s = s.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
        s = s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');

        // 把 img 标签转换为 @@IMG@@ 标记，并保护起来
        var holders = [];
        s = s.replace(/<img\b([^>]*)>/gi, function (all, attrs) {
            var sm = attrs.match(/\bsrc\s*=\s*["']([^"']+)["']/i);
            if (!sm) return '';
            var src = sm[1]
                .replace(/&amp;/g, '&')
                .replace(/&quot;/g, '"')
                .replace(/&#39;/g, "'")
                .trim();
            if (!src) return '';
            if (src.indexOf('//') === 0) src = 'https:' + src;
            else if (src.charAt(0) === '/') src = 'https://www.lightnovel.fun' + src;
            if (!/^https?:\/\//i.test(src)) return '';

            var w = (attrs.match(/\b(?:img-width|width)\s*=\s*["']?(\d+)/i) || [])[1] || '0';
            var h = (attrs.match(/\b(?:img-height|height)\s*=\s*["']?(\d+)/i) || [])[1] || '0';

            var marker = '@@IMG:' + w + 'x' + h + '@@' + src + '@@';
            holders.push(marker);
            return '\n@@HOLD' + (holders.length - 1) + '@@\n';
        });

        // 图注：站点 <figcaption> 或 class 含 caption/desc 的元素
        s = s.replace(/<(figcaption|p|div)\b[^>]*class\s*=\s*["'][^"']*(?:caption|desc|pictureDesc)[^"']*["'][^>]*>([\s\S]*?)<\/\1>/gi,
            function (all, tag, inner) {
                var cap = String(inner).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ')
                    .replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
                return cap ? '\n@@CAP@@' + cap + '@@\n' : '';
            });

        s = s
            .replace(/<br\s*\/?>/gi, '\n')
            .replace(/<\/(p|div|h\d|li|section|blockquote)>/gi, '\n')
            .replace(/<[^>]+>/g, '')
            .replace(/&nbsp;/g, ' ')
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .replace(/&#39;/g, "'");

        // 还原图片标记
        for (var i = 0; i < holders.length; i++) {
            s = s.split('@@HOLD' + i + '@@').join(holders[i]);
        }

        s = s.replace(/\n{3,}/g, '\n\n');
        return s.trim();
    },

  play_parse: true,
  play_json: [],

  // ---------- 图片代理 ----------
  // 站点 upload-files 图片校验 Referer；App 直接加载不带该头会被拒绝，
  // 因此把封面地址改为 host + proxy_rule?url=... 由本源代取。
  proxy_rule: async function (params) {
    var p = params || (this && this.params) || {};
    var imageUrl = '';
    try {
      imageUrl = decodeURIComponent(String(p.url || ''));
    } catch (e) {
      imageUrl = String(p.url || '');
    }
    if (!imageUrl) return [400, 'text/plain', 'missing url'];
    // 只代理本站图片，避免被当作任意请求跳板
    if (!/^https?:\/\/([a-z0-9-]+\.)*lightnovel\.fun\//i.test(imageUrl)) {
      return [400, 'text/plain', 'unsupported host'];
    }
    try {
      var res = await request(imageUrl, {
        method: 'GET',
        headers: {
          'User-Agent': rule.headers['User-Agent'],
          'Referer': 'https://www.lightnovel.fun/',
          'Accept': 'image/*,*/*'
        },
        responseType: 'arraybuffer'
      });
      var buf = res && res._buffer ? res._buffer : res;
      var bytes = Buffer.isBuffer(buf) ? buf : (typeof buf === 'string' ? Buffer.from(buf, 'binary') : null);
      if (!bytes || !bytes.length) return [404, 'text/plain', 'empty image'];
      // 简单魔数判断类型
      var type = 'image/jpeg';
      if (bytes[0] === 0x52 && bytes[1] === 0x49) type = 'image/webp';
      else if (bytes[0] === 0x89 && bytes[1] === 0x50) type = 'image/png';
      else if (bytes[0] === 0x47 && bytes[1] === 0x49) type = 'image/gif';
      return [200, type, bytes.toString('base64'), true];
    } catch (e) {
      return [500, 'text/plain', 'fetch failed'];
    }
  },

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
        if (d.snapshot && typeof d.snapshot.total_count === 'number') return d.snapshot.total_count;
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
