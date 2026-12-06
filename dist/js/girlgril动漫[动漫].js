/*
@header({
  searchable: 2,
  filterable: 0,
  quickSearch: 0,
  title: 'girigiri爱动漫',
  lang: 'ds'
})
*/

function ggClean(text) {
  return String(text || '')
    .replace(/\u00a0/g, ' ')
    .replace(/[\t\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function ggAbs(url, host) {
  const value = String(url || '').trim();
  if (!value) return '';
  if (value.startsWith('//')) return 'https:' + value;
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith('/')) return host + value;
  return host + '/' + value.replace(/^\.\//, '');
}

function ggHttps(url) {
  return String(url || '').replace(/^http:\/\//i, 'https://');
}

function ggEscapeRegExp(text) {
  return String(text || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function ggNormalizeBodyText(text) {
  return String(text || '')
    .replace(/\u00a0/g, ' ')
    .replace(/\r/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n[ \t]+/g, '\n')
    .replace(/\n{2,}/g, '\n')
    .trim();
}

function ggStripScripts(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ');
}

function ggHtmlToText(html) {
  return String(html || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(?:p|div|li|ul|ol|section|article|h\d)>/gi, '\n')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n[ \t]+/g, '\n')
    .replace(/\n{2,}/g, '\n')
    .replace(/\s+/g, ' ')
    .trim();
}

function ggTrimValue(text) {
  return ggClean(text).replace(/^[\s,，/、]+|[\s,，/、]+$/g, '').trim();
}

function ggPickMapped(map, labels) {
  const source = map || {};
  for (const label of labels || []) {
    const value = source[label];
    if (value) return value;
  }
  return '';
}

function ggIsPlaceholderImage(url) {
  const value = String(url || '').trim();
  return !value || /^data:image\/(?:gif|png|jpe?g|webp);base64,/i.test(value);
}

function ggPickImage(urls, host) {
  let fallback = '';
  for (const item of urls || []) {
    const raw = String(item || '').trim();
    if (!raw) continue;
    if (/\.xml(?:[?#]|$)/i.test(raw)) continue;
    const value = /^data:/i.test(raw) ? raw : ggHttps(ggAbs(raw, host));
    if (!value || /\.xml(?:[?#]|$)/i.test(value)) continue;
    if (!fallback) fallback = value;
    if (!ggIsPlaceholderImage(value)) return value;
  }
  return ggIsPlaceholderImage(fallback) ? '' : fallback;
}

function ggDetailInfoMap(ctx, html) {
  const { pdfa, pdfh } = ctx;
  const map = Object.create(null);
  const items = pdfa(html, '.info-parameter li');
  items.forEach((item) => {
    const label = ggTrimValue(pdfh(item, 'em&&Text')).replace(/[：:]$/, '');
    if (!label) return;
    const links = pdfa(item, 'a')
      .map((link) => ggTrimValue(ggHtmlToText(link)))
      .filter(Boolean);
    let value = links.join(' / ');
    if (!value) {
      const rawText = ggHtmlToText(item);
      value = ggTrimValue(
        rawText.replace(new RegExp('^' + ggEscapeRegExp(label) + '[：:]*\\s*'), '')
      );
    }
    if (value) map[label] = value;
  });
  return map;
}

function ggPickField(text, labels, allLabels) {
  const source = ggNormalizeBodyText(text);
  const nextLabels = (allLabels || []).filter(Boolean).map(ggEscapeRegExp).join('|');
  for (const label of labels || []) {
    const re = new RegExp(
      ggEscapeRegExp(label) + '[：:]\\s*([\\s\\S]*?)(?=\\n(?:' + nextLabels + ')[：:]|$)',
      'i'
    );
    const match = source.match(re);
    if (!match || !match[1]) continue;
    const value = match[1]
      .replace(/^[\s,，/]+|[\s,，/]+$/g, '')
      .replace(/\n\s*,\s*\n/g, '\n')
      .trim();
    if (value) return value;
  }
  return '';
}

function ggJoinField(value, separator) {
  return String(value || '')
    .split(/\n|,|，/)
    .map((item) => ggClean(item))
    .filter(Boolean)
    .join(separator || ' / ');
}

function ggExtractMedia(text) {
  const source = String(text || '')
    .replace(/\\\//g, '/')
    .replace(/&amp;/g, '&')
    .replace(/\\u0026/gi, '&');
  const match = source.match(/https?:\/\/[^"'\s]+?\.(?:m3u8|mp4|flv)(?:[^"'\s]*)/i);
  return match ? ggHttps(match[0]) : '';
}

function ggIsMediaUrl(url) {
  return /\.(?:m3u8|mp4|flv)(?:[?#]|$)/i.test(String(url || '').trim());
}

function ggIsHtmlDocument(text) {
  return /<(?:!doctype|html|body|iframe|script)\b|player_aaaa|MacPlayer/i.test(String(text || ''));
}

function ggBase64Decode(text) {
  const value = String(text || '')
    .trim()
    .replace(/-/g, '+')
    .replace(/_/g, '/')
    .replace(/\s+/g, '');
  if (!value) return '';
  if (!/^[A-Za-z0-9+/=]+$/.test(value) || value.length % 4 !== 0) {
    return value;
  }
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  let output = '';
  for (let i = 0; i < value.length; i += 4) {
    const enc1 = chars.indexOf(value.charAt(i));
    const enc2 = chars.indexOf(value.charAt(i + 1));
    const ch3 = value.charAt(i + 2);
    const ch4 = value.charAt(i + 3);
    const enc3 = ch3 === '=' ? -1 : chars.indexOf(ch3);
    const enc4 = ch4 === '=' ? -1 : chars.indexOf(ch4);
    if (enc1 < 0 || enc2 < 0) break;
    const chr1 = (enc1 << 2) | (enc2 >> 4);
    output += String.fromCharCode(chr1 & 0xff);
    if (enc3 >= 0) {
      const chr2 = ((enc2 & 15) << 4) | (enc3 >> 2);
      output += String.fromCharCode(chr2 & 0xff);
      if (enc4 >= 0) {
        const chr3 = ((enc3 & 3) << 6) | enc4;
        output += String.fromCharCode(chr3 & 0xff);
      }
    }
  }
  return output || value;
}

function ggDecodePlayerUrl(raw) {
  let value = String(raw || '').trim();
  if (!value) return '';
  for (let i = 0; i < 4; i++) {
    let changed = false;
    const decodedBase64 = ggBase64Decode(value);
    if (decodedBase64 && decodedBase64 !== value) {
      value = decodedBase64;
      changed = true;
    }
    try {
      const decodedUrl = decodeURIComponent(value);
      if (decodedUrl && decodedUrl !== value) {
        value = decodedUrl;
        changed = true;
      }
    } catch (e) {}
    try {
      const decodedLegacy = unescape(value);
      if (decodedLegacy && decodedLegacy !== value) {
        value = decodedLegacy;
        changed = true;
      }
    } catch (e) {}
    if (!changed) break;
  }
  return ggHttps(value);
}

function ggPlayerJson(html) {
  const match = String(html || '').match(/var\s+player_aaaa\s*=\s*(\{[\s\S]*?\})(?=\s*<\/script>|\s*;)/i);
  if (!match || !match[1]) return null;
  try {
    return JSON.parse(match[1]);
  } catch (e) {
    return null;
  }
}

function ggIframeUrls(html, host) {
  const list = [];
  String(html || '').replace(/<iframe[^>]+src=["']([^"']+)["']/ig, function (_, src) {
    const value = ggAbs(src, host);
    if (value) list.push(value);
    return _;
  });
  return list;
}

function ggIframeUrl(html, host) {
  const urls = ggIframeUrls(html, host);
  return urls.find((url) => /([?&]url=|atom\.php|playlist\.m3u8|m3u8\.girigirilove\.com)/i.test(url))
    || urls.find((url) => !/prestrain\.html|install(?:\.html)?|about:blank/i.test(url))
    || urls[0]
    || '';
}

function ggIframeMedia(iframeUrl) {
  const match = String(iframeUrl || '').match(/[?&]url=([^&#]+)/i);
  if (!match || !match[1]) return '';
  let url = match[1];
  try {
    url = decodeURIComponent(url);
  } catch (e) {}
  return ggExtractMedia(url) || ggHttps(url);
}

function ggResolveMediaUrl(text) {
  const raw = String(text || '').trim();
  if (!raw) return '';
  return ggIframeMedia(raw)
    || ggExtractMedia(raw)
    || (/^(?:https?:)?\/\//i.test(raw) ? ggHttps(raw) : '');
}

function ggPlayerMedia(html) {
  const player = ggPlayerJson(html);
  if (!player || !player.url) return '';
  const decodedUrl = ggDecodePlayerUrl(player.url);
  return ggResolveMediaUrl(decodedUrl) || decodedUrl;
}

function ggPlayResult(url, referer) {
  return {
    parse: 0,
    url: ggHttps(url),
    header: {
      'User-Agent': MOBILE_UA,
      'Referer': referer || (rule.host + '/'),
    },
  };
}

function ggHome(url) {
  const match = String(url || '').match(/^https?:\/\/[^/]+/i);
  return match ? match[0] : rule.host;
}

function ggSafeHeaderUrl(url, fallback) {
  const value = String(url || '').trim();
  if (!value) return fallback || rule.host;
  try {
    return encodeURI(value);
  } catch (e) {
    return fallback || rule.host;
  }
}

function ggFirstCookie(raw) {
  let value = raw;
  if (Array.isArray(value)) value = value.join('; ');
  value = String(value || '').trim();
  return value ? value.split(';')[0].trim() : '';
}

function ggResponseCookie(json) {
  if (!json || typeof json !== 'object') return '';
  const key = Object.keys(json).find((item) => String(item).toLowerCase() === 'set-cookie');
  return key ? ggFirstCookie(json[key]) : '';
}

async function ggFetchText(url, options) {
  const requester = typeof request === 'function' ? request : fetch;
  const response = await requester(url, options || {});
  if (typeof response === 'string') return response;
  if (response && typeof response.text === 'function') return await response.text();
  return String(response || '');
}

async function ggVerifyCookie(url, type) {
  const target = url || (rule.host + '/');
  const host = ggHome(target);
  const verifyType = type || 'search';
  const safeTarget = ggSafeHeaderUrl(target, host + '/');
  const safeHost = ggSafeHeaderUrl(host, rule.host);
  const imageUrl = host + '/index.php/verify/index.html';
  for (let index = 0; index < 5; index++) {
    try {
      log('[girigiri verify] fetch captcha=>' + imageUrl);
      const imageResp = await request(imageUrl, {
        withHeaders: true,
        toBase64: true,
        headers: {
          'User-Agent': MOBILE_UA,
          'Referer': safeTarget,
        },
      }, true);
      const imageJson = JSON.parse(imageResp || '{}');
      const cookie = ggResponseCookie(imageJson);
      const imgBase64 = imageJson.body || '';
      const code = ggClean(await OcrApi.classification(imgBase64)).replace(/\s+/g, '');
      log('[girigiri verify] ocr result #' + (index + 1) + '=>' + code);
      if (!cookie || !code) continue;
      const submitUrl = host + '/index.php/ajax/verify_check?type=' + verifyType + '&verify=' + encodeURIComponent(code);
      const submitText = await request(submitUrl, {
        method: 'POST',
        headers: {
          'User-Agent': MOBILE_UA,
          'Referer': safeHost,
          'Cookie': cookie,
          'X-Requested-With': 'XMLHttpRequest',
        },
      });
      let payload = {};
      try {
        payload = JSON.parse(submitText || '{}');
      } catch (e) {
        payload = {};
      }
      log('[girigiri verify] submit result=>' + JSON.stringify(payload));
      if (Number(payload.code) === 1 || /^ok$/i.test(String(payload.msg || ''))) {
        return cookie;
      }
    } catch (e) {
      log('[girigiri verify] error #' + (index + 1) + '=>' + e.message);
    }
  }
  return '';
}

async function ggSearchSuggest(wd, pg) {
  const page = Number(pg || 1) || 1;
  const size = 72;
  const offset = (page - 1) * size;
  const target = rule.host + '/index.php/ajax/suggest?mid=1&limit=1000&wd=' + encodeURIComponent(String(wd || '').trim());
  const text = await ggFetchText(target, {
    headers: {
      'User-Agent': MOBILE_UA,
      'Referer': rule.host + '/',
      'X-Requested-With': 'XMLHttpRequest',
    },
  });
  let payload = {};
  try {
    payload = JSON.parse(text || '{}');
  } catch (e) {
    payload = {};
  }
  if (Number(payload.code) !== 1 || !Array.isArray(payload.list)) {
    return null;
  }
  const all = payload.list.map((item) => ({
    title: ggClean(item.name),
    pic_url: ggHttps(ggAbs(item.pic, rule.host)),
    desc: '',
    content: ggClean(item.en || ''),
    url: rule.host + '/GV' + item.id + '/',
  })).filter((item) => item.title && item.url);
  return setResult(all.slice(offset, offset + size));
}

function ggSearchPath(wd, pg) {
  const keyword = encodeURIComponent(String(wd || '').trim());
  const page = Number(pg || 1) || 1;
  if (!keyword) return '/search/-------------/';
  if (page <= 1) return '/search/' + keyword + '-------------/';
  return '/search/' + keyword + '----------' + page + '---/';
}

function ggCardList(ctx, html, limit) {
  const { pdfa, pdfh } = ctx;
  const result = [];
  const seen = Object.create(null);
  const items = pdfa(html, '.public-list-box');
  items.forEach((item) => {
    const href = ggAbs(pdfh(item, '.public-list-exp&&href') || pdfh(item, 'a&&href'), rule.host);
    if (!href || seen[href]) return;
    const title = ggClean(
      pdfh(item, '.time-title&&Text') ||
      pdfh(item, '.public-list-exp&&title') ||
      pdfh(item, 'img&&alt')
    );
    if (!title) return;
    seen[href] = 1;
    const pic = ggHttps(
      ggAbs(
        pdfh(item, 'img&&data-src') || pdfh(item, 'img&&src'),
        rule.host
      )
    );
    const remark = ggClean(
      pdfh(item, '.public-list-prb&&Text') ||
      pdfh(item, '.public-prt&&Text') ||
      pdfh(item, '.slide-info-remarks&&Text')
    );
    const content = ggClean(pdfh(item, '.public-list-subtitle&&Text'));
    result.push({
      title: title,
      pic_url: pic,
      desc: remark || content,
      content: content,
      url: href,
    });
  });
  return setResult(result.slice(0, limit || 30));
}

var rule = {
  类型: '影视',
  title: 'girigiri爱动漫',
  host: 'https://ani.girigirilove.com',
  homeUrl: '/',
  url: '/show/fyclass--------fypage---/',
  searchUrl: '/search/**-------------/',
  searchable: 2,
  quickSearch: 0,
  filterable: 0,
  play_parse: true,
  headers: {
    'User-Agent': 'MOBILE_UA',
    'Referer': 'https://bgm.girigirilove.com/',
  },
  搜索验证标识: '系统提示|提交验证|提交驗證|系统安全验证|安全验证|请输入验证码|输入验证码|驗證碼|验证码|verify_check|smart_verify|btwaf|index\\.php\\/verify',
  class_name: '日番&美番&剧场版&真人番剧&BD副音轨&演唱会周边活动其他',
  class_url: '2&3&21&20&24&26',
  _captchaRule: function () {
    return new RegExp(rule.搜索验证标识, 'i');
  },
  _shouldHandleCaptcha: function (html) {
    if (typeof html !== 'string') return false;
    const text = ggNormalizeBodyText(ggHtmlToText(ggStripScripts(html)));
    if (rule._captchaRule().test(text)) return true;
    return /(index\.php\/verify\/index\.html|ajax\/verify_check|smart_verify|btwaf)/i.test(html);
  },
  _fetchHtmlWithCaptcha: async function (url, label) {
    let html = await getHtml(url);
    if (!rule._shouldHandleCaptcha(html)) {
      return html;
    }
    log('[captcha] ' + (label || '页面') + ' 命中验证，尝试自定义 OCR 提交');
    try {
      const cookie = await ggVerifyCookie(url, 'search');
      if (cookie) {
        setItem(RULE_CK, cookie);
        html = await getHtml(url);
      }
    } catch (e) {
      log('girigiri ggVerifyCookie error=>' + e.message);
    }
    if (!rule._shouldHandleCaptcha(html)) {
      return html;
    }
    log('[captcha] 自定义提交流程未完全通过，回退内置 verifyCode');
    try {
      const cookie = await verifyCode(url);
      if (cookie) {
        setItem(RULE_CK, cookie);
        html = await getHtml(url);
      }
    } catch (e) {
      log('girigiri verifyCode error=>' + e.message);
    }
    return html;
  },
  推荐: async function () {
    const html = await rule._fetchHtmlWithCaptcha(rule.host + '/', '首页');
    return ggCardList(this, html, 36);
  },
  一级: async function () {
    const html = await rule._fetchHtmlWithCaptcha(this.input, '分类页');
    return ggCardList(this, html, 72);
  },
  二级: async function (ids) {
    const { input, pdfa, pdfh } = this;
    const html = await rule._fetchHtmlWithCaptcha(input, '详情页');
    const bodyText = ggNormalizeBodyText(pdfh(html, 'body&&Text'));
    const infoMap = ggDetailInfoMap(this, html);
    const allLabels = ['片名', '狀态', '状态', '主演', '演員', '演员', '導演', '导演', '年份', '地區', '地区', '類型', '类型', '頻道', '频道', '上映', '語言', '语言', '更新', '簡介', '简介'];
    const detailContent = ggClean(
      pdfh(html, '#height_limit&&Text') ||
      pdfh(html, '.switch-box .text&&Text') ||
      ggPickMapped(infoMap, ['簡介', '简介']) ||
      ggPickField(bodyText, ['簡介', '简介'], allLabels)
    );
    const vod = {
      vod_id: ids[0],
      vod_name: ggClean(pdfh(html, '.slide-info-title&&Text') || pdfh(html, 'h1&&Text')),
      vod_pic: ggPickImage([
        pdfh(html, '.detail-pic img&&data-src'),
        pdfh(html, '.detail-pic img&&src'),
        pdfh(html, '.detail-pic img&&data-original'),
        pdfh(html, 'meta[property="og:image"]&&content'),
        pdfh(html, 'meta[name="og:image"]&&content'),
        pdfh(html, 'img&&data-src'),
        pdfh(html, 'img&&src'),
      ], rule.host),
      type_name: ggJoinField(
        ggPickMapped(infoMap, ['類型', '类型']) ||
        ggPickField(bodyText, ['類型', '类型'], allLabels),
        ' / '
      ),
      vod_remarks: ggClean(
        pdfh(html, '.slide-info-remarks.cor5&&Text') ||
        ggPickMapped(infoMap, ['狀态', '状态']) ||
        ggPickField(bodyText, ['狀态', '状态'], allLabels)
      ),
      vod_year: ggClean(
        ggPickMapped(infoMap, ['年份']) ||
        ggPickField(bodyText, ['年份'], allLabels)
      ),
      vod_area: ggClean(
        ggPickMapped(infoMap, ['地區', '地区']) ||
        ggPickField(bodyText, ['地區', '地区'], allLabels)
      ),
      vod_actor: ggJoinField(
        ggPickMapped(infoMap, ['主演', '演員', '演员']) ||
        ggPickField(bodyText, ['主演', '演員', '演员'], allLabels),
        ' / '
      ),
      vod_director: ggJoinField(
        ggPickMapped(infoMap, ['導演', '导演']) ||
        ggPickField(bodyText, ['導演', '导演'], allLabels),
        ' / '
      ),
      vod_content: detailContent,
    };

    const tabs = [];
    const playUrls = [];
    const tabNodes = pdfa(html, '.anthology-tab a');
    const listNodes = pdfa(html, '.anthology-list-box');

    listNodes.forEach((box, idx) => {
      const currentTab = tabNodes[idx];
      const tabName = ggClean(
        (currentTab ? pdfh(currentTab, 'a&&Text') : '') || ('线路' + (idx + 1))
      ).replace(/\d+\s*$/, '') || ('线路' + (idx + 1));
      const episodes = pdfa(box, 'a');
      const items = [];
      episodes.forEach((episode) => {
        const name = ggClean(pdfh(episode, 'a&&Text'));
        const link = ggAbs(pdfh(episode, 'a&&href'), rule.host);
        if (name && link) items.push(name + '$' + link);
      });
      if (items.length) {
        tabs.push(tabName);
        playUrls.push(items.join('#'));
      }
    });

    vod.vod_play_from = tabs.join('$$$');
    vod.vod_play_url = playUrls.join('$$$');
    return vod;
  },
  搜索: async function (wd, quick, pg) {
    try {
      const result = await ggSearchSuggest(wd, pg);
      if (result) {
        return result;
      }
      log('girigiri search suggest fallback to html search');
    } catch (e) {
      log('girigiri search suggest error=>' + e.message);
    }
    const target = rule.host + ggSearchPath(wd, pg);
    const html = await rule._fetchHtmlWithCaptcha(target, '搜索页');
    if (rule._shouldHandleCaptcha(html)) {
      log('girigiri search still blocked by verify');
      return setResult([]);
    }
    return ggCardList(this, html, 72);
  },
  lazy: async function (flag, id) {
    const playUrl = ggHttps(ggAbs(id, rule.host));
    const defaultHeaders = {
      'User-Agent': MOBILE_UA,
      'Referer': rule.host + '/',
    };
    if (ggIsMediaUrl(playUrl)) {
      return ggPlayResult(playUrl, defaultHeaders.Referer);
    }

    let html = '';
    try {
      html = await getHtml(playUrl, {
        headers: defaultHeaders,
      });
    } catch (e) {
      log('girigiri play getHtml error=>' + e.message);
    }
    if (!ggIsHtmlDocument(html)) {
      try {
        html = await ggFetchText(playUrl, {
          headers: defaultHeaders,
        });
      } catch (e) {
        log('girigiri play fetch error=>' + e.message);
      }
    }
    if (!ggIsHtmlDocument(html) || rule._shouldHandleCaptcha(html)) {
      html = await rule._fetchHtmlWithCaptcha(playUrl, '播放页');
    }

    const directMedia = ggResolveMediaUrl(html);
    if (ggIsMediaUrl(directMedia)) {
      return ggPlayResult(directMedia, playUrl);
    }

    const playerMedia = ggPlayerMedia(html);
    if (/^https?:\/\//i.test(playerMedia)) {
      return ggPlayResult(playerMedia, playUrl);
    }

    const iframeUrl = ggIframeUrl(html, rule.host);
    const iframeMedia = ggResolveMediaUrl(iframeUrl);
    if (ggIsMediaUrl(iframeMedia)) {
      return ggPlayResult(iframeMedia, playUrl);
    }

    if (iframeUrl) {
      try {
        const iframeHtml = await ggFetchText(iframeUrl, {
          headers: {
            'User-Agent': MOBILE_UA,
            'Referer': playUrl,
          },
        });
        const iframeTextMedia = ggResolveMediaUrl(iframeHtml);
        if (ggIsMediaUrl(iframeTextMedia)) {
          return ggPlayResult(iframeTextMedia, iframeUrl);
        }
        const iframePlayerMedia = ggPlayerMedia(iframeHtml);
        if (/^https?:\/\//i.test(iframePlayerMedia)) {
          return ggPlayResult(iframePlayerMedia, iframeUrl);
        }
        const nestedIframeUrl = ggIframeUrl(iframeHtml, ggHome(iframeUrl));
        const nestedIframeMedia = ggResolveMediaUrl(nestedIframeUrl);
        if (ggIsMediaUrl(nestedIframeMedia)) {
          return ggPlayResult(nestedIframeMedia, iframeUrl);
        }
      } catch (e) {
        log('girigiri iframe fetch error=>' + e.message);
      }
      return {
        parse: 1,
        url: iframeUrl,
      };
    }

    return {
      parse: 1,
      url: playUrl,
    };
  },
};
