/*
@header({
  类型: '影视',
  title: '七色番',
  logo: 'https://www.7sefun.top/pc/img/logo.png',
  lang: 'ds',
  searchable: 1,
  filterable: 1,
  quickSearch: 0
})
*/

const QSF_UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 15_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0 Mobile/15E148 Safari/604.1';

function qsfClean(value) {
  return String(value === undefined || value === null ? '' : value)
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function qsfAbs(url) {
  const value = String(url || '').trim();
  if (!value || /^(http|https):\/\//i.test(value)) return value;
  return rule.host + (value.startsWith('/') ? value : '/' + value);
}

function qsfBuildShowPath(tid, ext, page) {
  const slots = new Array(12).fill('');
  slots[0] = String(tid || '1');
  slots[1] = ext.area ? encodeURIComponent(String(ext.area)) : '';
  slots[2] = String(ext.by || 'time');
  slots[3] = ext.class ? encodeURIComponent(String(ext.class)) : '';
  slots[4] = ext.lang ? encodeURIComponent(String(ext.lang)) : '';
  slots[11] = ext.year ? encodeURIComponent(String(ext.year)) : '';
  return '/vodshow/' + slots.join('-') + '.html?page=' + (Number(page || 1) || 1);
}

function qsfValues(names) {
  return [{ n: '全部', v: '' }].concat(names.map((name) => ({ n: name, v: name })));
}

function qsfLoadClassData() {
  if (rule._qsfClassData) return rule._qsfClassData;

  const years = [];
  for (let year = 2025; year >= 1980; year--) years.push(String(year));
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').concat(['0-9']);
  const sort = [
    { n: '时间排序', v: 'time' },
    { n: '人气排序', v: 'hits' },
    { n: '评分排序', v: 'score' }
  ];
  const areaLang = [
    { key: 'area', name: '地区', value: qsfValues(['日本']) },
    { key: 'lang', name: '语言', value: qsfValues(['日语', '国语']) },
    { key: 'year', name: '年份', value: qsfValues(years) },
    { key: 'letter', name: '字母', value: qsfValues(letters) },
    { key: 'by', name: '排序', value: sort }
  ];
  const letterSort = [
    { key: 'letter', name: '字母', value: qsfValues(letters) },
    { key: 'by', name: '排序', value: sort }
  ];
  const animeClasses = qsfValues([
    '异世界', '百合', '后宫', '热血', '穿越', '奇幻', '战斗', '搞笑', '日常',
    '科幻', '治愈', '校园', '恋爱', '冒险', '推理', '机战', '音乐', '恐怖',
    '惊悚', '泡面番', '游戏改', '小说改', '漫画改', 'Netflix',
    '2025年01月', '2025年04月', '2025年07月'
  ]);
  const movieClasses = qsfValues([
    '异世界', '百合', '热血', '穿越', '奇幻', '战斗', '搞笑', '日常', '科幻',
    '治愈', '校园', '恋爱', '冒险', '机战', '音乐'
  ]);
  const tokusatsuClasses = qsfValues(['假面骑士', '奥特曼', '超级战队', '剧场版']);

  const filters = {
    1: [{ key: 'class', name: '剧情', value: animeClasses }].concat(areaLang),
    2: [{ key: 'class', name: '剧情', value: movieClasses }].concat(areaLang),
    4: [{ key: 'class', name: '剧情', value: tokusatsuClasses }].concat(areaLang),
    5: letterSort,
    6: letterSort
  };
  const classes = [
    { type_id: '1', type_name: 'TV番剧' },
    { type_id: '2', type_name: '剧场电影' },
    { type_id: '4', type_name: '特摄剧' },
    { type_id: '5', type_name: '国漫' },
    { type_id: '6', type_name: '美番' }
  ];
  const filterDef = { 1: { by: 'time' }, 2: { by: 'time' }, 4: { by: 'time' }, 5: { by: 'time' }, 6: { by: 'time' } };
  rule._qsfClassData = { class: classes, filters: filters, filterDef: filterDef };
  return rule._qsfClassData;
}

function qsfMapList(html) {
  let nodes = pdfa(html, '.module:eq(0) .module-item');
  if (!nodes.length) nodes = pdfa(html, '.module-item');
  return nodes.map((item) => {
    const title = qsfClean(pdfh(item, 'a&&title')) || qsfClean(pdfh(item, 'img&&alt'));
    const href = pd(item, 'a&&href', rule.host);
    if (!title || !href) return null;
    return {
      title: title,
      pic_url: pd(item, 'img&&data-src', rule.host),
      desc: qsfClean(pdfh(item, '.module-item-text&&Text')),
      url: href
    };
  }).filter(Boolean);
}

function qsfInfoValue(html, label) {
  const groups = pdfa(html, '.video-info-items');
  for (let i = 0; i < groups.length; i++) {
    const head = qsfClean(pdfh(groups[i], '.video-info-itemtitle&&Text'));
    if (head.indexOf(label) >= 0) {
      return qsfClean(pdfh(groups[i], '.video-info-item&&Text'));
    }
  }
  return '';
}

function qsfDecryptPlay(cipherText, uid, Crypto) {
  const key = Crypto.enc.Utf8.parse('2890' + uid + 'tB959C');
  const iv = Crypto.enc.Utf8.parse('2F131BE91247866E');
  return Crypto.AES.decrypt(cipherText, key, {
    iv: iv,
    mode: Crypto.mode.CBC,
    padding: Crypto.pad.Pkcs7
  }).toString(Crypto.enc.Utf8);
}

var rule = {
  类型: '影视',
  title: '七色番',
  logo: 'https://www.7sefun.top/pc/img/logo.png',
  version: '1.0.0',
  host: 'https://www.7sefun.top',
  homeUrl: '/vodshow/1--------1---.html',
  url: '/vodshow/fyclass--------fypage---.html',
  searchUrl: '/vodsearch/**----------fypage---.html',
  searchable: 1,
  quickSearch: 0,
  filterable: 1,
  timeout: 12000,
  headers: { 'User-Agent': QSF_UA },
  class_name: 'TV番剧&剧场电影&特摄剧&国漫&美番',
  class_url: '1&2&4&5&6',
  filter: {},
  filter_def: {},
  play_parse: true,
  play_json: [],
  _qsfClassData: null,

  class_parse: async function () {
    const data = await qsfLoadClassData(false);
    rule.class_name = data.class.map((item) => item.type_name).join('&');
    rule.class_url = data.class.map((item) => item.type_id).join('&');
    rule.filter = data.filters;
    rule.filter_def = data.filterDef;
    return data;
  },

  推荐: '*',

  一级: async function (tid, pg, filter, extend) {
    const page = Number(this.MY_PAGE || pg || 1) || 1;
    const typeId = String(tid || this.MY_CATE || '1').trim() || '1';
    const rawExt = extend || filter || {};
    const ext = {
      area: rawExt.area || '',
      by: rawExt.by || rawExt.order_by || 'time',
      class: rawExt.class || rawExt.cateId || '',
      lang: rawExt.lang || '',
      letter: rawExt.letter || '',
      year: rawExt.year || ''
    };
    const path = qsfBuildShowPath(typeId, ext, page);
    const html = await request(rule.host + path, { headers: { 'User-Agent': QSF_UA } });
    return qsfMapList(html);
  },

  二级: async function (ids) {
    const id = String((Array.isArray(ids) ? ids[0] : ids) || '').trim();
    const detailUrl = /^https?:\/\//i.test(id) ? id : rule.host + id;
    const html = await request(detailUrl, { headers: { 'User-Agent': QSF_UA } });

    const typeNodes = pdfa(html, '.video-info-aux a');
    const typeName = typeNodes.length ? qsfClean(pdfh(typeNodes[0], 'body&&Text')) : '';
    let year = '';
    let area = '';
    typeNodes.forEach((node) => {
      const text = qsfClean(pdfh(node, 'Text'));
      const href = String(pdfh(node, 'a&&href') || '');
      if (/^\d{4}$/.test(text)) year = text;
      if (/\/vodshow\/\d+-[^-]/.test(href)) area = text;
    });

    const tabNodes = pdfa(html, '.module-tab-item');
    const listNodes = pdfa(html, '.sort-item');
    const tabs = [];
    const groups = [];

    tabNodes.forEach((node) => {
      const name = qsfClean(pdfh(node, 'span&&Text')) || qsfClean(pdfh(node, 'Text')).replace(/\d+$/, '');
      tabs.push(name.replace(/[#$]/g, ' ') || '线路' + (tabs.length + 1));
    });

    listNodes.forEach((listNode, lineIndex) => {
      const episodes = [];
      const seen = {};
      pdfa(listNode, 'a').forEach((episodeNode) => {
        const href = pd(episodeNode, 'a&&href', rule.host);
        if (!href || seen[href]) return;
        seen[href] = true;
        const name = qsfClean(pdfh(episodeNode, 'a&&Text'))
          .replace(/^第/, '')
          .replace(/集$|期$/, '')
          .replace(/[#$]/g, ' ') || ('第' + (episodes.length + 1) + '集');
        episodes.push(name + '$' + href);
      });
      if (episodes.length) {
        groups.push(episodes.join('#'));
        if (!tabs[lineIndex]) tabs[lineIndex] = '线路' + (lineIndex + 1);
      }
    });

    if (tabs.length > groups.length) tabs.length = groups.length;
    while (groups.length < tabs.length) groups.push('');

    return {
      vod_id: id,
      vod_name: qsfClean(pdfh(html, '.page-title&&Text')),
      vod_pic: pd(html, '.lazyload&&data-src', rule.host),
      type_name: typeName,
      vod_remarks: qsfInfoValue(html, '备注'),
      vod_year: year,
      vod_area: area,
      vod_actor: qsfInfoValue(html, '主演'),
      vod_director: qsfInfoValue(html, '导演'),
      vod_content: qsfInfoValue(html, '剧情'),
      vod_play_from: tabs.join('$$$'),
      vod_play_url: groups.join('$$$')
    };
  },

  搜索: async function (wd, quick, pg) {
    const keyword = String(wd || this.KEY || '').trim();
    if (!keyword) return [];
    const page = Number(this.MY_PAGE || pg || 1) || 1;
    const url = rule.host + '/vodsearch/' + encodeURIComponent(keyword) + '----------' + page + '---.html';
    const html = await request(url, { headers: { 'User-Agent': QSF_UA } });
    return pdfa(html, '.module-search-item').map((item) => {
      const title = qsfClean(pdfh(item, 'img&&alt'));
      const href = pd(item, '.video-info-header&&a&&href', rule.host);
      if (!title || !href) return null;
      return {
        title: title,
        pic_url: pd(item, '.lazy&&data-src', rule.host),
        desc: qsfClean(pdfh(item, '.module-item-note&&Text')),
        content: qsfClean(pdfh(item, '.module-info-item-content&&Text')),
        url: href
      };
    }).filter(Boolean);
  },

  lazy: async function (flag, id) {
    const pageUrl = /^https?:\/\//i.test(id) ? id : rule.host + id;
    const html = await request(pageUrl, { headers: { 'User-Agent': QSF_UA } });
    const match = html.match(/r player_[\s\S]*?=(.*?)</);
    if (!match) throw new Error('七色番未找到播放数据');
    const player = JSON.parse(match[1]);
    let playUrl = String(player.url || '');
    if (String(player.encrypt) === '1') {
      playUrl = unescape(playUrl);
    } else if (String(player.encrypt) === '2') {
      playUrl = unescape(base64Decode(playUrl));
    }

    const configHtml = await request(rule.host + '/static/player/' + player.from + '.js', {
      headers: { 'User-Agent': QSF_UA }
    });
    const srcMatch = configHtml.match(/src="(.*?)'/);
    if (!srcMatch) throw new Error('七色番未找到播放器配置');
    let api = srcMatch[1].startsWith('http') ? srcMatch[1] : rule.host + srcMatch[1];

    if (String(player.from) === 'ndx') {
      const target = (api + player.id + '&from=' + player.from + '&url=' + playUrl).replace('index', 'dp');
      const response = await request(target, {
        headers: { 'User-Agent': QSF_UA, Referer: api }
      });
      const direct = String(response.match(/"url": "(.*?)"/)[1] || '').trim();
      if (!/^https?:\/\//i.test(direct)) throw new Error('ndx 播放地址解析失败');
      return { parse: 0, url: direct, header: { 'User-Agent': QSF_UA } };
    }

    let target = api.replace('index.php', 'ec.php') + playUrl;
    let response;
    try {
      response = await request(target, {
        headers: { 'User-Agent': QSF_UA, Referer: rule.host + '/' }
      });
    } catch (e) {
      const reason = [e.message, e.cause && e.cause.message, String(e)].join(' ');
      if (!/cert|ssl|tls/i.test(reason)) throw e;
      target = target.replace(/^https:/i, 'http:');
      response = await request(target, {
        headers: { 'User-Agent': QSF_UA, Referer: rule.host + '/' }
      });
    }

    const start = response.indexOf('{', response.indexOf('let ConFig'));
    const end = response.lastIndexOf('}');
    if (start < 0 || end <= start) throw new Error('七色番播放配置解析失败');
    const config = JSON.parse(response.slice(start, end + 1));
    if (!config.url || !config.config || !config.config.uid) throw new Error('七色番播放配置不完整');

    const Crypto = typeof CryptoJS !== 'undefined' ? CryptoJS : getCryptoJS();
    if (!Crypto) throw new Error('CryptoJS unavailable');
    const direct = qsfDecryptPlay(config.url, config.config.uid, Crypto);
    if (!/^https?:\/\//i.test(direct)) throw new Error('七色番播放地址解密失败');
    return {
      parse: 0,
      url: direct,
      header: { 'User-Agent': QSF_UA, Referer: rule.host + '/' }
    };
  }
};
