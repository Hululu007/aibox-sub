/*
@header({
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  title: 'animoe',
  lang: 'ds'
})
*/

const ANIMOE_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
const ANIMOE_CLASSES = ['原创', '漫改', '异世界', '泡面番', '奇幻', '战斗', '日常', '后宫', '百合', '治愈', '校园', '恋爱', '游戏改', '轻改', '青春', '催泪', '音乐', '偶像', '悬疑', 'GAL改', '科幻', '推理', '萝莉', '热血', '猎奇', '冒险', '励志', '机战', '致郁', '剧情'];
const ANIMOE_YEARS = ['2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016', '2015', '2014', '2013', '2012', '2011', '2010'];
const ANIMOE_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', '0-9'];

function animoeFilterValues(values, allName) {
  return [{ n: allName || '全部', v: '' }].concat(values.map((value) => ({ n: value, v: value })));
}

function animoeBuildFilters() {
  const items = [
    {
      key: 'class',
      name: '分类',
      value: animoeFilterValues(ANIMOE_CLASSES, '全部'),
    },
    {
      key: 'year',
      name: '年份',
      value: animoeFilterValues(ANIMOE_YEARS, '全部'),
    },
    {
      key: 'letter',
      name: '字母',
      value: animoeFilterValues(ANIMOE_LETTERS, '全部'),
    },
    {
      key: 'by',
      name: '排序',
      value: [
        { n: '时间排序', v: 'time' },
        { n: '人气排序', v: 'hits' },
        { n: '评分排序', v: 'score' },
      ],
    },
  ];
  return {
    20: items,
    21: items,
    23: items,
  };
}

function animoeClean(text) {
  return String(text || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/ig, ' ')
    .replace(/&amp;/ig, '&')
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function animoeAbs(url, host) {
  const value = String(url || '').trim();
  const base = String(host || rule.host || '').replace(/\/+$/g, '');
  if (!value) return '';
  if (value.startsWith('//')) return 'https:' + value;
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith('/')) return base + value;
  return base + '/' + value.replace(/^\.\//, '');
}

function animoeFirst(value) {
  return String(value || '').split('$$$')[0].split('#')[0].trim();
}

function animoeObj(value) {
  if (!value) return {};
  if (typeof value === 'object') return value;
  try {
    return JSON.parse(String(value || '{}'));
  } catch (e) {
    return {};
  }
}

function animoeFilterState(ctx, filter, extend) {
  const state = Object.assign(
    {},
    animoeObj(ctx && ctx.MY_FL),
    animoeObj(typeof MY_FL !== 'undefined' ? MY_FL : null),
    animoeObj(filter),
    animoeObj(extend)
  );
  const clean = (value) => {
    const text = animoeClean(value);
    return /^(全部|字母)$/.test(text) ? '' : text;
  };
  return {
    class: clean(state.class || state.cateId),
    year: clean(state.year),
    letter: clean(state.letter),
    by: clean(state.by || 'time') || 'time',
  };
}

function animoeListPath(typeId, page, fl) {
  const tid = String(typeId || '20').trim() || '20';
  const pg = Number(page || 1) || 1;
  const parts = ['/show/' + encodeURIComponent(tid)];
  if (fl && fl.class) parts.push('/class/' + encodeURIComponent(fl.class));
  if (fl && fl.year) parts.push('/year/' + encodeURIComponent(fl.year));
  if (fl && fl.letter) parts.push('/letter/' + encodeURIComponent(fl.letter));
  if (fl && fl.by) parts.push('/by/' + encodeURIComponent(fl.by));
  if (parts.length === 1 && pg === 1) return parts.join('') + '.html';
  return parts.join('') + '/page/' + pg + '.html';
}

async function animoeFetchText(url, options) {
  const opts = options || {};
  const method = String(opts.method || 'GET').toUpperCase();
  const headers = Object.assign({
    'User-Agent': ANIMOE_UA,
    'Referer': opts.referer || rule.host + '/',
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

function animoeParseCards(ctx, html, limit) {
  const cards = [];
  const seen = {};
  const nodes = ctx.pdfa(html, 'a.module-poster-item');
  for (const node of nodes) {
    const href = animoeAbs(ctx.pd(node, 'a&&href', rule.host) || ctx.pd(node, 'href', rule.host), rule.host);
    const title = animoeClean(ctx.pdfh(node, 'a&&title') || ctx.pdfh(node, '.module-poster-item-title&&Text') || ctx.pdfh(node, 'title'));
    if (!title || !/\/info\/\d+\.html/i.test(href) || seen[href]) continue;
    const pic = ctx.pd(node, 'img&&data-original', rule.host) || ctx.pd(node, 'img&&src', rule.host);
    const desc = animoeClean(ctx.pdfh(node, '.module-item-note&&Text') || ctx.pdfh(node, '.module-item-douban&&Text'));
    seen[href] = 1;
    cards.push({
      title: title,
      pic_url: pic,
      desc: desc,
      url: href,
    });
    if (limit && cards.length >= limit) break;
  }
  return cards;
}

function animoePlayerJson(html) {
  const source = String(html || '');
  const patterns = [
    /(?:var\s+)?player_[a-z0-9_]*\s*=\s*(\{[\s\S]*?\})\s*<\/script>/i,
    /(?:var\s+)?player_[a-z0-9_]*\s*=\s*(\{[\s\S]*?\})\s*;/i,
  ];
  for (const pattern of patterns) {
    const match = source.match(pattern);
    if (!match || !match[1]) continue;
    try {
      return JSON.parse(match[1]);
    } catch (e) {}
  }
  return null;
}

function animoeDecodePlayerUrl(player) {
  if (!player || typeof player !== 'object') return '';
  let value = String(player.url || '').trim();
  if (!value) return '';
  if (String(player.encrypt) === '1') {
    try {
      value = unescape(value);
    } catch (e) {}
  } else if (String(player.encrypt) === '2') {
    try {
      value = unescape(base64Decode(value));
    } catch (e) {}
  }
  return String(value || '').replace(/\\\//g, '/').replace(/&amp;/g, '&');
}

function animoeExtractPlay(raw) {
  const value = animoeDecodePlayerUrl(raw && raw.url ? raw : { url: raw });
  if (!value) {
    return {
      video: '',
      subtitle: '',
    };
  }
  const first = String(value || '').split('!!')[0];
  const video = animoeAbs(first.split('*')[0].trim(), rule.host);
  const subtitle = first.split('^')[2] ? animoeAbs(first.split('^')[2].trim(), rule.host) : '';
  return {
    video: video,
    subtitle: subtitle,
  };
}

function animoeEncodeProxyPayload(payload) {
  const text = encodeURIComponent(JSON.stringify(payload || {}));
  try {
    return base64Encode(text);
  } catch (e) {}
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(text, 'utf8').toString('base64');
  }
  return text;
}

function animoeDecodeProxyPayload(text) {
  const value = String(text || '').replace(/ /g, '+');
  if (!value) return {};
  try {
    return JSON.parse(decodeURIComponent(base64Decode(value)));
  } catch (e) {}
  try {
    if (typeof Buffer !== 'undefined') {
      return JSON.parse(decodeURIComponent(Buffer.from(value, 'base64').toString('utf8')));
    }
  } catch (e) {}
  try {
    return JSON.parse(decodeURIComponent(value));
  } catch (e) {}
  return {};
}

function animoeBytesToText(bytes) {
  if (typeof Buffer !== 'undefined') {
    return Buffer.from(bytes).toString('utf8');
  }
  let out = '';
  const chunk = 8192;
  for (let i = 0; i < bytes.length; i += chunk) {
    out += String.fromCharCode.apply(null, Array.prototype.slice.call(bytes, i, i + chunk));
  }
  try {
    return decodeURIComponent(escape(out));
  } catch (e) {
    return out;
  }
}

function animoeBase64ToBytes(text) {
  const value = String(text || '').trim();
  if (typeof Buffer !== 'undefined') {
    return new Uint8Array(Buffer.from(value, 'base64'));
  }
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function animoeDecodePlaylist(bytes, salt) {
  const input = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes || []);
  if (input.length <= 3 || input[0] !== 101 || input[1] !== 110 || input[2] !== 99) {
    return animoeBytesToText(input);
  }
  const out = new Uint8Array(input);
  const key = [144, 223, 214, 167, 22, 76, 53];
  for (let index = 3; index < out.length; index++) {
    const k = key[index % 10 < key.length ? index % 10 : key.length - 1];
    out[index] = out[index] ^ k ^ salt;
  }
  return animoeBytesToText(out.slice(3));
}

async function animoeFetchPlaylistText(url, referer) {
  const resp = await request(url, {
    toBase64: true,
    headers: {
      'User-Agent': ANIMOE_UA,
      'Referer': referer || rule.host + '/',
    },
  });
  let encoded = String(resp || '');
  try {
    const payload = JSON.parse(encoded);
    encoded = String(payload.body || payload.data || '');
  } catch (e) {}
  const bytes = animoeBase64ToBytes(encoded);
  return animoeDecodePlaylist(bytes, 165);
}

var rule = {
  类型: '影视',
  title: 'animoe',
  host: 'https://animoe.org',
  url: '/show/fyclass/page/fypage.html',
  filter_url: 'class={{class}}&year={{year}}&letter={{letter}}&by={{by}}',
  searchUrl: '/index.php/ajax/suggest?mid=1&wd=**&limit=50',
  searchable: 2,
  quickSearch: 0,
  filterable: 1,
  play_parse: true,
  timeout: 12000,
  headers: {
    'User-Agent': ANIMOE_UA,
    'Referer': 'https://animoe.org/',
  },
  class_name: '连载中&已完结&剧场版',
  class_url: '20&21&23',
  filter: animoeBuildFilters(),
  filter_def: {
    20: { by: 'time' },
    21: { by: 'time' },
    23: { by: 'time' },
  },

  推荐: async function () {
    const html = await animoeFetchText(rule.host + '/', { referer: rule.host + '/' });
    return setResult(animoeParseCards(this, html, 48));
  },

  一级: async function (tid, pg, filter, extend) {
    const typeId = String(tid || '20').trim() || '20';
    const page = Number(pg || 1) || 1;
    const fl = animoeFilterState(this, filter, extend);
    const html = await animoeFetchText(rule.host + animoeListPath(typeId, page, fl), {
      referer: rule.host + '/',
    });
    return setResult(animoeParseCards(this, html, 72));
  },

  二级: async function (ids) {
    const { pdfa, pdfh, pd } = this;
    const detailUrl = animoeAbs(animoeFirst(Array.isArray(ids) ? ids[0] : ids), rule.host);
    const html = await animoeFetchText(detailUrl, { referer: rule.host + '/' });

    const title = animoeClean(pdfh(html, '.module-info-heading h1&&Text') || pdfh(html, 'h1&&Text'));
    const infoItems = pdfa(html, '.module-info-item').map((item) => animoeClean(pdfh(item, 'Text'))).filter(Boolean);
    const tagText = pdfa(html, '.module-info-tag-link a').map((item) => animoeClean(pdfh(item, 'Text'))).filter(Boolean).join('/');
    const tabs = pdfa(html, '#y-playList .tab-item').map((item, index) => {
      return animoeClean(pdfh(item, 'span&&Text') || pdfh(item, 'Text')) || ('线路' + (index + 1));
    });
    const listNodes = pdfa(html, '.module-play-list-content');
    const playGroups = [];
    listNodes.forEach((listNode) => {
      const episodes = [];
      pdfa(listNode, 'a').forEach((item, index) => {
        const name = animoeClean(pdfh(item, 'span&&Text') || pdfh(item, 'Text')) || ('第' + (index + 1) + '集');
        const href = animoeAbs(pd(item, 'a&&href', rule.host) || pd(item, 'href', rule.host), rule.host);
        if (href) episodes.push(name + '$' + href);
      });
      if (episodes.length) playGroups.push(episodes.join('#'));
    });

    return {
      vod_id: detailUrl,
      vod_name: title,
      vod_pic: pd(html, '.module-info-poster img&&data-original', rule.host) || pd(html, '.lazy&&data-original', rule.host),
      type_name: tagText,
      vod_remarks: infoItems[2] || '',
      vod_year: (tagText.match(/\b(19|20)\d{2}\b/) || [])[0] || '',
      vod_area: /日本/.test(tagText) ? '日本' : '',
      vod_actor: infoItems[0] || '',
      vod_director: infoItems[1] || '',
      vod_content: animoeClean(pdfh(html, '.module-info-introduction-content&&Text')),
      vod_play_from: (tabs.length ? tabs : playGroups.map((_, index) => '线路' + (index + 1))).join('$$$'),
      vod_play_url: playGroups.join('$$$'),
    };
  },

  搜索: async function (wd) {
    const keyword = String(wd || '').trim();
    if (!keyword) return setResult([]);
    const text = await animoeFetchText(rule.host + '/index.php/ajax/suggest?mid=1&wd=' + encodeURIComponent(keyword) + '&limit=50', {
      referer: rule.host + '/',
    });
    let payload = {};
    try {
      payload = JSON.parse(text || '{}');
    } catch (e) {
      payload = {};
    }
    const list = (Array.isArray(payload.list) ? payload.list : []).map((item) => {
      const id = String((item && item.id) || '').trim();
      return {
        title: animoeClean(item && item.name),
        pic_url: String((item && item.pic) || '').replace(/\\\//g, '/'),
        desc: animoeClean(item && item.en),
        url: id ? (rule.host + '/info/' + id + '.html') : '',
      };
    }).filter((item) => item.title && item.url);
    return setResult(list);
  },

  proxy_rule: async function () {
    const inputText = this && this.input ? this.input : '';
    const payload = animoeDecodeProxyPayload(inputText);
    const video = String(payload.url || '').trim();
    if (!video) return [404, 'text/plain', 'empty url'];
    try {
      const body = await animoeFetchPlaylistText(video, payload.referer || rule.host + '/');
      return [200, 'application/vnd.apple.mpegurl; charset=utf-8', body, {
        'Access-Control-Allow-Origin': '*',
      }];
    } catch (e) {
      return [302, 'text/plain', '', {
        location: video,
      }];
    }
  },

  lazy: async function (flag, id) {
    const playUrl = animoeAbs(animoeFirst(id), rule.host);
    if (/\.(?:m3u8|mp4|flv)(?:[?#]|$)/i.test(playUrl)) {
      return {
        parse: 0,
        url: playUrl,
      };
    }
    const html = await animoeFetchText(playUrl, { referer: rule.host + '/' });
    const player = animoePlayerJson(html);
    const play = animoeExtractPlay(player);
    if (!play.video) {
      return {
        parse: 1,
        url: playUrl,
      };
    }

    const proxyUrl = (this && this.getProxyUrl) ? this.getProxyUrl() : (typeof getProxyUrl === 'function' ? getProxyUrl() : '');
    if (proxyUrl && /\.m3u8(?:[?#]|$)/i.test(play.video)) {
      const target = proxyUrl + '&url=' + animoeEncodeProxyPayload({
        url: play.video,
        referer: playUrl,
      });
      const result = {
        parse: 0,
        url: target,
        header: {
          'User-Agent': ANIMOE_UA,
          'Referer': playUrl,
        },
      };
      if (play.subtitle) result.subt = play.subtitle;
      return result;
    }

    return {
      parse: 0,
      url: play.video,
      header: {
        'User-Agent': ANIMOE_UA,
        'Referer': playUrl,
      },
    };
  },
};
