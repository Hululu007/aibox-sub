/*
@header({
  类型: '影视',
  title: '次元城APP',
  logo: 'https://npm.elemecdn.com/cycjs1@1.1.6/static/img/site.webp',
  lang: 'ds',
  searchable: 2,
  filterable: 1,
  quickSearch: 1
})
*/

const CYC_HOST_KEY = 'cyc_host';
const CYC_HOST_DAY_KEY = 'cyc_host_day';
const CYC_TOKEN_KEY = 'cyc_token';
const CYC_TOKEN_DAY_KEY = 'cyc_token_day';
const CYC_DNS = 'https://doh.pub/dns-query?name=newapp.cycapp.org&type=TXT';
const CYC_FALLBACK_HOST = 'https://mapi.babel.gold';
const CYC_HEADERS = {
  'X-App-Name': 'cyc_android',
  'User-Agent': 'ktor-client',
  Accept: 'application/json'
};

function cycDay() {
  return new Date().toISOString().slice(0, 10);
}

function cycText(value) {
  return String(value === undefined || value === null ? '' : value)
    .replace(/<[^>]*>/g, '')
    .replace(/[\r\n]+/g, ' ')
    .trim();
}

function cycQuery(params) {
  const items = [];
  Object.keys(params || {}).forEach((key) => {
    const value = params[key];
    if (value !== undefined && value !== null && String(value) !== '') {
      items.push(encodeURIComponent(key) + '=' + encodeURIComponent(String(value)));
    }
  });
  return items.join('&');
}

async function cycDiscoverHost(force) {
  const day = cycDay();
  const savedHost = getItem(CYC_HOST_KEY, '');
  const savedDay = getItem(CYC_HOST_DAY_KEY, '');

  if (!force && savedHost && savedDay === day) {
    rule._cycHost = savedHost;
    return savedHost;
  }

  try {
    const text = await request(CYC_DNS, {
      headers: {
        Accept: 'application/dns-json'
      }
    });
    const payload = typeof text === 'string' ? JSON.parse(text) : text;
    const answers = (payload && payload.Answer) || [];
    for (let i = 0; i < answers.length; i++) {
      let host = String(answers[i] && answers[i].data || '').trim();
      if (host.length > 1 && host.startsWith('"') && host.endsWith('"')) {
        host = host.slice(1, -1).trim();
      }
      if (/^https?:\/\//i.test(host)) {
        host = host.replace(/\/+$/, '');
        setItem(CYC_HOST_KEY, host);
        setItem(CYC_HOST_DAY_KEY, day);
        rule._cycHost = host;
        log('[次元城APP] 业务域更新：' + host);
        return host;
      }
    }
  } catch (e) {
    log('[次元城APP] DoH 解析失败：' + e.message);
  }

  setItem(CYC_HOST_KEY, CYC_FALLBACK_HOST);
  setItem(CYC_HOST_DAY_KEY, day);
  rule._cycHost = CYC_FALLBACK_HOST;
  return CYC_FALLBACK_HOST;
}

async function cycLogin(force) {
  const day = cycDay();
  const savedToken = getItem(CYC_TOKEN_KEY, '');
  const savedDay = getItem(CYC_TOKEN_DAY_KEY, '');

  if (!force && savedToken && savedDay === day) {
    rule._cycToken = savedToken;
    return savedToken;
  }

  const host = await cycDiscoverHost(false);
  const text = await request(host + '/auth/login', {
    method: 'POST',
    headers: Object.assign({}, CYC_HEADERS, {
      'Content-Type': 'application/json'
    }),
    body: JSON.stringify({
      username: 'chacuo1',
      password: 'chacuo1'
    })
  });
  const payload = typeof text === 'string' ? JSON.parse(text) : text;
  const token = payload && payload.data && payload.data.token;
  if (Number(payload && payload.code) !== 0 || !token) {
    throw new Error('次元城登录失败：' + ((payload && payload.msg) || '空 token'));
  }

  setItem(CYC_TOKEN_KEY, token);
  setItem(CYC_TOKEN_DAY_KEY, day);
  rule._cycToken = token;
  return token;
}

async function cycApi(path, options, retry) {
  const init = options || {};
  await cycLogin(false);
  const host = await cycDiscoverHost(false);
  const headers = Object.assign({}, CYC_HEADERS, init.headers || {}, {
    Authorization: rule._cycToken
  });
  const requestOptions = {
    method: init.method || 'GET',
    headers: headers
  };
  if (init.body !== undefined && init.body !== null) {
    requestOptions.headers['Content-Type'] = requestOptions.headers['Content-Type'] || 'application/json';
    requestOptions.body = typeof init.body === 'string' ? init.body : JSON.stringify(init.body);
  }

  let text;
  try {
    text = await request(host + path, requestOptions);
  } catch (e) {
    if (retry === false) throw e;
    if (/401|unauthorized/i.test(e.message || '')) {
      await cycLogin(true);
      return cycApi(path, init, false);
    }
    await cycDiscoverHost(true);
    return cycApi(path, init, false);
  }

  let payload;
  try {
    payload = typeof text === 'string' ? JSON.parse(text) : text;
  } catch (e) {
    throw new Error('次元城接口返回非 JSON：' + path);
  }

  const code = Number(payload && payload.code);
  if (code === 401 && retry !== false) {
    await cycLogin(true);
    return cycApi(path, init, false);
  }
  if (code !== 0) {
    throw new Error('次元城接口失败：' + path + ' => ' + ((payload && payload.msg) || code));
  }
  return payload.data === undefined || payload.data === null ? {} : payload.data;
}

function cycVod(item, fallbackDesc) {
  const id = String(item && (item.video_id || item.id) || '').trim();
  const title = cycText(item && item.title);
  if (!id || !title) return null;
  return {
    title: title,
    pic_url: String((item && item.cover_url) || ''),
    desc: cycText(item && item.remarks) || fallbackDesc || '已完结',
    content: cycText(item && item.description),
    url: id
  };
}

function cycBuildClassData(zones) {
  const classes = [];
  const filters = {};
  const filterDef = {};
  const lists = Array.isArray(zones) ? zones : [];

  lists.forEach((zone) => {
    const id = String(zone && zone.id || '').trim();
    const name = cycText(zone && zone.name);
    if (!id || !name) return;
    classes.push({
      type_id: id,
      type_name: name
    });

    const zoneFilters = zone && zone.filters || {};
    const categories = Array.isArray(zoneFilters.categories)
      ? zoneFilters.categories.filter((item) => cycText(item) !== '分类资源不代表全部资源')
      : [];
    const years = Array.isArray(zoneFilters.years) ? zoneFilters.years : [];
    const categoryValues = [{ n: '全部', v: '' }].concat(categories.map((item) => ({
      n: String(item),
      v: String(item)
    })));
    const yearValues = [{ n: '全部', v: '' }].concat(years.map((item) => ({
      n: String(item),
      v: String(item)
    })));

    filters[id] = [
      {
        key: 'tag',
        name: '分类',
        value: categoryValues
      },
      {
        key: 'year',
        name: '年份',
        value: yearValues
      },
      {
        key: 'order_by',
        name: '排序',
        value: [
          { n: '更新时间', v: 'update_time' },
          { n: '热度', v: 'hits' },
          { n: '评分', v: 'score' }
        ]
      }
    ];
    filterDef[id] = {
      order_by: 'update_time'
    };
  });

  const weekNames = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
  classes.push({
    type_id: 'week',
    type_name: '周表'
  });
  filters.week = [
    {
      key: 'weekday',
      name: '星期',
      value: [{ n: '今日', v: '' }].concat(weekNames.map((name, index) => ({
        n: name,
        v: String(index + 1)
      })))
    }
  ];
  filterDef.week = {
    weekday: ''
  };

  return {
    class: classes,
    filters: filters,
    filterDef: filterDef
  };
}

async function cycLoadSections(videoId, playerCode) {
  const pageSize = 100;
  const all = [];
  let page = 1;
  let total = 0;

  do {
    const data = await cycApi('/videos/' + encodeURIComponent(videoId) + '/sections?' + cycQuery({
      player_code: playerCode,
      page: page,
      page_size: pageSize
    }));
    const rows = Array.isArray(data.list) ? data.list : [];
    rows.forEach((item) => all.push(item));
    total = Number(data && data.pager && data.pager.total) || all.length;
    page++;
  } while (all.length < total && page <= 50);

  return all;
}

var rule = {
  类型: '影视',
  title: '次元城APP',
  logo: 'https://npm.elemecdn.com/cycjs1@1.1.6/static/img/site.webp',
  version: '1.0.3',
  host: 'https://mapi.babel.gold',
  homeUrl: '/index/recommend',
  url: '/videos',
  searchUrl: '/videos/search?q=**&page=fypage&page_size=24',
  detailUrl: '/videos/fyid',
  searchable: 2,
  quickSearch: 1,
  filterable: 1,
  timeout: 12000,
  headers: CYC_HEADERS,
  class_name: 'TV番组&剧场番组&周表',
  class_url: '1&2&week',
  filter: {},
  filter_def: {},
  play_parse: true,
  play_json: [],
  _cycHost: '',
  _cycToken: '',

  class_parse: async function () {
    const data = await cycApi('/video-zones');
    const classData = cycBuildClassData(data.list);
    rule.class_name = classData.class.map((item) => item.type_name).join('&');
    rule.class_url = classData.class.map((item) => item.type_id).join('&');
    rule.filter = classData.filters;
    rule.filter_def = classData.filterDef;
    return classData;
  },

  推荐: async function () {
    const out = [];
    const seen = {};
    const push = (item) => {
      const vod = cycVod(item, '推荐');
      if (vod && !seen[vod.url]) {
        seen[vod.url] = true;
        out.push(vod);
      }
    };

    const data = await cycApi('/index/recommend');
    (Array.isArray(data.list) ? data.list : []).forEach((group) => {
      (Array.isArray(group && group.videos) ? group.videos : []).forEach(push);
    });
    return out;
  },

  一级: async function (tid, pg, filter, extend) {
    const page = Number(this.MY_PAGE || pg || 1) || 1;
    const typeId = String(tid || this.MY_CATE || '1').trim() || '1';
    const rawExt = extend || filter || {};
    const ext = {
      tag: rawExt.tag || rawExt.cateId || rawExt.class || '',
      year: rawExt.year || '',
      order_by: rawExt.order_by || rawExt.by || 'update_time',
      weekday: rawExt.weekday || ''
    };

    if (typeId === 'week') {
      if (page > 1) return [];
      let weekday = String(ext.weekday || '').trim();
      if (!weekday) weekday = String(new Date().getDay() === 0 ? 7 : new Date().getDay());
      const data = await cycApi('/index/weekday');
      const matched = (Array.isArray(data.list) ? data.list : []).find((item) => (
        String(item && item.weekday) === weekday
      ));
      return (matched && Array.isArray(matched.videos) ? matched.videos : [])
        .map((item) => cycVod(item, '周表'))
        .filter(Boolean);
    }

    const data = await cycApi('/videos?' + cycQuery({
      page: page,
      page_size: 24,
      zone_id: typeId,
      tag: ext.tag,
      year: ext.year,
      order_by: ext.order_by
    }));
    return (Array.isArray(data.list) ? data.list : [])
      .map((item) => cycVod(item))
      .filter(Boolean);
  },

  二级: async function (ids) {
    const id = String((Array.isArray(ids) ? ids[0] : ids) || '').trim();
    const detail = await cycApi('/videos/' + encodeURIComponent(id));
    const playFrom = Array.isArray(detail.play_from) ? detail.play_from : [];
    const tabs = [];
    const groups = [];

    for (let i = 0; i < playFrom.length; i++) {
      const line = playFrom[i] || {};
      const code = String(line.code || '').trim();
      if (!code) continue;
      const sections = await cycLoadSections(id, code);
      const episodes = sections.map((item, index) => {
        const name = cycText(item.title) || ('第' + (index + 1) + '集');
        const sectionId = String(item.id || '').trim();
        return name && sectionId ? name.replace(/[#$]/g, ' ') + '$' + sectionId : '';
      }).filter(Boolean);
      if (episodes.length) {
        tabs.push(cycText(line.title) || code);
        groups.push(episodes.join('#'));
      }
    }

    return {
      vod_id: id,
      vod_name: cycText(detail.title),
      vod_pic: String(detail.cover_url || ''),
      type_name: (Array.isArray(detail.categories) ? detail.categories : []).map(cycText).join('/'),
      vod_remarks: cycText(detail.remarks) || (detail.completed ? '已完结' : ''),
      vod_year: String(detail.year || ''),
      vod_area: cycText(detail.area),
      vod_language: cycText(detail.language),
      vod_actor: (Array.isArray(detail.actor) ? detail.actor : []).map(cycText).join(' / '),
      vod_director: (Array.isArray(detail.director) ? detail.director : []).map(cycText).join(' / '),
      vod_content: cycText(detail.description),
      vod_play_from: tabs.join('$$$'),
      vod_play_url: groups.join('$$$')
    };
  },

  搜索: async function (wd, quick, pg) {
    const keyword = String(wd || this.KEY || '').trim();
    if (!keyword) return [];
    const page = Number(this.MY_PAGE || pg || 1) || 1;
    const data = await cycApi('/videos/search?' + cycQuery({
      q: keyword,
      page: page,
      page_size: 24
    }));
    return (Array.isArray(data.list) ? data.list : [])
      .map((item) => cycVod(item))
      .filter(Boolean);
  },

  lazy: async function (flag, id) {
    const sectionId = String(id || '').split('$').pop().trim();
    if (!sectionId) throw new Error('缺少选集 ID');
    const data = await cycApi('/v2/sections/' + encodeURIComponent(sectionId) + '/play-url');
    const playUrl = String(data && data.url || '').trim();
    if (!/^https?:\/\//i.test(playUrl)) throw new Error('播放接口未返回媒体直链');
    return {
      parse: 0,
      url: playUrl,
      header: {
        'User-Agent': 'Mozilla/5.0'
      }
    };
  }
};
