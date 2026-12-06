/*
@header({
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  title: '漫蛙漫画[漫]',
  lang: 'ds'
})
*/

const MW_UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.3 Mobile/15E148 Safari/604.1';
const MW_STATIC_HOSTS = [
  'https://manwafl.cc',
  'https://manwapa.cc',
  'https://manwagz.cc',
  'https://manwagy.cc',
  'https://manwasu.cc',
  'https://manwatu.cc',
  'https://manwafv.cc',
  'https://manwa.me',
];
const MW_PUBLISH_URLS = [
  'https://fuww.cc',
  'https://fuwt.cc/mw666',
];
const MW_IMAGE_AES_KEY = 'my2ecret782ecret';
const MW_CLASS_IDS = ['all', '4', '2', '3', '5', '6'];
const MW_AREA_BY_TID = {
  all: '',
  4: '4',
  2: '2',
  3: '3',
  5: '5',
  6: '6',
};
const MW_FILTER_GROUPS = [
  {
    key: 'gender',
    name: '性向',
    value: [
      { n: '全部', v: '-1' },
      { n: '一般向', v: '2' },
      { n: 'BL向', v: '0' },
      { n: '禁漫', v: '1' },
      { n: 'TL向', v: '3' },
      { n: 'GL向', v: '4' },
    ],
  },
  {
    key: 'area',
    name: '地区',
    value: [
      { n: '全部', v: '' },
      { n: '韩国', v: '2' },
      { n: '日漫', v: '3' },
      { n: '国漫', v: '4' },
      { n: '台漫', v: '5' },
      { n: '其他', v: '6' },
      { n: '未分类', v: '1' },
    ],
  },
  {
    key: 'end',
    name: '状态',
    value: [
      { n: '全部', v: '' },
      { n: '连载中', v: '2' },
      { n: '完结', v: '1' },
    ],
  },
  {
    key: 'sort',
    name: '排序',
    value: [
      { n: '最新', v: '-1' },
      { n: '最旧', v: '0' },
      { n: '收藏', v: '1' },
      { n: '新漫', v: '2' },
    ],
  },
  {
    key: 'tag',
    name: '标签',
    value: [
      { n: '全部', v: '' },
      { n: '恋爱', v: '恋爱' },
      { n: '热血', v: '热血' },
      { n: '少女', v: '少女' },
      { n: '都市', v: '都市' },
      { n: '穿越', v: '穿越' },
      { n: '玄幻', v: '玄幻' },
      { n: '滑稽搞笑', v: '滑稽搞笑' },
      { n: '古风', v: '古风' },
      { n: '魔法/奇幻', v: '魔法/奇幻' },
      { n: '校园', v: '校园' },
      { n: '冒险', v: '冒险' },
      { n: '剧情', v: '剧情' },
      { n: '日常', v: '日常' },
      { n: '治愈', v: '治愈' },
      { n: '后宫', v: '后宫' },
      { n: '爱情', v: '爱情' },
      { n: '悬疑', v: '悬疑' },
      { n: '科幻', v: '科幻' },
      { n: '修仙', v: '修仙' },
      { n: '中文', v: '中文' },
      { n: '巨乳', v: '巨乳' },
      { n: '中出', v: '中出' },
      { n: '19R', v: '19R' },
      { n: '全彩', v: '全彩' },
      { n: '韩漫', v: '韩漫' },
      { n: '日漫', v: '日漫' },
    ],
  },
];
const MW_FILTERS = MW_CLASS_IDS.reduce((out, key) => {
  out[key] = MW_FILTER_GROUPS;
  return out;
}, {});
const MW_FILTER_DEFAULTS = MW_CLASS_IDS.reduce((out, key) => {
  out[key] = {
    gender: '-1',
    area: MW_AREA_BY_TID[key] || '',
    end: '',
    sort: '-1',
    tag: '',
    has_full: '-1',
    level: '-1',
  };
  return out;
}, {});

function mwDecodeHtml(text) {
  return String(text || '')
    .replace(/&nbsp;/ig, ' ')
    .replace(/&amp;/ig, '&')
    .replace(/&lt;/ig, '<')
    .replace(/&gt;/ig, '>')
    .replace(/&quot;/ig, '"')
    .replace(/&#39;/ig, "'")
    .replace(/&#x([0-9a-f]+);/ig, function (_, hex) {
      try {
        return String.fromCharCode(parseInt(hex, 16));
      } catch (e) {
        return _;
      }
    })
    .replace(/&#(\d+);/g, function (_, num) {
      try {
        return String.fromCharCode(parseInt(num, 10));
      } catch (e) {
        return _;
      }
    });
}

function mwClean(text) {
  return mwDecodeHtml(String(text || ''))
    .replace(/<script[\s\S]*?<\/script>/ig, ' ')
    .replace(/<style[\s\S]*?<\/style>/ig, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function mwTrimHost(host) {
  return String(host || '').trim().replace(/\/+$/g, '');
}

function mwPushUnique(list, value) {
  const text = mwTrimHost(value);
  if (text && !list.includes(text)) list.push(text);
}

function mwCurrentHost() {
  return mwTrimHost((typeof rule !== 'undefined' && (rule._mw_active_host || rule.host)) || MW_STATIC_HOSTS[0]);
}

function mwApplyHost(host, persist) {
  const value = mwTrimHost(host);
  if (!value || typeof rule === 'undefined') return '';
  rule._mw_active_host = value;
  rule.host = value;
  if (rule.headers) {
    rule.headers.Referer = value + '/';
  }
  if (persist !== false) {
    try {
      setItem('manwafl_active_host', value);
    } catch (e) {}
  }
  return value;
}

function mwAbs(url, host) {
  const value = String(url || '').trim();
  const base = mwTrimHost(host || mwCurrentHost());
  if (!value) return '';
  if (value.startsWith('//')) return 'https:' + value;
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith('/')) return base + value;
  return base + '/' + value.replace(/^\.\//, '');
}

function mwHttps(url) {
  return String(url || '').replace(/^http:\/\//i, 'https://');
}

function mwUrlHost(url) {
  const match = String(url || '').trim().match(/^(https?:\/\/[^/?#]+)/i);
  return match ? mwTrimHost(match[1]) : '';
}

function mwUrlPath(url) {
  const value = String(url || '').trim();
  if (!value) return '/';
  if (!/^https?:\/\//i.test(value)) {
    return value.startsWith('/') ? value : ('/' + value.replace(/^\.\//, ''));
  }
  const match = value.match(/^https?:\/\/[^/?#]+([^#]*)/i);
  return match && match[1] ? match[1] : '/';
}

function mwText(resp) {
  if (typeof resp === 'string') return resp;
  if (resp && typeof resp.content === 'string') return resp.content;
  if (resp && typeof resp.data === 'string') return resp.data;
  if (resp && typeof resp.body === 'string') return resp.body;
  return String(resp || '');
}

function mwJson(text) {
  try {
    return JSON.parse(String(text || '{}'));
  } catch (e) {
    return {};
  }
}

function mwParseExt(value) {
  if (!value) return {};
  if (typeof value === 'object') return value;
  try {
    return JSON.parse(String(value || '{}'));
  } catch (e) {
    return {};
  }
}

function mwNormalizeFilterValue(value, fallbackValue) {
  const text = String(value == null ? '' : value).trim();
  return text === '' ? String(fallbackValue == null ? '' : fallbackValue) : text;
}

function mwFilterState(ctx, filter, extend, tid) {
  const state = Object.assign(
    {},
    mwParseExt(ctx && ctx.MY_FL),
    mwParseExt(typeof MY_FL !== 'undefined' ? MY_FL : null),
    mwParseExt(filter),
    mwParseExt(extend)
  );
  const defaultArea = MW_AREA_BY_TID[String(tid || 'all')] || '';
  return {
    tag: mwNormalizeFilterValue(state.tag, ''),
    end: mwNormalizeFilterValue(state.end, ''),
    area: mwNormalizeFilterValue(state.area, defaultArea),
    gender: mwNormalizeFilterValue(state.gender, '-1'),
    has_full: mwNormalizeFilterValue(state.has_full, '-1'),
    sort: mwNormalizeFilterValue(state.sort, '-1'),
    level: mwNormalizeFilterValue(state.level, '-1'),
  };
}

function mwBuildQuery(params) {
  const query = [];
  Object.keys(params || {}).forEach((key) => {
    const value = params[key];
    query.push(encodeURIComponent(key) + '=' + encodeURIComponent(value == null ? '' : String(value)));
  });
  return query.join('&');
}

function mwBuildBooksApiPath(page, fl) {
  const state = fl || {};
  return '/getBooks?' + mwBuildQuery({
    page: Math.max(1, parseInt(page || 1, 10) || 1),
    tag: state.tag || '',
    end: state.end || '',
    gender: state.gender || '-1',
    has_full: state.has_full || '-1',
    area: state.area || '',
    sort: state.sort || '-1',
    level: state.level || '-1',
  });
}

function mwBuildSearchPath(keyword, page) {
  const pg = Math.max(1, parseInt(page || 1, 10) || 1);
  return '/search?' + mwBuildQuery({
    keyword: String(keyword || '').trim(),
    page: pg,
  });
}

function mwNormalizePic(url) {
  return mwHttps(mwDecodeHtml(String(url || '').replace(/\\\//g, '/')));
}

function mwBadPage(text) {
  const source = String(text || '');
  return !source
    || /网址跳转中|请稍候|Just a moment|502 Bad Gateway|403 Forbidden|404 Not Found/i.test(source)
    || /<title>\s*Loading\s*<\/title>/i.test(source);
}

function mwIsBooksJson(text) {
  if (mwBadPage(text)) return false;
  const payload = mwJson(text);
  return Number(payload.err) === 0 && Array.isArray(payload.books);
}

function mwIsSearchPage(html) {
  const source = String(html || '');
  return !mwBadPage(source) && /漫画搜索|搜寻结果|class="book-list"/i.test(source);
}

function mwIsDetailPage(html) {
  const source = String(html || '');
  return !mwBadPage(source) && /detail-main-info-title|chapteritem|detail-list-select/i.test(source);
}

function mwIsChapterPage(html) {
  const source = String(html || '');
  return !mwBadPage(source) && /img-content|data-r-src=|lazy_img|current_img_prefix/i.test(source);
}

async function mwFetchText(url, options) {
  const opts = options || {};
  const method = String(opts.method || 'GET').toUpperCase();
  const headers = Object.assign({
    'User-Agent': MW_UA,
    'Referer': opts.referer || mwCurrentHost() + '/',
    'Accept': opts.accept || 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
  }, opts.headers || {});

  try {
    const resp = await req(url, {
      method: method,
      headers: headers,
      data: opts.data,
      body: opts.body,
      postType: opts.postType,
    });
    return mwText(resp);
  } catch (e) {}

  try {
    if (method === 'POST') {
      const resp = await post(url, opts.data || opts.body || '', { headers: headers });
      return mwText(resp);
    }
  } catch (e) {}

  try {
    const resp = await request(url, {
      method: method,
      headers: headers,
      data: opts.data,
      body: opts.body,
      postType: opts.postType,
    });
    return mwText(resp);
  } catch (e) {}

  return '';
}

function mwIsBusinessHost(host) {
  const value = mwTrimHost(host).replace(/^https?:\/\//i, '').split('/')[0].toLowerCase();
  if (!value) return false;
  if (/mwfim|static|google|cloudflare|bootstrap|jquery|cdn|alicdn|bdstatic/i.test(value)) return false;
  if (/^(fuww|fuwt)\.cc$/i.test(value)) return false;
  return /manwa|manw[atfgsvpy]/i.test(value);
}

function mwCollectHostsFromText(text) {
  const hosts = [];
  const source = mwDecodeHtml(String(text || '').replace(/\\\//g, '/'));
  const arrayMatches = source.match(/var\s+lks\s*=\s*(\[[\s\S]*?\])\s*;?/ig) || [];
  arrayMatches.forEach((item) => {
    const raw = String(item || '').replace(/^var\s+lks\s*=\s*/i, '').replace(/;?\s*$/g, '');
    try {
      const list = (new Function('return ' + raw))();
      if (Array.isArray(list)) {
        list.forEach((url) => {
          const host = mwUrlHost(url);
          if (mwIsBusinessHost(host)) mwPushUnique(hosts, host);
        });
      }
    } catch (e) {}
  });

  let match;
  const pattern = /https?:\/\/[^'"<>\s)]+/ig;
  while ((match = pattern.exec(source)) !== null) {
    const host = mwUrlHost(match[0]);
    if (mwIsBusinessHost(host)) mwPushUnique(hosts, host);
  }
  return hosts;
}

async function mwDiscoverHosts() {
  const hosts = [];
  for (const url of MW_PUBLISH_URLS) {
    try {
      const html = await mwFetchText(url, {
        referer: url,
        headers: {
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        },
      });
      mwCollectHostsFromText(html).forEach((host) => mwPushUnique(hosts, host));
    } catch (e) {
      log('[manwafl publish fail] ' + url + ' => ' + e.message);
    }
  }
  return hosts;
}

async function mwHostCandidates(force) {
  if (!force && Array.isArray(rule._mw_host_candidates) && rule._mw_host_candidates.length) {
    return rule._mw_host_candidates;
  }

  const hosts = [];
  try {
    const saved = getItem('manwafl_active_host');
    if (saved) mwPushUnique(hosts, saved);
  } catch (e) {}

  try {
    const discovered = await mwDiscoverHosts();
    discovered.forEach((host) => mwPushUnique(hosts, host));
  } catch (e) {
    log('[manwafl discover fail] ' + e.message);
  }

  MW_STATIC_HOSTS.forEach((host) => mwPushUnique(hosts, host));
  rule._mw_host_candidates = hosts;
  log('[manwafl hosts] ' + hosts.join(','));
  return hosts;
}

async function mwFetchAuto(pathOrUrl, label, validator, options, force) {
  const path = mwUrlPath(pathOrUrl);
  const preferHost = mwUrlHost(pathOrUrl);
  const hosts = [];
  if (preferHost) mwPushUnique(hosts, preferHost);
  const candidates = await mwHostCandidates(force);
  candidates.forEach((host) => mwPushUnique(hosts, host));

  let last = { host: '', url: '', text: '' };
  for (const host of hosts) {
    try {
      mwApplyHost(host, false);
      const finalUrl = mwAbs(path, host);
      const text = await mwFetchText(finalUrl, Object.assign({
        referer: host + '/',
      }, options || {}));
      last = { host: host, url: finalUrl, text: text };
      const ok = typeof validator === 'function' ? validator(text, finalUrl) : !mwBadPage(text);
      if (ok) {
        mwApplyHost(host, true);
        return last;
      }
      log('[manwafl host fail] ' + host + ' ' + (label || '') + ' invalid');
    } catch (e) {
      log('[manwafl host fail] ' + host + ' ' + (label || '') + ' => ' + e.message);
    }
  }

  if (!force) {
    rule._mw_host_candidates = [];
    return await mwFetchAuto(pathOrUrl, label, validator, options, true);
  }
  return last;
}

function mwStatusText(value) {
  const num = Number(value);
  if (num === 1) return '完结';
  if (num === 2) return '连载中';
  return '';
}

function mwBookFromApi(item, ctx, referer) {
  const title = mwClean(item && item.book_name);
  const bookId = String((item && (item.param || item.id)) || '').trim();
  if (!title || !bookId) return null;
  const status = mwStatusText(item && item.end);
  const latest = mwClean(item && item.last_chapter);
  const tags = mwClean((item && item.tags) || '').replace(/\|/g, '/');
  return {
    title: title,
    pic_url: mwProxyImageUrl(item && item.cover_url, referer || mwCurrentHost() + '/', ctx),
    desc: [status, latest].filter(Boolean).join(' | '),
    content: mwClean(item && item.summary) || tags,
    url: mwAbs('/book/' + bookId, mwCurrentHost()),
  };
}

function mwSearchItems(ctx, html, referer) {
  const { pdfa, pdfh, pd } = ctx;
  return (pdfa(html, '.book-list li') || []).map((item) => {
    const title = mwClean(pdfh(item, '.book-list-info-title&&Text') || pdfh(item, '.book-list-cover a&&title') || pdfh(item, 'a&&title'));
    const url = mwAbs(
      pd(item, '.book-list-cover a&&href', mwCurrentHost())
      || pd(item, '.book-list-info a&&href', mwCurrentHost())
      || pd(item, 'a&&href', mwCurrentHost()),
      mwCurrentHost()
    );
    const pic = pd(item, '.book-list-cover-img&&data-original', mwCurrentHost())
      || pd(item, '.book-list-cover-img&&src', mwCurrentHost())
      || pd(item, 'img&&data-original', mwCurrentHost())
      || pd(item, 'img&&src', mwCurrentHost());
    const alias = mwClean(pdfh(item, '.book-list-info-nickname span&&Text'));
    const author = mwClean(pdfh(item, '.book-list-info-bottom-item&&Text')).replace(/^作者[:：]\s*/, '');
    const status = mwClean(pdfh(item, '.book-list-info-bottom-right-font&&Text'));
    const desc = [author, status, alias].filter(Boolean).join(' | ');
    const content = mwClean(pdfh(item, '.book-list-info-desc&&Text'));
    if (!title || !url) return null;
    return {
      title: title,
      pic_url: mwProxyImageUrl(pic, referer || mwCurrentHost() + '/', ctx),
      desc: desc,
      content: content,
      url: url,
    };
  }).filter(Boolean);
}

function mwInfoValue(html, label) {
  const escaped = String(label || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(
    '<p[^>]*class="detail-main-info-author"[^>]*>[\\s\\S]*?<span[^>]*class="detail-main-info-author-field"[^>]*>\\s*'
    + escaped + '\\s*[：:]?\\s*<\\/span>[\\s\\S]*?<span[^>]*class="detail-main-info-value"[^>]*>([\\s\\S]*?)<\\/span>',
    'i'
  );
  const match = String(html || '').match(pattern);
  return match ? mwClean(match[1]) : '';
}

function mwAttrValue(tag, names) {
  for (const name of names) {
    const pattern = new RegExp("\\s" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*=\\s*([\"'])([\\s\\S]*?)\\1", "i");
    const match = String(tag || '').match(pattern);
    if (match && match[2]) return match[2];
  }
  return '';
}

function mwExtractChapterImages(html) {
  const images = [];
  const seen = {};
  const source = mwDecodeHtml(String(html || ''));
  const imgTags = source.match(/<img\b[^>]*>/ig) || [];
  imgTags.forEach((tag) => {
    if (!/content-img|lazy_img|data-r-src/i.test(tag)) return;
    const raw = mwAttrValue(tag, ['data-r-src', 'data-original', 'data-src', 'src']);
    const url = mwNormalizePic(raw);
    if (url && !/imagecover|blank|loading/i.test(url) && !seen[url]) {
      seen[url] = 1;
      images.push(url);
    }
  });

  if (!images.length) {
    const matches = source.match(/data-r-src=["']([^"']+)["']/ig) || [];
    matches.forEach((item) => {
      const match = String(item || '').match(/data-r-src=["']([^"']+)["']/i);
      const url = mwNormalizePic(match && match[1] ? match[1] : '');
      if (url && !seen[url]) {
        seen[url] = 1;
        images.push(url);
      }
    });
  }
  return images;
}

function mwProxyImageUrl(url, referer, ctx) {
  const rawUrl = mwNormalizePic(url);
  if (!rawUrl) return '';

  let base = '';
  try {
    if (ctx && typeof ctx.getProxyUrl === 'function') {
      base = ctx.getProxyUrl();
    } else if (typeof getProxyUrl === 'function') {
      base = getProxyUrl();
    }
  } catch (e) {
    base = '';
  }

  if (!base && ctx && ctx.proxyUrl) base = ctx.proxyUrl;
  try {
    if (!base && typeof proxyUrl !== 'undefined') base = proxyUrl;
  } catch (e) {}

  if (!base) return rawUrl;
  const sep = base.indexOf('?') >= 0 ? '&' : '?';
  return base
    + sep
    + 'kind=mwimg'
    + '&url=' + encodeURIComponent(rawUrl)
    + '&referer=' + encodeURIComponent(referer || mwCurrentHost() + '/');
}

function mwBufferFrom(value) {
  if (typeof Buffer === 'undefined') {
    throw new Error('Buffer unavailable');
  }
  if (Buffer.isBuffer(value)) return value;
  if (value instanceof ArrayBuffer) return Buffer.from(new Uint8Array(value));
  if (value && value.buffer instanceof ArrayBuffer) {
    return Buffer.from(value.buffer, value.byteOffset || 0, value.byteLength || value.length || 0);
  }
  if (Array.isArray(value)) return Buffer.from(value);
  if (typeof value === 'string') return Buffer.from(value, 'binary');
  return Buffer.from(value || []);
}

function mwIsDecodedImage(buffer) {
  if (!buffer || buffer.length < 12) return false;
  if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) return true;
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return true;
  if (buffer[0] === 0x47 && buffer[1] === 0x49 && buffer[2] === 0x46) return true;
  return buffer.slice(0, 4).toString('ascii') === 'RIFF'
    && buffer.slice(8, 12).toString('ascii') === 'WEBP';
}

function mwImageMime(buffer, url) {
  if (buffer && buffer.length >= 12) {
    if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) return 'image/png';
    if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return 'image/jpeg';
    if (buffer[0] === 0x47 && buffer[1] === 0x49 && buffer[2] === 0x46) return 'image/gif';
    if (buffer.slice(0, 4).toString('ascii') === 'RIFF' && buffer.slice(8, 12).toString('ascii') === 'WEBP') {
      return 'image/webp';
    }
  }
  const path = String(url || '').split('?')[0].toLowerCase();
  if (path.endsWith('.png')) return 'image/png';
  if (path.endsWith('.jpg') || path.endsWith('.jpeg')) return 'image/jpeg';
  if (path.endsWith('.gif')) return 'image/gif';
  return 'image/webp';
}

function mwDecryptImageBuffer(rawBuffer) {
  const raw = mwBufferFrom(rawBuffer);
  if (mwIsDecodedImage(raw)) return raw;

  try {
    const crypto = require('crypto');
    const key = Buffer.from(MW_IMAGE_AES_KEY, 'utf8');
    const decipher = crypto.createDecipheriv('aes-128-cbc', key, key);
    decipher.setAutoPadding(true);
    const decoded = Buffer.concat([decipher.update(raw), decipher.final()]);
    if (decoded && decoded.length) return decoded;
  } catch (e) {
    log('[manwafl image decrypt crypto fail] ' + e.message);
  }

  if (typeof CryptoJS !== 'undefined' && CryptoJS.AES && CryptoJS.enc && CryptoJS.mode && CryptoJS.pad) {
    const words = [];
    for (let index = 0; index < raw.length; index++) {
      words[index >>> 2] |= (raw[index] & 0xff) << (24 - (index % 4) * 8);
    }
    const encrypted = CryptoJS.lib.WordArray.create(words, raw.length);
    const decrypted = CryptoJS.AES.decrypt(
      encrypted.toString(CryptoJS.enc.Base64),
      CryptoJS.enc.Utf8.parse(MW_IMAGE_AES_KEY),
      {
        iv: CryptoJS.enc.Utf8.parse(MW_IMAGE_AES_KEY),
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7,
      }
    );
    return Buffer.from(decrypted.toString(CryptoJS.enc.Base64), 'base64');
  }

  return raw;
}

var rule = {
  类型: '漫画',
  title: '漫蛙漫画[漫]',
  host: 'https://manwafl.cc',
  homeUrl: '/booklist',
  url: '/booklist?fyfilter&page=fypage',
  filter_url: 'tag={{fl.tag}}&end={{fl.end}}&gender={{fl.gender}}&has_full={{fl.has_full}}&area={{fl.area}}&sort={{fl.sort}}&level={{fl.level}}',
  searchUrl: '/search?keyword=**&page=fypage',
  searchable: 2,
  quickSearch: 0,
  filterable: 1,
  play_parse: true,
  timeout: 15000,
  headers: {
    'User-Agent': MW_UA,
    'Referer': 'https://manwafl.cc/',
  },
  class_name: '全部&国漫&韩国&日漫&台漫&其他',
  class_url: 'all&4&2&3&5&6',
  filter: MW_FILTERS,
  filter_def: MW_FILTER_DEFAULTS,

  推荐: async function () {
    const fl = mwFilterState(this, {}, {}, 'all');
    const page = await mwFetchAuto(mwBuildBooksApiPath(1, fl), '推荐接口', mwIsBooksJson, {
      headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'Accept': 'application/json,text/plain,*/*',
      },
    });
    const payload = mwJson(page.text);
    const list = (Array.isArray(payload.books) ? payload.books : [])
      .map((item) => mwBookFromApi(item, this, page.host ? page.host + '/' : mwCurrentHost() + '/'))
      .filter(Boolean)
      .slice(0, 60);
    return setResult(list);
  },

  一级: async function (tid, pg, filter, extend) {
    const typeId = String(tid || 'all').trim() || 'all';
    const fl = mwFilterState(this, filter, extend, typeId);
    const page = Math.max(1, parseInt(pg || 1, 10) || 1);
    const apiPath = mwBuildBooksApiPath(page, fl);
    const result = await mwFetchAuto(apiPath, '分类接口', mwIsBooksJson, {
      headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'Accept': 'application/json,text/plain,*/*',
      },
    });
    const payload = mwJson(result.text);
    const books = Array.isArray(payload.books) ? payload.books : [];
    return setResult(books.map((item) => mwBookFromApi(item, this, result.host ? result.host + '/' : mwCurrentHost() + '/')).filter(Boolean));
  },

  二级: async function (ids) {
    const detailPath = ids && ids[0] ? ids[0] : input;
    const page = await mwFetchAuto(detailPath, '详情页', mwIsDetailPage);
    const html = page.text;
    const title = mwClean(this.pdfh(html, '.detail-main-info-title&&Text') || this.pdfh(html, 'h1&&Text'));
    const pic = this.pd(html, '.detail-main-cover img&&data-original', mwCurrentHost())
      || this.pd(html, '.detail-main-cover img&&src', mwCurrentHost())
      || this.pd(html, '.lazy&&data-original', mwCurrentHost());
    const author = mwInfoValue(html, '作者');
    const status = mwInfoValue(html, '更新状态');
    const latest = mwInfoValue(html, '最新章节');
    const area = mwInfoValue(html, '地区');
    const category = mwInfoValue(html, '类别');
    const subscribe = mwInfoValue(html, '订阅数');
    const content = mwClean(this.pdfh(html, '.detail-desc&&Text')).replace(/^(详情|介绍|简介)\s*/g, '');
    const tags = (this.pdfa(html, '.detail-main-info-class .info-tag-span') || [])
      .map((item) => mwClean(this.pdfh(item, 'Text')))
      .filter(Boolean);
    const chapters = (this.pdfa(html, '#detail-list-select a.chapteritem') || []).map((item) => {
      const name = mwClean(this.pdfh(item, 'Text') || this.pdfh(item, 'a&&title'));
      const link = mwAbs(this.pd(item, 'a&&href', mwCurrentHost()) || this.pd(item, '&&href', mwCurrentHost()), mwCurrentHost());
      return name && link ? (name + '$' + link) : '';
    }).filter(Boolean);

    return {
      vod_id: mwAbs(detailPath, mwCurrentHost()),
      vod_name: title,
      vod_pic: mwProxyImageUrl(pic, page.url || mwAbs(detailPath, mwCurrentHost()), this),
      type_name: [area, category, tags.slice(0, 4).join('/')].filter(Boolean).join('/'),
      vod_remarks: [status, latest, subscribe].filter(Boolean).join(' | '),
      vod_year: '',
      vod_area: area,
      vod_actor: author,
      vod_director: '',
      vod_content: content || tags.join(' / '),
      vod_play_from: '漫画',
      vod_play_url: chapters.join('#'),
    };
  },

  搜索: async function (wd, quick, pg) {
    const keyword = String(wd || '').trim();
    if (!keyword) return setResult([]);
    const page = await mwFetchAuto(mwBuildSearchPath(keyword, pg), '搜索页', mwIsSearchPage, {
      headers: {
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      },
    });
    return setResult(mwSearchItems(this, page.text, page.url || mwCurrentHost() + '/'));
  },

  lazy: async function (flag, id) {
    const chapterPath = String(id || '').trim();
    const page = await mwFetchAuto(chapterPath, '章节页', mwIsChapterPage);
    const referer = page.url || mwAbs(chapterPath, mwCurrentHost());
    const images = mwExtractChapterImages(page.text)
      .map((url) => mwProxyImageUrl(url, referer, this))
      .filter(Boolean);
    return {
      parse: 0,
      url: 'pics://' + images.join('&&'),
      header: {
        'User-Agent': MW_UA,
        'Referer': referer,
      },
    };
  },

  proxy_rule: async function (params) {
    const query = params || {};
    const kind = String(query.kind || '').trim();
    const target = mwNormalizePic(query.url || this.input || '');
    if (kind && kind !== 'mwimg') {
      return [404, 'text/plain', 'unsupported proxy kind'];
    }
    if (!target) {
      return [400, 'text/plain', 'missing image url'];
    }

    try {
      const referer = String(query.referer || mwCurrentHost() + '/');
      const response = await axios({
        url: target,
        method: 'GET',
        responseType: 'arraybuffer',
        timeout: 15000,
        headers: {
          'User-Agent': MW_UA,
          'Referer': referer,
          'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
        },
      });
      const decoded = mwDecryptImageBuffer(response.data);
      return [
        200,
        mwImageMime(decoded, target),
        decoded.toString('base64'),
        {
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': 'public, max-age=2592000',
        },
        1,
      ];
    } catch (e) {
      log('[manwafl image proxy fail] ' + target + ' => ' + e.message);
      return [500, 'text/plain', 'manwafl image proxy error: ' + e.message];
    }
  },
};
