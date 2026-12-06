/*
@header({
  title: 'CainFun',
  '类型': '影视',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds'
})
*/

var rule = {
  类型: '影视',
  title: 'CainFun',
  version: "1.0.2",
  host: 'http://47.107.125.30:870',
  homeUrl: '/',
  url: '/cainfun-api/video/classify/search?category=fyclass&year=全部&page=fypage',
  searchUrl: '/cainfun-api/video/search?key=**&isStrict=0&page=fypage&size=27&preview=0',
  searchable: 2,
  quickSearch: 0,
  filterable: 1,
  timeout: 8000,
  headers: {
    'User-Agent': 'okhttp/4.12.0'
  },
  class_name: '分类&最近更新&随机推荐&排期表',
  class_url: 'classify&recent&random&schedule',
  play_parse: true,
  limit: 27,
  double: true,
  filter: {
    classify: [
      {
        key: 'cateId',
        name: '类型',
        value: [
          { n: '全部', v: '全部' },
          { n: '搞笑', v: '搞笑' },
          { n: '冒险', v: '冒险' },
          { n: '热血', v: '热血' },
          { n: '励志', v: '励志' },
          { n: '恋爱', v: '恋爱' },
          { n: '日常', v: '日常' },
          { n: '战斗', v: '战斗' },
          { n: '奇幻', v: '奇幻' },
          { n: '校园', v: '校园' },
          { n: '科幻', v: '科幻' },
          { n: '运动', v: '运动' },
          { n: '竞技', v: '竞技' },
          { n: '后宫', v: '后宫' },
          { n: '悬疑', v: '悬疑' },
          { n: '百合', v: '百合' },
          { n: '音乐', v: '音乐' },
          { n: '治愈', v: '治愈' },
          { n: '泡面番', v: '泡面番' },
          { n: '青春', v: '青春' },
          { n: '爱情', v: '爱情' },
          { n: '剧情', v: '剧情' },
          { n: '推理', v: '推理' },
          { n: '耽美', v: '耽美' },
          { n: '职场', v: '职场' },
          { n: '轻小说', v: '轻小说' }
        ]
      },
      {
        key: 'year',
        name: '年份',
        value: [
          { n: '全部', v: '全部' },
          { n: '2026', v: '2026' },
          { n: '2025', v: '2025' },
          { n: '2024', v: '2024' },
          { n: '2023', v: '2023' },
          { n: '2022', v: '2022' },
          { n: '2021', v: '2021' },
          { n: '2020', v: '2020' },
          { n: '2019', v: '2019' },
          { n: '2018', v: '2018' },
          { n: '2017', v: '2017' },
          { n: '2016', v: '2016' },
          { n: '2015', v: '2015' },
          { n: '2014', v: '2014' },
          { n: '2013', v: '2013' },
          { n: '2012', v: '2012' },
          { n: '2011', v: '2011' },
          { n: '2010', v: '2010' },
          { n: '2009', v: '2009' },
          { n: '2008', v: '2008' },
          { n: '2007', v: '2007' },
          { n: '2006', v: '2006' },
          { n: '2005', v: '2005' },
          { n: '2004', v: '2004' },
          { n: '2003', v: '2003' },
          { n: '2002', v: '2002' },
          { n: '2001', v: '2001' },
          { n: '2000', v: '2000' },
          { n: '1999', v: '1999' },
          { n: '1998', v: '1998' },
          { n: '1997', v: '1997' },
          { n: '1996', v: '1996' },
          { n: '1995', v: '1995' },
          { n: '1994', v: '1994' },
          { n: '1993', v: '1993' },
          { n: '1992', v: '1992' },
          { n: '1991', v: '1991' },
          { n: '1990', v: '1990' },
          { n: '1989', v: '1989' },
          { n: '1988', v: '1988' },
          { n: '1987', v: '1987' },
          { n: '1986', v: '1986' },
          { n: '1985', v: '1985' },
          { n: '1984', v: '1984' }
        ]
      }
    ],
    schedule: [
      {
        key: 'weekday',
        name: '星期',
        value: [
          { n: '今天', v: '' },
          { n: '周一', v: '1' },
          { n: '周二', v: '2' },
          { n: '周三', v: '3' },
          { n: '周四', v: '4' },
          { n: '周五', v: '5' },
          { n: '周六', v: '6' },
          { n: '周日', v: '7' }
        ]
      }
    ]
  },

  _serverListUrl: 'http://frontend-static.kurte.cn/server_list_v2.json',
  _fixedDeviceTail: '08:8B:1F:6F:4D:92:11:4C:B5:73:3E:29:1E:67:E6:95:D6:34:35:95:',
  _rsaKey: 'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAqVC5iaVc/IX9NVB2uLeyXT19pJiSFDXEmBauh5Sx1KpFQQmkEhw7XQpJSMjMLnS8Do3s203LYiwZfT65Au4R70AnKzNIEoJmJYmt9+i29iZ67Sk4CFNb5aVskRBPXzgtqGQQtm8uUhh5OShjbZF7wD+WHOIV8iT7ILGol0YWQTWse5VHfDy614jEk6b8qIy6SP13WWOPObiuraQukeUr1eUb3kyhHgK2skfXuuSfz5LVR/0PKFRJecOu/JhZY+FjmYIiJSA1wbYROZBJhQ15Amp/JY7z1eI+usTYH6q1jVY3BcrM9rN3qKeSEOhrCP5llREZLiZ9QDVyQqZwKTKk4wIDAQAB',
  _rsaModulusHex: 'a950b989a55cfc85fd355076b8b7b25d3d7da498921435c49816ae8794b1d4aa454109a4121c3b5d0a4948c8cc2e74bc0e8decdb4dcb622c197d3eb902ee11ef40272b33481282662589adf7e8b6f6267aed293808535be5a56c91104f5f382da86410b66f2e5218793928636d917bc03f961ce215f224fb20b1a89746164135ac7b95477c3cbad788c493a6fca88cba48fd7759638f39b8aeada42e91e52bd5e51bde4ca11e02b6b247d7bae49fcf92d547fd0f28544979c3aefc985963e163998222252035c1b611399049850d79026a7f258ef3d5e23ebac4d81faab58d563705caccf6b377a8a79210e86b08fe659511192e267d40357242a6702932a4e3',
  _rsaExponentHex: '010001',
  _rsaKeyBytes: 256,
  _apiHost: '',
  _token: '',
  _tokenAt: 0,

  _uuid: function () {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  },

  _utf8Bytes: function (text) {
    if (typeof TextEncoder !== 'undefined') {
      return Array.from(new TextEncoder().encode(String(text || '')));
    }
    return Array.from(Buffer.from(String(text || ''), 'utf8'));
  },

  _randomNonZeroBytes: function (length) {
    const bytes = new Uint8Array(length);
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < bytes.length; i++) {
        bytes[i] = Math.floor(Math.random() * 256);
      }
    }
    for (let i = 0; i < bytes.length; i++) {
      while (bytes[i] === 0) {
        bytes[i] = Math.floor(Math.random() * 255) + 1;
      }
    }
    return Array.from(bytes);
  },

  _bytesToBigInt: function (bytes) {
    let hex = '';
    bytes.forEach(function (byte) {
      hex += Number(byte).toString(16).padStart(2, '0');
    });
    return BigInt('0x' + (hex || '0'));
  },

  _bigIntToBytes: function (value, length) {
    let hex = value.toString(16);
    if (hex.length % 2) {
      hex = '0' + hex;
    }
    const bytes = [];
    for (let i = 0; i < hex.length; i += 2) {
      bytes.push(parseInt(hex.slice(i, i + 2), 16));
    }
    while (bytes.length < length) {
      bytes.unshift(0);
    }
    return bytes.slice(-length);
  },

  _modPow: function (base, exponent, modulus) {
    let result = 1n;
    base = base % modulus;
    while (exponent > 0n) {
      if (exponent & 1n) {
        result = (result * base) % modulus;
      }
      exponent = exponent >> 1n;
      base = (base * base) % modulus;
    }
    return result;
  },

  _bytesToBase64: function (bytes) {
    if (typeof Buffer !== 'undefined') {
      return Buffer.from(bytes).toString('base64');
    }
    let binary = '';
    bytes.forEach(function (byte) {
      binary += String.fromCharCode(byte);
    });
    return btoa(binary);
  },

  _rsaEncrypt: function (text) {
    const data = rule._utf8Bytes(text);
    const keyLength = rule._rsaKeyBytes;
    if (data.length > keyLength - 11) {
      throw new Error('CainFun RSA 加密数据过长');
    }
    const padding = rule._randomNonZeroBytes(keyLength - data.length - 3);
    const block = [0, 2].concat(padding, [0], data);
    const encrypted = rule._modPow(
      rule._bytesToBigInt(block),
      BigInt('0x' + rule._rsaExponentHex),
      BigInt('0x' + rule._rsaModulusHex)
    );
    return rule._bytesToBase64(rule._bigIntToBytes(encrypted, keyLength));
  },

  _desDecrypt: function (text) {
    const key = CryptoJS.enc.Utf8.parse('cainfun@');
    const ciphertext = CryptoJS.enc.Base64.parse(String(text || '').trim());
    const decrypted = CryptoJS.DES.decrypt({ ciphertext: ciphertext }, key, {
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7
    });
    const result = decrypted.toString(CryptoJS.enc.Utf8);
    if (!result) {
      throw new Error('CainFun DES 解密为空');
    }
    return result;
  },

  _parseEncryptedJson: function (text, label) {
    try {
      return JSON.parse(rule._desDecrypt(text));
    } catch (e) {
      log('[CainFun] ' + (label || '接口') + ' 解密或 JSON 解析失败: ' + e.message);
      throw e;
    }
  },

  _ensureHost: async function () {
    if (rule._apiHost) {
      return rule._apiHost;
    }
    try {
      const text = await request(rule._serverListUrl, { headers: rule.headers, timeout: rule.timeout });
      const json = JSON.parse(text);
      const hosts = Array.isArray(json.server) ? json.server : [];
      rule._apiHost = String(hosts[0] || rule.host).replace(/\/+$/, '');
    } catch (e) {
      log('[CainFun] server_list_v2 获取失败，回退内置 host: ' + e.message);
      rule._apiHost = String(rule.host || '').replace(/\/+$/, '');
    }
    return rule._apiHost;
  },

  _ensureToken: async function (force) {
    const now = Date.now();
    if (!force && rule._token && now - rule._tokenAt < 45 * 60 * 1000) {
      return rule._token;
    }
    const host = await rule._ensureHost();
    const os = rule._uuid();
    const es = rule._rsaEncrypt(os + rule._fixedDeviceTail);
    const url = host + '/bootup?os=' + encodeURIComponent(os) + '&es=' + encodeURIComponent(es);
    const raw = await request(url, { headers: rule.headers, timeout: rule.timeout });
    const json = rule._parseEncryptedJson(raw, 'bootup');
    const data = json && json.data && json.data.token ? json.data : json;
    if (!data || !data.token) {
      throw new Error('CainFun bootup 未返回 token');
    }
    rule._token = data.token;
    rule._tokenAt = now;
    return rule._token;
  },

  _apiHeaders: async function () {
    const token = await rule._ensureToken(false);
    const os = rule._uuid();
    return {
      Token: token,
      OS: os,
      ES: rule._rsaEncrypt(os + '&' + Date.now().toString()),
      AppVersion: '1.21.1',
      AppCode: '34',
      Platform: 'Platform',
      'User-Agent': 'okhttp/4.12.0'
    };
  },

  _api: async function (path, label, retry) {
    const host = await rule._ensureHost();
    const headers = await rule._apiHeaders();
    const raw = await request(host + path, { headers: headers, timeout: rule.timeout });
    const json = rule._parseEncryptedJson(raw, label || path);
    if (!retry && json && (json.code === 401 || json.code === 403)) {
      rule._token = '';
      await rule._ensureToken(true);
      return await rule._api(path, label, true);
    }
    return json && Object.prototype.hasOwnProperty.call(json, 'data') ? json.data : json;
  },

  _array: function (value) {
    return Array.isArray(value) ? value : [];
  },

  _videoOf: function (item) {
    if (!item) {
      return {};
    }
    return item.video || item;
  },

  _videoId: function (item) {
    const video = rule._videoOf(item);
    return item.video_id || video.video_id || video.id || item.id || '';
  },

  _picOf: function (video) {
    return video.cycle_img || video.vertical_poster || video.cover_url || video.horizontal_poster || video.surface_plot || '';
  },

  _mapVideos: function (items) {
    return rule._array(items).map(function (item) {
      const video = rule._videoOf(item);
      const id = rule._videoId(item);
      return {
        title: String(video.title || ''),
        pic_url: String(rule._picOf(video)),
        desc: String(video.note || video.year || ''),
        content: String(video.introduce || video.alias || ''),
        url: String(id)
      };
    }).filter(function (it) {
      return it.title && it.url;
    });
  },

  _safePlayName: function (name) {
    return String(name || '未命名').replace(/[#$/]/g, ' ').trim() || '未命名';
  },

  _todayCainWeek: function () {
    const day = new Date().getDay();
    return day === 0 ? 7 : day;
  },

  _buildFilters: function (initData) {
    const categories = ['全部'].concat(rule._array(initData && initData.category));
    const years = ['全部'].concat(rule._array(initData && initData.year));
    const uniq = function (arr) {
      const seen = {};
      return arr.filter(function (it) {
        const key = String(it || '');
        if (!key || seen[key]) {
          return false;
        }
        seen[key] = true;
        return true;
      });
    };
    return {
      classify: [
        {
          key: 'cateId',
          name: '类型',
          value: uniq(categories).map(function (it) {
            return { n: String(it), v: String(it) };
          })
        },
        {
          key: 'year',
          name: '年份',
          value: uniq(years).map(function (it) {
            return { n: String(it), v: String(it) };
          })
        }
      ],
      schedule: rule.filter.schedule
    };
  },

  class_parse: async function () {
    let filters = rule.filter;
    try {
      const initData = await rule._api('/cainfun-api/video/classify/init', '分类初始化');
      filters = rule._buildFilters(initData);
    } catch (e) {
      log('[CainFun] 动态分类筛选获取失败，使用内置筛选: ' + e.message);
    }
    return {
      class: [
        { type_name: '分类', type_id: 'classify' },
        { type_name: '最近更新', type_id: 'recent' },
        { type_name: '随机推荐', type_id: 'random' },
        { type_name: '排期表', type_id: 'schedule' }
      ],
      filters: filters
    };
  },

  推荐: async function () {
    const result = [];
    try {
      result.push.apply(result, rule._mapVideos(await rule._api('/cainfun-api/video/recommend_video', '首页推荐')));
    } catch (e) {
      log('[CainFun] recommend_video 失败: ' + e.message);
    }
    try {
      result.push.apply(result, rule._mapVideos(await rule._api('/cainfun-api/video/recently_update', '最近更新')));
    } catch (e) {
      log('[CainFun] recently_update 失败: ' + e.message);
    }
    if (result.length < 1) {
      result.push.apply(result, rule._mapVideos(await rule._api('/cainfun-api/video/random_video', '随机推荐')));
    }
    return setResult(result);
  },

  一级: async function (tid, pg, filter, extend) {
    tid = tid || 'classify';
    pg = Number(pg || 1);
    extend = extend || {};
    if (tid === 'recent') {
      if (pg > 1) {
        return setResult([]);
      }
      return setResult(rule._mapVideos(await rule._api('/cainfun-api/video/recently_update', '最近更新')));
    }
    if (tid === 'random') {
      if (pg > 1) {
        return setResult([]);
      }
      return setResult(rule._mapVideos(await rule._api('/cainfun-api/video/random_video', '随机推荐')));
    }
    if (tid === 'schedule') {
      if (pg > 1) {
        return setResult([]);
      }
      const weekday = Number(extend.weekday || rule._todayCainWeek());
      const data = await rule._api('/cainfun-api/video/scheduling', '排期表');
      const videos = [];
      rule._array(data).forEach(function (item) {
        if (Number(item.day) === weekday) {
          videos.push.apply(videos, rule._array(item.videos));
        }
      });
      return setResult(rule._mapVideos(videos));
    }
    const category = encodeURIComponent(extend.cateId || extend.category || '全部');
    const year = encodeURIComponent(extend.year || '全部');
    const page = Math.max(0, pg - 1);
    const path = '/cainfun-api/video/classify/search?category=' + category + '&year=' + year + '&page=' + page;
    return setResult(rule._mapVideos(await rule._api(path, '分类列表')));
  },

  二级: async function (ids) {
    const id = Array.isArray(ids) ? ids[0] : ids;
    const detailData = await rule._api('/cainfun-api/video/detail/' + encodeURIComponent(id), '详情');
    const video = (detailData && detailData.video) || detailData || {};
    const routeData = await rule._api('/cainfun-api/video/route/' + encodeURIComponent(id), '线路');
    const tabs = [];
    const lists = [];
    rule._array(routeData).forEach(function (line, index) {
      const source = line.live_source;
      const tabName = line.live_source_name || ('线路' + (source || index + 1));
      const episodes = rule._array(line.data).map(function (ep) {
        const name = rule._safePlayName(ep.name || ('第' + ep.sort + '集'));
        const sort = ep.sort || '';
        return name + '$' + [id, sort, source || ep.live_source || ''].join('@@');
      }).filter(function (it) {
        return !it.startsWith('$');
      });
      if (episodes.length > 0) {
        tabs.push(tabName);
        lists.push(episodes.join('#'));
      }
    });
    return {
      vod_id: String(id),
      vod_name: String(video.title || ''),
      vod_pic: String(rule._picOf(video)),
      type_name: String(video.label || ''),
      vod_remarks: String(video.note || ''),
      vod_year: String(video.year || ''),
      vod_area: String(video.region || ''),
      vod_actor: String(video.actors || ''),
      vod_director: String(video.directors || ''),
      vod_content: String(video.introduce || video.alias || ''),
      vod_play_from: tabs.join('$$$') || 'CainFun',
      vod_play_url: lists.join('$$$')
    };
  },

  搜索: async function (wd, quick, pg) {
    pg = Math.max(0, Number(pg || 1) - 1);
    const key = encodeURIComponent(wd || '');
    const path = '/cainfun-api/video/search?key=' + key + '&isStrict=0&page=' + pg + '&size=27&preview=0';
    return setResult(rule._mapVideos(await rule._api(path, '搜索')));
  },

  lazy: async function (flag, id) {
    const value = String(id || '').trim();
    if (/^https?:\/\//i.test(value)) {
      return { parse: 0, url: value, header: rule.headers };
    }
    const parts = value.split('@@');
    const videoId = parts[0] || '';
    const sort = parts[1] || '1';
    const liveSource = parts[2] || '';
    const path = '/cainfun-api/anime/request_play_url?video_id=' + encodeURIComponent(videoId) + '&sort=' + encodeURIComponent(sort) + '&live_source=' + encodeURIComponent(liveSource);
    const data = await rule._api(path, '播放地址');
    const playLine = data && data.play_line ? data.play_line : data;
    const url = playLine && playLine.url ? playLine.url : '';
    if (!url) {
      return { parse: 1, url: value };
    }
    return {
      parse: /^https?:\/\/.*\.(m3u8|mp4|flv)(\?|$)/i.test(url) ? 0 : 1,
      url: url,
      header: rule.headers
    };
  },
  play_json: [],
};
