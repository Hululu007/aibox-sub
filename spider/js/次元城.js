/*
@header({
  searchable: 2,
  filterable: 0,
  quickSearch: 0,
  title: '次元城APP',
  lang: 'ds'
})
*/

const CYC_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) cyc-desktop/1.0.8 Chrome/128.0.6613.36 Electron/32.0.1 Safari/537.36';

function cycClean(text) {
  return String(text || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/ig, ' ')
    .replace(/&amp;/ig, '&')
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function cycAbs(url, host) {
  const value = String(url || '').trim();
  const base = String(host || rule.host || '').replace(/\/+$/g, '');
  if (!value) return '';
  if (value.startsWith('//')) return 'https:' + value;
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith('/')) return base + value;
  return base + '/' + value.replace(/^\.\//, '');
}

async function cycFetchText(url, options) {
  const opts = options || {};
  const method = String(opts.method || 'GET').toUpperCase();
  const headers = Object.assign({
    'User-Agent': CYC_UA,
    'Referer': opts.referer || url,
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

async function cycJson(url, options) {
  const text = await cycFetchText(url, options || {});
  if (!text) throw new Error('empty response: ' + url);
  return JSON.parse(text);
}

async function cycApi(path, options) {
  return await cycJson(cycAbs(path, rule.host), Object.assign({
    referer: rule.host + '/',
  }, options || {}));
}

function cycAllowedType(typeId) {
  const value = String(typeId || '').trim();
  return value === '20' || value === '21';
}

function cycVod(item, fallbackDesc) {
  const id = String((item && (item.vod_id || item.id)) || '').trim();
  const title = cycClean((item && (item.name || item.vod_name || item.title)) || '');
  if (!id || !title) return null;
  return {
    title: title,
    pic_url: String((item && (item.pic || item.vod_pic)) || '').trim(),
    desc: cycClean((item && (item.remarks || item.vod_remarks || item.year || item.class || item.vod_class)) || fallbackDesc || ''),
    content: cycClean((item && (item.blurb || item.vod_blurb || item.vod_content)) || ''),
    url: id,
  };
}

function cycPushVod(out, seen, item, fallbackDesc) {
  const vod = cycVod(item, fallbackDesc);
  if (!vod || seen[vod.url]) return;
  seen[vod.url] = 1;
  out.push(vod);
}

function cycEncodePlay(url, vodId) {
  return 'cycapp:play:' + encodeURIComponent(JSON.stringify({
    url: String(url || ''),
    vodId: String(vodId || ''),
  }));
}

function cycDecodePlay(id) {
  const value = String(id || '').trim();
  if (value.indexOf('cycapp:play:') !== 0) {
    return {
      url: value,
      vodId: '',
    };
  }
  try {
    return JSON.parse(decodeURIComponent(value.slice('cycapp:play:'.length)));
  } catch (e) {
    return {
      url: value,
      vodId: '',
    };
  }
}

function cycIsMedia(url) {
  return /^https?:\/\/[^"'\\\s]+?\.(?:m3u8|mp4|flv)(?:[?#][^"'\\\s]*)?$/i.test(String(url || '').trim());
}

var rule = {
  类型: '影视',
  title: '次元城APP',
  host: 'https://pc.cycback.org',
  url: '/video/query?page=fypage&limit=20&tid=fyclass',
  searchUrl: '/video/search?text=**&pg=fypage&type_id=20&limit=20',
  searchable: 2,
  quickSearch: 0,
  filterable: 0,
  play_parse: true,
  timeout: 10000,
  headers: {
    'User-Agent': CYC_UA,
    'Referer': 'https://pc.cycback.org/',
  },
  class_name: 'TV动画&剧场版',
  class_url: '20&21',

  推荐: async function () {
    const out = [];
    const seen = {};

    try {
      const rank = await cycApi('/rank/video_list?id=1');
      (Array.isArray(rank.data) ? rank.data : []).forEach((item) => {
        if (!item.type_id || cycAllowedType(item.type_id)) {
          cycPushVod(out, seen, item, '排行榜');
        }
      });
    } catch (e) {
      log('[cyc home rank fail] ' + e.message);
    }

    try {
      const home = await cycApi('/index/video');
      (Array.isArray(home.data) ? home.data : []).forEach((section) => {
        const sectionName = cycClean(section && section.name);
        (Array.isArray(section && section.vlist) ? section.vlist : []).forEach((item) => {
          if (cycAllowedType(item && item.type_id)) {
            cycPushVod(out, seen, item, sectionName);
          }
        });
      });
    } catch (e) {
      log('[cyc home index fail] ' + e.message);
    }

    return setResult(out);
  },

  一级: async function (tid, pg) {
    const typeId = cycAllowedType(tid) ? String(tid) : '20';
    const page = Number(pg || 1) || 1;
    const payload = await cycApi('/video/query?page=' + encodeURIComponent(page) + '&limit=20&tid=' + encodeURIComponent(typeId));
    const rows = Array.isArray(payload.data) ? payload.data : [];
    return setResult(rows.map((item) => cycVod(item)).filter(Boolean));
  },

  二级: async function (ids) {
    const vodId = String((Array.isArray(ids) ? ids[0] : ids) || '').trim();
    const payload = await cycApi('/video/info/' + encodeURIComponent(vodId));
    const detail = payload.data || {};
    const tabs = [];
    const playGroups = [];

    for (const line of (Array.isArray(detail.vod_play_from) ? detail.vod_play_from : [])) {
      const code = String((line && line.code) || '').trim();
      if (!code) continue;
      const lineName = cycClean((line && line.name) || code);
      let listPayload = {};
      try {
        listPayload = await cycApi('/video/play_url?id=' + encodeURIComponent(vodId) + '&from=' + encodeURIComponent(code));
      } catch (e) {
        log('[cyc play list fail] ' + code + '=>' + e.message);
      }
      const episodes = (Array.isArray(listPayload.data) ? listPayload.data : [])
        .map((item, index) => {
          const name = cycClean((item && item.name) || ('第' + (index + 1) + '集'));
          const url = String((item && item.url) || '').trim();
          return url ? (name + '$' + cycEncodePlay(url, vodId)) : '';
        })
        .filter(Boolean);
      if (episodes.length) {
        tabs.push(lineName);
        playGroups.push(episodes.join('#'));
      }
    }

    return {
      vod_id: vodId,
      vod_name: cycClean(detail.vod_name || detail.name),
      vod_pic: String(detail.vod_pic || detail.pic || '').trim(),
      type_name: cycClean(detail.vod_class || detail.class),
      vod_remarks: cycClean(detail.vod_remarks || detail.remarks),
      vod_year: cycClean(detail.vod_year || detail.year),
      vod_area: cycClean(detail.vod_area || detail.area),
      vod_actor: cycClean(detail.vod_actor || detail.actor),
      vod_director: cycClean(detail.vod_director || detail.director),
      vod_content: cycClean(detail.vod_content || detail.vod_blurb || detail.blurb),
      vod_play_from: tabs.join('$$$'),
      vod_play_url: playGroups.join('$$$'),
    };
  },

  搜索: async function (wd, quick, pg) {
    const keyword = String(wd || '').trim();
    if (!keyword) return setResult([]);
    const page = Number(pg || 1) || 1;
    const out = [];
    const seen = {};
    for (const typeId of ['20', '21']) {
      try {
        const payload = await cycApi('/video/search?text=' + encodeURIComponent(keyword) + '&pg=' + encodeURIComponent(page) + '&type_id=' + typeId + '&limit=20');
        (Array.isArray(payload.data) ? payload.data : []).forEach((item) => cycPushVod(out, seen, item));
      } catch (e) {
        log('[cyc search fail] ' + typeId + '=>' + e.message);
      }
    }
    return setResult(out);
  },

  lazy: async function (flag, id) {
    const play = cycDecodePlay(id);
    const url = String(play.url || '').trim();
    if (!url) {
      return {
        parse: 1,
        url: String(id || ''),
      };
    }

    if (cycIsMedia(url)) {
      return {
        parse: 0,
        url: url,
        header: {
          'User-Agent': CYC_UA,
        },
      };
    }

    try {
      const payload = await cycJson(url, {
        referer: url,
        headers: {
          'User-Agent': CYC_UA,
          'Referer': url,
        },
      });
      const mediaUrl = String(payload.url || '').trim();
      if (mediaUrl) {
        return {
          parse: 0,
          url: mediaUrl,
          header: {
            'User-Agent': CYC_UA,
            'Referer': url,
          },
        };
      }
    } catch (e) {
      log('[cyc parse fail] ' + e.message);
    }

    return {
      parse: 1,
      url: url,
      header: {
        'User-Agent': CYC_UA,
        'Referer': url,
      },
    };
  },
};
