/*
@header({
  类型: '影视',
  searchable: 2,
  filterable: 0,
  quickSearch: 0,
  title: '路漫漫在线动漫',
  logo: 'https://www.lmm85.com/favicon.ico',
  more: {
    aibox: {
      setup: {
        version: 1,
        title: '路漫漫账号登录',
        description: '部分播放线路需要登录。账号和密码只保存在当前设备的系统安全存储中。',
        required: false,
        trigger: 'manual',
        registerUrl: 'https://www.lmm85.com/index.php/user/reg.html',
        registerLabel: '没有账号？打开路漫漫注册页面',
        validateAction: 'aibox.setup.validate',
        fields: [
          {
            key: 'username',
            type: 'username',
            label: '账号',
            placeholder: '请输入路漫漫账号',
            required: true,
            sensitive: true,
            backup: false,
          },
          {
            key: 'password',
            type: 'password',
            label: '密码',
            placeholder: '请输入路漫漫密码',
            required: true,
          },
        ],
      },
    },
  },
  lang: 'ds'
})
*/

function lmmClean(text) {
  return String(text || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/ig, ' ')
    .replace(/&amp;/ig, '&')
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function lmmAbs(url, host) {
  const value = String(url || '').trim();
  const base = lmmTrimHost(host || lmmCurrentHost());
  if (!value) return '';
  if (value.startsWith('//')) return 'https:' + value;
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith('/')) return base + value;
  return base + '/' + value.replace(/^\.\//, '');
}

function lmmHttps(url) {
  return String(url || '').replace(/^http:\/\//i, 'https://');
}

function lmmHtmlDecode(text) {
  return String(text || '')
    .replace(/&amp;/ig, '&')
    .replace(/&lt;/ig, '<')
    .replace(/&gt;/ig, '>')
    .replace(/&quot;/ig, '"')
    .replace(/&#39;/ig, "'");
}

function lmmBase64Decode(text) {
  const value = String(text || '').trim();
  if (!value) return '';
  try {
    return base64Decode(value);
  } catch (e) {}
  try {
    return atob(value);
  } catch (e) {}
  return value;
}

function lmmFirstCookie(raw) {
  let value = raw;
  if (Array.isArray(value)) value = value.join('; ');
  value = String(value || '').trim();
  return value ? value.split(';')[0].trim() : '';
}

function lmmResponseCookie(json) {
  if (!json || typeof json !== 'object') return '';
  const keys = Object.keys(json);
  const key = keys.find((item) => String(item).toLowerCase() === 'set-cookie');
  return key ? lmmFirstCookie(json[key]) : '';
}

function lmmHeaderValue(headers, name) {
  if (!headers || typeof headers !== 'object') return '';
  const key = Object.keys(headers).find((item) => String(item).toLowerCase() === String(name || '').toLowerCase());
  return key ? headers[key] : '';
}

function lmmResponseCookies(json) {
  if (!json || typeof json !== 'object') return '';
  const raw = lmmHeaderValue(json.headers, 'set-cookie') || lmmHeaderValue(json, 'set-cookie');
  const values = Array.isArray(raw) ? raw : (raw ? [raw] : []);
  return values.map(lmmFirstCookie).filter(Boolean).join('; ');
}

function lmmMergeCookies() {
  const map = {};
  for (let index = 0; index < arguments.length; index++) {
    const cookie = String(arguments[index] || '');
    cookie.split(';').forEach((part) => {
      const item = part.trim();
      if (!item || !item.includes('=')) return;
      const pos = item.indexOf('=');
      const key = item.slice(0, pos).trim();
      const value = item.slice(pos + 1).trim();
      if (key && value) map[key] = value;
    });
  }
  return Object.keys(map).map((key) => key + '=' + map[key]).join('; ');
}

function lmmIsVerifyPage(html) {
  return /系统安全验证|安全验证|请输入验证码|点击访问|smart_verify|verify_check|captcha|身份验证/i.test(String(html || ''));
}

function lmmTrimHost(host) {
  return String(host || '').trim().replace(/\/+$/g, '');
}

function lmmUrlHost(url) {
  const match = String(url || '').trim().match(/^(https?:\/\/[^/?#]+)/i);
  return match ? lmmTrimHost(match[1]) : '';
}

function lmmUrlPath(url) {
  const value = String(url || '').trim();
  if (!value) return '/';
  if (!/^https?:\/\//i.test(value)) {
    return value.startsWith('/') ? value : ('/' + value.replace(/^\.\//, ''));
  }
  const match = value.match(/^https?:\/\/[^/?#]+([^#]*)/i);
  return match && match[1] ? match[1] : '/';
}

function lmmCurrentHost() {
  return lmmTrimHost((typeof rule !== 'undefined' && (rule._lmm_active_host || rule.host)) || '');
}

function lmmApplyHost(host, persist) {
  const value = lmmTrimHost(host);
  if (!value || typeof rule === 'undefined') return '';
  rule._lmm_active_host = value;
  rule.host = value;
  if (rule.headers) {
    rule.headers.Referer = value + '/';
  }
  if (persist !== false) {
    try {
      setItem('lmm85_active_host', value);
    } catch (e) {}
  }
  return value;
}

function lmmPushUnique(list, value) {
  const text = String(value || '').trim();
  if (text && !list.includes(text)) list.push(text);
}

function lmmIsPublishHost(host) {
  const value = String(host || '').toLowerCase();
  return /(^|\.)ho9\.net$|(^|\.)bcebos\.com$|(^|\.)jsjiami\.com$/.test(value.replace(/^https?:\/\//, '').split('/')[0]);
}

function lmmIsBadPage(html) {
  const source = String(html || '');
  return !source ||
    /<title>\s*Loading\s*<\/title>/i.test(source) ||
    /页面被漫漫君丢失|404\.css|panel-cover__description/i.test(source);
}

function lmmIsCardPage(html) {
  const source = String(html || '');
  return !lmmIsBadPage(source) && /\/detail\/\d+\.html/i.test(source) && /video-img-box|路漫漫在线动漫/i.test(source);
}

function lmmIsDetailPage(html) {
  const source = String(html || '');
  return !lmmIsBadPage(source) && (/page-title|module-player-list|player_aaaa/i.test(source) || /\/play\/\d+_\d+_\d+\.html/i.test(source));
}

function lmmIsPlayPage(html) {
  const source = String(html || '');
  return !lmmIsBadPage(source) && (/player_aaaa|https?:\/\/[^"'\\s]+?\.(?:m3u8|mp4|flv)/i.test(source));
}

function lmmIsSearchResponse(text) {
  const source = String(text || '');
  if (lmmIsBadPage(source) || lmmIsVerifyPage(source)) return false;
  try {
    const payload = JSON.parse(source || '{}');
    return Number(payload.code) === 1 && Array.isArray(payload.list);
  } catch (e) {}
  return false;
}

function lmmCollectUrls(text) {
  const source = lmmHtmlDecode(String(text || '').replace(/\\\//g, '/'));
  const urls = [];
  const patterns = [
    /https?:\/\/[^'"`<>\s)]+/ig,
    /(?:href|src)\s*=\s*['"]([^'"]+)['"]/ig,
  ];
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(source)) !== null) {
      let value = String(match[1] || match[0] || '').trim();
      if (value.startsWith('//')) value = 'https:' + value;
      if (!/^https?:\/\//i.test(value)) continue;
      value = value.replace(/[),.;]+$/g, '');
      lmmPushUnique(urls, value);
    }
  }
  return urls;
}

function lmmCollectSiteHosts(text) {
  const hosts = [];
  const urls = lmmCollectUrls(text);
  for (const url of urls) {
    const host = lmmUrlHost(url);
    if (!host || lmmIsPublishHost(host)) continue;
    if (/\.(?:js|css|png|jpg|jpeg|gif|svg|ico)(?:[?#]|$)/i.test(url)) continue;
    lmmPushUnique(hosts, host);
  }
  return hosts;
}

function lmmCollectScriptUrls(text, baseHost) {
  const scripts = [];
  const source = lmmHtmlDecode(String(text || '').replace(/\\\//g, '/'));
  let match;
  const pattern = /<script[^>]+src\s*=\s*['"]([^'"]+)['"]/ig;
  while ((match = pattern.exec(source)) !== null) {
    let src = String(match[1] || '').trim();
    if (!src) continue;
    if (src.startsWith('//')) src = 'https:' + src;
    if (!/^https?:\/\//i.test(src)) src = lmmAbs(src, baseHost || 'http://ho9.net');
    if (/^https:\/\/ho9\.net\//i.test(src)) src = src.replace(/^https:\/\//i, 'http://');
    lmmPushUnique(scripts, src);
  }
  lmmCollectUrls(source).forEach((url) => {
    if (/\.js(?:[?#]|$)/i.test(url)) {
      const scriptUrl = /^https:\/\/ho9\.net\//i.test(url) ? url.replace(/^https:\/\//i, 'http://') : url;
      lmmPushUnique(scripts, scriptUrl);
    }
  });
  return scripts;
}

function lmmRunPublishCode(code) {
  const writes = [];
  const push = (value) => {
    if (value !== undefined && value !== null) writes.push(String(value));
  };
  const makeElement = () => {
    let inner = '';
    return {
      style: {},
      classList: {
        add: function () {},
        remove: function () {},
      },
      appendChild: function (node) {
        push(node && (node.outerHTML || node.innerHTML || node.href || node.src || node.textContent || ''));
      },
      addEventListener: function () {},
      click: function () {},
      set innerHTML(value) {
        inner = String(value || '');
        push(inner);
      },
      get innerHTML() {
        return inner;
      },
      set href(value) {
        push(value);
      },
      set src(value) {
        push(value);
      },
    };
  };
  const doc = {
    body: makeElement(),
    documentElement: makeElement(),
    write: push,
    writeln: push,
    getElementById: function () { return makeElement(); },
    querySelector: function () { return makeElement(); },
    querySelectorAll: function () { return []; },
    createElement: function () { return makeElement(); },
    addEventListener: function () {},
  };
  const win = {
    document: doc,
    navigator: { userAgent: PC_UA },
    location: { href: 'http://ho9.net/' },
    addEventListener: function () {},
    open: push,
  };
  try {
    const fn = new Function('document', 'window', 'navigator', 'location', 'localStorage', 'sessionStorage', 'setTimeout', 'setInterval', 'clearTimeout', 'clearInterval', 'rndNum', String(code || ''));
    fn(
      doc,
      win,
      win.navigator,
      win.location,
      { getItem: function () { return null; }, setItem: function () {} },
      { getItem: function () { return null; }, setItem: function () {} },
      function (handler) { if (typeof handler === 'function') handler(); return 1; },
      function () { return 1; },
      function () {},
      function () {},
      function (n) { return new Array((Number(n) || 0) + 1).join('0'); }
    );
  } catch (e) {}
  return writes.join('\n');
}

function lmmRunPublishHtml(html) {
  let out = '';
  const source = String(html || '');
  let match;
  const pattern = /<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/ig;
  while ((match = pattern.exec(source)) !== null) {
    out += '\n' + lmmRunPublishCode(match[1]);
  }
  return out;
}

async function lmmDiscoverHosts() {
  const hosts = [];
  const scripts = [];
  const publishUrls = [
    'http://ho9.net/',
    'https://aisearch.cdn.bcebos.com/fileManager/Qes7ghXZk_NyOlWG8wLDsdo4Qi_SDuIBp_ZDA1O9m9w/1775484466339GXN3qe.html',
  ];

  for (const url of publishUrls) {
    let html = '';
    try {
      html = await lmmFetchText(url, {
        method: 'GET',
        referer: 'http://ho9.net/',
        headers: {
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        },
      });
    } catch (e) {
      html = '';
    }
    if (!html) continue;
    const rendered = lmmRunPublishHtml(html);
    const combined = html + '\n' + rendered;
    lmmCollectSiteHosts(combined).forEach((host) => lmmPushUnique(hosts, host));
    lmmCollectScriptUrls(combined, lmmUrlHost(url)).forEach((scriptUrl) => lmmPushUnique(scripts, scriptUrl));
  }

  lmmPushUnique(scripts, 'http://ho9.net/statics/ho.js');

  for (const scriptUrl of scripts) {
    const tries = [scriptUrl];
    if (/^https:\/\/ho9\.net\//i.test(scriptUrl)) {
      lmmPushUnique(tries, scriptUrl.replace(/^https:\/\//i, 'http://'));
    }
    for (const currentUrl of tries) {
      let text = '';
      try {
        text = await lmmFetchText(currentUrl, {
          method: 'GET',
          referer: 'http://ho9.net/',
          headers: {
            'Accept': '*/*',
          },
        });
      } catch (e) {
        text = '';
      }
      if (!text) continue;
      const rendered = lmmRunPublishCode(text);
      const combined = text + '\n' + rendered;
      lmmCollectSiteHosts(combined).forEach((host) => lmmPushUnique(hosts, host));
      break;
    }
  }

  return hosts;
}

async function lmmHostCandidates(force) {
  if (!force && Array.isArray(rule._lmm_host_candidates) && rule._lmm_host_candidates.length) {
    return rule._lmm_host_candidates;
  }

  const hosts = [];
  try {
    const discovered = await lmmDiscoverHosts();
    discovered.forEach((host) => lmmPushUnique(hosts, host));
  } catch (e) {
    log('lmm discover hosts error=>' + e.message);
  }

  try {
    const savedHost = getItem('lmm85_active_host');
    if (savedHost) lmmPushUnique(hosts, savedHost);
  } catch (e) {}

  ['https://www.lmm85.com', 'https://dm.lm6.net', 'https://dm.g916.com'].forEach((host) => lmmPushUnique(hosts, host));
  rule._lmm_host_candidates = hosts;
  log('lmm hosts=>' + hosts.join(','));
  return hosts;
}

async function lmmFetchHtmlOnHost(host, path, label, verifyType) {
  const currentHost = lmmApplyHost(host, false);
  const url = lmmAbs(path, currentHost);
  let html = await getHtml(url);
  if (rule._shouldHandleCaptcha(html)) {
    log('[lmm captcha] ' + (label || '页面') + ' 命中验证，尝试 smart_verify');
    let cookie = await lmmSmartVerify(url);
    if (!cookie) {
      try {
        cookie = await verifyCode(url);
      } catch (e) {}
    }
    if (!cookie) {
      cookie = await lmmClassicVerify(url, verifyType || 'search');
    }
    if (cookie) {
      setItem(RULE_CK, cookie);
      html = await getHtml(url);
    }
  }
  return {
    host: currentHost,
    url: url,
    html: html,
  };
}

async function lmmFetchAuto(url, label, verifyType, validator, force) {
  const path = lmmUrlPath(url);
  const preferHost = lmmUrlHost(url);
  const hosts = [];
  if (preferHost && !lmmIsPublishHost(preferHost)) lmmPushUnique(hosts, preferHost);
  const candidates = await lmmHostCandidates(force);
  candidates.forEach((host) => lmmPushUnique(hosts, host));

  let last = null;
  for (const host of hosts) {
    try {
      const page = await lmmFetchHtmlOnHost(host, path, label, verifyType);
      last = page;
      const ok = typeof validator === 'function'
        ? validator(page.html)
        : !lmmIsBadPage(page.html);
      if (ok) {
        lmmApplyHost(host, true);
        return page;
      }
      log('[lmm host fail] ' + host + ' ' + (label || '') + ' invalid');
    } catch (e) {
      log('[lmm host fail] ' + host + ' ' + (label || '') + ' =>' + e.message);
    }
  }

  if (!force) {
    rule._lmm_host_candidates = [];
    return await lmmFetchAuto(url, label, verifyType, validator, true);
  }
  return last || {
    host: lmmCurrentHost(),
    url: lmmAbs(path, lmmCurrentHost()),
    html: '',
  };
}

function lmmNormalizePic(url) {
  return lmmHttps(lmmAbs(url, lmmCurrentHost()));
}

function lmmPlayerJson(html) {
  const source = String(html || '');
  const patterns = [
    /var\s+player_aaaa\s*=\s*(\{[\s\S]*?\})\s*<\/script/i,
    /var\s+player_aaaa\s*=\s*(\{[\s\S]*?\})\s*;/i,
    /player_aaaa\s*=\s*(\{[\s\S]*?\})/i,
  ];
  for (const pattern of patterns) {
    const match = source.match(pattern);
    if (!match || !match[1]) continue;
    let jsonText = String(match[1] || '').trim();
    jsonText = jsonText.replace(/<\/script[\s\S]*$/i, '').trim();
    try {
      return JSON.parse(jsonText);
    } catch (e) {}
  }
  return null;
}

function lmmDecodePlayerUrl(player) {
  if (!player || typeof player !== 'object') return '';
  let value = String(player.url || '').trim();
  if (!value) return '';
  if (String(player.encrypt) === '1') {
    try {
      value = unescape(value);
    } catch (e) {}
  } else if (String(player.encrypt) === '2') {
    try {
      value = unescape(lmmBase64Decode(value));
    } catch (e) {}
  }
  return lmmHtmlDecode(String(value || '').replace(/\\\//g, '/'));
}

function lmmExtractMedia(text) {
  const source = lmmHtmlDecode(String(text || '')
    .replace(/\\\//g, '/')
    .replace(/&amp;/g, '&')
    .replace(/\\u0026/gi, '&'));
  const mediaExt = 'm3u8|mp4|flv|avi|mkv|ts|m2ts|webm|mov';
  const patterns = [
    new RegExp('["\\\']url["\\\']\\s*:\\s*["\\\']([^"\\\']+?\\.(?:' + mediaExt + ')(?:[^"\\\']*)?)["\\\']', 'i'),
    new RegExp('(?:url|src|file)\\s*[:=]\\s*["\\\']([^"\\\']+?\\.(?:' + mediaExt + ')(?:[^"\\\']*)?)["\\\']', 'i'),
    new RegExp('(https?:\\/\\/[^"\\\'`<>\\s\\\\]+?\\.(?:' + mediaExt + ')(?:[^"\\\'`<>\\s\\\\]*)?)', 'i'),
    new RegExp('(\\/\\/[^"\\\'`<>\\s\\\\]+?\\.(?:' + mediaExt + ')(?:[^"\\\'`<>\\s\\\\]*)?)', 'i'),
  ];
  for (const pattern of patterns) {
    const match = source.match(pattern);
    if (match && match[1]) return lmmCompleteMediaUrl(match[1], 'https://yun.92cj.com');
  }
  return '';
}

function lmmNormalizeMediaUrl(url) {
  let value = lmmHtmlDecode(String(url || ''))
    .replace(/\\\//g, '/')
    .replace(/\\u0026/gi, '&')
    .replace(/&amp;/ig, '&')
    .trim();
  value = value.replace(/^['"]|['"]$/g, '');
  value = value.replace(/^(.*?\.(?:m3u8|mp4|flv|avi|mkv|ts|m2ts|webm|mov)(?:\?[^#"'`\s]*)?)(?:&(?:t|ct|from|type|flag|player)=[^#]*)$/i, '$1');
  return value;
}

function lmmCompleteMediaUrl(url, host) {
  let value = lmmNormalizeMediaUrl(url);
  if (!value) return '';
  if (value.startsWith('//')) value = 'https:' + value;
  if (/^https?:\/\//i.test(value)) return lmmHttps(value);
  if (value.startsWith('/')) return lmmTrimHost(host || lmmCurrentHost()) + value;
  if (/^[\w.-]+\//i.test(value)) return 'https://' + value;
  return value;
}

function lmmIsMediaUrl(url) {
  const value = lmmNormalizeMediaUrl(url);
  return /^(?:https?:)?\/\/[^"'`<>\s]+?\.(?:m3u8|mp4|flv|avi|mkv|ts|m2ts|webm|mov)(?:[?#][^"'`<>\s]*)?$/i.test(value) ||
    /^\/[^"'`<>\s]+?\.(?:m3u8|mp4|flv|avi|mkv|ts|m2ts|webm|mov)(?:[?#][^"'`<>\s]*)?$/i.test(value);
}

function lmmZhSort(text) {
  return [...String(text || '')]
    .sort((a, b) => a.localeCompare(b, 'zh-CN'))
    .join('');
}

function lmmXorText(text, key) {
  const source = String(text || '');
  const pass = String(key || '');
  if (!source || !pass) return source;
  let out = '';
  for (let index = 0; index < source.length; index++) {
    out += String.fromCharCode(source.charCodeAt(index) ^ pass.charCodeAt(index % pass.length));
  }
  return out;
}

function lmm92RawKey() {
  const source = lmmBase64Decode('BlILGwo2OBoAATIXE1NXCwQALg0KE1xS');
  return lmmBase64Decode(lmmXorText(source, 'daolianlaopowanrenlun'));
}

function lmm92SecretKey() {
  if (!rule._lmm92_secret_key) {
    rule._lmm92_secret_key = lmmZhSort(lmm92RawKey());
  }
  return rule._lmm92_secret_key;
}

async function lmmDecode92Token(token) {
  const cryptoLib = (typeof CryptoJS !== 'undefined' && CryptoJS) || (typeof getCryptoJS === 'function' ? getCryptoJS() : null);
  if (!cryptoLib || !cryptoLib.AES || !cryptoLib.enc || !cryptoLib.mode || !cryptoLib.pad) {
    throw new Error('CryptoJS unavailable');
  }
  const key = cryptoLib.enc.Utf8.parse(lmm92SecretKey());
  const iv = cryptoLib.enc.Utf8.parse('1348987635684651');
  return cryptoLib.AES.decrypt(String(token || ''), key, {
    iv: iv,
    mode: cryptoLib.mode.CBC,
    padding: cryptoLib.pad.Pkcs7,
  }).toString(cryptoLib.enc.Utf8);
}

async function lmmFetchText(url, options) {
  const opts = options || {};
  const method = String(opts.method || 'GET').toUpperCase();
  const headers = Object.assign({
    'User-Agent': PC_UA,
    'Referer': opts.referer || url,
  }, opts.headers || {});

  try {
    const resp = await req(url, {
      method: method,
      headers: headers,
      data: opts.data,
      postType: opts.postType,
    });
    if (typeof resp === 'string') return resp;
    if (resp && typeof resp.content === 'string') return resp.content;
    if (resp && typeof resp.data === 'string') return resp.data;
    if (resp && typeof resp.body === 'string') return resp.body;
  } catch (e) {}

  try {
    if (method === 'POST') {
      const resp = await post(url, opts.data || '', { headers: headers });
      if (typeof resp === 'string') return resp;
      if (resp && typeof resp.content === 'string') return resp.content;
      if (resp && typeof resp.data === 'string') return resp.data;
      if (resp && typeof resp.body === 'string') return resp.body;
    }
  } catch (e) {}

  try {
    const resp = await request(url, {
      method: method,
      headers: headers,
      body: opts.data,
      data: opts.data,
      postType: opts.postType,
    });
    return typeof resp === 'string' ? resp : String(resp || '');
  } catch (e) {}

  return '';
}

function lmmExtractJsVar(text, name) {
  const source = String(text || '');
  const pattern = new RegExp('var\\s+' + name + "\\s*=\\s*(['\"])([\\s\\S]*?)\\1\\s*;?", 'i');
  const match = source.match(pattern);
  return match ? lmmHtmlDecode(match[2]) : '';
}

function lmmNormalize92Type(type) {
  const value = String(type || '').trim();
  const lower = value.toLowerCase();
  const mapping = {
    du: 'DU',
    ducloud: 'DU',
    tudou: 'DU',
    ykbox: 'DU',
    xgvxcd: 'vxcd',
  };
  return mapping[lower] || value || 'DU';
}

function lmm92ApiName(type) {
  const value = lmmNormalize92Type(type);
  const lower = value.toLowerCase();
  if (lower === 'du') return 'ducloud.php';
  if (lower === 'vxcd') return 'api.php';
  if (lower === 'vxdev') return 'vxdev.php';
  return lower ? (lower + '.php') : 'ducloud.php';
}

function lmmParse92VidType(raw, from) {
  let text = lmmHtmlDecode(String(raw || '').replace(/\\\//g, '/').replace(/\\u0026/gi, '&')).trim();
  let type = String(from || '').trim();
  const typeMatch = text.match(/(?:^|[?&])(?:type|t)=([^&#]+)/i);
  if (typeMatch && typeMatch[1]) {
    try {
      type = decodeURIComponent(typeMatch[1]);
    } catch (e) {
      type = typeMatch[1];
    }
  }

  const vidMatch = text.match(/(?:^|[?&])vid=([^&#]+)/i);
  if (vidMatch && vidMatch[1]) {
    try {
      text = decodeURIComponent(vidMatch[1]);
    } catch (e) {
      text = vidMatch[1];
    }
  } else {
    text = text
      .replace(/([?&])(?:type|t|ct|referer)=[^&#]*/ig, '')
      .replace(/^[?&]+/, '')
      .replace(/[?&]+$/, '')
      .trim();
  }

  return {
    vid: text,
    type: lmmNormalize92Type(type),
  };
}

function lmm92VidQueryValue(vid) {
  return String(vid || '').trim().replace(/\s+/g, '+');
}

function lmm92ResolveTargets(playUrl, raw, parsed) {
  const type = lmmNormalize92Type(parsed && parsed.type);
  const vid = String((parsed && parsed.vid) || '').trim();
  const apiName = lmm92ApiName(type);
  const targets = [];
  if (vid) {
    targets.push({
      name: '404',
      url: 'https://yun.92cj.com/404.php?host=4khls&vid=' + lmm92VidQueryValue(vid) + '&t=' + encodeURIComponent(type) + '&referer=' + encodeURIComponent(playUrl),
      postUrls: [
        'https://yun.92cj.com/' + apiName,
        'https://yun.92cj.com/yunbox/' + apiName,
      ],
    });
    targets.push({
      name: 'yunbox',
      url: 'https://yun.92cj.com/yunbox/?type=' + encodeURIComponent(type) + '&vid=' + encodeURIComponent(vid) + '&referer=' + encodeURIComponent(playUrl),
      postUrls: [
        'https://yun.92cj.com/yunbox/' + apiName,
        'https://yun.92cj.com/' + apiName,
      ],
    });
  }
  return targets;
}

function lmm92ResultUrl(postText) {
  const postDirect = lmmExtractMedia(postText);
  if (postDirect) return postDirect;

  let payload = {};
  try {
    payload = JSON.parse(postText || '{}');
  } catch (e) {
    payload = {};
  }
  const payloadUrl = payload.url || payload.play_url || payload.playUrl ||
    (payload.data && (typeof payload.data === 'string' ? payload.data : (payload.data.url || payload.data.play_url || payload.data.playUrl)));
  return lmmCompleteMediaUrl(payloadUrl, 'https://yun.92cj.com') || lmmExtractMedia(JSON.stringify(payload));
}

function lmmIsPlayLimitPage(html) {
  const source = String(html || '');
  return /<title>\s*播放限制\s*<\/title>|\/pingbi\/user\.html|登录以继续|body\s+\*\s*\{\s*visibility\s*:\s*hidden/i.test(source);
}

function lmmBuildPlayHeaders(playUrl, cookie) {
  const referer = lmmUrlHost(playUrl) || lmmCurrentHost();
  const headers = {
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
    'User-Agent': PC_UA,
    'Referer': referer + '/',
  };
  const ck = String(cookie || '').trim();
  if (ck) headers.Cookie = ck;
  return headers;
}

function lmmReadSetup(value) {
  if (value && typeof value === 'object') return value;
  if (typeof value === 'string' && value.trim()) {
    try {
      const parsed = JSON.parse(value);
      if (parsed && typeof parsed === 'object') return parsed;
    } catch (e) {}
  }
  return (typeof rule !== 'undefined' && rule.aiboxSetup && typeof rule.aiboxSetup === 'object')
    ? rule.aiboxSetup
    : {};
}

async function lmmLoginCookie(force, baseHost, setupValue) {
  const setup = lmmReadSetup(setupValue);
  const username = String(setup.username || '').trim();
  const password = String(setup.password || '');
  if (!username || !password) return '';

  if (!force) {
    const saved = String(rule._lmm_login_cookie || '').trim();
    if (saved && /user_check=|user_id=|group_id=/i.test(saved)) return saved;
  } else {
    rule._lmm_login_cookie = '';
  }

  const host = lmmTrimHost(baseHost || lmmCurrentHost() || 'https://www.lmm85.com');
  const loginPageUrl = lmmAbs('/index.php/user/ajax_login.html', host);
  const loginUrl = lmmAbs('/index.php/user/login.html', host);
  let pageCookie = '';

  try {
    const pageResp = await request(loginPageUrl, {
      withHeaders: true,
      headers: {
        'User-Agent': PC_UA,
        'Referer': host + '/',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      },
    }, true);
    const pageJson = JSON.parse(pageResp || '{}');
    pageCookie = lmmResponseCookies(pageJson) || lmmResponseCookie(pageJson);
  } catch (e) {
    pageCookie = '';
  }

  const body = [
    'user_name=' + encodeURIComponent(username),
    'user_pwd=' + encodeURIComponent(password),
    'remember_me=1',
    'action=login',
  ].join('&');

  try {
    const loginResp = await request(loginUrl, {
      method: 'POST',
      withHeaders: true,
      headers: {
        'User-Agent': PC_UA,
        'Referer': loginPageUrl,
        'Origin': host,
        'Cookie': pageCookie,
        'Accept': 'application/json, text/javascript, */*; q=0.01',
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'X-Requested-With': 'XMLHttpRequest',
      },
      body: body,
      data: body,
      postType: 'form',
    }, true);
    const loginJson = JSON.parse(loginResp || '{}');
    const responseBody = String(loginJson.body || '');
    let payload = {};
    try {
      payload = JSON.parse(responseBody || '{}');
    } catch (e) {
      payload = {};
    }
    const loginCookie = lmmResponseCookies(loginJson) || lmmResponseCookie(loginJson);
    const merged = lmmMergeCookies(pageCookie, loginCookie);
    if ((Number(payload.code) === 1 || /登录成功/i.test(responseBody)) && merged) {
      rule._lmm_login_cookie = merged;
      log('[lmm login] ok');
      return merged;
    }
    log('[lmm login] failed');
  } catch (e) {
    log('[lmm login] error=>' + e.message);
  }

  return '';
}
async function lmmFetchPlayHtmlWithCookie(playUrl, cookie) {
  const playHost = lmmUrlHost(playUrl) || lmmCurrentHost();
  return await lmmFetchText(playUrl, {
    method: 'GET',
    referer: playHost + '/',
    headers: lmmBuildPlayHeaders(playUrl, cookie),
  });
}

function lmmSniffPlayResult(playUrl, cookie) {
  const header = lmmBuildPlayHeaders(playUrl, cookie);
  return {
    parse: 1,
    jx: 0,
    url: playUrl,
    header: header,
  };
}

async function lmmSmartVerify(targetUrl) {
  const verifyUrl = String(targetUrl || '').trim() || (rule.host + '/vod/search.html');
  const referer = rule.host + '/';

  try {
    const pageResp = await request(verifyUrl, {
      withHeaders: true,
      headers: {
        'User-Agent': PC_UA,
        'Referer': referer,
      },
    }, true);
    const pageJson = JSON.parse(pageResp || '{}');
    const cookie = lmmResponseCookie(pageJson);
    const body = String(pageJson.body || '');
    if (!cookie || !lmmIsVerifyPage(body)) return '';

    const ts = String(Math.floor(Date.now() / 1000));
    const smartToken = CryptoJS.MD5(ts + 'MySecretlmm2026').toString();
    const payload = 'smart_token=' + encodeURIComponent(smartToken) + '&ts=' + encodeURIComponent(ts);
    const submitText = await lmmFetchText(rule.host + '/index.php/ajax/smart_verify', {
      method: 'POST',
      referer: verifyUrl,
      headers: {
        'User-Agent': PC_UA,
        'Referer': verifyUrl,
        'Origin': rule.host,
        'Cookie': cookie,
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'X-Requested-With': 'XMLHttpRequest',
      },
      data: payload,
      postType: 'form',
    });
    let submitJson = {};
    try {
      submitJson = JSON.parse(submitText || '{}');
    } catch (e) {
      submitJson = {};
    }
    if (Number(submitJson.code) === 1) {
      setItem(RULE_CK, cookie);
      return cookie;
    }
  } catch (e) {
    log('lmm smart verify error=>' + e.message);
  }

  return '';
}

async function lmmClassicVerify(targetUrl, verifyType) {
  const type = String(verifyType || 'search');
  const referer = String(targetUrl || '').trim() || (rule.host + '/');
  const imageUrl = rule.host + '/verify/index.html?r=' + Date.now();

  for (let index = 0; index < 4; index++) {
    try {
      const imageResp = await request(imageUrl, {
        withHeaders: true,
        toBase64: true,
        headers: {
          'User-Agent': PC_UA,
          'Referer': referer,
        },
      }, true);
      const imageJson = JSON.parse(imageResp || '{}');
      const cookie = lmmResponseCookie(imageJson);
      const imgBase64 = String(imageJson.body || '');
      const code = lmmClean(await OcrApi.classification(imgBase64)).replace(/\s+/g, '');
      if (!cookie || !code) continue;

      const submitText = await lmmFetchText(rule.host + '/index.php/ajax/verify_check?type=' + encodeURIComponent(type) + '&verify=' + encodeURIComponent(code), {
        method: 'POST',
        referer: referer,
        headers: {
          'User-Agent': PC_UA,
          'Referer': referer,
          'Origin': rule.host,
          'Cookie': cookie,
          'X-Requested-With': 'XMLHttpRequest',
        },
        data: '',
        postType: 'form',
      });
      let payload = {};
      try {
        payload = JSON.parse(submitText || '{}');
      } catch (e) {
        payload = {};
      }
      if (Number(payload.code) === 1 || /^ok$/i.test(String(payload.msg || ''))) {
        setItem(RULE_CK, cookie);
        return cookie;
      }
    } catch (e) {
      log('lmm classic verify error=>' + e.message);
    }
  }

  return '';
}

function lmmListUrl(tid, pg) {
  const page = Number(pg || 1) || 1;
  const slug = String(tid || '').trim();
  if (!slug) return '/';
  return '/type/' + slug + (page > 1 ? '_' + page : '') + '.html';
}

function lmmParseCards(ctx, html, limit) {
  const { pdfa, pdfh, pd } = ctx;
  const cards = [];
  const seen = {};
  const items = pdfa(html, '.video-img-box');
  for (const item of items) {
    const href = lmmAbs(pd(item, 'a&&href', rule.host), rule.host);
    const title = lmmClean(pdfh(item, 'h6.title a&&Text') || pdfh(item, '.title a&&Text') || pdfh(item, 'a&&title'));
    if (!title || !/\/detail\/\d+\.html/i.test(href) || seen[href]) continue;
    const pic = pd(item, 'img&&data-src', rule.host) || pd(item, 'img&&src', rule.host);
    const desc = lmmClean(pdfh(item, '.label&&Text') || pdfh(item, '.sub-title&&Text'));
    seen[href] = 1;
    cards.push({
      title: title,
      pic_url: lmmNormalizePic(pic),
      desc: desc,
      url: href,
    });
    if (limit && cards.length >= limit) break;
  }
  return cards;
}

async function lmmResolve92Play(playUrl, player) {
  try {
    const from = String((player && player.from) || '').trim().toLowerCase();
    const raw = lmmDecodePlayerUrl(player);
    if (!raw) {
      log('lmm 92 empty raw');
      return {
        parse: 1,
        url: playUrl,
      };
    }

    const rawDirect = lmmExtractMedia(raw) || (lmmIsMediaUrl(raw) ? lmmCompleteMediaUrl(raw, 'https://yun.92cj.com') : '');
    if (rawDirect) {
      log('lmm 92 raw direct');
      return {
        parse: 0,
        url: rawDirect,
      };
    }

    const parsed = lmmParse92VidType(raw, from);
    if (!parsed.vid) {
      log('lmm 92 empty vid');
      return {
        parse: 1,
        url: playUrl,
      };
    }

    const targets = lmm92ResolveTargets(playUrl, raw, parsed);
    let lastUrl = playUrl;
    for (const target of targets) {
      lastUrl = target.url;
      log('lmm 92 iframe[' + target.name + ']=>' + target.url);

      let iframeHtml = '';
      const iframeHeaders = {
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
        'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
        'User-Agent': PC_UA,
        'Referer': playUrl,
      };
      try {
        iframeHtml = await request(target.url, {
          headers: iframeHeaders,
        });
      } catch (e) {
        iframeHtml = '';
        log('lmm 92 iframe[' + target.name + '] request error=>' + e.message);
      }
      if (!iframeHtml) {
        iframeHtml = await lmmFetchText(target.url, {
          method: 'GET',
          referer: playUrl,
          headers: iframeHeaders,
        });
      }

      const iframeDirect = lmmExtractMedia(iframeHtml);
      if (iframeDirect) {
        log('lmm 92 iframe direct=>' + target.name);
        return {
          parse: 0,
          url: iframeDirect,
        };
      }

      const vidVar = lmmExtractJsVar(iframeHtml, 'vid') || parsed.vid;
      const tVar = lmmExtractJsVar(iframeHtml, 't');
      const tokenVar = lmmExtractJsVar(iframeHtml, 'token');
      const actVar = lmmExtractJsVar(iframeHtml, 'act') || '0';
      const playVar = lmmExtractJsVar(iframeHtml, 'play') || '1';
      if (!vidVar || !tVar || !tokenVar) {
        log('lmm 92 missing vars=>' + target.name);
        continue;
      }

      let decodedToken = '';
      try {
        decodedToken = await lmmDecode92Token(tokenVar);
      } catch (e) {
        decodedToken = '';
        log('lmm 92 token decode error=>' + target.name + ' ' + e.message);
      }
      if (!decodedToken) continue;

      const postBody = [
        'vid=' + encodeURIComponent(vidVar),
        't=' + encodeURIComponent(tVar),
        'token=' + encodeURIComponent(decodedToken),
        'act=' + encodeURIComponent(actVar),
        'play=' + encodeURIComponent(playVar),
      ].join('&');

      const postHeaders = {
        'Accept': 'application/json, text/javascript, */*; q=0.01',
        'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
        'User-Agent': PC_UA,
        'Referer': target.url,
        'Origin': 'https://yun.92cj.com',
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'X-Requested-With': 'XMLHttpRequest',
      };
      for (const postUrl of target.postUrls) {
        let postText = '';
        try {
          const postResp = await post(postUrl, postBody, {
            headers: postHeaders,
          });
          postText = typeof postResp === 'string'
            ? postResp
            : String((postResp && (postResp.body || postResp.content || postResp.data)) || '');
        } catch (e) {
          postText = '';
          log('lmm 92 post error=>' + target.name + ' ' + e.message);
        }
        if (!postText) {
          postText = await lmmFetchText(postUrl, {
            method: 'POST',
            referer: target.url,
            headers: postHeaders,
            data: postBody,
            postType: 'form',
          });
        }
        log('lmm 92 post raw[' + target.name + ']=>' + String(postText || '').slice(0, 120));

        const mediaUrl = lmm92ResultUrl(postText);
        if (mediaUrl && /^https?:\/\//i.test(mediaUrl)) {
          log('lmm 92 resolved=>' + target.name);
          return {
            parse: 0,
            url: mediaUrl,
          };
        }
      }
    }

    return {
      parse: 1,
      url: lastUrl,
    };
  } catch (e) {
    log('lmm 92 fatal=>' + e.message);
    return {
      parse: 1,
      url: playUrl,
    };
  }
}

var rule = {
  类型: '影视',
  title: '路漫漫在线动漫',
  logo: 'https://www.lmm85.com/favicon.ico',
  version: '1.1.0',
  host: 'http://ho9.net',
  more: {
    aibox: {
      setup: {
        version: 1,
        title: '路漫漫账号登录',
        description: '部分播放线路需要登录。账号和密码只保存在当前设备的系统安全存储中。',
        required: false,
        trigger: 'manual',
        registerUrl: 'https://www.lmm85.com/index.php/user/reg.html',
        registerLabel: '没有账号？打开路漫漫注册页面',
        validateAction: 'aibox.setup.validate',
        fields: [
          {
            key: 'username',
            type: 'username',
            label: '账号',
            placeholder: '请输入路漫漫账号',
            required: true,
            sensitive: true,
            backup: false,
          },
          {
            key: 'password',
            type: 'password',
            label: '密码',
            placeholder: '请输入路漫漫密码',
            required: true,
          },
        ],
      },
    },
  },
  url: '/type/fyclass_fypage.html',
  searchUrl: '/index.php/ajax/suggest?mid=1&limit=72&wd=**',
  headers: {
    'User-Agent': PC_UA,
    'Referer': 'http://ho9.net/',
  },
  searchable: 2,
  quickSearch: 0,
  filterable: 0,
  play_parse: true,
  play_json: [],
  搜索验证标识: '系统安全验证|安全验证|请输入验证码|点击访问|smart_verify|verify_check|captcha|身份验证',
  class_name: '日本动漫&国产动漫&欧美动漫&动态漫画&日本特摄剧&日本动画电影&国产动画电影&欧美动画电影',
  class_url: 'ribendongman&guochandongman&oumeidongman&dongtaiman&teshepian&ribendonghuadianying&guochandonghuadianying&oumeidonghuadianying',
  _shouldHandleCaptcha: function (html) {
    return lmmIsVerifyPage(html);
  },
  _fetchHtmlWithCaptcha: async function (url, label, verifyType, validator) {
    const page = await lmmFetchAuto(url, label, verifyType, validator);
    return page.html;
  },
  action: async function (action, value) {
    if (action !== 'aibox.setup.validate') {
      return { ok: false, message: '未知动作' };
    }
    const setup = lmmReadSetup(value);
    if (!String(setup.username || '').trim() || !String(setup.password || '')) {
      return { ok: false, message: '请输入路漫漫账号和密码' };
    }
    const cookie = await lmmLoginCookie(true, 'https://www.lmm85.com', setup);
    return cookie
      ? { ok: true, message: '登录成功' }
      : { ok: false, message: '登录失败，请检查账号和密码；没有账号可打开注册页面' };
  },
  推荐: async function () {
    const html = await rule._fetchHtmlWithCaptcha('/', '首页', 'search', lmmIsCardPage);
    return setResult(lmmParseCards(this, html, 36));
  },
  一级: async function (tid, pg) {
    const url = lmmListUrl(tid, pg);
    const html = await rule._fetchHtmlWithCaptcha(url, '分类页', 'search', lmmIsCardPage);
    return setResult(lmmParseCards(this, html, 72));
  },
  二级: async function (ids) {
    const { pdfa, pdfh, pd } = this;
    const detailInput = lmmAbs(lmmUrlPath(ids[0]), lmmCurrentHost());
    const html = await rule._fetchHtmlWithCaptcha(detailInput, '详情页', 'detail', lmmIsDetailPage);
    const detailUrl = lmmAbs(lmmUrlPath(ids[0]), lmmCurrentHost());
    const vod = {
      vod_id: detailUrl,
      vod_name: lmmClean(pdfh(html, '.page-title&&Text') || pdfh(html, 'h1&&Text')),
      vod_pic: lmmNormalizePic(pd(html, '.url_img&&src', rule.host) || pd(html, '.video-img-box img&&data-src', rule.host) || pd(html, '.video-img-box img&&src', rule.host)),
      type_name: lmmClean(pdfh(html, '.video-info-aux a[href*="/type/"]&&Text')),
      vod_remarks: '',
      vod_year: '',
      vod_area: lmmClean(pdfh(html, '.video-info-aux a[href*="/vod/show/area/"]&&Text')),
      vod_actor: '',
      vod_director: '',
      vod_content: '',
    };

    const infoMap = {};
    const infoItems = pdfa(html, '.video-info-main .video-info-items');
    for (const item of infoItems) {
      const key = lmmClean(pdfh(item, '.video-info-itemtitle&&Text')).replace(/[：:]/g, '');
      const value = lmmClean(pdfh(item, '.video-info-item&&Text'));
      if (key) infoMap[key] = value;
    }

    vod.vod_remarks = infoMap['集数'] || lmmClean(pdfh(html, '.absolute-bottom-right .label&&Text'));
    vod.vod_year = infoMap['上映'] || lmmClean(pdfh(html, '.video-info-aux a[href*="/year/"]&&Text'));
    vod.vod_actor = infoMap['声优'] || infoMap['演员'] || '';
    vod.vod_director = infoMap['导演'] || '';
    vod.vod_content = infoMap['剧情'] || lmmClean(pdfh(html, '.video-info-content&&Text'));

    const tabs = [];
    const playGroups = [];
    const tabNodes = pdfa(html, '.module-tab-item');
    const listNodes = pdfa(html, '.module-list.module-player-list');

    if (!tabNodes.length && listNodes.length) {
      tabs.push('默认线路');
    }

    tabNodes.forEach((tabNode) => {
      const name = lmmClean(pdfh(tabNode, 'span&&Text') || pdfh(tabNode, 'Text'));
      tabs.push(name || ('线路' + (tabs.length + 1)));
    });

    listNodes.forEach((listNode) => {
      const episodes = [];
      const links = pdfa(listNode, 'a');
      links.forEach((episode) => {
        const name = lmmClean(pdfh(episode, 'span&&Text') || pdfh(episode, 'Text'));
        const href = lmmAbs(pd(episode, 'a&&href', rule.host), rule.host);
        if (!name || !href) return;
        episodes.push(name + '$' + href);
      });
      if (episodes.length) {
        playGroups.push(episodes.join('#'));
      }
    });

    vod.vod_play_from = tabs.join('$$$');
    vod.vod_play_url = playGroups.join('$$$');
    return vod;
  },
  搜索: async function (wd, quick, pg) {
    const keyword = String(wd || '').trim();
    if (!keyword) return setResult([]);

    const page = Number(pg || 1) || 1;
    const variants = [];
    const pushVariant = (value) => {
      const text = String(value || '').trim();
      if (text && !variants.includes(text)) variants.push(text);
    };

    pushVariant(keyword);
    pushVariant(keyword.replace(/[\\s·・：:—_-]+/g, ''));
    if (keyword.includes('的')) {
      const parts = keyword.split('的').map((item) => item.trim()).filter(Boolean);
      parts.forEach(pushVariant);
    }
    if (keyword.length > 4) pushVariant(keyword.slice(0, 4));
    if (keyword.length > 2) pushVariant(keyword.slice(0, 2));

    for (const currentKeyword of variants) {
      const searchUrl = '/index.php/ajax/suggest?mid=1&limit=72&page=' + page + '&wd=' + encodeURIComponent(currentKeyword);
      const text = await rule._fetchHtmlWithCaptcha(searchUrl, '搜索接口', 'search', lmmIsSearchResponse);

      let payload = {};
      try {
        payload = JSON.parse(text || '{}');
      } catch (e) {
        payload = {};
      }

      if (Number(payload.code) !== 1 || !Array.isArray(payload.list) || !payload.list.length) {
        continue;
      }

      const list = payload.list.map((item) => {
        const itemId = String(item.id || '').trim();
        return {
          title: lmmClean(item.name),
          pic_url: lmmNormalizePic(item.pic),
          desc: lmmClean(item.en || ''),
          url: itemId ? lmmAbs('/detail/' + itemId + '.html', lmmCurrentHost()) : '',
        };
      }).filter((item) => item.title && item.url);

      if (list.length) {
        return setResult(list);
      }
    }

    return setResult([]);
  },
  lazy: async function (flag, id) {
    const inputUrl = lmmAbs(id, lmmCurrentHost());
    if (lmmIsMediaUrl(inputUrl)) {
      return {
        parse: 0,
        url: lmmCompleteMediaUrl(inputUrl, lmmCurrentHost()),
      };
    }

    const playUrl = inputUrl;
    const playHost = lmmUrlHost(playUrl) || lmmCurrentHost();
    let loginCookie = await lmmLoginCookie(false, playHost);
    let html = await lmmFetchPlayHtmlWithCookie(playUrl, loginCookie);
    if (!html || lmmIsPlayLimitPage(html) || !lmmIsPlayPage(html)) {
      loginCookie = await lmmLoginCookie(true, playHost);
      html = await lmmFetchPlayHtmlWithCookie(playUrl, loginCookie);
    }
    if (!html) {
      return lmmSniffPlayResult(playUrl, loginCookie);
    }

    const directMedia = lmmExtractMedia(html);
    if (directMedia) {
      return {
        parse: 0,
        url: directMedia,
        header: lmmBuildPlayHeaders(playUrl, loginCookie),
      };
    }

    const player = lmmPlayerJson(html);
    if (!player || !player.url) {
      return lmmSniffPlayResult(playUrl, loginCookie);
    }

    const decodedPlayerUrl = lmmDecodePlayerUrl(player);
    if (lmmIsMediaUrl(decodedPlayerUrl)) {
      return {
        parse: 0,
        url: lmmCompleteMediaUrl(decodedPlayerUrl, 'https://yun.92cj.com'),
        header: lmmBuildPlayHeaders(playUrl, loginCookie),
      };
    }

    if (/^(ykbox|vxdev|xgvxcd|vxcd|tudou|du|ducloud)$/i.test(String(player.from || '')) ||
      /(?:^|[?&])(?:type|t)=(?:DU|vxcd|vxdev)/i.test(decodedPlayerUrl) ||
      /^DU_/i.test(decodedPlayerUrl) ||
      /yun\.92cj\.com\/yunbox/i.test(decodedPlayerUrl)) {
      const resolved = await lmmResolve92Play(playUrl, player);
      if (resolved && Number(resolved.parse) === 0 && resolved.url) {
        if (!resolved.header) resolved.header = lmmBuildPlayHeaders(playUrl, loginCookie);
        return resolved;
      }
      return lmmSniffPlayResult(playUrl, loginCookie);
    }

    return {
      parse: 1,
      url: decodedPlayerUrl || playUrl,
      header: lmmBuildPlayHeaders(playUrl, loginCookie),
    };
  },
};
