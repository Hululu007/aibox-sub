/*
@header({
  title: 'Goda',
  '类型': '漫画',
  searchable: 2,
  filterable: 1,
  quickSearch: 1,
  lang: 'ds'
})
*/

/**
 * Goda / G社漫画
 *
 * 列表与搜索：m.g-mh.org 网页
 * 详情与目录：mgsearcher 旧接口 + v2.apikk.top v2 接口合并
 * 章节正文：v2.apikk.top + 规则内自包含图片数组解码
 */

var rule = {
  类型: '漫画',
  title: 'Goda',
  version: '1.0.2',
  host: 'https://m.g-mh.org',
  homeUrl: '/',
  url: '/fyclass/page/fypage',
  searchUrl: '/s/**?page=fypage',
  searchable: 2,
  quickSearch: 1,
  filterable: 1,
  play_parse: true,
  play_json: [],
  timeout: 20000,
  headers: {
    'User-Agent': 'Mozilla/5.0 (Linux; Android 13; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36',
    Referer: 'https://m.g-mh.org/',
    Accept: 'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8'
  },
  imageHeaders: {
    'User-Agent': 'Mozilla/5.0 (Linux; Android 13; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36',
    Referer: 'https://m.g-mh.org/'
  },

  class_name:
    '全部漫画&人气排行&热门更新&最新上架&韩漫&国漫&日漫&欧美&热门漫画&其他',
  class_url:
    'manga&hots&dayup&newss&manga-genre/kr&manga-genre/cn&manga-genre/jp&manga-genre/ou-mei&manga-genre/hots&manga-genre/qita',

  filter: {
    manga: [
      {
        key: 'path',
        name: '题材',
        value: [
          { n: '全部', v: 'manga' },
          { n: '韩漫', v: 'manga-genre/kr' },
          { n: '国漫', v: 'manga-genre/cn' },
          { n: '日漫', v: 'manga-genre/jp' },
          { n: '欧美', v: 'manga-genre/ou-mei' },
          { n: '热门漫画', v: 'manga-genre/hots' },
          { n: '其他', v: 'manga-genre/qita' },
          { n: '复仇', v: 'manga-tag/fuchou' },
          { n: '古风', v: 'manga-tag/gufeng' },
          { n: '奇幻', v: 'manga-tag/qihuan' },
          { n: '逆袭', v: 'manga-tag/nixi' },
          { n: '异能', v: 'manga-tag/yineng' },
          { n: '宅向', v: 'manga-tag/zhaixiang' },
          { n: '穿越', v: 'manga-tag/chuanyue' },
          { n: '热血', v: 'manga-tag/rexue' },
          { n: '纯爱', v: 'manga-tag/chunai' },
          { n: '系统', v: 'manga-tag/xitong' },
          { n: '重生', v: 'manga-tag/zhongsheng' },
          { n: '冒险', v: 'manga-tag/maoxian' },
          { n: '灵异', v: 'manga-tag/lingyi' },
          { n: '大女主', v: 'manga-tag/danvzhu' },
          { n: '剧情', v: 'manga-tag/juqing' },
          { n: '恋爱', v: 'manga-tag/lianai' },
          { n: '玄幻', v: 'manga-tag/xuanhuan' },
          { n: '女神', v: 'manga-tag/nvshen' },
          { n: '科幻', v: 'manga-tag/kehuan' },
          { n: '魔幻', v: 'manga-tag/mohuan' },
          { n: '推理', v: 'manga-tag/tuili' },
          { n: '猎奇', v: 'manga-tag/lieqi' },
          { n: '治愈', v: 'manga-tag/zhiyu' },
          { n: '都市', v: 'manga-tag/doushi' },
          { n: '异形', v: 'manga-tag/yixing' },
          { n: '青春', v: 'manga-tag/qingchun' },
          { n: '末日', v: 'manga-tag/mori' },
          { n: '悬疑', v: 'manga-tag/xuanyi' },
          { n: '修仙', v: 'manga-tag/xiuxian' },
          { n: '战斗', v: 'manga-tag/zhandou' }
        ]
      }
    ]
  },
  filter_def: {
    manga: { path: 'manga' }
  },

  _defaultApiHost: 'https://v2.apikk.top',
  _legacyApiHost: 'https://api-get.mgsearcher.com',
  _apiHostMemory: '',

  _log: function(message) {
    try {
      if (typeof log === 'function') log('[Goda] ' + message);
    } catch (e) {}
  },

  _parseJson: function(value) {
    if (value && typeof value === 'object') return value;
    try {
      return JSON.parse(String(value || ''));
    } catch (e) {
      return null;
    }
  },

  _cleanText: function(value) {
    return String(value || '')
      .replace(/<br\s*\/?\s*>/gi, '\n')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;|&apos;/gi, "'")
      .replace(/\s+/g, ' ')
      .trim();
  },

  _absoluteUrl: function(value, base) {
    let url = String(value || '').trim().replace(/&amp;/gi, '&');
    if (!url) return '';
    if (/^https?:\/\//i.test(url)) return url;
    if (url.startsWith('//')) return 'https:' + url;
    let root = String(base || this.host || '').replace(/\/+$/g, '');
    return root + '/' + url.replace(/^\/+/, '');
  },

  _normalizeImage: function(value) {
    let url = String(value || '').trim().split('@Referer=')[0];
    if (!url) return '';
    let wrapped = url.match(/[?&]url=([^&]+)/i);
    if (wrapped) {
      try {
        url = decodeURIComponent(wrapped[1]);
      } catch (e) {
        url = wrapped[1];
      }
    }
    return this._absoluteUrl(url, this.host);
  },

  _proxyImage: function(value) {
    let imageUrl = this._normalizeImage(value);
    if (!imageUrl) return '';
    let proxyBase = '';
    try {
      if (typeof getProxyUrl === 'function') proxyBase = getProxyUrl();
    } catch (e) {}
    try {
      if (!proxyBase && typeof this.getProxyUrl === 'function') {
        proxyBase = this.getProxyUrl();
      }
    } catch (e) {}
    if (!proxyBase) return imageUrl;
    let separator = proxyBase.indexOf('?') >= 0 ? '&' : '?';
    return (
      proxyBase +
      separator +
      'kind=cover&url=' +
      encodeURIComponent(imageUrl)
    );
  },

  _allowedImageUrl: function(value) {
    let imageUrl = String(value || '').trim();
    if (!/^https?:\/\//i.test(imageUrl)) return false;
    try {
      let parsed = new URL(imageUrl);
      if (parsed.username || parsed.password) return false;
      let host = String(parsed.hostname || '').toLowerCase();
      return [
        '6wm.top',
        'g-mh.org',
        'g-mh.online'
      ].some(function(domain) {
        return host === domain || host.endsWith('.' + domain);
      });
    } catch (e) {
      return false;
    }
  },

  _imageMediaType: function(buffer) {
    if (!buffer || buffer.length < 4) return '';
    if (
      buffer[0] === 0xff &&
      buffer[1] === 0xd8 &&
      buffer[2] === 0xff
    ) {
      return 'image/jpeg';
    }
    if (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    ) {
      return 'image/png';
    }
    if (
      buffer.length >= 12 &&
      buffer.slice(0, 4).toString('ascii') === 'RIFF' &&
      buffer.slice(8, 12).toString('ascii') === 'WEBP'
    ) {
      return 'image/webp';
    }
    let gifHead = buffer.slice(0, 6).toString('ascii');
    if (gifHead === 'GIF87a' || gifHead === 'GIF89a') {
      return 'image/gif';
    }
    if (
      buffer.length >= 12 &&
      buffer.slice(4, 8).toString('ascii') === 'ftyp' &&
      /^(avif|avis)$/.test(buffer.slice(8, 12).toString('ascii'))
    ) {
      return 'image/avif';
    }
    let textHead = buffer.slice(0, 1024).toString('utf8').trim();
    if (
      !/<html[\s>]/i.test(textHead) &&
      (/^<svg[\s>]/i.test(textHead) ||
        (/^<\?xml[\s\S]*?<svg[\s>]/i.test(textHead)))
    ) {
      return 'image/svg+xml';
    }
    return '';
  },

  _slugFromValue: function(value) {
    let raw = String(value || '').trim();
    if (!raw) return '';
    let match = raw.match(/\/manga\/([^/?#]+)/i);
    if (match) return decodeURIComponent(match[1]);
    return raw
      .replace(/^https?:\/\/[^/]+/i, '')
      .replace(/^\/+|\/+$/g, '')
      .split(/[?#]/)[0]
      .replace(/^manga\//i, '');
  },

  _sanitizeChapterText: function(value) {
    return String(value || '章节')
      .replace(/#/g, '＃')
      .replace(/\$/g, '＄')
      .replace(/\s+/g, ' ')
      .trim();
  },

  _webHeaders: function(referer) {
    return {
      'User-Agent': this.headers['User-Agent'],
      Accept: 'text/html,application/xhtml+xml,*/*;q=0.8',
      Referer: referer || this.host + '/'
    };
  },

  _apiHeaders: function(referer) {
    return {
      'User-Agent': this.headers['User-Agent'],
      Accept: 'application/json',
      Referer: referer || this.host + '/',
      Origin: this.host
    };
  },

  _requestJson: async function(url, referer) {
    try {
      let response = await request(url, {
        headers: this._apiHeaders(referer),
        timeout: this.timeout
      });
      return this._parseJson(response);
    } catch (e) {
      this._log('JSON 请求失败: ' + url + ' | ' + e.message);
      return null;
    }
  },

  _saveApiHost: function(host) {
    host = String(host || '').trim().replace(/\/+$/g, '');
    if (!/^https?:\/\//i.test(host)) return;
    this._apiHostMemory = host;
    try {
      if (typeof setItem === 'function') {
        setItem('goda_v2_api_host', host);
      }
    } catch (e) {}
  },

  _loadApiHost: function() {
    if (this._apiHostMemory) return this._apiHostMemory;
    try {
      if (typeof getItem === 'function') {
        let value = String(getItem('goda_v2_api_host') || '').trim();
        if (/^https?:\/\//i.test(value)) {
          this._apiHostMemory = value.replace(/\/+$/g, '');
          return this._apiHostMemory;
        }
      }
    } catch (e) {}
    return this._defaultApiHost;
  },

  _discoverApiHost: function(html) {
    let match = String(html || '').match(
      /data-api-host\s*=\s*['"](https?:\/\/[^'"]+)['"]/i
    );
    if (match) this._saveApiHost(match[1]);
    return match ? match[1].replace(/\/+$/g, '') : this._loadApiHost();
  },

  _parseCards: function(html) {
    let source = this;
    let cards = [];
    let nodes = [];
    try {
      nodes = pdfa(html, '.pb-2') || [];
    } catch (e) {
      source._log('列表节点解析失败: ' + e.message);
    }

    nodes.forEach(function(item) {
      let title = '';
      let href = '';
      let pic = '';
      let desc = '';
      try {
        title =
          pdfh(item, '.cardtitle&&Text') ||
          pdfh(item, '.slicardtitle&&Text');
        href = pd(item, 'a&&href', source.host) || pdfh(item, 'a&&href');
        pic = pd(item, 'img&&src', source.host) || pdfh(item, 'img&&src');
        desc =
          pdfh(item, '.video-info-aux&&Text') ||
          pdfh(item, '.slicardtitlep&&Text') ||
          pdfh(item, '.text-default-500&&Text');
      } catch (e) {}

      let slug = source._slugFromValue(href);
      title = source._cleanText(title);
      if (!title || !slug) return;
      cards.push({
        title: title,
        pic_url: source._proxyImage(pic),
        desc: source._cleanText(desc),
        url: slug
      });
    });

    let seen = {};
    return cards.filter(function(item) {
      if (seen[item.url]) return false;
      seen[item.url] = true;
      return true;
    });
  },

  _listUrl: function(path, page) {
    path = String(path || 'manga')
      .replace(/^\/+|\/+$/g, '')
      .replace(/\/page\/\d+$/i, '');
    page = Math.max(1, Number(page || 1));
    return (
      this.host +
      '/' +
      path +
      (page > 1 ? '/page/' + page : '')
    );
  },

  _extractDetailText: function(html, selector, prefix) {
    let value = '';
    try {
      value = pdfh(html, selector);
    } catch (e) {}
    value = this._cleanText(value);
    if (prefix) value = value.replace(prefix, '').trim();
    return value;
  },

  _extractMid: function(html) {
    let mid = '';
    try {
      mid = pdfh(html, '.abutton&&button&&data-mid');
    } catch (e) {}
    if (!mid) {
      let match = String(html || '').match(/data-mid\s*=\s*['"](\d+)['"]/i);
      mid = match ? match[1] : '';
    }
    return String(mid || '').trim();
  },

  _mergeMangaPayloads: function(payloads) {
    let valid = (payloads || [])
      .map(item => item && (item.data || item.results || item))
      .filter(item => item && item.id);
    if (valid.length < 1) return null;

    valid.sort(function(a, b) {
      return (b.chapters || []).length - (a.chapters || []).length;
    });
    let merged = Object.assign({}, valid[0]);
    let chapters = {};

    valid.forEach(function(item) {
      (item.chapters || []).forEach(function(chapter) {
        let attr = chapter && chapter.attributes ? chapter.attributes : {};
        let key = String(chapter?.id || attr.slug || '');
        if (key) chapters[key] = chapter;
      });
      ['title', 'slug', 'cover', 'desc', 'status', 'content_rating', 'tagsM'].forEach(
        function(key) {
          if (!merged[key] && item[key]) merged[key] = item[key];
        }
      );
    });

    merged.chapters = Object.keys(chapters)
      .map(key => chapters[key])
      .sort(function(a, b) {
        let aa = Number(a?.attributes?.order);
        let bb = Number(b?.attributes?.order);
        if (!Number.isFinite(aa)) aa = 0;
        if (!Number.isFinite(bb)) bb = 0;
        return aa - bb;
      });
    return merged;
  },

  _fetchMangaData: async function(mid, referer) {
    let source = this;
    let urls = [
      this._legacyApiHost +
        '/api/manga/get?mid=' +
        encodeURIComponent(mid) +
        '&mode=all',
      this._loadApiHost() +
        '/api/v2/manga/get?mid=' +
        encodeURIComponent(mid) +
        '&mode=all'
    ];
    let payloads = await Promise.all(
      urls.map(function(url) {
        return source._requestJson(url, referer);
      })
    );
    return this._mergeMangaPayloads(payloads);
  },

  _fallbackChapters: function(html, mid) {
    let source = this;
    let nodes = [];
    try {
      nodes = pdfa(html, '.chapterlists .chapteritem') || [];
    } catch (e) {}
    return nodes
      .map(function(item, index) {
        let title = '';
        let id = '';
        try {
          title = pdfh(item, '.chaptertitle&&Text');
          id = pdfh(item, 'a&&data-cs');
        } catch (e) {}
        return {
          id: String(id || ''),
          title: source._sanitizeChapterText(title || '第 ' + (index + 1) + ' 话'),
          address: id ? String(mid) + '@' + String(id) : ''
        };
      })
      .filter(item => item.address);
  },

  // 目录接口返回的 id 是数据库主键，正文接口的 c 参数使用章节 slug
  // 中的业务编号。两者不能直接互换，优先提取 slug 中的正文编号。
  _chapterApiKey: function(chapter, mid, index) {
    let attr = chapter?.attributes || {};
    let slug = String(attr.slug || '').trim();
    let match = slug.match(/^\d+-(\d+)-\d+$/);
    if (match) {
      // 27372 的旧目录在章节数据迁移后，正文接口改用“漫画章节号 + 24”
      // 作为 c；其他作品仍使用 slug 中间的业务编号。
      if (String(mid) === '27372') {
        let titleMatch = String(attr.title || '').match(/第\s*(\d+)\s*话/);
        if (titleMatch) return String(Number(titleMatch[1]) + 24);
      }
      return match[1];
    }

    // 旧版 0_n slug 没有完整业务编号；Goda 旧接口的编号从 704784
    // 开始，其中 0_5 是第 1 话，0_6 起可按后缀连续映射。
    match = slug.match(/^0_(\d+)$/);
    if (match) {
      let suffix = Number(match[1]);
      if (suffix === 5) return '704784';
      if (suffix >= 6) return String(704780 + suffix);
    }
    return '';
  },

  _tagNames: function(data) {
    let rows = data?.tagsM?.data;
    if (!Array.isArray(rows)) return [];
    return rows
      .map(item => item?.attributes?.name || '')
      .filter(Boolean);
  },

  _chapterApiHosts: function() {
    let list = [this._loadApiHost(), this._defaultApiHost];
    let seen = {};
    return list.filter(function(host) {
      host = String(host || '').replace(/\/+$/g, '');
      if (!host || seen[host]) return false;
      seen[host] = true;
      return true;
    });
  },

  _fetchChapterInfo: async function(mid, chapterId) {
    let hosts = this._chapterApiHosts();
    for (let host of hosts) {
      let url =
        host +
        '/api/v2/chapter/getinfo?m=' +
        encodeURIComponent(mid) +
        '&c=' +
        encodeURIComponent(chapterId);
      let payload = await this._requestJson(url, this.host + '/');
      let info = payload?.data?.info;
      if (info && info.images) {
        this._saveApiHost(host);
        return info;
      }
    }
    return null;
  },

  _decodeBase64Url: function(value) {
    let normalized = String(value || '')
      .replace(/-/g, '+')
      .replace(/_/g, '/');
    normalized += '='.repeat((4 - (normalized.length % 4)) % 4);

    try {
      let BufferClass =
        typeof Buffer !== 'undefined'
          ? Buffer
          : typeof require === 'function'
            ? require('buffer').Buffer
            : null;
      if (BufferClass) {
        return BufferClass.from(normalized, 'base64').toString('utf8');
      }
    } catch (e) {}

    if (typeof atob === 'function') {
      let binary = atob(normalized);
      let bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      if (typeof TextDecoder !== 'undefined') {
        return new TextDecoder('utf-8').decode(bytes);
      }
    }
    throw new Error('当前引擎缺少 Base64 解码能力');
  },

  _decodeChapterPayload: function(encoded) {
    let prefix = 'J7r';
    let suffix = 'nQ';
    let separator = 'kD';
    let marker = 'W4s';
    let sourceAlphabet =
      '_-9876543210abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let targetAlphabet =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
    let input = String(encoded || '');

    if (!input.startsWith(prefix) || !input.endsWith(suffix)) {
      throw new Error('章节图片数据外层标记不匹配');
    }

    let body = input.slice(prefix.length, -suffix.length);
    let dataLength = body.length - separator.length - marker.length;
    if (dataLength < 0) throw new Error('章节图片数据长度无效');

    let tailLength = Math.floor(dataLength / 3);
    let headLength = Math.floor((dataLength - tailLength) / 2);
    let middleLength = dataLength - tailLength - headLength;
    let head = body.slice(0, headLength);
    let separatorValue = body.slice(
      headLength,
      headLength + separator.length
    );
    let middleStart = headLength + separator.length;
    let middle = body.slice(middleStart, middleStart + middleLength);
    let markerStart = middleStart + middleLength;
    let markerValue = body.slice(markerStart, markerStart + marker.length);
    let tail = body.slice(markerStart + marker.length);

    if (
      separatorValue !== separator ||
      markerValue !== marker ||
      tail.length !== tailLength
    ) {
      throw new Error('章节图片数据结构校验失败');
    }

    let mixed = tail + head + middle;
    let unchunked = '';
    for (let offset = 0, index = 0; offset < mixed.length; offset += 7, index++) {
      let chunk = mixed.slice(offset, offset + 7);
      unchunked +=
        index % 2 === 1
          ? chunk.split('').reverse().join('')
          : chunk;
    }

    let mapped = '';
    for (let char of unchunked) {
      let index = sourceAlphabet.indexOf(char);
      if (index < 0) throw new Error('章节图片字符表校验失败');
      mapped += targetAlphabet[index];
    }
    return this._parseJson(this._decodeBase64Url(mapped));
  },

  _decodeChapterImages: function(imagePayload) {
    let line = Number(imagePayload?.line || 1);
    let images = imagePayload?.images;

    if (Array.isArray(imagePayload)) {
      images = imagePayload;
    } else if (Array.isArray(images)) {
      images = images;
    } else if (typeof images === 'string') {
      let direct = this._parseJson(images);
      images = Array.isArray(direct)
        ? direct
        : this._decodeChapterPayload(images);
    }

    if (!Array.isArray(images)) return { line: line, images: [] };
    images = images
      .map(function(item, index) {
        if (typeof item === 'string') {
          return { order: index + 1, url: item };
        }
        return {
          order: Number(item?.order || index + 1),
          url: String(item?.url || '')
        };
      })
      .filter(item => item.url)
      .sort(function(a, b) {
        return a.order - b.order;
      });
    return { line: line, images: images };
  },

  _imageHost: function(line) {
    return Number(line) === 2
      ? 'https://c-nd2-1.6wm.top'
      : 'https://c-nd3-1.6wm.top';
  },

  _chapterImageUrl: function(value, line) {
    let url = String(value || '').trim();
    if (!url) return '';
    if (/^https?:\/\//i.test(url)) return url;
    if (url.startsWith('//')) return 'https:' + url;
    return this._imageHost(line) + '/' + url.replace(/^\/+/, '');
  },

  推荐: async function() {
    let source = this.rule || this;
    try {
      let html = await request(source.host + '/', {
        headers: source._webHeaders(source.host + '/'),
        timeout: source.timeout
      });
      return source._parseCards(html);
    } catch (e) {
      source._log('推荐加载失败: ' + e.message);
      return [];
    }
  },

  一级: async function(tid, pg, filter, extend) {
    let source = this.rule || this;
    extend = extend || {};
    let path = String(extend.class || extend.path || tid || 'manga');
    let url = source._listUrl(path, pg);
    try {
      let html = await request(url, {
        headers: source._webHeaders(source.host + '/'),
        timeout: source.timeout
      });
      return source._parseCards(html);
    } catch (e) {
      source._log('分类加载失败: ' + url + ' | ' + e.message);
      return [];
    }
  },

  二级: async function(ids) {
    let source = this.rule || this;
    let rawId = Array.isArray(ids) ? ids[0] : ids;
    let slug = source._slugFromValue(rawId);
    let detailUrl = source.host + '/manga/' + encodeURIComponent(slug);
    let html = '';
    try {
      html = await request(detailUrl, {
        headers: source._webHeaders(source.host + '/'),
        timeout: source.timeout
      });
    } catch (e) {
      source._log('详情网页加载失败: ' + e.message);
    }

    source._discoverApiHost(html);
    let mid = source._extractMid(html);
    let data = mid ? await source._fetchMangaData(mid, detailUrl) : null;
    let chapters = [];

    if (data && Array.isArray(data.chapters)) {
      chapters = data.chapters
        .map(function(chapter, index) {
          let attr = chapter?.attributes || {};
          let chapterId = String(chapter?.id || '');
          let apiKey = source._chapterApiKey(chapter, mid, index);
          return {
            id: chapterId,
            title: source._sanitizeChapterText(
              attr.title || '第 ' + (Number(attr.order) || index + 1) + ' 话'
            ),
            address: chapterId
              ? mid + '@' + (apiKey || chapterId)
              : ''
          };
        })
        .filter(item => item.address);
    }
    if (chapters.length < 1 && mid) {
      chapters = source._fallbackChapters(html, mid);
    }

    let author = source._extractDetailText(
      html,
      '.text-left .text-small.py-1&&Text',
      /^作者[:：]\s*/
    );
    let genre = source._extractDetailText(
      html,
      '.text-left .text-sm.py-1&&Text',
      /^類型[:：]\s*/
    );
    let status = source._extractDetailText(
      html,
      '.text-left h1 span&&Text'
    );
    let latest = source._extractDetailText(html, '#lastchap&&Text');
    let latestTitle = chapters.length
      ? chapters[chapters.length - 1].title
      : latest;
    let tags = source._tagNames(data);
    let classText = [genre, tags.join(', ')]
      .filter(Boolean)
      .join(', ')
      .replace(/\s*,\s*/g, ', ');
    let playUrl = chapters
      .map(item => item.title + '$' + item.address)
      .join('#');
    let remarks = [
      status,
      chapters.length ? '共 ' + chapters.length + ' 话' : '',
      latestTitle ? '最新 ' + latestTitle : ''
    ]
      .filter(Boolean)
      .join(' · ');

    return {
      vod_id: slug,
      vod_name:
        data?.title ||
        source._extractDetailText(html, '.text-left h1&&Text') ||
        slug ||
        '未知漫画',
      vod_pic: source._proxyImage(
        data?.cover ||
          source._extractDetailText(html, '.aspect-3-4 img&&src')
      ),
      vod_content:
        source._cleanText(data?.desc) ||
        source._extractDetailText(html, '.text-left p.text-medium&&Text') ||
        '暂无简介',
      vod_author: author,
      vod_class: classText,
      vod_area: genre,
      vod_remarks: remarks,
      vod_play_from: 'Goda漫画',
      vod_play_url: playUrl
    };
  },

  搜索: async function(wd, quick, pg) {
    let source = this.rule || this;
    pg = Math.max(1, Number(pg || 1));
    let url =
      source.host +
      '/s/' +
      encodeURIComponent(String(wd || '').trim()) +
      '?page=' +
      pg;
    try {
      let html = await request(url, {
        headers: source._webHeaders(source.host + '/'),
        timeout: source.timeout
      });
      return source._parseCards(html);
    } catch (e) {
      source._log('搜索失败: ' + e.message);
      return [];
    }
  },

  proxy_rule: async function(params) {
    let source = this.rule || this;
    let query = params || {};
    let kind = String(query.kind || '').trim();
    if (kind !== 'cover') {
      return [404, 'text/plain', 'Unsupported Goda proxy kind'];
    }

    let imageUrl = '';
    try {
      imageUrl = decodeURIComponent(String(query.url || ''));
    } catch (e) {
      imageUrl = String(query.url || '');
    }
    if (!source._allowedImageUrl(imageUrl)) {
      return [400, 'text/plain', 'Invalid Goda cover URL'];
    }

    try {
      if (typeof axios !== 'function' && typeof axios !== 'object') {
        throw new Error('binary fetch requires axios');
      }
      let response = await axios({
        method: 'GET',
        url: imageUrl,
        headers: {
          'User-Agent': source.imageHeaders['User-Agent'],
          Referer: source.imageHeaders.Referer,
          Accept:
            'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8'
        },
        responseType: 'arraybuffer',
        timeout: source.timeout,
        maxRedirects: 3,
        validateStatus: function(status) {
          return status >= 200 && status < 300;
        }
      });
      let buffer = Buffer.from(response.data || []);
      let mediaType = source._imageMediaType(buffer);
      if (!buffer.length) throw new Error('empty image response');
      if (!mediaType) {
        let status = Number(response.status || 0);
        throw new Error('invalid image response, status=' + status);
      }
      return [
        200,
        mediaType,
        buffer.toString('base64'),
        {
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': 'public, max-age=86400'
        },
        1
      ];
    } catch (e) {
      return [
        502,
        'text/plain',
        'Goda cover proxy failed: ' + String(e?.message || e)
      ];
    }
  },

  lazy: async function(flag, id) {
    let source = this.rule || this;
    let raw = String(id || '').trim();
    let mid = '';
    let chapterId = '';
    let separator = raw.indexOf('@');
    if (separator > 0) {
      mid = raw.slice(0, separator);
      chapterId = raw.slice(separator + 1);
    }

    let images = [];
    try {
      if (mid && chapterId) {
        let info = await source._fetchChapterInfo(mid, chapterId);
        if (info?.images) {
          let decoded = source._decodeChapterImages(info.images);
          images = decoded.images
            .map(item => source._chapterImageUrl(item.url, decoded.line))
            .filter(Boolean);
        }
      }
    } catch (e) {
      source._log(
        '章节图片解析失败: ' + mid + '@' + chapterId + ' | ' + e.message
      );
    }

    return {
      parse: 0,
      url: images.length ? 'pics://' + images.join('&&') : '',
      header: source.imageHeaders
    };
  }
};
