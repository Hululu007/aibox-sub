/*
@header({
  title: '漫画大全',
  '类型': '漫画',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds'
})
*/

/**
 * 海阔“漫画大全”转换版。
 *
 * 列表与搜索：阅漫网 GB18030 JSONP/JavaScript 数据接口
 * 详情与目录：阅漫网桌面 HTML
 * 章节正文：阅读页内 qTcms_S_m_murl_e Base64 图片列表
 */

var rule = {
  类型: '漫画',
  title: '漫画大全',
  version: '1.0.0',
  host: 'http://www.yuemanwang.cc',
  homeUrl: '/',
  url: '/template/skin4_20110501/images/m/html/?callback=success&a=2&q=fyclass-fypage',
  searchUrl: '/template/skin4_20110501/images/m/html/?a=3&key=**',
  searchable: 2,
  quickSearch: 0,
  filterable: 1,
  play_parse: true,
  play_json: [],
  timeout: 20000,

  headers: {
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ' +
      'AppleWebKit/537.36 (KHTML, like Gecko) ' +
      'Chrome/126.0.0.0 Safari/537.36',
    Referer: 'http://www.yuemanwang.cc/',
    Accept: 'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8'
  },

  imageHeaders: {
    'User-Agent':
      'Mozilla/5.0 (Linux; Android 13; Mobile) ' +
      'AppleWebKit/537.36 (KHTML, like Gecko) ' +
      'Chrome/126.0.0.0 Mobile Safari/537.36',
    Referer: 'http://www.yuemanwang.cc/'
  },

  class_name: '全部漫画',
  class_url: 'all',

  filter: {
    all: [
      {
        key: 'theme',
        name: '题材',
        value: [
          { n: '全部', v: '100' },
          { n: '热血', v: '1' },
          { n: '格斗', v: '2' },
          { n: '科幻', v: '3' },
          { n: '竞技', v: '4' },
          { n: '搞笑', v: '5' },
          { n: '推理', v: '6' },
          { n: '恐怖', v: '7' },
          { n: '少女', v: '9' },
          { n: '恋爱', v: '10' },
          { n: '生活', v: '11' },
          { n: '战争', v: '12' },
          { n: '故事', v: '13' },
          { n: '其他', v: '14' }
        ]
      },
      {
        key: 'audience',
        name: '受众',
        value: [
          { n: '全部', v: '100' },
          { n: '少年', v: '0' },
          { n: '少女', v: '1' },
          { n: '白领', v: '2' },
          { n: '同人', v: '3' }
        ]
      },
      {
        key: 'status',
        name: '状态',
        value: [
          { n: '全部', v: '100' },
          { n: '连载', v: '1' },
          { n: '完结', v: '0' }
        ]
      },
      {
        key: 'region',
        name: '地区',
        value: [
          { n: '全部', v: '100' },
          { n: '日韩', v: '0' },
          { n: '港台', v: '1' },
          { n: '欧美', v: '2' },
          { n: '内地', v: '3' },
          { n: '其他', v: '4' }
        ]
      },
      {
        key: 'sort',
        name: '排序',
        value: [
          { n: '更新', v: '0' },
          { n: '人气', v: '3' }
        ]
      }
    ]
  },

  filter_def: {
    all: {
      theme: '100',
      audience: '100',
      status: '100',
      region: '100',
      sort: '0'
    }
  },

  _active_host: '',
  _redirect_host: '',
  _redirect_checked: false,
  _hostStorageKey: 'aibox_yueman_comic_active_host',

  _log: function(message) {
    try {
      if (typeof log === 'function') log('[漫画大全] ' + message);
    } catch (e) {}
  },

  _pushUnique: function(list, value) {
    let text = String(value || '').trim().replace(/\/+$/g, '');
    if (text && !list.includes(text)) list.push(text);
  },

  _normalizeBusinessHost: function(value) {
    let match = String(value || '').trim().match(/^https?:\/\/([^/?#]+)/i);
    if (!match) return '';
    let hostname = String(match[1] || '').toLowerCase().split(':')[0];
    if (!hostname.includes('yueman') || !hostname.endsWith('.cc')) return '';
    if (hostname.startsWith('m.')) hostname = 'www.' + hostname.slice(2);
    if (!hostname.startsWith('www.')) return '';
    return 'http://' + hostname;
  },

  _loadSavedHost: function() {
    try {
      if (typeof getItem === 'function') {
        return this._normalizeBusinessHost(getItem(this._hostStorageKey));
      }
    } catch (e) {}
    return '';
  },

  _applyHost: function(value) {
    let host = this._normalizeBusinessHost(value);
    if (!host) return '';
    this._active_host = host;
    this.host = host;
    this.headers.Referer = host + '/';
    this.imageHeaders.Referer = host + '/';
    try {
      if (typeof setItem === 'function') setItem(this._hostStorageKey, host);
    } catch (e) {}
    return host;
  },

  _discoverRedirectHost: async function(force) {
    if (this._redirect_checked && !force) return this._redirect_host;
    this._redirect_checked = true;
    this._redirect_host = '';
    try {
      if (typeof axios !== 'function') return '';
      let response = await axios({
        method: 'GET',
        url: 'http://m.yueman8.cc/',
        headers: {
          'User-Agent': this.headers['User-Agent'],
          Accept: 'text/html,*/*;q=0.8'
        },
        timeout: 8000,
        maxRedirects: 0,
        validateStatus: function(status) {
          return status >= 200 && status < 400;
        }
      });
      let location = response && response.headers
        ? response.headers.location || response.headers.Location
        : '';
      this._redirect_host = this._normalizeBusinessHost(location);
    } catch (e) {
      this._log('旧入口探测失败: ' + String(e && e.message ? e.message : e));
    }
    return this._redirect_host;
  },

  _hostCandidates: async function(force) {
    let hosts = [];
    if (!force && this._active_host) {
      this._pushUnique(hosts, this._active_host);
      this._pushUnique(hosts, 'http://www.yuemanwang.cc');
      return hosts;
    }
    if (!force) this._pushUnique(hosts, this._loadSavedHost());
    this._pushUnique(hosts, 'http://www.yuemanwang.cc');
    this._pushUnique(hosts, await this._discoverRedirectHost(force));
    return hosts;
  },

  _requestText: async function(host, path) {
    return await request(host + path, {
      headers: {
        'User-Agent': this.headers['User-Agent'],
        Referer: host + '/',
        Accept: this.headers.Accept
      },
      encoding: 'gb18030',
      timeout: this.timeout
    });
  },

  _fetchStage: async function(path, validator, label) {
    let tried = [];
    let lastError = null;
    for (let pass = 0; pass < 2; pass++) {
      let hosts = await this._hostCandidates(pass === 1);
      for (let host of hosts) {
        if (!host || tried.includes(host)) continue;
        tried.push(host);
        try {
          let text = await this._requestText(host, path);
          if (!validator || validator.call(this, text)) {
            this._applyHost(host);
            return String(text || '');
          }
          lastError = new Error('响应结构不匹配');
        } catch (e) {
          lastError = e;
        }
        this._log((label || '请求') + '切换域名: ' + host);
      }
      this._active_host = '';
    }
    throw lastError || new Error((label || '请求') + '没有可用业务域');
  },

  _parseJsonp: function(value) {
    let text = String(value || '').trim();
    let first = text.indexOf('(');
    let last = text.lastIndexOf(')');
    if (first < 0 || last <= first) return null;
    try {
      return JSON.parse(text.slice(first + 1, last));
    } catch (e) {
      return null;
    }
  },

  _parseSearchPayload: function(value) {
    let text = String(value || '');
    let first = text.indexOf('{');
    let last = text.lastIndexOf('}');
    if (first < 0 || last <= first) return null;
    try {
      return JSON.parse(text.slice(first, last + 1));
    } catch (e) {
      return null;
    }
  },

  _legacyEscape: function(value) {
    let text = String(value || '');
    let out = '';
    for (let i = 0; i < text.length; i++) {
      let code = text.charCodeAt(i);
      let char = text.charAt(i);
      if (/[A-Za-z0-9@*_+\-./]/.test(char)) {
        out += char;
      } else if (code < 256) {
        out += '%' + code.toString(16).toUpperCase().padStart(2, '0');
      } else {
        out += '%u' + code.toString(16).toUpperCase().padStart(4, '0');
      }
    }
    return out;
  },

  _decodeHtml: function(value) {
    return String(value || '')
      .replace(/&nbsp;|&#160;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;|&apos;/gi, "'")
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&#(\d+);/g, function(_, code) {
        return String.fromCharCode(Number(code));
      })
      .replace(/&#x([0-9a-f]+);/gi, function(_, code) {
        return String.fromCharCode(parseInt(code, 16));
      });
  },

  _cleanText: function(value) {
    return this._decodeHtml(
      String(value || '')
        .replace(/<br\s*\/?\s*>/gi, '\n')
        .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
    )
      .replace(/\s+/g, ' ')
      .trim();
  },

  _extractId: function(value) {
    let text = String(value || '').trim();
    let match = text.match(/\/manhua\/(\d+)\.html/i);
    if (match) return match[1];
    match = text.match(/^\d+$/);
    return match ? match[0] : '';
  },

  _normalizeCover: function(value) {
    let url = this._decodeHtml(String(value || '').trim());
    if (!url) return '';
    if (url.startsWith('//')) url = 'http:' + url;
    return url.replace(
      /^https?:\/\/(?:[^/]+\.)?yueman1\.cc(?=\/)/i,
      'http://tupian.pic.yueman1.cc'
    );
  },

  _normalizeChapterImage: function(value) {
    let url = this._decodeHtml(String(value || '').trim().replace(/\\\//g, '/'));
    if (!url) return '';
    if (url.startsWith('//')) url = 'https:' + url;
    let isBaoziCdn = /^https?:\/\/(?:[^/]+\.)?(?:bzcdn\.net|bzjcdn\.net|baozicdn\.com)(?=\/)/i.test(url);
    if (isBaoziCdn) {
      let origin = url.replace(
        /^https?:\/\/(?:[^/]+\.)?(?:bzcdn\.net|bzjcdn\.net|baozicdn\.com)(?=\/)/i,
        'https://s2.baozicdn.com'
      );
      return 'https://wsrv.nl/?url=' + encodeURIComponent(origin);
    }
    if (/^\//.test(url)) url = (this._active_host || this.host) + url;
    return /^https?:\/\//i.test(url) ? url : '';
  },

  _value: function(value, allowed, fallback) {
    let text = String(value == null ? '' : value);
    return allowed.includes(text) ? text : fallback;
  },

  _categoryPath: function(page, options) {
    let values = options || {};
    let theme = this._value(
      values.theme,
      ['100', '1', '2', '3', '4', '5', '6', '7', '9', '10', '11', '12', '13', '14'],
      '100'
    );
    let audience = this._value(values.audience, ['100', '0', '1', '2', '3'], '100');
    let status = this._value(values.status, ['100', '0', '1'], '100');
    let region = this._value(values.region, ['100', '0', '1', '2', '3', '4'], '100');
    let sort = this._value(values.sort, ['0', '3'], '0');
    let offset = Math.max(0, Number(page || 1) - 1);
    let q = [theme, audience, status, region, sort, offset].join('-');
    return (
      '/template/skin4_20110501/images/m/html/?callback=success&a=2&q=' +
      q +
      '&_=' +
      Date.now()
    );
  },

  _fetchCategory: async function(page, options) {
    let path = this._categoryPath(page, options);
    let text = await this._fetchStage(
      path,
      function(body) {
        return Array.isArray(this._parseJsonp(body));
      },
      '分类接口'
    );
    return this._parseJsonp(text) || [];
  },

  _fetchSearch: async function(keyword) {
    let path =
      '/template/skin4_20110501/images/m/html/?a=3&key=' +
      this._legacyEscape(keyword);
    let text = await this._fetchStage(
      path,
      function(body) {
        let payload = this._parseSearchPayload(body);
        return !!payload && Array.isArray(payload.data);
      },
      '搜索接口'
    );
    let payload = this._parseSearchPayload(text);
    return payload && Array.isArray(payload.data) ? payload.data : [];
  },

  _card: function(item) {
    item = item || {};
    let id = this._extractId(item.m_url || item.url || '');
    if (!id && Number(item.id) > 0) id = String(item.id);
    if (!id) return null;
    let remarks = [
      item.status,
      item.authors,
      item.last_update_chapter_name
    ].filter(Boolean);
    return {
      title: String(item.name || '').trim() || '未知漫画',
      pic_url: this._normalizeCover(item.cover),
      desc: remarks.join(' · '),
      content: [item.types, item.zone].filter(Boolean).join(' · '),
      url: id
    };
  },

  _firstMatch: function(text, pattern) {
    let match = String(text || '').match(pattern);
    return match ? match[1] || '' : '';
  },

  _detailMeta: function(html) {
    let paragraphs = [];
    let pattern = /<p\b[^>]*>([\s\S]*?)<\/p>/gi;
    let match;
    while ((match = pattern.exec(String(html || ''))) !== null) {
      let text = this._cleanText(match[1]);
      if (text) paragraphs.push(text);
    }
    let after = function(labels) {
      for (let text of paragraphs) {
        let compact = text.replace(/\s+/g, '');
        for (let label of labels) {
          let key = label.replace(/\s+/g, '');
          if (compact.startsWith(key)) {
            return compact.slice(key.length).replace(/^[:：]+/, '').trim();
          }
        }
      }
      return '';
    };
    return {
      author: after(['原著作者', '作者']),
      category: after(['剧情类别', '类别']),
      updated: after(['更新时间']),
      content: after(['简介', '简介：'])
    };
  },

  _parseChapters: function(html, comicId) {
    let source = String(html || '');
    let block = this._firstMatch(
      source,
      /<ul\b[^>]*class=["'][^"']*\bplist\b[^"']*["'][^>]*>([\s\S]*?)<\/ul>/i
    );
    if (!block) block = source;
    let chapters = [];
    let seen = {};
    let pattern = /<a\b[^>]*href=["'][^"']*\/p\/(\d+)\/(\d+)\.html[^"']*["'][^>]*>([\s\S]*?)<\/a>/gi;
    let match;
    while ((match = pattern.exec(block)) !== null) {
      let workId = String(match[1] || '');
      let chapterId = String(match[2] || '');
      if (workId !== comicId || !chapterId || seen[chapterId]) continue;
      seen[chapterId] = true;
      let title = this._cleanText(match[3]) || '章节';
      title = title.replace(/#/g, '＃').replace(/\$/g, '＄');
      chapters.push({ title: title, id: chapterId });
    }
    return chapters.reverse();
  },

  _fetchDetail: async function(comicId) {
    return await this._fetchStage(
      '/manhua/' + comicId + '.html',
      function(body) {
        let text = String(body || '');
        return /<h1\b/i.test(text) && /\/p\/\d+\/\d+\.html/i.test(text);
      },
      '详情页'
    );
  },

  _fetchChapter: async function(comicId, chapterId) {
    return await this._fetchStage(
      '/p/' + comicId + '/' + chapterId + '.html',
      function(body) {
        return /qTcms_S_m_murl_e\s*=/.test(String(body || ''));
      },
      '章节页'
    );
  },

  _decodeChapterImages: function(html) {
    let encoded = this._firstMatch(
      html,
      /qTcms_S_m_murl_e\s*=\s*["']([^"']+)["']/i
    );
    if (!encoded) return [];
    let decoded = '';
    try {
      decoded = Buffer.from(encoded, 'base64').toString('utf8');
    } catch (e) {
      try {
        if (typeof base64Decode === 'function') decoded = base64Decode(encoded);
      } catch (error) {}
    }
    let images = [];
    let seen = {};
    for (let item of String(decoded || '').split('$qingtiandy$')) {
      let url = this._normalizeChapterImage(item);
      if (!url || seen[url]) continue;
      seen[url] = true;
      images.push(url);
    }
    return images;
  },

  _currentImageHeaders: function() {
    return {
      'User-Agent': this.imageHeaders['User-Agent'],
      Referer: (this._active_host || this.host) + '/'
    };
  },

  推荐: async function() {
    let source = this.rule || this;
    try {
      let list = await source._fetchCategory(1, source.filter_def.all);
      return list.map(function(item) {
        return source._card(item);
      }).filter(Boolean);
    } catch (e) {
      source._log('推荐加载失败: ' + String(e && e.message ? e.message : e));
      return [];
    }
  },

  一级: async function(tid, pg, filter, extend) {
    let source = this.rule || this;
    let options = Object.assign(
      {},
      source.filter_def.all,
      filter || {},
      extend || {}
    );
    try {
      let list = await source._fetchCategory(Math.max(1, Number(pg || 1)), options);
      return list.map(function(item) {
        return source._card(item);
      }).filter(Boolean);
    } catch (e) {
      source._log('分类加载失败: ' + String(e && e.message ? e.message : e));
      return [];
    }
  },

  二级: async function(ids) {
    let source = this.rule || this;
    let rawId = Array.isArray(ids) ? ids[0] : ids;
    let comicId = source._extractId(rawId);
    if (!comicId) throw new Error('无效漫画 ID: ' + String(rawId || ''));
    let html = await source._fetchDetail(comicId);
    let title = source._cleanText(
      source._firstMatch(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/i)
    );
    let cover = source._firstMatch(
      html,
      /class=["'][^"']*info_cover[^"']*["'][\s\S]*?<img\b[^>]*?\s+src=["']([^"']+)["']/i
    );
    let status = source._cleanText(
      source._firstMatch(
        html,
        /id=["']intro_l["'][^>]*>[\s\S]*?<h1\b[^>]*>[\s\S]*?<\/h1>\s*<span\b[^>]*>([\s\S]*?)<\/span>/i
      )
    )
      .replace(/更新至\s*[:：]?/g, '更新至 ')
      .replace(/\s+/g, ' ')
      .trim();
    let meta = source._detailMeta(html);
    let chapters = source._parseChapters(html, comicId);
    if (!chapters.length) throw new Error('详情页没有可用章节: ' + comicId);
    let playUrl = chapters.map(function(chapter) {
      return chapter.title + '$' + comicId + '@' + chapter.id;
    }).join('#');
    let content = String(meta.content || '')
      .replace(/^[:：]+/, '')
      .replace(/(?:…|\.{3})?\s*>>?更多\s*$/i, '')
      .trim();
    if (!content || content === '… >>更多' || content === '... >>更多') {
      content = '阅漫网漫画，目录按阅读顺序排列。';
    }
    return {
      vod_id: comicId,
      vod_name: title || comicId,
      vod_pic: source._normalizeCover(cover),
      vod_content: content,
      vod_author: meta.author,
      vod_class: meta.category,
      vod_remarks: [status, meta.updated].filter(Boolean).join(' · '),
      vod_play_from: '漫画大全',
      vod_play_url: playUrl
    };
  },

  搜索: async function(wd, quick, pg) {
    let source = this.rule || this;
    if (Number(pg || 1) > 1) return [];
    try {
      let list = await source._fetchSearch(String(wd || '').trim());
      return list.map(function(item) {
        return source._card(item);
      }).filter(Boolean);
    } catch (e) {
      source._log('搜索失败: ' + String(e && e.message ? e.message : e));
      return [];
    }
  },

  lazy: async function(flag, id) {
    let source = this.rule || this;
    let raw = String(id || '').trim();
    let match = raw.match(/^(\d+)@(\d+)$/);
    if (!match) {
      match = raw.match(/\/p\/(\d+)\/(\d+)\.html/i);
    }
    if (!match) {
      source._log('无效章节 ID: ' + raw);
      return { parse: 0, url: '', header: source._currentImageHeaders() };
    }
    let images = [];
    try {
      let html = await source._fetchChapter(match[1], match[2]);
      images = source._decodeChapterImages(html);
    } catch (e) {
      source._log('章节图片加载失败: ' + raw + ' | ' + String(e && e.message ? e.message : e));
    }
    return {
      parse: 0,
      url: images.length ? 'pics://' + images.join('&&') : '',
      header: source._currentImageHeaders()
    };
  }
};
