/*
@header({
  title: '拷贝',
  '类型': '影视',
  searchable: 0,
  filterable: 0,
  quickSearch: 0,
  lang: 'ds'
})',
  '类型': '漫画',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds'
})',
  '类型': '漫画',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds'
})',
  '类型': '漫画',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds'
})',
  '类型': '漫画',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds'
})',
  '类型': '漫画',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds'
})',
  '类型': '漫画',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds'
})',
  '类型': '漫画',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds'
})',
  '类型': '漫画',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds'
})',
  '类型': '漫画',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds'
})',
  '类型': '漫画',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds'
})',
  '类型': '漫画',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds'
})',
  '类型': '漫画',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds'
})',
  '类型': '漫画',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds'
})',
  '类型': '漫画',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds'
})',
  '类型': '漫画',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds'
})',
  '类型': '漫画',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'zh'
})
*/

var rule = {
  类型: '漫画',
  title: '拷贝漫画(直连版)',
  version: '2.3.1',
  host: 'https://api.copy202601.com',
  homeUrl: '/api/v3/h5/homeIndex',
  url: 'https://www.copy3000.com/comics?ordering=-datetime_updated&offset=0&limit=50',
  searchUrl: '/api/v3/search/comic?limit=30&offset=0&q=**',
  searchable: 2,
  quickSearch: 0,
  filterable: 1,
  play_parse: true,
  play_json: [],
  timeout: 15000,
  headers: {
    'User-Agent': 'COPY/3.0.6',
    Accept: 'application/json'
  },
  _webHost: 'https://www.copy3000.com',
  _networkHost: 'https://api.copy-manga.com',
  _webHeaders: {
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ' +
      'AppleWebKit/537.36 (KHTML, like Gecko) ' +
      'Chrome/120.0.0.0 Safari/537.36',
    Accept: 'text/html,application/xhtml+xml'
  },
  filter: {
    classify: [
      {
        key: 'theme',
        name: '题材',
        value: [
          { n: '全部', v: '' },
          { n: '爱情', v: 'aiqing' },
          { n: '欢乐向', v: 'huanlexiang' },
          { n: '冒险', v: 'maoxian' },
          { n: '奇幻', v: 'qihuan' },
          { n: '百合', v: 'baihe' },
          { n: '校园', v: 'xiaoyuan' },
          { n: '科幻', v: 'kehuan' },
          { n: '东方', v: 'dongfang' },
          { n: '耽美', v: 'danmei' },
          { n: '生活', v: 'shenghuo' },
          { n: '格斗', v: 'gedou' },
          { n: '轻小说', v: 'qingxiaoshuo' },
          { n: '其他', v: 'qita' },
          { n: '悬疑', v: 'xuanyi' },
          { n: 'TL', v: 'teenslove' },
          { n: '萌系', v: 'mengxi' },
          { n: '神鬼', v: 'shengui' },
          { n: '职场', v: 'zhichang' },
          { n: '治愈', v: 'zhiyu' },
          { n: '节操', v: 'jiecao' }
        ]
      },
      {
        key: 'region',
        name: '地区',
        value: [
          { n: '全部', v: '' },
          { n: '日漫', v: '0' },
          { n: '韩漫', v: '1' },
          { n: '美漫', v: '2' }
        ]
      },
      {
        key: 'status',
        name: '状态',
        value: [
          { n: '全部', v: '' },
          { n: '连载中', v: '0' },
          { n: '已完结', v: '1' },
          { n: '短篇', v: '2' }
        ]
      },
      {
        key: 'ordering',
        name: '排序',
        value: [
          { n: '最近更新', v: '-datetime_updated' },
          { n: '最早更新', v: 'datetime_updated' },
          { n: '热门排行', v: '-popular' }
        ]
      }
    ]
  },
  filter_def: {
    classify: {
      theme: '',
      region: '',
      status: '',
      ordering: '-datetime_updated'
    }
  },

  _secret: 'M2FmMDg1OTAzMTEwMzJlZmUwNjYwNTUwYTA1NjNhNTM=',
  _memoryData: {},

  _saveData: function(key, value) {
    let storageKey = 'copy_' + key;
    this._memoryData[key] = value;
    let serialized = value == null ? '' : JSON.stringify(value);
    try {
      if (typeof setItem === 'function') {
        setItem(storageKey, serialized);
        return;
      }
    } catch (e) {}
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(storageKey, serialized);
      }
    } catch (e) {}
  },

  _loadData: function(key) {
    if (Object.prototype.hasOwnProperty.call(this._memoryData, key)) {
      return this._memoryData[key];
    }
    let storageKey = 'copy_' + key;
    try {
      if (typeof getItem === 'function') {
        let value = getItem(storageKey);
        let parsed = value ? JSON.parse(value) : null;
        this._memoryData[key] = parsed;
        return parsed;
      }
    } catch (e) {}
    try {
      if (typeof localStorage !== 'undefined') {
        let value = localStorage.getItem(storageKey);
        let parsed = value ? JSON.parse(value) : null;
        this._memoryData[key] = parsed;
        return parsed;
      }
    } catch (e) {}
    return null;
  },

  _randomInt: function(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  get deviceinfo() {
    let info = this._loadData('deviceinfo');
    if (!info) {
      info = this._randomInt(1000000, 9999999) + 'V-' +
        this._randomInt(1000, 9999);
      this._saveData('deviceinfo', info);
    }
    return info;
  },

  get device() {
    let device = this._loadData('device');
    if (!device) {
      let chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      device = '';
      for (let i = 0; i < 12; i++) {
        device += chars.charAt(this._randomInt(0, chars.length - 1));
        if (i === 2 || i === 5 || i === 8) device += '.';
      }
      this._saveData('device', device);
    }
    return device;
  },

  get pseudoid() {
    let pseudoid = this._loadData('pseudoid');
    if (!pseudoid) {
      let chars =
        'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      pseudoid = '';
      for (let i = 0; i < 16; i++) {
        pseudoid += chars.charAt(this._randomInt(0, chars.length - 1));
      }
      this._saveData('pseudoid', pseudoid);
    }
    return pseudoid;
  },

  _signTimestamp: function(timestamp) {
    try {
      if (typeof require === 'function') {
        let crypto = require('crypto');
        let BufferClass = require('buffer').Buffer;
        let secret = BufferClass.from(this._secret, 'base64');
        return crypto
          .createHmac('sha256', secret)
          .update(timestamp)
          .digest('hex');
      }
    } catch (e) {}

    try {
      if (
        typeof CryptoJS !== 'undefined' &&
        typeof CryptoJS.HmacSHA256 === 'function'
      ) {
        let key = CryptoJS.enc.Base64.parse(this._secret);
        return CryptoJS.HmacSHA256(timestamp, key).toString(
          CryptoJS.enc.Hex
        );
      }
    } catch (e) {}

    return '';
  },

  _buildHeaders: function() {
    let token = this._loadData('token') || '';
    let now = new Date();
    let year = now.getFullYear();
    let month = String(now.getMonth() + 1).padStart(2, '0');
    let day = String(now.getDate()).padStart(2, '0');
    let timestamp = Math.floor(now.getTime() / 1000).toString();

    let signature = this._signTimestamp(timestamp);

    return {
      'User-Agent': 'COPY/3.0.6',
      source: 'copyApp',
      deviceinfo: this.deviceinfo,
      dt: year + '.' + month + '.' + day,
      platform: '3',
      referer: 'com.copymanga.app-3.0.6',
      version: '3.0.6',
      device: this.device,
      pseudoid: this.pseudoid,
      Accept: 'application/json',
      region: '0',
      authorization: token ? 'Token ' + token : '',
      umstring: 'b4c89ca4104ea9a97750314d791520ac',
      'x-auth-timestamp': timestamp,
      'x-auth-signature': signature
    };
  },

  _parseJson: function(value) {
    if (value && typeof value === 'object') return value;
    try {
      return JSON.parse(String(value || ''));
    } catch (e) {
      return null;
    }
  },

  _apiSuccess: function(data) {
    return !!data && Number(data.code) === 200 && !!data.results;
  },

  _normalizeApiHost: function(value) {
    let host = String(value || '').trim().replace(/\/+$/g, '');
    if (!host) return '';
    return /^https?:\/\//i.test(host) ? host : 'https://' + host;
  },

  _requestApi: async function(host, path) {
    let response = await request(host + path, {
      headers: this._buildHeaders(),
      timeout: this.timeout
    });
    return this._parseJson(response);
  },

  _refreshApiHost: async function() {
    try {
      let response = await request(
        this._networkHost + '/api/v3/system/network2?platform=3',
        {
          headers: this._buildHeaders(),
          timeout: this.timeout
        }
      );
      let data = this._parseJson(response);
      let apiGroups = data?.results?.api || [];
      for (let group of apiGroups) {
        let candidates = Array.isArray(group) ? group : [group];
        for (let candidate of candidates) {
          let host = this._normalizeApiHost(candidate);
          if (host) {
            this.host = host;
            this._saveData('api_host', host);
            return host;
          }
        }
      }
    } catch (e) {
      if (typeof log === 'function') {
        log('[拷贝漫画] 官方接口地址刷新失败: ' + e.message);
      }
    }
    return this.host;
  },

  _api: async function(path) {
    let cachedHost = this._normalizeApiHost(this._loadData('api_host'));
    let apiHost = cachedHost || this.host;
    let response = null;
    try {
      response = await this._requestApi(apiHost, path);
    } catch (e) {}
    if (this._apiSuccess(response)) return response;

    let refreshedHost = await this._refreshApiHost();
    try {
      return await this._requestApi(refreshedHost, path);
    } catch (e) {
      return response;
    }
  },

  _decodeHtml: function(value) {
    return String(value || '')
      .replace(/&#x([0-9a-f]+);/gi, function(_, hex) {
        return String.fromCodePoint(parseInt(hex, 16));
      })
      .replace(/&#([0-9]+);/g, function(_, num) {
        return String.fromCodePoint(parseInt(num, 10));
      })
      .replace(/&quot;/g, '"')
      .replace(/&#39;|&apos;/g, "'")
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>');
  },

  _stripHtml: function(value) {
    return this._decodeHtml(
      String(value || '')
        .replace(/<br\s*\/?\s*>/gi, '\n')
        .replace(/<[^>]+>/g, ' ')
    )
      .replace(/\s+/g, ' ')
      .trim();
  },

  _decryptPackedJson: function(packed, key) {
    packed = String(packed || '');
    key = String(key || '');
    if (packed.length <= 16 || key.length !== 16) return null;
    let ivText = packed.slice(0, 16);
    let cipherHex = packed.slice(16);

    try {
      if (typeof require === 'function') {
        let crypto = require('crypto');
        let BufferClass = require('buffer').Buffer;
        let decipher = crypto.createDecipheriv(
          'aes-128-cbc',
          BufferClass.from(key, 'utf8'),
          BufferClass.from(ivText, 'utf8')
        );
        let plain = BufferClass.concat([
          decipher.update(BufferClass.from(cipherHex, 'hex')),
          decipher.final()
        ]).toString('utf8');
        return this._parseJson(plain);
      }
    } catch (e) {}

    try {
      if (
        typeof CryptoJS !== 'undefined' &&
        CryptoJS.AES &&
        CryptoJS.enc &&
        CryptoJS.mode &&
        CryptoJS.pad
      ) {
        let cipherParams = CryptoJS.lib.CipherParams.create({
          ciphertext: CryptoJS.enc.Hex.parse(cipherHex)
        });
        let decrypted = CryptoJS.AES.decrypt(
          cipherParams,
          CryptoJS.enc.Utf8.parse(key),
          {
            iv: CryptoJS.enc.Utf8.parse(ivText),
            mode: CryptoJS.mode.CBC,
            padding: CryptoJS.pad.Pkcs7
          }
        );
        return this._parseJson(decrypted.toString(CryptoJS.enc.Utf8));
      }
    } catch (e) {}

    return null;
  },

  _parseWebDetail: function(html) {
    html = String(html || '');
    let titleMatch = html.match(/<h6[^>]*\btitle=(['"])([\s\S]*?)\1/i);
    let picMatch = html.match(
      /comicParticulars-left-img[\s\S]*?<img[^>]*(?:data-src|src)=(['"])([\s\S]*?)\1/i
    );
    let contentMatch = html.match(
      /<p[^>]*class=(['"])[^'"]*\bintro\b[^'"]*\1[^>]*>([\s\S]*?)<\/p>/i
    );
    let updatedMatch = html.match(
      /最後更新：<\/span>\s*<span[^>]*>([\s\S]*?)<\/span>/i
    );
    let statusMatch = html.match(
      /狀態：<\/span>\s*<span[^>]*>([\s\S]*?)<\/span>/i
    );
    let startMatch = html.match(/\/chapter\/([0-9a-f-]+)/i);
    let keyMatch = html.match(/var\s+ccz\s*=\s*['"]([^'"]+)['"]/i);
    let dntsMatch = html.match(/id=['"]dnt['"][^>]*value=['"]([^'"]+)/i);
    let authors = [];
    let authorPattern = /href=(['"])\/author\/[^'"]+\/comics\1[^>]*>([\s\S]*?)<\/a>/gi;
    let match;
    while ((match = authorPattern.exec(html))) {
      let author = this._stripHtml(match[2]);
      if (author && !authors.includes(author)) authors.push(author);
    }
    let tags = [];
    let tagPattern = /href=(['"])\/comics\?theme=[^'"]+\1[^>]*>([\s\S]*?)<\/a>/gi;
    while ((match = tagPattern.exec(html))) {
      let tag = this._stripHtml(match[2]).replace(/^#/, '');
      if (tag && !tags.includes(tag)) tags.push(tag);
    }

    return {
      title: titleMatch ? this._decodeHtml(titleMatch[2]).trim() : '',
      pic: picMatch ? this._decodeHtml(picMatch[2]).trim() : '',
      content: contentMatch ? this._stripHtml(contentMatch[2]) : '',
      updated: updatedMatch ? this._stripHtml(updatedMatch[1]) : '',
      status: statusMatch ? this._stripHtml(statusMatch[1]) : '',
      authors: authors,
      tags: tags,
      startUuid: startMatch ? startMatch[1] : '',
      chapterKey: keyMatch ? keyMatch[1] : '',
      dnts: dntsMatch ? dntsMatch[1] : '3'
    };
  },

  _fetchWebDetail: async function(comicId) {
    let url = this._webHost + '/comic/' + encodeURIComponent(comicId);
    let html = await request(url, {
      headers: this._webHeaders,
      timeout: this.timeout
    });
    let detail = this._parseWebDetail(html);
    detail.url = url;
    return detail;
  },

  _fetchWebChapterGroups: async function(comicId, detail) {
    if (!detail || !detail.chapterKey) return [];
    let response = await request(
      this._webHost + '/comicdetail/' + encodeURIComponent(comicId) + '/chapters',
      {
        headers: {
          ...this._webHeaders,
          Referer: detail.url,
          dnts: detail.dnts || '3'
        },
        timeout: this.timeout
      }
    );
    let payload = this._parseJson(response);
    let decoded = this._decryptPackedJson(
      payload?.results,
      detail.chapterKey
    );
    let groups = decoded?.build?.groups || {};
    let result = [];
    for (let groupKey in groups) {
      let group = groups[groupKey] || {};
      let chapters = (group.chapters || [])
        .map(chapter => ({
          name: chapter.name || '章节',
          uuid: chapter.uuid || chapter.id || ''
        }))
        .filter(chapter => chapter.uuid);
      if (chapters.length > 0) {
        result.push({
          name: group.name || groupKey || '拷贝漫画',
          chapters: chapters
        });
      }
    }
    return result;
  },

  _fetchWebChapterImages: async function(comicId, chapterId) {
    let url =
      this._webHost +
      '/comic/' +
      encodeURIComponent(comicId) +
      '/chapter/' +
      encodeURIComponent(chapterId);
    let html = await request(url, {
      headers: {
        ...this._webHeaders,
        Referer: this._webHost + '/comic/' + encodeURIComponent(comicId)
      },
      timeout: this.timeout
    });
    let keyMatch = String(html || '').match(
      /var\s+cct\s*=\s*['"]([^'"]+)['"]/i
    );
    let contentMatch = String(html || '').match(
      /var\s+contentKey\s*=\s*['"]([^'"]*)['"]/i
    );
    if (!keyMatch || !contentMatch || !contentMatch[1]) return [];
    let decoded = this._decryptPackedJson(contentMatch[1], keyMatch[1]);
    if (!Array.isArray(decoded)) return [];
    return decoded
      .map(item => (typeof item === 'string' ? item : item?.url || ''))
      .filter(Boolean);
  },

  _pythonString: function(text, key) {
    let pattern = new RegExp(
      "'" + key + "': '((?:\\\\.|[^'])*)'"
    );
    let match = String(text || '').match(pattern);
    return match
      ? match[1]
          .replace(/\\'/g, "'")
          .replace(/\\"/g, '"')
          .replace(/\\\\/g, '\\')
      : '';
  },

  _parseWebComicList: function(html) {
    let match = String(html || '').match(
      /<div[^>]*class=["'][^"']*\bexemptComic-box\b[^"']*["'][^>]*\blist=(["'])([\s\S]*?)\1/i
    );
    if (!match) return [];

    let raw = this._decodeHtml(match[2]).trim();
    if (!raw || raw === '[]' || !raw.startsWith('[{')) return [];
    raw = raw.slice(2, raw.endsWith('}]') ? -2 : undefined);
    raw = raw.replace(
      /\}, \{'path_word': /g,
      "\u0000'path_word': "
    );

    return raw
      .split('\u0000')
      .map(chunk => {
        let pathWord = this._pythonString(chunk, 'path_word');
        let name = this._pythonString(chunk, 'name');
        let cover = this._pythonString(chunk, 'cover');
        let statusMatch = chunk.match(/'status':\s*([0-9]+)/);
        let authorBlock = chunk.match(/'author':\s*\[([\s\S]*?)\]\s*$/);
        let author = authorBlock
          ? this._pythonString(authorBlock[1], 'name')
          : '';
        let status = statusMatch ? Number(statusMatch[1]) : -1;
        let statusText =
          status === 1 ? '已完结' : status === 2 ? '短篇' : '连载中';
        return {
          title: name,
          pic_url: cover,
          desc: [author, statusText].filter(Boolean).join(' · '),
          url: pathWord
        };
      })
      .filter(item => item.title && item.url);
  },

  _buildFilters: function(themes) {
    let filters = this.filter;
    if (!Array.isArray(themes) || themes.length < 1) return filters;
    return {
      classify: [
        {
          key: 'theme',
          name: '题材',
          value: [
            { n: '全部', v: '' },
            ...themes.map(item => ({
              n: item.name,
              v: item.path_word
            }))
          ]
        },
        ...filters.classify.slice(1)
      ]
    };
  },

  class_parse: async function() {
    let source = this.rule || this;
    let filters = source.filter;
    try {
      let data = await source._api('/api/v3/h5/filter/comic/tags');
      filters = source._buildFilters(data.results?.theme || []);
    } catch (e) {
      if (typeof log === 'function') {
        log('[拷贝漫画] 分类筛选初始化失败，使用内置数据: ' + e.message);
      }
    }
    return {
      class: [
        { type_name: '分类', type_id: 'classify' },
        { type_name: '最近更新', type_id: 'recent' },
        { type_name: '热门排行', type_id: 'popular' },
        { type_name: '完结漫画', type_id: 'finish' }
      ],
      filters: filters,
      filter_def: source.filter_def
    };
  },

  推荐: async function() {
    try {
      let source = this.rule || this;
      let data = await source._api('/api/v3/h5/homeIndex');
      let results = data.results || {};
      let all = [];
      let sections = {
        推荐: results.recComics?.list || [],
        热门: results.hotComics || [],
        最新: results.newComics || [],
        完结: results.finishComics?.list || []
      };
      for (let key in sections) {
        let list = sections[key];
        list.forEach(item => {
          let comic = item.comic || item;
          all.push({
            title: comic.name || '未知',
            pic_url: comic.cover || '',
            desc: comic.author?.[0]?.name || '',
            url: comic.path_word || ''
          });
        });
      }
      return all;
    } catch (e) {
      return [];
    }
  },

  一级: async function(tid, pg, filter, extend) {
    tid = tid || 'classify';
    pg = Number(pg || 1);
    extend = extend || {};
    let offset = (pg - 1) * 50;
    try {
      let source = this.rule || this;
      let ordering = '-datetime_updated';
      let theme = '';
      let region = '';
      let status = '';

      if (tid === 'popular') {
        ordering = '-popular';
      } else if (tid === 'finish') {
        status = '1';
      } else if (tid === 'classify') {
        theme = String(extend.theme || extend.class || '');
        region = String(extend.region ?? extend.area ?? '');
        status = String(extend.status ?? '');
        ordering = String(extend.ordering || '-datetime_updated');
      }

      let params = [
        'ordering=' + encodeURIComponent(ordering),
        'offset=' + offset,
        'limit=50'
      ];
      if (theme) params.push('theme=' + encodeURIComponent(theme));
      if (region !== '') params.push('region=' + encodeURIComponent(region));
      if (status !== '') params.push('status=' + encodeURIComponent(status));

      let html = await request(
        source._webHost + '/comics?' + params.join('&'),
        {
          headers: source._webHeaders,
          timeout: source.timeout
        }
      );
      return source._parseWebComicList(html);
    } catch (e) {
      if (typeof log === 'function') {
        log('[拷贝漫画] 分类列表加载失败: ' + e.message);
      }
      return [];
    }
  },

  二级: async function(ids) {
    let comicId = Array.isArray(ids) ? ids[0] : ids;
    comicId = String(comicId || '').trim();
    let source = this.rule || this;
    let comic = null;
    let chapterGroups = [];
    let webDetail = null;

    try {
      let data = await source._api(
        `/api/v3/comic2/${comicId}?in_mainland=true&platform=3`
      );
      if (source._apiSuccess(data) && data.results?.comic) {
        comic = data.results.comic;
        let groups = data.results.groups || {};
        for (let groupKey in groups) {
          let group = groups[groupKey] || {};
          let path = group.path_word || groupKey;
          let chapters = [];
          let offset = 0;
          let total = 1;

          while (offset < total) {
            let chapterData = await source._api(
              `/api/v3/comic/${comicId}/group/${path}/chapters?limit=100&offset=${offset}&in_mainland=true`
            );
            if (!source._apiSuccess(chapterData)) break;
            let list = chapterData.results?.list || [];
            list.forEach(chapter => {
              if (chapter.uuid) {
                chapters.push({
                  name:
                    chapter.name ||
                    '第' +
                      (chapter.sort === undefined ? chapters.length + 1 : chapter.sort) +
                      '话',
                  uuid: chapter.uuid
                });
              }
            });
            total = Number(chapterData.results?.total || chapters.length);
            if (list.length < 100) break;
            offset += 100;
          }

          if (chapters.length > 0) {
            chapterGroups.push({
              name: group.name || groupKey || '拷贝漫画',
              chapters: chapters
            });
          }
        }
      }
    } catch (e) {
      if (typeof log === 'function') {
        log('[拷贝漫画] App 详情接口失败，准备切换网页详情: ' + e.message);
      }
    }

    if (!comic || chapterGroups.length < 1) {
      try {
        webDetail = await source._fetchWebDetail(comicId);
        if (chapterGroups.length < 1) {
          chapterGroups = await source._fetchWebChapterGroups(
            comicId,
            webDetail
          );
        }
      } catch (e) {
        if (typeof log === 'function') {
          log('[拷贝漫画] 网页详情回退失败: ' + e.message);
        }
      }
    }

    if (
      chapterGroups.length < 1 &&
      webDetail &&
      webDetail.startUuid
    ) {
      chapterGroups.push({
        name: '拷贝漫画',
        chapters: [{ name: '开始阅读', uuid: webDetail.startUuid }]
      });
    }

    let playFrom = chapterGroups
      .map(group => {
        let name = group.name || '默认';
        return /漫画|图片|章节|阅读/.test(name)
          ? name
          : '拷贝漫画-' + name;
      })
      .join('$$$');
    let playUrl = chapterGroups
      .map(group =>
        group.chapters
          .map(chapter => {
            let name = String(chapter.name || '章节')
              .replace(/#/g, '＃')
              .replace(/\$/g, '＄');
            return name + '$' + comicId + '@' + chapter.uuid;
          })
          .join('#')
      )
      .join('$$$');
    let authors = comic?.author?.map(author => author.name).filter(Boolean) ||
      webDetail?.authors || [];
    let tags = comic?.theme?.map(theme => theme.name).filter(Boolean) ||
      webDetail?.tags || [];
    let status = comic?.status?.display || webDetail?.status || '';
    let updated = comic?.datetime_updated || webDetail?.updated || '';

    return {
      vod_id: comicId,
      vod_name: comic?.name || webDetail?.title || comicId || '未知',
      vod_pic: comic?.cover || webDetail?.pic || '',
      vod_content: comic?.brief || webDetail?.content || '暂无简介',
      vod_author: authors.join(', '),
      vod_class: tags.join(', '),
      vod_area: comic?.region?.display || '',
      vod_remarks: [status, updated].filter(Boolean).join(' · '),
      vod_play_from: playFrom || '拷贝漫画',
      vod_play_url: playUrl
    };
  },

  搜索: async function(wd) {
    try {
      let source = this.rule || this;
      let data = await source._api(
        `/api/v3/search/comic?limit=30&offset=0&q=${encodeURIComponent(wd)}`
      );
      let list = data.results?.list || [];
      return list.map(item => {
        let comic = item.comic || item;
        return {
          title: comic.name || '未知',
          pic_url: comic.cover || '',
          desc: comic.author?.[0]?.name || '',
          url: comic.path_word || ''
        };
      });
    } catch (e) {
      return [];
    }
  },

  lazy: async function(flag, id) {
    let source = this.rule || this;
    let rawId = String(id || '').trim();
    let comicId = '';
    let chapterId = '';
    let urlMatch = rawId.match(/\/comic\/([^/]+)\/chapter\/([^/?#]+)/i);
    if (urlMatch) {
      comicId = decodeURIComponent(urlMatch[1]);
      chapterId = decodeURIComponent(urlMatch[2]);
    } else {
      let separator = rawId.indexOf('@');
      if (separator > 0) {
        comicId = rawId.slice(0, separator);
        chapterId = rawId.slice(separator + 1);
      } else {
        chapterId = rawId;
      }
    }

    let images = [];
    try {
      if (comicId && chapterId) {
        let data = await source._api(
          `/api/v3/comic/${comicId}/chapter2/${chapterId}?in_mainland=true`
        );
        let chapter = source._apiSuccess(data)
          ? data.results?.chapter
          : null;
        if (chapter) {
          let urls = chapter.contents?.map(content => content.url) || [];
          let orders = chapter.words || [];
          images = new Array(urls.length);
          for (let i = 0; i < urls.length; i++) {
            let index = Number(orders[i]);
            if (!Number.isInteger(index) || index < 0 || index >= urls.length) {
              index = i;
            }
            images[index] = urls[i];
          }
          images = images.filter(Boolean);
        }
      }
    } catch (e) {}

    if (images.length < 1 && comicId && chapterId) {
      try {
        images = await source._fetchWebChapterImages(comicId, chapterId);
      } catch (e) {}
    }

    return {
      parse: 0,
      url: images.length > 0 ? 'pics://' + images.join('&&') : ''
    };
  },

  settings: {
    clear_device: {
      title: '清除设备信息（遇到问题点此）',
      type: 'callback',
      buttonText: '点击清除',
      callback: function() {
        this._saveData('deviceinfo', null);
        this._saveData('device', null);
        this._saveData('pseudoid', null);
        this._saveData('token', null);
        return '已清除，请重新打开源';
      }
    }
  }
};
