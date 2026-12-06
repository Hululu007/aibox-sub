/*
@header({
  类型: '影视',
  title: '橘子动漫',
  logo: 'https://r2img.nanoacg.com/favicon.png',
  lang: 'ds',
  searchable: 2,
  filterable: 1,
  quickSearch: 1
})
*/

const JZ_HOST = 'https://www.mgnacg.com';
const JZ_UA = 'Mozilla/5.0 (Linux; Android 12; 2201122C Build/SKQ1.211006.001) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/95.0.4638.74 Mobile Safari/537.36';
const JZ_HEADERS = {
  'User-Agent': JZ_UA,
  'X-Requested-With': 'XMLHttpRequest',
  Referer: JZ_HOST + '/'
};
const JZ_FILTER_NAMES = {
  类型: 'class',
  地区: 'area',
  年份: 'year',
  语言: 'lang',
  版本: 'version',
  资源: 'state',
  字母: 'letter'
};

function jzCrypto() {
  if (typeof CryptoJS !== 'undefined') return CryptoJS;
  if (typeof getCryptoJS === 'function') return getCryptoJS();
  throw new Error('CryptoJS 不可用');
}

function jzText(value) {
  return String(value === undefined || value === null ? '' : value)
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\\"/g, '"')
    .replace(/\\\//g, '/')
    .replace(/\s+/g, ' ')
    .trim();
}

function jzJson(text) {
  return typeof text === 'string' ? JSON.parse(text) : text;
}

function jzHtml(text) {
  const value = typeof text === 'string' ? text : String(text || '');
  if (value.length > 1 && value.startsWith('"') && value.endsWith('"')) {
    try {
      return JSON.parse(value);
    } catch (e) {
      return value;
    }
  }
  return value;
}

function jzAbs(url) {
  const value = String(url || '').trim();
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) return value;
  return JZ_HOST + (value.startsWith('/') ? '' : '/') + value;
}

function jzAttr(text, name) {
  const re = new RegExp(name + '="([^"]*)"');
  return (String(text || '').match(re) || [])[1] || '';
}

function jzNavGroups(html) {
  const groups = [];
  const re = /<div class="nav-swiper[^"]*"[^>]*>\s*<div class="filter-text[^"]*"[^>]*>\s*<span>([\s\S]*?)<\/span>([\s\S]*?)<ul([\s\S]*?)<\/ul>/g;
  let item;
  while ((item = re.exec(html)) !== null) {
    const name = jzText(item[1]);
    const values = [];
    const rows = String(item[3] || '').match(/<li([^>]*)>\s*<a([^>]*)>([\s\S]*?)<\/a>/g) || [];
    rows.forEach((row) => {
      const li = (row.match(/<li([^>]*)>/) || [])[1] || '';
      const a = (row.match(/<a([^>]*)>/) || [])[1] || '';
      const text = jzText((row.match(/<a[^>]*>([\s\S]*?)<\/a>/) || [])[1]);
      if (!text) return;
      values.push({
        n: text,
        v: jzAttr(li, 'data-val'),
        key: jzAttr(li, 'data-type'),
        href: jzAttr(a, 'href')
      });
    });
    if (name) groups.push({ name, values });
  }
  return groups;
}

function jzDataListType(html) {
  return (String(html || '').match(/id="dataList"[^>]*data-type="([^"]*)"/) || [])[1] || '';
}

function jzBuildFilters(groups) {
  const filters = [];
  (groups || []).forEach((group) => {
    const key = JZ_FILTER_NAMES[group.name];
    if (!key || !Array.isArray(group.values) || !group.values.length) return;
    const values = group.values.filter((item) => item.n && item.n !== '全部').map((item) => ({
      n: item.n,
      v: item.v || item.n
    }));
    filters.push({
      key: key,
      name: group.name,
      value: [{ n: '全部', v: '' }].concat(values)
    });
  });
  filters.push({
    key: 'by',
    name: '排序',
    value: [
      { n: '最近更新', v: 'time' },
      { n: '人气最高', v: 'hits' },
      { n: '评分最高', v: 'score' }
    ]
  });
  return filters;
}

async function jzCategoryPage(typeId) {
  const url = JZ_HOST + '/category/' + encodeURIComponent(typeId) + '--------1---/';
  return jzHtml(await request(url, { headers: JZ_HEADERS }));
}

async function jzLoadClassData() {
  if (rule._jzClassData) return rule._jzClassData;
  const seedHtml = await jzCategoryPage(1);
  const seedGroups = jzNavGroups(seedHtml);
  const definitions = [];
  const seen = {};

  seedGroups.forEach((group) => {
    if (group.name !== '频道' && group.name !== '分类') return;
    group.values.forEach((item) => {
      const match = String(item.href || '').match(/\/category\/(\d+)/);
      const id = match ? match[1] : '';
      if (!id || seen[id] || item.n === '迷之花园') return;
      seen[id] = true;
      definitions.push({ id: id, name: item.n });
    });
  });
  if (!definitions.length) {
    definitions.push({ id: '1', name: '动漫' });
  }

  const pages = await Promise.all(definitions.map(async (definition) => {
    try {
      const html = definition.id === '1' ? seedHtml : await jzCategoryPage(definition.id);
      return {
        definition: definition,
        typeId: jzDataListType(html) || definition.id,
        groups: jzNavGroups(html)
      };
    } catch (e) {
      return {
        definition: definition,
        typeId: definition.id,
        groups: []
      };
    }
  }));

  const baseGroups = seedGroups.filter((group) => JZ_FILTER_NAMES[group.name]);
  const classes = [];
  const filters = {};
  const filterDef = {};
  pages.forEach((page) => {
    const id = String(page.definition.id);
    classes.push({
      type_id: id,
      type_name: page.definition.name
    });
    let pageGroups = page.groups.filter((group) => JZ_FILTER_NAMES[group.name]);
    if (!pageGroups.length) pageGroups = baseGroups;
    filters[id] = jzBuildFilters(pageGroups);
    filterDef[id] = { by: 'time' };
  });

  const result = { class: classes, filters: filters, filterDef: filterDef };
  rule._jzClassData = result;
  return result;
}

async function jzVodList(typeId, page, ext) {
  const state = ext || {};
  const time = String(Math.ceil(Date.now() / 1000));
  const key = jzCrypto().MD5('DS' + time + 'DCC147D11943AF75').toString();
  const body = {
    type: String(typeId || '1'),
    page: String(page || 1),
    time: time,
    key: key,
    'class': state['class'] || state.cateId || '',
    area: state.area || '',
    year: state.year || '',
    lang: state.lang || '',
    letter: state.letter || '',
    state: state.state || '',
    version: state.version || '',
    by: state.by || state.order_by || 'time'
  };
  const query = Object.keys(body).map((name) => (
    encodeURIComponent(name) + '=' + encodeURIComponent(String(body[name]))
  )).join('&');
  const text = await request(JZ_HOST + '/index.php/api/vod', {
    method: 'POST',
    headers: Object.assign({}, JZ_HEADERS, {
      'Content-Type': 'application/x-www-form-urlencoded'
    }),
    body: query
  });
  const payload = jzJson(text);
  return Array.isArray(payload.list) ? payload.list : [];
}

function jzVodItem(item) {
  const id = String(item && item.vod_id || '').trim();
  const title = jzText(item && item.vod_name);
  if (!id || !title) return null;
  return {
    title: title,
    pic_url: String(item && item.vod_pic || ''),
    desc: jzText(item && item.vod_remarks),
    content: jzText(item && item.vod_blurb),
    url: id
  };
}

function jzMetaValue(html, label) {
  const marker = label + '：</em>';
  const start = String(html || '').indexOf(marker);
  if (start < 0) return '';
  const from = String(html).indexOf('>', start) + 1;
  const end = String(html).indexOf('</li>', from);
  if (from <= 0 || end < from) return '';
  return jzText(String(html).slice(from, end));
}

function jzDetailMeta(html, label) {
  const re = new RegExp('<strong[^>]*>' + label + '\\s*:</strong>([\\s\\S]*?)</div>');
  const value = (String(html || '').match(re) || [])[1] || '';
  return jzText(value);
}

function jzPlayLines(html) {
  const start = String(html || '').indexOf('class="anthology-tab');
  const stop = String(html || '').indexOf('star-works', start);
  if (start < 0 || stop < start) return [];
  const section = String(html).slice(start, stop);
  const listBoxIndex = section.indexOf('anthology-list-box');
  const tabSection = listBoxIndex >= 0 ? section.slice(0, listBoxIndex) : section;
  const tabs = (tabSection.match(/<a[^>]*>([\s\S]*?)<\/a>/g) || []).map((item) => (
    jzText(String(item).replace(/<span[^>]*>[\s\S]*?<\/span>/g, ''))
  ));
  const boxes = section.split(/<div class="anthology-list-box[^"]*"/).slice(1);
  const lines = [];

  boxes.forEach((rawBox, index) => {
    const ulStart = rawBox.indexOf('<ul');
    const ulEnd = rawBox.indexOf('</ul>', ulStart);
    if (ulStart < 0 || ulEnd < ulStart) return;
    const box = rawBox.slice(ulStart, ulEnd);
    const episodes = [];
    const re = /<a([^>]*)>([\s\S]*?)<\/a>/g;
    let row;
    while ((row = re.exec(box)) !== null) {
      const href = jzAbs(jzAttr(row[1], 'href'));
      const title = jzText(row[2]).replace(/[#$]/g, ' ');
      if (href && title) episodes.push(title + '$' + href);
    }
    if (episodes.length) {
      lines.push({
        title: tabs[index] || ('线路' + (index + 1)),
        episodes: episodes.join('#')
      });
    }
  });
  return lines;
}

function jzPlayerConfig(text) {
  const match = String(text || '').match(/MacPlayerConfig\.player_list\s*=\s*([\s\S]*?)\s*,\s*MacPlayerConfig\.downer_list/);
  if (!match) throw new Error('未找到播放器线路配置');
  return jzJson(match[1]);
}

function jzDecryptParsePage(html) {
  const crypto = jzCrypto();
  const configUrl = (String(html || '').match(/"url"\s*:\s*"([^"]+)"/) || [])[1];
  const prMatch = String(html || '').match(/name=["']viewport["'][^>]*id=["']([^"']+)["']/i);
  const puMatch = String(html || '').match(/charset=["']UTF-8["'][^>]*id=["']([^"']+)["']/i);
  if (!configUrl || !prMatch || !puMatch) throw new Error('解析页缺少解密参数');

  const pr = String(prMatch[1]).replace('now_', '');
  const pu = String(puMatch[1]).replace('now_', '');
  const chars = [];
  for (let i = 0; i < pu.length; i++) {
    chars.push({ id: pu.charAt(i), text: pr.charAt(i) });
  }
  chars.sort((a, b) => Number(a.id) - Number(b.id));
  const code = chars.map((item) => item.text).join('');
  const vkey = crypto.MD5(code + 'Mknacg123321').toString();
  const decrypted = crypto.AES.decrypt(configUrl, crypto.enc.Utf8.parse(vkey.substring(16)), {
    iv: crypto.enc.Utf8.parse(vkey.substring(0, 16)),
    mode: crypto.mode.CBC,
    padding: crypto.pad.Pkcs7
  });
  const url = decrypted.toString(crypto.enc.Utf8);
  if (!/^https?:\/\//i.test(url)) throw new Error('播放地址解密失败');
  return url;
}

var rule = {
  类型: '影视',
  title: '橘子动漫',
  logo: 'https://r2img.nanoacg.com/favicon.png',
  version: '1.1.0',
  host: 'https://www.mgnacg.com',
  homeUrl: '/',
  url: '/category/1--------fypage---/',
  searchUrl: '/index.php/ajax/suggest?mid=1&wd=**&limit=50',
  detailUrl: '/media/fyid/',
  searchable: 2,
  quickSearch: 1,
  filterable: 1,
  timeout: 15000,
  headers: JZ_HEADERS,
  class_name: '动漫&7月新番&1月新番&4月新番&10月新番&BD动漫&剧场版',
  class_url: '1&29&6&5&32&4&2',
  filter: {},
  filter_def: {},
  play_parse: true,
  play_json: [],
  _jzClassData: null,

  class_parse: async function () {
    const data = await jzLoadClassData();
    rule.class_name = data.class.map((item) => item.type_name).join('&');
    rule.class_url = data.class.map((item) => item.type_id).join('&');
    rule.filter = data.filters;
    rule.filter_def = data.filterDef;
    return data;
  },

  推荐: async function () {
    const rows = await jzVodList(1, this.MY_PAGE || 1, { by: 'time' });
    return rows.map(jzVodItem).filter(Boolean);
  },

  一级: async function (tid, pg, filter, extend) {
    const page = Number(this.MY_PAGE || pg || 1) || 1;
    const typeId = String(tid || this.MY_CATE || '1').trim() || '1';
    const raw = extend || filter || {};
    const ext = {
      'class': raw['class'] || raw.cateId || '',
      area: raw.area || '',
      year: raw.year || '',
      lang: raw.lang || '',
      letter: raw.letter || '',
      state: raw.state || '',
      version: raw.version || '',
      by: raw.by || raw.order_by || 'time'
    };
    const rows = await jzVodList(typeId, page, ext);
    return rows.map(jzVodItem).filter(Boolean);
  },

  二级: async function (ids) {
    const id = String((Array.isArray(ids) ? ids[0] : ids) || '').trim().replace(/[^0-9]/g, '');
    if (!id) throw new Error('缺少影片 ID');
    const html = await request(JZ_HOST + '/media/' + id + '/', { headers: JZ_HEADERS });
    const page = jzHtml(html);
    const title = jzText((page.match(/class="slide-info-title[^"]*"[^>]*>([\s\S]*?)</) || [])[1]) ||
      jzMetaValue(page, '片名');
    const lines = jzPlayLines(page);
    return {
      vod_id: id,
      vod_name: title,
      vod_pic: (page.match(/detail-pic[\s\S]{0,300}?data-src="([^"]+)"/) || [])[1] || '',
      type_name: jzMetaValue(page, '类型'),
      vod_remarks: jzMetaValue(page, '状态'),
      vod_year: jzMetaValue(page, '年份'),
      vod_area: jzMetaValue(page, '地区'),
      vod_language: jzMetaValue(page, '语言'),
      vod_actor: jzDetailMeta(page, '演员'),
      vod_director: jzDetailMeta(page, '导演'),
      vod_content: jzText((page.match(/id="height_limit"[^>]*>([\s\S]*?)<\/div>/) || [])[1]),
      vod_play_from: lines.map((line) => line.title).join('$$$'),
      vod_play_url: lines.map((line) => line.episodes).join('$$$')
    };
  },

  搜索: async function (wd, quick, pg) {
    const keyword = String(wd || this.KEY || '').trim();
    if (!keyword) return [];
    const url = JZ_HOST + '/index.php/ajax/suggest?' + [
      'mid=1',
      'wd=' + encodeURIComponent(keyword),
      'limit=50'
    ].join('&');
    const payload = jzJson(await request(url, { headers: JZ_HEADERS }));
    return (Array.isArray(payload.list) ? payload.list : []).map((item) => ({
      title: jzText(item && item.name),
      pic_url: String(item && item.pic || ''),
      desc: '',
      content: '',
      url: String(item && item.id || '')
    })).filter((item) => item.title && item.url);
  },

  lazy: async function (flag, id) {
    const playUrl = /^https?:\/\//i.test(String(id)) ? String(id) : jzAbs(id);
    const html = jzHtml(await request(playUrl, {
      headers: Object.assign({}, JZ_HEADERS, { Referer: JZ_HOST + '/' })
    }));
    const match = html.match(/r\s+player_[\s\S]*?=\s*(\{[\s\S]*?\})\s*</);
    if (!match) throw new Error('播放页未找到播放器数据');
    const player = jzJson(match[1]);
    let url = String(player.url || '');
    if (String(player.encrypt) === '1') url = unescape(url);

    if (/^https?:\/\//i.test(url) && /\.(m3u8|mp4|flv)(\?|$)/i.test(url)) {
      return { parse: 0, url: url, header: { 'User-Agent': JZ_UA } };
    }

    const configText = await request(JZ_HOST + '/static/js/playerconfig.js', {
      headers: { 'User-Agent': JZ_UA, Referer: JZ_HOST + '/' }
    });
    const players = jzPlayerConfig(configText);
    const line = players[String(player.from)];
    if (!line || !line.parse) throw new Error('线路不存在或已下线');

    if (/^1_/.test(String(player.from))) {
      const local = await request(line.parse + url, {
        headers: { 'User-Agent': JZ_UA, Referer: playUrl }
      });
      const direct = (local.match(/url:\s*"([^"]+)"/) || [])[1];
      if (!direct) throw new Error('本地线路解析失败');
      return { parse: 0, url: jzAbs(direct), header: { 'User-Agent': JZ_UA } };
    }

    const parseHtml = jzHtml(await request(line.parse + url, {
      headers: { 'User-Agent': JZ_UA, Referer: JZ_HOST + '/' }
    }));
    return {
      parse: 0,
      url: jzDecryptParsePage(parseHtml),
      header: { 'User-Agent': JZ_UA }
    };
  }
};
