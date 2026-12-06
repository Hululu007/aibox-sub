/*
@header({
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  title: '喵物次元',
  lang: 'ds'
})
*/

const MWCY_UA = 'Dart/3.5 (dart:io)';
const MWCY_HOST_KEY = 'mwcy_active_host';
const MWCY_DOMAIN_KEY = '6516c20a87257caa418c721caf6a8c12';
const MWCY_DATA_KEY = 'c55c019c59a9fbe196ef9fc7d2a0b351';

function mwcyClean(text) {
  return String(text || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/ig, ' ')
    .replace(/&amp;/ig, '&')
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function mwcyTrimHost(host) {
  return String(host || '').trim().replace(/\/+$/g, '');
}

function mwcyPushUnique(list, value) {
  const text = mwcyTrimHost(value);
  if (text && !list.includes(text)) list.push(text);
}

function mwcyCrypto() {
  return (typeof CryptoJS !== 'undefined' && CryptoJS) || (typeof getCryptoJS === 'function' ? getCryptoJS() : null);
}

function mwcyDecrypt(text, keyText) {
  const cryptoLib = mwcyCrypto();
  if (!cryptoLib || !cryptoLib.AES || !cryptoLib.enc || !cryptoLib.mode || !cryptoLib.pad) {
    throw new Error('CryptoJS unavailable');
  }
  const key = cryptoLib.enc.Utf8.parse(String(keyText || ''));
  return cryptoLib.AES.decrypt(String(text || ''), key, {
    mode: cryptoLib.mode.ECB,
    padding: cryptoLib.pad.Pkcs7,
  }).toString(cryptoLib.enc.Utf8);
}

function mwcyDecodeDomain(text) {
  const value = String(text || '').trim().replace(/^"|"$/g, '');
  if (!value) return '';
  try {
    return mwcyTrimHost(mwcyDecrypt(value, MWCY_DOMAIN_KEY));
  } catch (e) {
    return '';
  }
}

function mwcyCurrentHost() {
  return mwcyTrimHost((typeof rule !== 'undefined' && (rule._mwcy_host || rule.host)) || '');
}

function mwcyApplyHost(host, persist) {
  const value = mwcyTrimHost(host);
  if (!value || typeof rule === 'undefined') return '';
  rule._mwcy_host = value;
  rule.host = value;
  if (rule.headers) {
    rule.headers.Referer = value + '/';
  }
  if (persist !== false) {
    try {
      setItem(MWCY_HOST_KEY, value);
    } catch (e) {}
  }
  return value;
}

async function mwcyFetchText(url, options) {
  const opts = options || {};
  const method = String(opts.method || 'GET').toUpperCase();
  const headers = Object.assign({
    'User-Agent': MWCY_UA,
    'Referer': opts.referer || mwcyCurrentHost() || url,
  }, opts.headers || {});

  try {
    const resp = await req(url, {
      method: method,
      headers: headers,
      data: opts.body || opts.data || '',
      body: opts.body || opts.data || '',
      postType: opts.postType,
    });
    if (typeof resp === 'string') return resp;
    if (resp && typeof resp.content === 'string') return resp.content;
    if (resp && typeof resp.data === 'string') return resp.data;
    if (resp && typeof resp.body === 'string') return resp.body;
  } catch (e) {}

  try {
    if (method === 'POST') {
      const resp = await post(url, opts.body || opts.data || '', { headers: headers });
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
      body: opts.body || opts.data || '',
      data: opts.body || opts.data || '',
      postType: opts.postType,
    });
    return typeof resp === 'string' ? resp : String(resp || '');
  } catch (e) {}

  return '';
}

async function mwcyDiscoverHosts() {
  const hosts = [];
  const url = 'https://doh.pub/resolve?name=doh.catw.moe&type=txt';
  let text = '';
  try {
    text = await mwcyFetchText(url, {
      method: 'GET',
      referer: 'https://doh.pub/',
      headers: {
        'accept': 'application/dns-json',
        'User-Agent': 'Mozilla/5.0',
      },
    });
  } catch (e) {
    text = '';
  }

  let payload = {};
  try {
    payload = JSON.parse(text || '{}');
  } catch (e) {
    payload = {};
  }

  const answers = Array.isArray(payload.Answer) ? payload.Answer : [];
  answers.forEach((answer) => {
    String((answer && answer.data) || '')
      .replace(/^"|"$/g, '')
      .split(',')
      .map((item) => item.replace(/^"|"$/g, '').trim())
      .filter(Boolean)
      .forEach((item) => {
        const host = mwcyDecodeDomain(item);
        if (host) mwcyPushUnique(hosts, host);
      });
  });

  try {
    const saved = getItem(MWCY_HOST_KEY);
    if (saved) mwcyPushUnique(hosts, saved);
  } catch (e) {}

  mwcyPushUnique(hosts, 'http://app.nyafun.vip');
  return hosts;
}

function mwcyDecodeApiPayload(text) {
  const payload = JSON.parse(String(text || '{}'));
  const encrypted = payload && payload.data;
  if (!encrypted) throw new Error('empty encrypted data');
  return JSON.parse(mwcyDecrypt(encrypted, MWCY_DATA_KEY));
}

async function mwcyApiOnHost(host, path, options) {
  const opts = options || {};
  const url = mwcyTrimHost(host) + String(path || '');
  const headers = Object.assign({
    'User-Agent': MWCY_UA,
  }, opts.headers || {});
  const text = await mwcyFetchText(url, {
    method: opts.method || 'GET',
    body: opts.body || opts.data || '',
    postType: opts.postType,
    referer: mwcyTrimHost(host) + '/',
    headers: headers,
  });
  return mwcyDecodeApiPayload(text);
}

function mwcyBuildClassData(config) {
  const raw = (config && Array.isArray(config.ac_vod_type)) ? config.ac_vod_type : [];
  const classes = [];
  const filters = {};

  raw.forEach((item) => {
    const typeId = String((item && item.type_id) || '').trim();
    const typeName = mwcyClean((item && item.type_name) || '');
    if (!typeId || !typeName) return;

    classes.push({
      type_id: typeId,
      type_name: typeName,
    });

    const filterItems = [];
    const ext = (item && item.type_extend) || {};
    const classValues = String(ext.class || '').split(',').map(mwcyClean).filter(Boolean);
    const yearValues = String(ext.year || '').split(',').map(mwcyClean).filter((value) => /^\d{4}$|^更早$/i.test(value));

    if (classValues.length) {
      filterItems.push({
        key: 'class',
        name: '类型',
        value: [{ n: '全部', v: '' }].concat(classValues.map((value) => ({ n: value, v: value }))),
      });
    }

    if (yearValues.length) {
      filterItems.push({
        key: 'year',
        name: '年份',
        value: [{ n: '全部', v: '' }].concat(yearValues.map((value) => ({ n: value, v: value }))),
      });
    }

    filterItems.push({
      key: 'sort',
      name: '排序',
      value: [
        { n: '最新', v: '0' },
        { n: '热度最高', v: '1' },
        { n: '好评', v: '2' },
      ],
    });

    filters[typeId] = filterItems;
  });

  return {
    class: classes,
    filters: filters,
  };
}

async function mwcyLoadConfig(force) {
  if (!force && rule._mwcy_config && rule._mwcy_class_data) {
    return rule._mwcy_config;
  }

  const hosts = await mwcyDiscoverHosts();
  let lastError = null;
  for (const host of hosts) {
    try {
      const config = await mwcyApiOnHost(host, '/app/api/config?platform=android');
      const classData = mwcyBuildClassData(config);
      if (!classData.class.length) throw new Error('empty classes');
      rule._mwcy_config = config;
      rule._mwcy_class_data = classData;
      rule.class_name = classData.class.map((item) => item.type_name).join('&');
      rule.class_url = classData.class.map((item) => item.type_id).join('&');
      rule.filter = classData.filters || {};
      rule.filter_def = {};
      mwcyApplyHost(host, true);
      log('[mwcy host] ' + host);
      return config;
    } catch (e) {
      lastError = e;
      log('[mwcy host fail] ' + host + '=>' + e.message);
    }
  }

  throw lastError || new Error('no available mwcy host');
}

async function mwcyApi(path, options, retry) {
  await mwcyLoadConfig(false);
  const host = mwcyCurrentHost();
  try {
    return await mwcyApiOnHost(host, path, options || {});
  } catch (e) {
    if (retry === false) throw e;
    log('[mwcy api retry] ' + String(path || '') + '=>' + e.message);
    rule._mwcy_config = null;
    rule._mwcy_class_data = null;
    rule._mwcy_host = '';
    await mwcyLoadConfig(true);
    return await mwcyApi(path, options || {}, false);
  }
}

function mwcyPic(url) {
  return String(url || '').trim();
}

function mwcyItemToVod(item, descFallback) {
  const id = String((item && (item.id || item.vod_id)) || '').trim();
  const title = mwcyClean((item && item.vod_name) || (item && item.title) || '');
  if (!id || !title) return null;
  return {
    title: title,
    pic_url: mwcyPic((item && (item.vod_pic || item.pic)) || ''),
    desc: mwcyClean((item && (item.vod_remarks || item.vod_blurb || item.vod_class)) || descFallback || ''),
    content: mwcyClean((item && (item.vod_content || item.vod_blurb)) || ''),
    url: id,
  };
}

function mwcyPushVod(list, seen, item, descFallback) {
  const vod = mwcyItemToVod(item, descFallback);
  if (!vod || seen[vod.url]) return;
  seen[vod.url] = 1;
  list.push(vod);
}

function mwcyParseFilterObject(value) {
  if (!value) return {};
  if (typeof value === 'object') return value;
  try {
    return JSON.parse(String(value || '{}'));
  } catch (e) {
    return {};
  }
}

function mwcyFilterState(ctx, extend) {
  const state = Object.assign(
    {},
    mwcyParseFilterObject(ctx && ctx.MY_FL),
    mwcyParseFilterObject(typeof MY_FL !== 'undefined' ? MY_FL : null),
    mwcyParseFilterObject(extend)
  );
  const cleanValue = (value) => {
    const text = mwcyClean(value);
    return /^(全部|类型|年份)$/.test(text) ? '' : text;
  };
  return {
    class: cleanValue(state.class),
    year: cleanValue(state.year),
    sort: String(state.sort || '0'),
  };
}

function mwcyEncodePlay(vid, player) {
  return 'mwcy:play:' + encodeURIComponent(JSON.stringify({
    vid: String(vid || ''),
    player: String(player || ''),
  }));
}

function mwcyDecodePlay(text) {
  const value = String(text || '').trim();
  if (value.indexOf('mwcy:play:') !== 0) {
    return {
      vid: value,
      player: '',
    };
  }
  try {
    return JSON.parse(decodeURIComponent(value.slice('mwcy:play:'.length)));
  } catch (e) {
    return {
      vid: value,
      player: '',
    };
  }
}

function mwcyDirectMedia(url) {
  const value = String(url || '').trim();
  return /https?:\/\/[^'"\\\s]+?\.(?:m3u8|mp4|flv)(?:[?#][^'"\\\s]*)?$/i.test(value);
}

var rule = {
  类型: '影视',
  title: '喵物次元',
  host: 'http://app.nyafun.vip',
  url: '/app/api/content/filter?type=fyclass&page=fypage',
  filter_url: 'class={{class}}&year={{year}}&sort={{sort}}',
  searchUrl: '/app/api/search/full?q=**',
  searchable: 2,
  quickSearch: 0,
  filterable: 1,
  play_parse: true,
  timeout: 10000,
  headers: {
    'User-Agent': MWCY_UA,
    'Referer': 'http://app.nyafun.vip/',
  },
  class_name: '番剧&剧场&连载新番&国漫&欧美动漫&4K专区',
  class_url: '1&2&22&24&25&26',
  filter: {},
  filter_def: {},
  _mwcy_host: '',
  _mwcy_config: null,
  _mwcy_class_data: null,

  预处理: async function () {
    await mwcyLoadConfig(false);
  },

  class_parse: async function () {
    await mwcyLoadConfig(false);
    return rule._mwcy_class_data || {
      class: [],
      filters: {},
    };
  },

  推荐: async function () {
    const home = await mwcyApi('/app/api/home/tab/get?id=1');
    const list = [];
    const seen = {};

    (Array.isArray(home.home_swiper) ? home.home_swiper : []).forEach((item) => {
      const target = String((item && item.target) || '');
      const parts = target.split('|');
      if (parts.length < 2 || !/^\d+$/.test(String(parts[1] || '').trim())) return;
      mwcyPushVod(list, seen, {
        id: parts[1],
        vod_name: item.title,
        vod_pic: item.pic,
        vod_remarks: '推荐',
      });
    });

    (Array.isArray(home.home_content) ? home.home_content : []).forEach((section) => {
      const sectionName = mwcyClean(section && section.title);
      (Array.isArray(section && section.vods) ? section.vods : []).forEach((item) => {
        mwcyPushVod(list, seen, item, sectionName);
      });
    });

    return setResult(list);
  },

  一级: async function (tid, pg, filter, extend) {
    const page = Number(pg || 1) || 1;
    const typeId = String(tid || '1').trim() || '1';
    const fl = mwcyFilterState(this, extend || filter);
    const path = '/app/api/content/filter?type=' + encodeURIComponent(typeId) +
      '&page=' + encodeURIComponent(page) +
      '&sort=' + encodeURIComponent(fl.sort || '0') +
      '&year=' + encodeURIComponent(fl.year || '') +
      '&class=' + encodeURIComponent(fl.class || '');
    const payload = await mwcyApi(path);
    const rows = Array.isArray(payload.filter_vods) ? payload.filter_vods : [];
    return setResult(rows.map((item) => mwcyItemToVod(item)).filter(Boolean));
  },

  二级: async function (ids) {
    const id = String((Array.isArray(ids) ? ids[0] : ids) || '').trim();
    const detail = await mwcyApi('/app/api/vod/' + encodeURIComponent(id));
    const tabs = [];
    const playGroups = [];

    (Array.isArray(detail.playerData) ? detail.playerData : []).forEach((line, lineIndex) => {
      const player = String((line && line.player) || '');
      const tabName = mwcyClean((line && line.name) || player || ('线路' + (lineIndex + 1)));
      const episodes = [];
      (Array.isArray(line && line.vids) ? line.vids : []).forEach((item, index) => {
        const text = String(item || '');
        const splitIndex = text.indexOf('$');
        const name = splitIndex >= 0 ? text.slice(0, splitIndex) : ('第' + (index + 1) + '集');
        const vid = splitIndex >= 0 ? text.slice(splitIndex + 1) : text;
        if (!vid) return;
        episodes.push(mwcyClean(name) + '$' + mwcyEncodePlay(vid, player));
      });
      if (episodes.length) {
        tabs.push(tabName);
        playGroups.push(episodes.join('#'));
      }
    });

    return {
      vod_id: id,
      vod_name: mwcyClean(detail.vod_name),
      vod_pic: mwcyPic(detail.vod_pic),
      type_name: mwcyClean(detail.vod_class),
      vod_remarks: mwcyClean(detail.vod_remarks),
      vod_year: mwcyClean(detail.vod_year),
      vod_area: '',
      vod_actor: '',
      vod_director: '',
      vod_content: mwcyClean(detail.vod_content),
      vod_play_from: tabs.join('$$$'),
      vod_play_url: playGroups.join('$$$'),
    };
  },

  搜索: async function (wd, quick, pg) {
    const keyword = String(wd || '').trim();
    if (!keyword) return setResult([]);
    const payload = await mwcyApi('/app/api/search/full?q=' + encodeURIComponent(keyword));
    const rows = Array.isArray(payload.search_full) ? payload.search_full : [];
    return setResult(rows.map((item) => mwcyItemToVod(item)).filter(Boolean));
  },

  lazy: async function (flag, id) {
    const play = mwcyDecodePlay(id);
    const vid = String(play.vid || '').trim();
    if (!vid) {
      return {
        parse: 1,
        url: String(id || ''),
      };
    }

    try {
      const payload = await mwcyApi('/app/api/vod/parse', {
        method: 'POST',
        body: JSON.stringify({
          vid: vid,
          player: String(play.player || ''),
        }),
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
        },
      });
      const playUrl = String(payload.play_url || '').trim();
      if (playUrl) {
        return {
          parse: 0,
          url: playUrl,
          header: {
            'User-Agent': MWCY_UA,
          },
        };
      }
    } catch (e) {
      log('[mwcy parse fail] ' + e.message);
    }

    return {
      parse: mwcyDirectMedia(vid) ? 0 : 1,
      url: vid,
      header: {
        'User-Agent': MWCY_UA,
      },
    };
  },
};
