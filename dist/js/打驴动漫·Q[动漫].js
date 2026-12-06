/*
@header({
  title: '打驴动漫·Q',
  '类型': '影视',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds'
})
*/

var DALV_CLASS_IDS = ['23', '20', '24', '27', '28', '31'];
var DALV_CLASS_NAMES = ['热门新番', '动漫大全', '动漫电影', '剧集', '电影', '综艺'];
var DALV_TYPE_VALUES = ['搞笑', '运动', '励志', '热血', '战斗', '竞技', '校园', '青春', '爱情', '冒险', '后宫', '百合', '治愈', '萝莉', '魔法', '悬疑', '推理', '奇幻', '科幻', '游戏', '神魔', '恐怖', '血腥', '机战', '战争', '犯罪', '历史', '社会', '职场', '剧情', '伪娘', '耽美', '童年', '教育', '亲子', '真人', '歌舞', '其他', '美少女', '轻小说', '吸血鬼', '乙女向', '泡面番', '欢乐向'];

function dalvValueList(items, allName) {
  var values = [{ n: allName || '全部', v: '' }];
  (items || []).forEach(function (item) {
    values.push({ n: String(item), v: String(item) });
  });
  return values;
}

function dalvYearList() {
  var values = [{ n: '全部', v: '' }];
  for (var year = 2026; year >= 2000; year--) {
    values.push({ n: String(year), v: String(year) });
  }
  values.push({ n: '更早', v: '1999' });
  return values;
}

function dalvBaseFilters() {
  return [
    { key: 'class', name: '类型', value: dalvValueList(DALV_TYPE_VALUES) },
    { key: 'area', name: '地区', value: dalvValueList(['日本', '中国']) },
    { key: 'year', name: '年份', value: dalvYearList() },
    { key: 'lang', name: '语言', value: dalvValueList(['日语', '中文']) },
    { key: 'letter', name: '字母', value: dalvValueList('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').concat(['0-9'])) }
  ];
}

function dalvBuildFilters() {
  var filters = {};
  DALV_CLASS_IDS.forEach(function (id) {
    filters[id] = dalvBaseFilters();
  });
  return filters;
}

function dalvBuildFilterDef() {
  var defs = {};
  DALV_CLASS_IDS.forEach(function (id) {
    defs[id] = { class: '', area: '', year: '', lang: '', letter: '' };
  });
  return defs;
}

var rule = {
  类型: '影视',
  title: '打驴动漫·Q',
  version: '1.0.2',
  host: 'https://www.dalvdm.cc',
  homeUrl: '/',
  url: '/index.php/vod/show/id/fyclass/page/fypage.html',
  searchUrl: '/index.php/ajax/suggest?mid=1&wd=**&limit=50&page=fypage',
  searchable: 2,
  quickSearch: 0,
  filterable: 1,
  timeout: 10000,
  headers: {
    'User-Agent': 'Mozilla/5.0 (Linux; Android 12; 2201122C Build/SKQ1.211006.001; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/95.0.4638.74 Mobile Safari/537.36',
    'Accept': '*/*',
    'Referer': 'https://www.dalvdm.cc/'
  },
  class_name: '热门新番&动漫大全&动漫电影&剧集&电影&综艺',
  class_url: '23&20&24&27&28&31',
  play_parse: true,
  play_json: [],
  limit: 40,
  double: true,
  filter_url: '/index.php/vod/show/id/fyclass/page/fypage.html?class={{fl.class}}&area={{fl.area}}&year={{fl.year}}&lang={{fl.lang}}&letter={{fl.letter}}',
  filter: dalvBuildFilters(),
  filter_def: dalvBuildFilterDef(),
  搜索验证标识: '系统提示|系统安全验证|输入验证码|安全验证|人机验证|验证码|verify|captcha|Cloudflare|Attention Required|Just a moment',

  _publishUrl: 'https://www.dlidli.app/',
  _fallbackHosts: ['https://www.dalvdm.cc', 'https://dalvdm.cc'],
  _activeHost: '',
  _hostCandidates: [],
  _parserUrl: 'https://dm.dalvdm.cc/?url=',
  _classIds: DALV_CLASS_IDS,
  _classNames: DALV_CLASS_NAMES,
  _typeValues: DALV_TYPE_VALUES,

  _trimHost: function (host) {
    return String(host || '').trim().replace(/\/+$/g, '');
  },

  _urlHost: function (url) {
    const match = String(url || '').trim().match(/^(https?:\/\/[^/?#]+)/i);
    return match ? rule._trimHost(match[1]) : '';
  },

  _urlPath: function (url) {
    const value = String(url || '').trim();
    if (!value) return '/';
    if (!/^https?:\/\//i.test(value)) {
      return value.startsWith('/') ? value : '/' + value.replace(/^\.\//, '');
    }
    const match = value.match(/^https?:\/\/[^/?#]+([^#]*)/i);
    return match && match[1] ? match[1] : '/';
  },

  _abs: function (url, host) {
    let value = String(url || '').trim().replace(/&amp;/g, '&');
    const base = rule._trimHost(host || rule._activeHost || rule.host);
    if (!value) return '';
    if (value.startsWith('//')) return 'https:' + value;
    if (/^mac:\/\//i.test(value)) return value.replace(/^mac:\/\//i, 'https://');
    if (/^https?:\/\//i.test(value)) return value;
    return base + (value.startsWith('/') ? value : '/' + value.replace(/^\.\//, ''));
  },

  _htmlDecode: function (text) {
    return String(text || '')
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#39;|&#x27;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>');
  },

  _clean: function (text) {
    return rule._htmlDecode(String(text || '').replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();
  },

  _safeName: function (text) {
    return rule._clean(text).replace(/[#$/]/g, ' ').trim() || '播放';
  },

  _headers: function (referer, extra) {
    const headers = {};
    Object.keys(rule.headers || {}).forEach(function (key) {
      headers[key] = rule.headers[key];
    });
    headers.Referer = referer || headers.Referer || (rule.host + '/');
    if (extra) {
      Object.keys(extra).forEach(function (key) {
        headers[key] = extra[key];
      });
    }
    return headers;
  },

  _form: function (data) {
    return Object.keys(data || {}).map(function (key) {
      const value = data[key] === undefined || data[key] === null ? '' : String(data[key]);
      return encodeURIComponent(key) + '=' + encodeURIComponent(value);
    }).join('&');
  },

  _extendFromInput: function (input) {
    const ext = {};
    const query = String(input || '').split('?')[1] || '';
    query.split('&').forEach(function (part) {
      const index = part.indexOf('=');
      if (index < 0) return;
      const key = part.slice(0, index);
      const value = part.slice(index + 1);
      if (!/^(class|area|year|lang|letter)$/.test(key)) return;
      try {
        ext[key] = decodeURIComponent(value || '');
      } catch (e) {
        ext[key] = value || '';
      }
    });
    return ext;
  },

  _captchaRule: function () {
    return new RegExp(rule.搜索验证标识, 'i');
  },

  _isCaptchaText: function (text) {
    return typeof text === 'string' && rule._captchaRule().test(text);
  },

  _isCloudflareBlock: function (text) {
    return /Attention Required|Cloudflare|cf-error|Just a moment/i.test(String(text || ''));
  },

  _requestText: async function (url, options) {
    options = options || {};
    const opts = {
      headers: rule._headers(options.referer || url, options.headers),
      timeout: options.timeout || rule.timeout
    };
    if (options.method) opts.method = options.method;
    if (Object.prototype.hasOwnProperty.call(options, 'body')) opts.body = options.body;
    return await request(url, opts);
  },

  _fetchTextWithCaptcha: async function (url, label, referer) {
    let text = await rule._requestText(url, { referer: referer || url });
    if (!rule._isCaptchaText(text)) return text;
    if (rule._isCloudflareBlock(text)) {
      log('[打驴动漫] ' + (label || '页面') + ' 命中 Cloudflare 拦截，尝试切换候选域');
      return text;
    }
    log('[打驴动漫] ' + (label || '页面') + ' 命中验证码，尝试内置 OCR');
    try {
      if (typeof verifyCode === 'function') {
        const cookie = await verifyCode(url);
        if (cookie) {
          setItem(RULE_CK, cookie);
          text = await rule._requestText(url, { referer: referer || url });
        }
      }
    } catch (e) {
      log('[打驴动漫] verifyCode 失败: ' + e.message);
    }
    return text;
  },

  _jsonParse: function (text, label) {
    try {
      return JSON.parse(text);
    } catch (e) {
      log('[打驴动漫] ' + (label || 'JSON') + ' 解析失败: ' + e.message + ' body=' + String(text || '').slice(0, 120));
      throw e;
    }
  },

  _pushUnique: function (list, value) {
    value = rule._trimHost(value);
    if (value && list.indexOf(value) < 0) list.push(value);
  },

  _isCandidateHost: function (host, sourceUrl) {
    const lowerHost = String(host || '').toLowerCase();
    const lowerUrl = String(sourceUrl || '').toLowerCase();
    if (!/^https?:\/\//i.test(host)) return false;
    if (/dlidli\.app|lf127\.net|myqcloud\.com|qpic\.cn|qpic\.com|sobot\.com|v2ex\.com|baidu\.com/i.test(lowerHost)) return false;
    if (/\.(apk|exe|zip|js|css|png|jpg|jpeg|gif|webp|svg|ico|mp4|m3u8)([?#]|$)/i.test(lowerUrl)) return false;
    return true;
  },

  _discoverHosts: async function () {
    const hosts = [];
    try {
      const html = await rule._requestText(rule._publishUrl, {
        referer: rule._publishUrl,
        headers: { Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8' }
      });
      const source = rule._htmlDecode(String(html || '').replace(/\\\//g, '/'));
      const pattern = /https?:\/\/[^'"<>\s)]+/ig;
      let match;
      while ((match = pattern.exec(source)) !== null) {
        const url = String(match[0] || '').replace(/[),.;]+$/g, '');
        const host = rule._urlHost(url);
        if (rule._isCandidateHost(host, url)) rule._pushUnique(hosts, host);
      }
    } catch (e) {
      log('[打驴动漫] 发布页候选域获取失败: ' + e.message);
    }
    rule._fallbackHosts.forEach(function (host) {
      rule._pushUnique(hosts, host);
    });
    return hosts;
  },

  _hostCandidatesOf: async function (force) {
    if (!force && Array.isArray(rule._hostCandidates) && rule._hostCandidates.length > 0) {
      return rule._hostCandidates;
    }
    const hosts = [];
    try {
      const saved = getItem('dalv_active_host');
      if (saved) rule._pushUnique(hosts, saved);
    } catch (e) {}
    (await rule._discoverHosts()).forEach(function (host) {
      rule._pushUnique(hosts, host);
    });
    rule._hostCandidates = hosts;
    log('[打驴动漫] 候选域: ' + hosts.join(', '));
    return hosts;
  },

  _validateHost: async function (host) {
    try {
      const url = rule._trimHost(host) + '/index.php/ajax/suggest?mid=1&wd=' + encodeURIComponent('海贼') + '&limit=1';
      const text = await rule._requestText(url, {
        referer: rule._trimHost(host) + '/',
        headers: {
          Accept: 'application/json, text/javascript, */*; q=0.01',
          'X-Requested-With': 'XMLHttpRequest'
        }
      });
      if (rule._isCloudflareBlock(text) || /^\s*</.test(String(text || ''))) return false;
      const json = JSON.parse(text);
      return json && Array.isArray(json.list);
    } catch (e) {
      return false;
    }
  },

  _ensureHost: async function (force) {
    if (!force && rule._activeHost) return rule._activeHost;
    const candidates = await rule._hostCandidatesOf(force);
    for (let i = 0; i < candidates.length; i++) {
      const host = rule._trimHost(candidates[i]);
      if (await rule._validateHost(host)) {
        rule._activeHost = host;
        rule.host = host;
        rule.headers.Referer = host + '/';
        try {
          setItem('dalv_active_host', host);
        } catch (e) {}
        return host;
      }
    }
    rule._activeHost = rule._trimHost(rule._fallbackHosts[0]);
    rule.host = rule._activeHost;
    rule.headers.Referer = rule._activeHost + '/';
    return rule._activeHost;
  },

  _fetchHostPath: async function (path, label) {
    let host = await rule._ensureHost(false);
    let url = rule._abs(path, host);
    let text = await rule._fetchTextWithCaptcha(url, label, host + '/');
    if (rule._isCloudflareBlock(text) || /<title>\s*精选推荐\s*<\/title>/i.test(text)) {
      rule._activeHost = '';
      host = await rule._ensureHost(true);
      url = rule._abs(path, host);
      text = await rule._fetchTextWithCaptcha(url, label, host + '/');
    }
    return { host: host, url: url, text: text };
  },

  _vodKey: function () {
    const time = String(Math.ceil(Date.now() / 1000));
    return CryptoJS.MD5('DS' + time + 'DCC147D11943AF75').toString();
  },

  _postVod: async function (type, pg, extend) {
    extend = extend || {};
    let host = await rule._ensureHost(false);
    const refererPath = '/index.php/vod/show/id/' + encodeURIComponent(type || '23') + '/page/' + encodeURIComponent(pg || 1) + '.html';
    const body = rule._form({
      type: type || '23',
      page: pg || 1,
      time: '',
      key: rule._vodKey(),
      class: extend.class || extend.type || '',
      area: extend.area || '',
      year: extend.year || '',
      lang: extend.lang || '',
      letter: extend.letter || ''
    });
    let text = await rule._requestText(host + '/index.php/ds_api/vod', {
      method: 'POST',
      referer: host + refererPath,
      headers: {
        Accept: 'application/json, text/javascript, */*; q=0.01',
        'X-Requested-With': 'XMLHttpRequest',
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
      },
      body: body
    });
    if (rule._isCloudflareBlock(text) || /^\s*</.test(String(text || ''))) {
      rule._activeHost = '';
      host = await rule._ensureHost(true);
      text = await rule._requestText(host + '/index.php/ds_api/vod', {
        method: 'POST',
        referer: host + refererPath,
        headers: {
          Accept: 'application/json, text/javascript, */*; q=0.01',
          'X-Requested-With': 'XMLHttpRequest',
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
        },
        body: body
      });
    }
    return rule._jsonParse(text, '分类接口');
  },

  _pic: function (url, host) {
    return rule._abs(String(url || '').replace(/\\\//g, '/'), host || rule._activeHost || rule.host);
  },

  _idFrom: function (value) {
    const text = String(value || '');
    const match = text.match(/\/id\/(\d+)/) || text.match(/^(\d+)$/) || text.match(/(\d+)/);
    return match ? match[1] : text;
  },

  _mapVodItems: function (items, host) {
    return (Array.isArray(items) ? items : []).map(function (item) {
      const id = item.vod_id || item.id || rule._idFrom(item.url);
      return {
        title: String(item.vod_name || item.name || ''),
        pic_url: rule._pic(item.vod_pic || item.pic || '', host),
        desc: String(item.vod_remarks || item.en || item.vod_douban_score || ''),
        content: rule._clean(item.vod_blurb || item.vod_content || ''),
        url: String(id || '')
      };
    }).filter(function (it) {
      return it.title && it.url;
    });
  },

  _valueList: function (items, allName) {
    return dalvValueList(items, allName);
  },

  _yearList: function () {
    return dalvYearList();
  },

  _buildFilters: function () {
    return dalvBuildFilters();
  },

  _pickInfo: function (text, label, endPattern) {
    const source = rule._clean(text);
    const pattern = new RegExp(label + '\\s*[:：]\\s*([\\s\\S]*?)(?:' + endPattern + '|$)');
    const match = source.match(pattern);
    return match ? rule._clean(match[1]).replace(/[,，]+$/g, '') : '';
  },

  _decodePlayerUrl: function (url, encrypt) {
    let value = String(url || '');
    if (String(encrypt) === '2') {
      try {
        if (typeof Buffer !== 'undefined') {
          value = Buffer.from(value, 'base64').toString('utf8');
        } else {
          value = atob(value);
        }
      } catch (e) {}
    }
    try {
      value = decodeURIComponent(value);
    } catch (e) {
      try {
        value = unescape(value);
      } catch (err) {}
    }
    return value;
  },

  _extractPlayer: function (html) {
    const match = String(html || '').match(/player_\w+\s*=\s*({[\s\S]*?})\s*<\/script>/i);
    if (!match) return null;
    try {
      return JSON.parse(match[1]);
    } catch (e) {
      log('[打驴动漫] player JSON 解析失败: ' + e.message);
      return null;
    }
  },

  _configValue: function (text, key) {
    const pattern = new RegExp('["\\\']' + key + '["\\\']\\s*:\\s*["\\\']([^"\\\']*)', 'i');
    const match = String(text || '').match(pattern);
    return match ? rule._htmlDecode(match[1]).replace(/\\\//g, '/') : '';
  },

  _parserByFlag: async function (flag, host) {
    try {
      const text = await rule._requestText(rule._abs('/static/js/playerconfig.js', host), {
        referer: host + '/',
        headers: { Accept: '*/*' }
      });
      const key = '"' + String(flag || '') + '"';
      const idx = text.indexOf(key);
      if (idx >= 0) {
        const part = text.slice(idx, idx + 600);
        const parsed = rule._configValue(part, 'parse');
        if (parsed) return parsed;
      }
      const globalParse = String(text || '').match(/"parse"\s*:\s*"([^"]*)"/);
      if (globalParse && globalParse[1]) return rule._htmlDecode(globalParse[1]).replace(/\\\//g, '/');
    } catch (e) {
      log('[打驴动漫] playerconfig 获取失败: ' + e.message);
    }
    return rule._parserUrl;
  },

  _decryptParserResult: function (encrypted) {
    const decrypted = CryptoJS.AES.decrypt(String(encrypted || ''), CryptoJS.enc.Utf8.parse('p9sBvL2gJkR5tWcX'), {
      iv: CryptoJS.enc.Utf8.parse('hZ3kM7fD8qR1wEaV'),
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    });
    return decrypted.toString(CryptoJS.enc.Utf8);
  },

  class_parse: async function () {
    const classes = rule._classIds.map(function (id, index) {
      return { type_name: rule._classNames[index], type_id: id };
    });
    rule.filter = rule._buildFilters();
    return {
      class: classes,
      filters: rule.filter
    };
  },

  推荐: async function () {
    const data = await rule._postVod('23', 1, {});
    return setResult(rule._mapVodItems(data.list, rule._activeHost));
  },

  一级: async function (tid, pg, filter, extend) {
    tid = tid || '23';
    pg = Number(pg || 1);
    const defaults = (rule.filter_def && (rule.filter_def[tid] || rule.filter_def['*'])) || {};
    const selected = {};
    [defaults, rule._extendFromInput(this && this.input), filter, extend].forEach(function (part) {
      if (part && typeof part === 'object' && !Array.isArray(part)) {
        Object.keys(part).forEach(function (key) {
          selected[key] = part[key];
        });
      }
    });
    extend = selected;
    const data = await rule._postVod(tid, pg, extend);
    return setResult(rule._mapVodItems(data.list, rule._activeHost));
  },

  二级: async function (ids) {
    const id = rule._idFrom(Array.isArray(ids) ? ids[0] : ids);
    const page = await rule._fetchHostPath('/index.php/vod/detail/id/' + encodeURIComponent(id) + '.html', '详情页');
    const html = page.text;
    const pdfaFn = this.pdfa || pdfa;
    const pdfhFn = this.pdfh || pdfh;
    const infoText = pdfhFn(html, '.slide-info&&Text');
    const tabs = [];
    const playLists = [];
    const tabNodes = pdfaFn(html, '.anthology-tab a');
    const listNodes = pdfaFn(html, '.anthology-list-box');
    listNodes.forEach(function (box, index) {
      const tabNode = tabNodes[index];
      const tabText = rule._clean(tabNode ? pdfhFn(tabNode, 'a&&Text') : '');
      const tabName = tabText.replace(/\d+\s*$/g, '').trim() || ('线路' + (index + 1));
      const episodes = [];
      pdfaFn(box, 'a').forEach(function (episode) {
        const name = rule._safeName(pdfhFn(episode, 'a&&Text'));
        const href = pdfhFn(episode, 'a&&href');
        const url = rule._abs(href, page.host);
        if (name && url) episodes.push(name + '$' + url);
      });
      if (episodes.length > 0) {
        tabs.push(tabName);
        playLists.push(episodes.join('#'));
      }
    });
    if (tabs.length > 1) {
      for (let i = tabs.length - 1; i >= 0; i--) {
        if (/默认线路/.test(tabs[i])) {
          tabs.splice(i, 1);
          playLists.splice(i, 1);
        }
      }
    }
    return {
      vod_id: String(id),
      vod_name: rule._clean(pdfhFn(html, '.slide-info-title&&Text') || pdfhFn(html, 'h1&&Text') || pdfhFn(html, 'title&&Text')),
      vod_pic: rule._pic(pdfhFn(html, '.detail-pic .lazy&&data-src') || pdfhFn(html, '.lazy&&data-src') || pdfhFn(html, '.detail-pic img&&src'), page.host),
      type_name: rule._pickInfo(infoText, '类型', '$'),
      vod_remarks: rule._clean(pdfhFn(html, '.slide-info-remarks&&Text')).split(/\s+/)[0] || '',
      vod_year: (infoText.match(/\b(19|20)\d{2}\b/) || [''])[0],
      vod_area: ((infoText.match(/\b(?:19|20)\d{2}\s*([^\s,，]+)/) || [])[1] || '').replace(/导演.*/, ''),
      vod_actor: rule._pickInfo(infoText, '演员', '类型\\s*[:：]'),
      vod_director: rule._pickInfo(infoText, '导演', '演员\\s*[:：]'),
      vod_content: rule._clean(pdfhFn(html, '.switch-box&&Text')),
      vod_play_from: tabs.join('$$$') || '打驴动漫',
      vod_play_url: playLists.join('$$$')
    };
  },

  搜索: async function (wd, quick, pg) {
    const host = await rule._ensureHost(false);
    const url = host + '/index.php/ajax/suggest?mid=1&wd=' + encodeURIComponent(String(wd || '')) + '&limit=50&page=' + encodeURIComponent(pg || 1);
    let text = await rule._requestText(url, {
      referer: host + '/',
      headers: {
        Accept: 'application/json, text/javascript, */*; q=0.01',
        'X-Requested-With': 'XMLHttpRequest'
      }
    });
    if (rule._isCloudflareBlock(text) || /^\s*</.test(String(text || ''))) {
      rule._activeHost = '';
      const nextHost = await rule._ensureHost(true);
      text = await rule._requestText(nextHost + '/index.php/ajax/suggest?mid=1&wd=' + encodeURIComponent(String(wd || '')) + '&limit=50&page=' + encodeURIComponent(pg || 1), {
        referer: nextHost + '/',
        headers: {
          Accept: 'application/json, text/javascript, */*; q=0.01',
          'X-Requested-With': 'XMLHttpRequest'
        }
      });
    }
    const data = rule._jsonParse(text, '搜索接口');
    const list = (Array.isArray(data.list) ? data.list : []).map(function (item) {
      return {
        title: String(item.name || ''),
        pic_url: rule._pic(item.pic || '', rule._activeHost),
        desc: String(item.en || ''),
        content: '',
        url: String(item.id || '')
      };
    }).filter(function (it) {
      return it.title && it.url;
    });
    return setResult(list);
  },

  lazy: async function (flag, id) {
    const host = await rule._ensureHost(false);
    const playUrl = rule._abs(id, host);
    if (/^https?:\/\/.*\.(m3u8|mp4|flv)(\?|$)/i.test(playUrl)) {
      return { parse: 0, url: playUrl, header: rule._headers(host + '/') };
    }
    const page = await rule._fetchHostPath(rule._urlPath(playUrl), '播放页');
    const player = rule._extractPlayer(page.text);
    if (!player || !player.url) {
      return { parse: 1, url: playUrl };
    }
    const decoded = rule._decodePlayerUrl(player.url, player.encrypt);
    if (/^https?:\/\//i.test(decoded)) {
      return { parse: 0, url: decoded, header: rule._headers(playUrl) };
    }
    const parser = await rule._parserByFlag(player.from, page.host);
    const parserPageUrl = parser + decoded;
    const parserHtml = await rule._requestText(parserPageUrl, {
      referer: playUrl,
      headers: { Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8' }
    });
    const apiUrl = parser.replace(/\?url=$/, 'api.php');
    const configUrl = rule._configValue(parserHtml, 'url') || decoded;
    const configTime = rule._configValue(parserHtml, 'time');
    const configKey = rule._configValue(parserHtml, 'key');
    if (!configUrl || !configTime || !configKey) {
      return { parse: 1, url: parserPageUrl };
    }
    const apiText = await rule._requestText(apiUrl, {
      method: 'POST',
      referer: parserPageUrl,
      headers: {
        Accept: 'application/json, text/javascript, */*; q=0.01',
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
      },
      body: rule._form({
        url: configUrl,
        time: configTime,
        key: configKey
      })
    });
    const data = rule._jsonParse(apiText, '解析接口');
    const realUrl = rule._decryptParserResult(data.url);
    if (!realUrl) {
      return { parse: 1, url: parserPageUrl };
    }
    return {
      parse: 0,
      url: realUrl,
      header: rule._headers(parserPageUrl)
    };
  }
};
