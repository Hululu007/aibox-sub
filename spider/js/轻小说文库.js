/*
@header({
  类型: '小说',
  title: '轻小说文库[书]',
  lang: 'ds',
  searchable: 2,
  quickSearch: 1,
  filterable: 1,
  logo: 'https://www.wenku8.net/favicon.ico',
  more: {
    aibox: {
      setup: {
        version: 2,
        title: '轻小说文库网页登录',
        description: '轻小说文库的列表、目录与正文都需要登录后访问。点击下方按钮在内置网页里登录你自己的文库账号，AIBOX 会自动读取登录后的 Cookie 并保存到本机安全存储，之后本源用它发请求。Cookie 只留在本机，不写入源文件、不随分享码外传。',
        required: true,
        trigger: 'firstUse',
        registerUrl: 'https://www.wenku8.net/register.php',
        registerLabel: '没有账号？前往注册',
        sections: [
          { key: 'account', title: '登录状态', icon: 'person' }
        ],
        fields: [
          {
            key: 'cookie',
            type: 'cookie',
            label: '登录 Cookie',
            section: 'account',
            required: true,
            description: '点击上方按钮在网页里登录，成功后自动回填；也可以手动粘贴浏览器里的 Cookie。'
          }
        ],
        webLogin: {
          label: '网页登录轻小说文库',
          url: 'https://www.wenku8.net/login.php',
          allowedHosts: ['wenku8.net', 'www.wenku8.net'],
          cookieDomains: ['wenku8.net', 'www.wenku8.net'],
          cookieNames: ['jieqiUserInfo', 'jieqiVisitInfo', 'PHPSESSID'],
          requiredCookies: ['jieqiUserInfo'],
          resultKey: 'cookie'
        }
      }
    }
  }
})
*/

/**
 * 轻小说文库（www.wenku8.net）小说源
 *
 * 为什么用 _fetch 而不是 request：
 *   站点对 Node 原生 https/axios 客户端（引擎 request 默认走 axios）返回 403，
 *   同一份 URL + Cookie 用 undici（fetch）请求则是 200。引擎已把
 *   globalThis._fetch 暴露进沙箱（fetchWithEngineProxy），因此本源统一走 _fetch。
 *
 * 登录：不再用账号密码直发 POST，改为 App 内置网页登录后回填 Cookie
 *   （more.aibox.setup.webLogin + requiredCookies: jieqiUserInfo）。
 *
 * 站点特征：
 *   - 全站 GBK，需按 gbk 解码（_fetch 拿 ArrayBuffer 后自行解码）
 *   - 列表 / 目录 / 正文都需要登录
 *   - 列表 /modules/article/articlelist.php?fullflag=1&page=N（20 本/页），分类加 &class=1..14
 *   - 详情 /modules/article/articleinfo.php?id=<bid>
 *   - 目录 /novel/<bid/1000>/<bid>/index.htm，章节为相对链接 <cid>.htm
 *   - 正文 /novel/<bid/1000>/<bid>/<cid>.htm
 *   - 图文：插图章节 <div class="divimage"><img class="imagecontent">，
 *     图片直链 https://pic.777743.xyz/<bid/1000>/<bid>/<cid>/<n>.jpg
 *   - 搜索 /modules/article/search.php?searchtype=keywords&searchkey=<kw>，间隔需 >= 5 秒
 */

const WK_BASE = 'https://www.wenku8.net';
const WK_RELAY_BASE = 'https://wenku8-relay.mewx.org/';
const WK_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36';

const WK_CLASSES = [
  { id: 'all', name: '全部轻小说', cls: '' },
  { id: 'c1', name: '电击文库', cls: '1' },
  { id: 'c2', name: '富士见文库', cls: '2' },
  { id: 'c3', name: '角川文库', cls: '3' },
  { id: 'c4', name: 'MF文库J', cls: '4' },
  { id: 'c5', name: 'Fami通文库', cls: '5' },
  { id: 'c6', name: 'GA文库', cls: '6' },
  { id: 'c7', name: 'HJ文库', cls: '7' },
  { id: 'c8', name: '一迅社', cls: '8' },
  { id: 'c9', name: '集英社', cls: '9' },
  { id: 'c10', name: '小学馆', cls: '10' },
  { id: 'c11', name: '讲谈社', cls: '11' },
  { id: 'c12', name: '少女文库', cls: '12' },
  { id: 'c13', name: '其他文库', cls: '13' },
  { id: 'c14', name: '游戏剧本', cls: '14' },
];

var rule = {
  类型: '小说',
  title: '轻小说文库[书]',
  version: '2.0.5',
  host: 'https://www.wenku8.net',
  homeUrl: '/modules/article/articlelist.php',
  url: '/modules/article/articlelist.php',
  searchUrl: '/modules/article/search.php',
  searchable: 2,
  quickSearch: 1,
  filterable: 1,
  play_parse: true,
  play_json: [],
  timeout: 25000,
  headers: {
    'User-Agent': WK_UA,
    Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
    Referer: WK_BASE + '/',
  },

  class_name: '全部轻小说&电击文库&富士见文库&角川文库&MF文库J&Fami通文库&GA文库&HJ文库&一迅社&集英社&小学馆&讲谈社&少女文库&其他文库&游戏剧本',
  class_url: 'all&c1&c2&c3&c4&c5&c6&c7&c8&c9&c10&c11&c12&c13&c14',

  filter: {
    all: [
      {
        key: 'status',
        name: '状态',
        value: [
          { n: '全部', v: '' },
          { n: '连载中', v: 'serial' },
          { n: '已完结', v: 'full' },
        ],
      },
      {
        key: 'order',
        name: '排序',
        value: [
          { n: '默认', v: '' },
          { n: '最新更新', v: 'lastupdate' },
          { n: '新书上架', v: 'postdate' },
          { n: '人气最高', v: 'allvisit' },
        ],
      },
    ],
  },
  filter_def: {
    all: { status: '', order: '' },
  },

  // ------------------------------------------------------------------
  // Cookie / 登录态
  // ------------------------------------------------------------------
  _wkCookie: '',
  _searchQueue: Promise.resolve(),
  _lastSearchAt: null,

  预处理: async function (env) {
    const setup = env && env.aibox && env.aibox.setup
      ? env.aibox.setup
      : (rule.aiboxSetup || {});
    let cookie = String(setup.cookie || '').trim();
    if (!cookie) {
      rule._wkCookie = '';
      try {
        cookie = rule._cookieHeader();
      } catch (e) {}
    }
    rule._wkCookie = cookie;
    if (cookie) {
      rule._log('已载入登录 Cookie（' + cookie.length + ' 字符）');
    } else {
      rule._log('未配置 Cookie：请用「网页登录轻小说文库」登录一次');
    }
  },

  _log: function (msg) {
    try {
      if (typeof log === 'function') log('[wenku8] ' + msg);
    } catch (e) {}
  },

  _sleep: function (ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  },

  _cookieKey: function () {
    try {
      if (typeof RULE_CK !== 'undefined' && String(RULE_CK || '').trim()) {
        return String(RULE_CK).trim();
      }
    } catch (e) {}
    return 'cookie';
  },

  _cookieHeader: function () {
    let cookie = String(rule._wkCookie || '').trim();
    if (!cookie) {
      try {
        if (typeof getItem === 'function') {
          const key = rule._cookieKey();
          cookie = String(getItem(key, '') || '').trim();
          if (!cookie && key !== 'cookie') {
            cookie = String(getItem('cookie', '') || '').trim();
          }
        }
      } catch (e) {}
    }
    return cookie;
  },

  // ------------------------------------------------------------------
  // 网络层：走 _fetch(undici)，绕开引擎 axios 被站点风控拦截的问题
  // ------------------------------------------------------------------
  // GBK 解码：
  // 手机版 Node 运行时通常没有 full-ICU，TextDecoder('gbk') 会抛错或退化成
  // latin1，导致整页中文变乱码。引擎自带纯 JS 的 gbk/gb18030 码表（gbkTool），
  // 它接受「按 latin1 读出的二进制字符串」，不依赖 ICU。
  _gbkDecoder: null,
  _getGbkDecoder: function () {
    if (rule._gbkDecoder) return rule._gbkDecoder;
    try {
      const raw = typeof gbkTool === 'function' ? gbkTool() : gbkTool;
      if (raw && typeof raw.decode === 'function') {
        rule._gbkDecoder = raw;
        return rule._gbkDecoder;
      }
    } catch (e) {
      rule._log('gbkTool 初始化失败: ' + (e && e.message ? e.message : e));
    }
    return null;
  },

  _gbkEncode: function (value) {
    const text = String(value || '');
    const decoder = rule._getGbkDecoder();
    if (decoder && typeof decoder.encode === 'function') {
      try {
        return decoder.encode(text);
      } catch (e) {
        rule._log('GBK 搜索关键词编码失败，回退 UTF-8: ' + (e && e.message ? e.message : e));
      }
    }
    return encodeURIComponent(text);
  },

  _utf8Base64: function (value) {
    const text = unescape(encodeURIComponent(String(value || '')));
    if (typeof btoa === 'function') return btoa(text);
    try {
      return Buffer.from(text, 'binary').toString('base64');
    } catch (e) {
      throw new Error('当前引擎缺少 UTF-8 Base64 编码能力');
    }
  },

  _relayAppVersion: function () {
    const minute = Math.floor(Date.now() / 60000);
    if (rule._relayAppVersionCache && rule._relayAppVersionMinute === minute) {
      return rule._relayAppVersionCache;
    }
    const payload = '1.29|digital-bento|' + minute;
    let digest = '';
    try {
      let cryptoLib = null;
      if (typeof CryptoJS !== 'undefined') cryptoLib = CryptoJS;
      else if (typeof getCryptoJS === 'function') cryptoLib = getCryptoJS();
      if (cryptoLib && typeof cryptoLib.HmacSHA256 === 'function') {
        digest = cryptoLib
          .HmacSHA256(payload, 'digital-bento')
          .toString(cryptoLib.enc.Hex)
          .toLowerCase();
      }
    } catch (e) {}
    if (!digest) {
      try {
        const crypto = require('crypto');
        digest = crypto
          .createHmac('sha256', 'digital-bento')
          .update(payload)
          .digest('hex')
          .toLowerCase();
      } catch (e) {}
    }
    if (!digest) throw new Error('当前引擎缺少 relay HMAC-SHA256 能力');
    rule._relayAppVersionMinute = minute;
    rule._relayAppVersionCache = '1.29-digital-bento-' + digest.substring(12, 20);
    return rule._relayAppVersionCache;
  },

  _decodeUtf8: function (buffer) {
    try {
      return new TextDecoder('utf-8').decode(
        buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer),
      );
    } catch (e) {
      try {
        return Buffer.from(buffer).toString('utf8');
      } catch (ignored) {
        return String(buffer || '');
      }
    }
  },

  _relayData: function (body) {
    const values = {};
    const dataRe = /<data\b([^>]*)>([\s\S]*?)<\/data\s*>|<data\b([^>]*)\/>/gi;
    let match;
    while ((match = dataRe.exec(String(body || '')))) {
      const attrs = match[1] || match[3] || '';
      const nameHit = attrs.match(/\bname\s*=\s*["']([^"']+)["']/i);
      if (!nameHit) continue;
      const valueHit = attrs.match(/\bvalue\s*=\s*["']([^"']*)["']/i);
      const value = valueHit ? valueHit[1] : (match[2] || '');
      values[nameHit[1]] = rule._decode(
        String(value)
          .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
          .replace(/<[^>]+>/g, ' ')
          .replace(/\s+/g, ' ')
          .trim(),
      );
    }
    return values;
  },

  _parseRelaySearch: function (xml) {
    const text = String(xml || '');
    const results = [];
    const seen = {};
    const itemRe = /<item\b([^>]*)(?:\/\s*>|>([\s\S]*?)<\/item\s*>)/gi;
    let match;
    while ((match = itemRe.exec(text))) {
      const aidHit = (match[1] || '').match(/\baid\s*=\s*["'](\d+)["']/i);
      if (!aidHit || seen[aidHit[1]]) continue;
      const aid = aidHit[1];
      const data = rule._relayData(match[2] || '');
      const fallbackPic =
        'https://img.wenku8.com/image/' +
        Math.floor(parseInt(aid, 10) / 1000) +
        '/' + aid + '/' + aid + 's.jpg';
      const remarks = [data.BookStatus, data.LastUpdate]
        .filter(Boolean)
        .join(' · ');
      results.push({
        vod_id: aid,
        vod_name: data.Title || '书籍 ' + aid,
        vod_pic: rule._proxyImg(fallbackPic),
        vod_remarks: remarks,
        vod_content: [
          data.Author ? '作者：' + data.Author : '',
          data.IntroPreview || data.Intro || '',
        ].filter(Boolean).join('\n'),
      });
      seen[aid] = true;
    }
    return results;
  },

  _relaySearch: async function (keyword, page) {
    if (parseInt(page || 1, 10) > 1) return [];
    const inner =
      'action=search&searchtype=articlename&searchkey=' +
      encodeURIComponent(String(keyword || '')) + '&t=0';
    const body =
      '&appver=' + rule._relayAppVersion() +
      '&request=' + rule._utf8Base64(inner) +
      '&timetoken=' + Date.now();
    const response = await rule._rawFetch(WK_RELAY_BASE, {
      method: 'POST',
      body: body,
      skipCookie: true,
      onlyHeaders: true,
      headers: {
        'User-Agent': 'Dalvik/2.1.0 (Linux; U; Android 15; Pixel 7 Pro Build/AQ3A.240905.004)',
        Accept: '*/*',
        'Accept-Encoding': 'gzip',
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
    if (response.status >= 400) {
      throw new Error('文库 relay 搜索失败 HTTP ' + response.status);
    }
    const xml = rule._decodeUtf8(response.buffer);
    if (/^\s*4\s*$/.test(xml)) throw new Error('文库 relay 需要登录');
    return rule._parseRelaySearch(xml);
  },

  _toBinaryString: function (bytes) {
    // gbkTool.decode 的输入是 %XX%XX 形式的字符串，先把每个字节转成 %XX。
    // 注意它末尾会用 decodeURIComponent 处理剩余 %XX，遇到非 UTF-8 序列会抛
    // 「URI malformed」，因此这里逐个字符解码并捕获异常。
    let out = '';
    const chunk = 4096;
    for (let i = 0; i < bytes.length; i += chunk) {
      const end = Math.min(bytes.length, i + chunk);
      let piece = '';
      for (let j = i; j < end; j += 1) {
        const hex = bytes[j].toString(16).toUpperCase();
        piece += '%' + (hex.length < 2 ? '0' + hex : hex);
      }
      out += piece;
    }
    return out;
  },

  // gbkTool.decode 内部：先按码表把 %XX%XX 换成 Unicode，再用 decodeURIComponent
  // 处理剩余单字节 %XX。但 GBK 双字节未命中码表时会残留 %XX%XX，被当成 UTF-8
  // 解码从而抛 URI malformed。这里按 GBK 字节规则自己切分，避开该缺陷：
  //   首字节 0x81-0xFE + 次字节 0x40-0xFE  => 双字节汉字
  //   其余 => 单字节 ASCII
  _decodeWithTool: function (decoder, bytes) {
    let out = '';
    let i = 0;
    const len = bytes.length;
    while (i < len) {
      const b1 = bytes[i];
      if (b1 >= 0x81 && b1 <= 0xFE && i + 1 < len) {
        const b2 = bytes[i + 1];
        if (b2 >= 0x40 && b2 <= 0xFE) {
          const token = '%' + rule._hex2(b1) + '%' + rule._hex2(b2);
          try {
            out += decoder.decode(token);
          } catch (e) {
            out += '\uFFFD';
          }
          i += 2;
          continue;
        }
      }
      // 单字节：直接按码值还原
      out += String.fromCharCode(b1);
      i += 1;
    }
    return out;
  },

  _hex2: function (n) {
    const h = n.toString(16).toUpperCase();
    return h.length < 2 ? '0' + h : h;
  },

  _decodeGbk: function (buffer) {
    let bytes;
    try {
      bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
    } catch (e) {
      bytes = buffer;
    }

    // 1) 引擎内置 gbkTool（纯 JS 码表，Android 上同样可用）
    const decoder = rule._getGbkDecoder();
    if (decoder) {
      try {
        const out = rule._decodeWithTool(decoder, bytes);
        if (out && /[\u4e00-\u9fff]/.test(out)) return out;
      } catch (e) {
        rule._log('gbkTool 解码失败: ' + (e && e.message ? e.message : e));
      }
    }

    // 2) 退回 TextDecoder（桌面端有 full-ICU 时可用）
    try {
      const out = new TextDecoder('gbk').decode(bytes);
      if (/[\u4e00-\u9fff]/.test(out)) return out;
    } catch (e) {}

    // 3) 最后兜底
    try {
      return Buffer.from(bytes).toString('latin1');
    } catch (e) {
      return String(bytes || '');
    }
  },

  // 取 undici 的原生 fetch。
  // 关键：引擎把 globalThis.fetch 换成了 fetchWithEngineProxy，它内部无条件走
  // node-fetch，而站点（wenku8）会拒绝 node-fetch/axios 的 TLS 特征（403）；
  // undici 的 fetch 则是 200。沙箱里 require('undici') 可用，因此直连 undici。
  _undiciFetch: null,
  _getFetch: function () {
    if (rule._undiciFetch) return rule._undiciFetch;
    try {
      const undici = require('undici');
      if (undici && typeof undici.fetch === 'function') {
        rule._undiciFetch = undici.fetch;
        return rule._undiciFetch;
      }
    } catch (e) {
      rule._log('undici 不可用，回退 _fetch: ' + (e && e.message ? e.message : e));
    }
    rule._undiciFetch = typeof _fetch === 'function' ? _fetch : fetch;
    return rule._undiciFetch;
  },

  _rawFetch: async function (path, options) {
    const opts = options || {};
    const url = /^https?:\/\//i.test(path) ? path : WK_BASE + path;
    const headers = opts.onlyHeaders
      ? Object.assign({}, opts.headers || {})
      : Object.assign({}, rule.headers, opts.headers || {});
    if (!opts.skipCookie) {
      const cookie = rule._cookieHeader();
      if (cookie) headers.Cookie = cookie;
    }

    const init = {
      method: opts.method || 'GET',
      headers: headers,
      redirect: 'follow',
    };
    if (opts.body) init.body = opts.body;

    const doFetch = rule._getFetch();
    if (!doFetch) throw new Error('当前引擎没有可用的 fetch 实现');

    const res = await doFetch(url, init);
    const buf = await res.arrayBuffer();
    return { status: res.status, buffer: buf, headers: res.headers };
  },

  // 文库搜索接口偶尔只拦截 Node/undici 请求。AIBOX 标准 getHtml 会走
  // 引擎请求层并自动处理 RULE_CK；这里把同一份 Cookie 显式放进 rule.headers，
  // 再仅对搜索 403 做一次回退，不改变分类、详情等正常请求路径。
  _searchHtmlFallback: async function (path) {
    try {
      if (typeof getHtml !== 'function') return '';
      const url = /^https?:\/\//i.test(path) ? path : WK_BASE + path;
      const cookie = rule._cookieHeader();
      const headers = rule.headers || {};
      const hadCookie = Object.prototype.hasOwnProperty.call(headers, 'Cookie');
      const previousCookie = headers.Cookie;
      if (cookie) headers.Cookie = cookie;
      try {
        const value = await getHtml(url);
        const html = typeof value === 'string'
          ? value
          : value && typeof value.innerHTML === 'string'
          ? value.innerHTML
          : value == null
          ? ''
          : String(value);
        if (
          /(?:403\s+forbidden|access\s+denied|just\s+a\s+moment|cf-chl|challenge-platform)/i.test(
            html.slice(0, 5000),
          )
        ) {
          return '';
        }
        return html;
      } finally {
        if (hadCookie) headers.Cookie = previousCookie;
        else delete headers.Cookie;
      }
    } catch (e) {
      rule._log('搜索标准请求回退失败: ' + (e && e.message ? e.message : e));
      return '';
    }
  },

  // 文库搜索接口要求两次搜索请求之间至少约 5 秒。仅在搜索函数开头
  // sleep 无法防住并发调用：两个调用会同时睡完再发请求。这里把真实
  // 搜索请求串行化，并以请求开始时间为基准保留 5.2 秒间隔；失败请求
  // 也占用一次时间窗口，避免持续触发站点限流。
  _searchRequest: function (path) {
    const run = rule._searchQueue.then(async function () {
      const last = rule._lastSearchAt;
      const wait = last == null ? 0 : last + 5200 - Date.now();
      if (wait > 0) await rule._sleep(wait);
      rule._lastSearchAt = Date.now();
      return rule._wkGet(path);
    });
    rule._searchQueue = run.catch(function () {});
    return run;
  },

  _wkGet: async function (path) {
    // 站点对连续请求很敏感（429），所有请求之间保持最小间隔
    const now = Date.now();
    const wait = (rule._lastReqAt || 0) + 1100 - now;
    if (wait > 0) await rule._sleep(wait);
    rule._lastReqAt = Date.now();

    let r = await rule._rawFetch(path);
    // 429 频率限制：指数退避重试三次（站点限流窗口约 5 秒）
    for (let attempt = 0; attempt < 3 && r.status === 429; attempt += 1) {
      await rule._sleep(2200 * (attempt + 1));
      rule._lastReqAt = Date.now();
      r = await rule._rawFetch(path);
    }
    let status = r.status;
    let html = rule._decodeGbk(r.buffer);
    if (status === 403 && /search\.php/i.test(String(path || ''))) {
      const fallback = await rule._searchHtmlFallback(path);
      if (fallback) {
        html = fallback;
        status = 200;
      }
    }

    if (status === 403) {
      if (/search\.php/i.test(String(path || ''))) {
        const cookie = rule._cookieHeader();
        rule._log(
          '搜索接口 HTTP 403，Cookie=' +
            (cookie ? 'present(' + cookie.length + ')' : 'missing'),
        );
        throw new Error(
          '文库搜索接口拒绝访问(403)：' +
            (cookie ? '已携带当前登录 Cookie' : '当前未读取到登录 Cookie') +
            '；请在源设置重新登录或稍后再试',
        );
      }
      throw new Error('站点拒绝访问(403)：请在「源配置 → 网页登录轻小说文库」重新登录刷新 Cookie');
    }
    if (status === 429) {
      throw new Error('站点频率限制(429)：请稍等十几秒再刷新');
    }
    if (status >= 400) {
      throw new Error('请求失败 HTTP ' + status);
    }
    // 被重定向到登录页说明 Cookie 失效
    if (/login\.php\?jumpurl=|name="frmlogin"/i.test(html) && !/退出登录/.test(html)) {
      throw new Error('登录已失效：请在「源配置 → 网页登录轻小说文库」重新登录');
    }
    return html;
  },

  // ------------------------------------------------------------------
  // 解析
  // ------------------------------------------------------------------
  _decode: function (value) {
    return String(value || '')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'")
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&#(\d+);/g, function (_, code) { return String.fromCharCode(parseInt(code, 10)); });
  },

  _text: function (value) {
    return rule._decode(String(value || '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();
  },

  // 封面/插图统一转 https：
  // 站点封面给的是 http://img.wenku8.com/...，Android 9+ 默认禁止明文 HTTP，
  // 直接下发会加载失败。该域名 https 同样可用（实测 200 + JPEG）。
  _httpsPic: function (url) {
    const value = String(url || '').trim();
    if (!value) return '';
    if (value.startsWith('//')) return 'https:' + value;
    return value.replace(/^http:\/\//i, 'https://');
  },

  // App 的普通图片控件不会继承源的页面请求头。文库图片 CDN 对部分网络
  // 环境会校验 Referer，因此封面和正文插图都统一走引擎图片代理；只允许
  // 当前源实际使用的两个图片域，避免把源规则变成任意 URL 转发器。
  _imageHosts: ['img.wenku8.com', 'pic.777743.xyz'],

  _resolvePic: function (url, base) {
    let value = rule._decode(String(url || '').trim());
    if (!value) return '';
    value = value.replace(/\\/g, '');
    if (value.startsWith('//')) value = 'https:' + value;
    if (!/^https?:\/\//i.test(value)) {
      try {
        value = new URL(value, base || WK_BASE + '/').toString();
      } catch (e) {
        value = value.startsWith('/') ? WK_BASE + value : WK_BASE + '/' + value;
      }
    }
    return rule._httpsPic(value);
  },

  _isImageHost: function (url) {
    try {
      const host = new URL(url).hostname.toLowerCase();
      return rule._imageHosts.indexOf(host) >= 0;
    } catch (e) {
      return false;
    }
  },

  _proxyImg: function (url) {
    const image = rule._resolvePic(url);
    if (!image || !rule._isImageHost(image)) return image;
    if (/([?&])do=ds(?:&|$)/i.test(image)) return image;
    try {
      const proxyFactory = typeof getProxyUrl === 'function'
        ? getProxyUrl
        : (this && typeof this.getProxyUrl === 'function' ? this.getProxyUrl : null);
      if (proxyFactory) {
        const base = proxyFactory.call(this);
        if (base) return base + '&url=' + encodeURIComponent(image);
      }
    } catch (e) {
      rule._log('图片代理地址生成失败，回退原图: ' + (e && e.message ? e.message : e));
    }
    return image;
  },

  _novelDir: function (bid) {
    const id = String(bid || '').replace(/\D/g, '');
    if (!id) return '';
    return '/novel/' + Math.floor(parseInt(id, 10) / 1000) + '/' + id + '/';
  },

  // 列表页 → 书籍卡片（以封面图 img.wenku8.com/image/.../<bid>s.jpg 为锚点切块）
  _cards: function (html) {
    const cards = [];
    const seen = {};
    const text = String(html || '');
    const anchorRe = /<img\b[^>]*(?:src|data-src|data-original)\s*=\s*["']((?:https?:)?\/\/img\.wenku8\.com\/image\/[^"']*?\/(\d+)s\.jpg)["'][^>]*>/gi;
    const hits = [];
    let m;
    while ((m = anchorRe.exec(text))) hits.push({ index: m.index, pic: m[1], bid: m[2] });

    for (let i = 0; i < hits.length; i += 1) {
      const hit = hits[i];
      const start = hit.index;
      const end = i + 1 < hits.length ? hits[i + 1].index : Math.min(text.length, start + 2600);
      const block = text.slice(start, end);
      const bid = hit.bid;
      if (seen[bid]) continue;
      seen[bid] = true;

      let name = '';
      const nameRe = new RegExp('<a[^>]+href="[^"]*(?:articleinfo\\.php\\?id=' + bid + '|/book/' + bid + '\\.htm)"[^>]*>([\\s\\S]*?)<\\/a>', 'i');
      const nameHit = block.match(nameRe);
      if (nameHit) name = rule._text(nameHit[1]);
      if (!name) {
        const anyLink = block.match(/<a[^>]*>([\s\S]{2,80}?)<\/a>/i);
        if (anyLink) name = rule._text(anyLink[1]);
      }
      if (!name) continue;

      let author = '';
      const authorHit = block.match(/作者[：:]\s*([^<\s][^<]{0,40})/);
      if (authorHit) author = rule._text(authorHit[1]);

      let lib = '';
      const libHit = block.match(/(电击文库|富士见文库|角川文库|MF文库J|Fami通文库|GA文库|HJ文库|一迅社|集英社|小学馆|讲谈社|少女文库|其他文库|游戏剧本)/);
      if (libHit) lib = libHit[1];

      const dateHit = block.match(/(\d{4}-\d{2}-\d{2})/);
      const statusHit = block.match(/(连载中|已完结|完结)/);
      const remarks = [lib, statusHit ? statusHit[1] : '', dateHit ? dateHit[1] : ''].filter(Boolean).join(' · ');

      cards.push({
        vod_id: bid,
        vod_name: name,
        vod_pic: rule._proxyImg(hit.pic),
        vod_remarks: remarks,
        vod_content: [author ? '作者：' + author : '', lib].filter(Boolean).join(' · '),
      });
    }
    return cards;
  },

  // 搜索页的链接结构与书库卡片不完全一致：部分页面只有 /book/<id>.htm
  // 链接，没有可供 _cards 使用的封面锚点。按真实书籍链接解析，并用稳定
  // 的文库封面规则补齐图片，避免“搜索请求成功但结果为空”。
  _searchCards: function (html) {
    const text = String(html || '');
    const results = [];
    const seen = {};
    const patterns = [
      /<a\b[^>]+href=["']([^"']*(?:\/|\b)book\/(\d+)\.htm[^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi,
      /<a\b[^>]+href=["']([^"']*articleinfo\.php\?[^"']*\bid=(\d+)[^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi,
    ];

    const cleanTitle = function (anchor, body) {
      const attr = String(anchor || '').match(/\b(?:title|data-title)\s*=\s*["']([^"']+)["']/i);
      const fromAttr = attr ? rule._text(attr[1]) : '';
      const fromBody = rule._text(body);
      if (fromAttr && !/^(?:书籍详情|小說目錄|小说目录)$/i.test(fromAttr)) return fromAttr;
      return fromBody && !/^(?:书籍详情|小說目錄|小说目录)$/i.test(fromBody)
        ? fromBody
        : fromAttr;
    };

    for (let i = 0; i < patterns.length; i += 1) {
      const pattern = patterns[i];
      let match;
      while ((match = pattern.exec(text))) {
        const bid = match[2];
        if (!bid || seen[bid]) continue;
        const start = Math.max(0, match.index - 900);
        const end = Math.min(text.length, pattern.lastIndex + 900);
        const block = text.slice(start, end);
        const title = cleanTitle(match[0], match[3]);
        if (!title) continue;

        const imageHit = block.match(
          /<img\b[^>]*(?:src|data-src|data-original)\s*=\s*["']((?:https?:)?\/\/img\.wenku8\.com\/image\/[^"']+)["'][^>]*>/i,
        );
        const fallbackPic =
          'https://img.wenku8.com/image/' +
          Math.floor(parseInt(bid, 10) / 1000) +
          '/' + bid + '/' + bid + 's.jpg';
        const authorHit = block.match(/(?:小说作者|作者)[：:]\s*([^<\n]+)/i);
        const author = authorHit ? rule._text(authorHit[1]) : '';
        results.push({
          vod_id: bid,
          vod_name: title,
          vod_pic: rule._proxyImg(imageHit ? imageHit[1] : fallbackPic),
          vod_remarks: '',
          vod_content: author ? '作者：' + author : '',
        });
        seen[bid] = true;
      }
    }
    return results;
  },

  // 详情页 → 书籍信息
  _detail: function (html, bid) {
    const text = String(html || '');
    let name = '';
    const nameHit = text.match(/<span style="font-size:16px;[^"]*"[^>]*>\s*<b>([\s\S]*?)<\/b>/i);
    if (nameHit) name = rule._text(nameHit[1]);
    if (!name) {
      const titleTag = text.match(/<title>([^<]*)<\/title>/i);
      if (titleTag) name = rule._text(titleTag[1]).split(' - ')[0];
    }

    let pic = '';
    const picRe = new RegExp(
      "<img\\b[^>]*(?:src|data-src|data-original)\\s*=\\s*[\"']((?:https?:)?//img\\.wenku8\\.com/image/[^\"']*/" + bid + "s\\.jpg)[\"']",
      'i',
    );
    const picHit = text.match(picRe) || text.match(/<img\b[^>]*(?:src|data-src|data-original)\s*=\s*["']((?:https?:)?\/\/img\.wenku8\.com\/image\/[^"']+)["'][^>]*>/i);
    if (picHit) pic = picHit[1];

    const grab = function (label) {
      const hit = text.match(new RegExp(label + '[：:]\\s*([^<]{1,60})', 'i'));
      return hit ? rule._text(hit[1]) : '';
    };
    const lib = grab('文库分类');
    const author = grab('小说作者');
    const status = grab('文章状态');
    const updated = grab('最后更新');
    const length = grab('全文长度');

    let intro = '';
    const introHit = text.match(/内容简介[：:]\s*<\/span>\s*<br\s*\/?>\s*<span[^>]*>([\s\S]*?)<\/span>/i)
      || text.match(/内容简介[：:]([\s\S]{0,1500}?)<\/td>/i);
    if (introHit) intro = rule._text(introHit[1]);

    return {
      vod_id: bid,
      vod_name: name,
      vod_pic: rule._proxyImg(pic),
      vod_remarks: [lib, status, updated ? '更新 ' + updated : ''].filter(Boolean).join(' · '),
      vod_content: [intro, author ? '作者：' + author : '', length].filter(Boolean).join('\n'),
      vod_year: (updated.match(/(\d{4})/) || [])[1] || '',
    };
  },

  // 目录页 → [{ volume, chapters: [{name, href}] }]
  _toc: function (html) {
    const text = String(html || '');
    const groups = [];
    let current = { volume: '', chapters: [] };
    const rowRe = /<td[^>]*class="(vcss|ccss)"[^>]*>([\s\S]*?)<\/td>/gi;
    let m;
    while ((m = rowRe.exec(text))) {
      const cls = m[1].toLowerCase();
      const inner = m[2];
      if (cls === 'vcss') {
        const name = rule._text(inner);
        if (current.chapters.length) groups.push(current);
        current = { volume: name, chapters: [] };
        continue;
      }
      const a = inner.match(/<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i);
      if (!a) continue;
      const name = rule._text(a[2]);
      if (!name) continue;
      if (!/(^|\/)\d+\.htm$/i.test(a[1])) continue;
      current.chapters.push({ name: name, href: a[1] });
    }
    if (current.chapters.length) groups.push(current);
    return groups;
  },

  // ------------------------------------------------------------------
  // 推荐 / 一级 / 搜索
  // ------------------------------------------------------------------
  推荐: async function () {
    const html = await rule._wkGet('/modules/article/articlelist.php?fullflag=1&page=1');
    return rule._cards(html);
  },

  一级: async function (tid, pg, filter, extend) {
    const page = Math.max(1, parseInt(pg || this.MY_PAGE || 1, 10) || 1);
    const ext = extend && typeof extend === 'object' ? extend : {};
    const clsItem = WK_CLASSES.find(function (item) { return item.id === String(tid || 'all'); });
    const cls = clsItem ? clsItem.cls : '';

    let fullflag = '1';
    if (ext.status === 'full') fullflag = '2';

    // 排序是站点独立榜单页
    if (ext.order && !cls) {
      const sortMap = { lastupdate: 'lastupdate', postdate: 'postdate', allvisit: 'allvisit' };
      const sort = sortMap[ext.order];
      if (sort) {
        try {
          const topHtml = await rule._wkGet('/modules/article/toplist.php?sort=' + sort);
          const topList = rule._cards(topHtml);
          if (topList.length) return topList;
        } catch (e) {
          rule._log('榜单失败，回落列表页: ' + (e && e.message ? e.message : e));
        }
      }
    }

    let path = '/modules/article/articlelist.php?fullflag=' + fullflag + '&page=' + page;
    if (cls) path += '&class=' + cls;
    const html = await rule._wkGet(path);
    return rule._cards(html);
  },

  搜索: async function (wd, quick, pg) {
    const keyword = String(this.KEY || wd || '').trim();
    if (!keyword) return [];
    const page = Math.max(1, parseInt(pg || this.MY_PAGE || 1, 10) || 1);
    // Wenku8 的搜索表单按 GBK 接收书名关键词；keywords 是全文/旧模式，
    // 在移动端常返回空结果。使用书名搜索并显式声明 charset=gbk。
    const path = '/modules/article/search.php?searchtype=articlename&searchkey=' +
      rule._gbkEncode(keyword) + '&page=' + page + '&charset=gbk';
    let html = '';
    let directError = null;
    try {
      html = await rule._searchRequest(path);
      if (/两次搜索的间隔时间|出现错误/.test(html)) {
        html = await rule._searchRequest(path);
      }
      const directCards = rule._searchCards(html);
      if (directCards.length) return directCards;
      const directFallbackCards = rule._cards(html);
      if (directFallbackCards.length) return directFallbackCards;
    } catch (error) {
      directError = error;
      rule._log('直连搜索失败，尝试官方 relay: ' + (error && error.message ? error.message : error));
    }

    try {
      const relayCards = await rule._relaySearch(keyword, page);
      if (relayCards.length) return relayCards;
    } catch (error) {
      rule._log('官方 relay 搜索失败: ' + (error && error.message ? error.message : error));
    }
    if (directError) throw directError;
    return [];
  },

  // ------------------------------------------------------------------
  // 二级：详情 + 目录
  // ------------------------------------------------------------------
  二级: async function (ids) {
    const raw = Array.isArray(ids) ? ids[0] : (ids || this.input);
    const bid = String(raw || '').replace(/[^\d]/g, '');
    if (!bid) throw new Error('无效的书籍 ID');

    const infoHtml = await rule._wkGet('/modules/article/articleinfo.php?id=' + bid);
    const info = rule._detail(infoHtml, bid);

    const tocHtml = await rule._wkGet(rule._novelDir(bid) + 'index.htm');
    const groups = rule._toc(tocHtml);
    if (!groups.length) throw new Error('目录为空：请确认已登录（源配置 → 网页登录轻小说文库）');

    // 卷名压进章节名；章节名自带「第N部/卷/番外/后记」等时不重复加前缀
    const chapters = [];
    groups.forEach(function (group) {
      group.chapters.forEach(function (chapter) {
        const needPrefix = group.volume &&
          !/^第[一二三四五六七八九十百千零〇\d]+[部卷篇章]/.test(chapter.name) &&
          !/^(序章|楔子|后记|番外|插图|尾声|终章)/.test(chapter.name);
        const prefix = needPrefix ? group.volume + ' ' : '';
        chapters.push(prefix + chapter.name + '$' + rule._novelDir(bid) + chapter.href.replace(/^\//, ''));
      });
    });

    info.vod_play_from = '轻小说文库';
    info.vod_play_url = chapters.join('#');
    return info;
  },

  // ------------------------------------------------------------------
  // lazy：取正文（纯文字 / 图文）
  // ------------------------------------------------------------------
  // 图片代理：封面与正文插图共用同一白名单和 Referer，避免 Android/桌面
  // 网络栈没有继承源页面请求头时出现空白图。
  proxy_rule: async function (params) {
    let imageUrl = String((params && params.url) || '').trim();
    try { imageUrl = decodeURIComponent(imageUrl); } catch (e) {}
    imageUrl = rule._resolvePic(imageUrl);
    if (!imageUrl || !rule._isImageHost(imageUrl)) {
      return [403, 'text/plain', 'image host is not allowed'];
    }

    try {
      const raw = await request(imageUrl, {
        toBase64: true,
        withHeaders: true,
        headers: {
          'User-Agent': WK_UA,
          Referer: WK_BASE + '/',
        },
      });
      const info = typeof raw === 'string' ? JSON.parse(raw) : raw;
      const body = info && (info.body || info.data || '');
      if (!body) return [502, 'text/plain', 'empty image response'];
      const contentType = String(
        (info && (info['content-type'] || info['Content-Type'])) || 'image/jpeg',
      ).split(';')[0].trim().toLowerCase();
      if (contentType && contentType.indexOf('image/') !== 0) {
        return [502, 'text/plain', 'remote response is not an image'];
      }
      return [
        200,
        contentType || 'image/jpeg',
        body,
        { 'Cache-Control': 'public, max-age=3600' },
        1,
      ];
    } catch (e) {
      return [502, 'text/plain', 'image proxy failed'];
    }
  },

  lazy: async function (flag, id) {
    let path = String(id || '').trim();
    if (!path) throw new Error('章节地址为空');
    if (!/^https?:\/\//i.test(path)) path = path.startsWith('/') ? path : '/' + path;

    const html = await rule._wkGet(path);
    const text = String(html || '');

    const start = text.indexOf('id="content"');
    if (start < 0) throw new Error('正文容器不存在，请重新登录');
    let block = text.slice(start);
    const tagEnd = block.indexOf('>');
    if (tagEnd > 0 && tagEnd < 40) block = block.slice(tagEnd + 1);

    // 正文从首个 <ul id="contentdp">（版权声明行）之后开始
    const dp = block.indexOf('</ul>');
    if (dp > 0 && /contentdp/i.test(block.slice(0, dp))) block = block.slice(dp + 5);

    // 正文在页脚导航之前结束：<div id="footlink"> / #adv5 / #foottext
    for (const mark of ['<div id="footlink"', '<div id="adv5"', '<div id="foottext"', '<div align="center"']) {
      const idx = block.indexOf(mark);
      if (idx > 0) { block = block.slice(0, idx); break; }
    }
    // 结尾可能还有一段导航链接（添加书签/返回书页/上一页/下一页/返回书目），整段剔除
    block = block.replace(/<a[^>]*>(?:添加书签|返回书页|上一页|下一页|返回书目)<\/a>/gi, '');

    // 图文：<img ... class="imagecontent" ... src="...">（属性顺序不固定，宽松匹配）
    const images = [];
    const imageSet = {};
    const imageBase = /^https?:\/\//i.test(path) ? path : WK_BASE + path;
    const addImage = function (value) {
      const src = rule._resolvePic(value, imageBase);
      if (!src || !rule._isImageHost(src) || imageSet[src]) return;
      imageSet[src] = true;
      images.push(src);
    };
    const imgTagRe = /<img\b[^>]*>/gi;
    let tag;
    while ((tag = imgTagRe.exec(block))) {
      const tagText = tag[0];
      if (!/imagecontent/i.test(tagText)) continue;
      const srcM = tagText.match(/(?:src|data-src|data-original)\s*=\s*["']([^"']+)["']/i);
      if (!srcM) continue;
      addImage(srcM[1]);
    }
    if (!images.length) {
      const anyImg = /<img\b[^>]*(?:src|data-src|data-original)\s*=\s*["']([^"']+)["'][^>]*>/gi;
      let am = anyImg.exec(block);
      while (am) {
        addImage(am[1]);
        am = anyImg.exec(block);
      }
    }

    let content = block
      .replace(/<div[^>]*class="divimage"[\s\S]*?<\/div>/gi, '')
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<ul[^>]*id="contentdp"[\s\S]*?<\/ul>/gi, '')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/p>/gi, '\n')
      .replace(/<[^>]+>/g, '');
    content = rule._decode(content)
      .replace(/\u00a0/g, ' ')
      .replace(/[ \t]+\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();

    const titleHit = text.match(/<title>([^<]*)<\/title>/i);
    const chapterName = titleHit ? rule._text(titleHit[1]).split('-')[0] : '';

    // 有图 → 走图片模式。
    // AIBOX 阅读器只认源侧约定的插图行 `@@IMG:宽x高@@https://...@@`，
    // 裸 URL 会被当普通文本，图片不会渲染。宽高未知时写 0x0。
    if (images.length) {
      const parts = [];
      if (content) parts.push(content);
      images.forEach(function (src) {
        parts.push('@@IMG:0x0@@' + rule._proxyImg(src) + '@@');
      });
      return {
        parse: 0,
        url: parts.join('\n'),
        header: { 'User-Agent': WK_UA, Referer: WK_BASE + '/' },
      };
    }

    if (!content) throw new Error('正文为空');
    return {
      parse: 0,
      url: chapterName ? chapterName + '\n\n' + content : content,
    };
  },
};
