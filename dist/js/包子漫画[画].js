/*
@header({
  类型: '漫画',
  title: '包子漫画',
  logo: 'https://static-tw.baozimhcn.com/static/bzmh/img/apple-icon-180x180.png',
  lang: 'ds',
  searchable: 2,
  filterable: 1,
  quickSearch: 1
})
*/

const BZ_HOST = 'https://cn.baozimhcn.com';
const BZ_READER_HOST = 'https://appcn-vdkr.baozimh.com';
const BZ_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  Referer: BZ_HOST + '/'
};
const BZ_CLASSES = [
  { n: '全部', v: 'all' },
  { n: '国漫', v: 'cn' },
  { n: '日本', v: 'jp' },
  { n: '韩国', v: 'kr' },
  { n: '欧美', v: 'en' }
];
const BZ_STATES = [
  { n: '全部', v: 'all' },
  { n: '连载中', v: 'serial' },
  { n: '已完结', v: 'pub' }
];
const BZ_TYPES = [
  { n: '全部', v: 'all' },
  { n: '恋爱', v: 'lianai' },
  { n: '纯爱', v: 'chunai' },
  { n: '古风', v: 'gufeng' },
  { n: '异能', v: 'yineng' },
  { n: '悬疑', v: 'xuanyi' },
  { n: '剧情', v: 'juqing' },
  { n: '科幻', v: 'kehuan' },
  { n: '奇幻', v: 'qihuan' },
  { n: '玄幻', v: 'xuanhuan' },
  { n: '穿越', v: 'chuanyue' },
  { n: '冒险', v: 'mouxian' },
  { n: '推理', v: 'tuili' },
  { n: '武侠', v: 'wuxia' },
  { n: '格斗', v: 'gedou' },
  { n: '战争', v: 'zhanzheng' },
  { n: '热血', v: 'rexie' },
  { n: '搞笑', v: 'gaoxiao' },
  { n: '大女主', v: 'danuzhu' },
  { n: '都市', v: 'dushi' },
  { n: '总裁', v: 'zongcai' },
  { n: '后宫', v: 'hougong' },
  { n: '日常', v: 'richang' },
  { n: '韩漫', v: 'hanman' },
  { n: '少年', v: 'shaonian' },
  { n: '其它', v: 'qita' }
];
const BZ_LETTERS = [
  '%2a', 'ABCD', 'EFGH', 'IJKL', 'MNOP', 'QRST', 'UVW', 'XYZ', '0-9'
];

function bzText(value) {
  return String(value === undefined || value === null ? '' : value)
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function bzAbs(url) {
  const value = String(url || '').trim();
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) return value;
  return BZ_HOST + (value.startsWith('/') ? '' : '/') + value;
}

function bzQueryValue(value) {
  value = String(value === undefined || value === null ? '' : value);
  return value === '%2a' ? '%2a' : encodeURIComponent(value);
}

function bzValues(values) {
  return values.map((item) => typeof item === 'string'
    ? { n: item === '%2a' ? '全部' : item, v: item }
    : item);
}

function bzBuildFilters() {
  return [
    {
      key: 'state',
      name: '状态',
      value: bzValues(BZ_STATES)
    },
    {
      key: 'type',
      name: '题材',
      value: BZ_TYPES
    },
    {
      key: 'letter',
      name: '字母',
      value: bzValues(BZ_LETTERS)
    }
  ];
}

function bzLoadCards(html) {
  return (pdfa(html, '.comics-card') || []).map((card) => {
    const title = bzText(pdfh(card, '.comics-card__title&&Text'));
    const author = bzText(pdfh(card, 'small&&Text'));
    const tags = bzText(pdfh(card, '.tabs&&Text'));
    const href = bzAbs(pd(card, 'a&&href', BZ_HOST));
    const pic = bzAbs(pd(card, 'amp-img&&src', BZ_HOST));
    return {
      title: title,
      pic_url: pic,
      desc: author || tags,
      content: tags ? ('作者：' + author + ' / ' + tags) : ('作者：' + author),
      url: href
    };
  }).filter((item) => item.title && item.url);
}

async function bzLoadPage(path) {
  return await request(BZ_HOST + path, { headers: BZ_HEADERS });
}

function bzCollectChapters(html) {
  const chapters = [];
  const seen = {};
  const catalogStart = html.indexOf('id="chapter-items"');
  const catalogEnd = catalogStart >= 0
    ? html.indexOf('button_show_all_chatper', catalogStart)
    : -1;
  const catalogHtml = catalogStart >= 0 && catalogEnd > catalogStart
    ? html.slice(catalogStart, catalogEnd)
    : html;
  const re = /<a\b([^>]*)>([\s\S]*?)<\/a>/g;
  let row;
  while ((row = re.exec(catalogHtml)) !== null) {
    const attrs = row[1];
    if (!/comics-chapters__item/.test(attrs)) continue;

    const hrefMatch = attrs.match(/href="([^"]*page_direct\?comic_id=[^"]+)"/);
    if (!hrefMatch) continue;
    const href = bzAbs(hrefMatch[1].replace(/&amp;/g, '&'));
    const name = bzText(row[2]).replace(/[#$]/g, ' ').trim();
    const params = hrefMatch[1].match(/comic_id=([^&]+)&section_slot=([^&]+)&chapter_slot=([^&]+)/);
    const key = params
      ? params.slice(1).map((item) => item.replace(/_[A-Za-z0-9]+$/, '')).join('|')
      : href;
    if (!name || !href || seen[key]) continue;
    seen[key] = true;
    chapters.push(name + '$' + href);
  }
  return chapters;
}

var rule = {
  类型: '漫画',
  title: '包子漫画',
  logo: 'https://static-tw.baozimhcn.com/static/bzmh/img/apple-icon-180x180.png',
  version: '1.0.3',
  host: 'https://cn.baozimhcn.com',
  homeUrl: '/classify?type=all&region=all&state=all&filter=%2a&page=1',
  url: '/classify?type=fyyear&region=fyclass&state=fyarea&filter=fysort&page=fypage',
  searchUrl: '/search?q=**',
  detailUrl: '/comic/fyid',
  searchable: 2,
  quickSearch: 1,
  filterable: 1,
  timeout: 15000,
  headers: BZ_HEADERS,
  class_name: '全部&国漫&日本&韩国&欧美',
  class_url: 'all&cn&jp&kr&en',
  filter: {},
  filter_def: {},
  play_parse: true,
  play_json: [],

  class_parse: async function () {
    const classes = BZ_CLASSES.map((item) => ({
      type_id: item.v,
      type_name: item.n
    }));
    const filters = {};
    BZ_CLASSES.forEach((item) => {
      filters[item.v] = bzBuildFilters();
    });
    rule.filter = filters;
    rule.filter_def = filters;
    return {
      class: classes,
      filters: filters
    };
  },

  推荐: async function () {
    const html = await bzLoadPage('/classify?type=all&region=all&state=all&filter=%2a&page=1');
    return bzLoadCards(html);
  },

  一级: async function (tid, pg, filter, extend) {
    const page = Number(this.MY_PAGE || pg || 1) || 1;
    const typeId = String(tid || this.MY_CATE || 'all').trim() || 'all';
    const raw = extend || filter || {};
    const state = raw.state || 'all';
    const topic = raw.type || 'all';
    const letter = raw.letter || '%2a';
    const path = '/classify?type=' + bzQueryValue(topic) +
      '&region=' + bzQueryValue(typeId) +
      '&state=' + bzQueryValue(state) +
      '&filter=' + bzQueryValue(letter) +
      '&page=' + encodeURIComponent(page);
    const html = await bzLoadPage(path);
    return bzLoadCards(html);
  },

  二级: async function (ids) {
    const inputValue = String((Array.isArray(ids) ? ids[0] : ids) || '').trim();
    if (!inputValue) throw new Error('缺少漫画 ID');
    const detailUrl = /^https?:\/\//i.test(inputValue)
      ? inputValue
      : bzAbs('/comic/' + encodeURIComponent(inputValue));
    const html = await request(detailUrl, {
      headers: BZ_HEADERS
    });

    const title = bzText(pdfh(html, '.comics-detail__title&&Text'));
    const author = bzText(pdfh(html, '.comics-detail__author&&Text'));
    const cover = bzAbs(pd(html, '.comics-detail&&amp-img&&src', BZ_HOST)) ||
      bzAbs(pd(html, 'body&&amp-img&&src', BZ_HOST));
    const desc = bzText(pdfh(html, '.comics-detail__desc&&Text'));

    const tagStart = html.indexOf('class="tag-list"');
    const tagEnd = tagStart >= 0 ? html.indexOf('</div>', tagStart) : -1;
    const tagPart = tagStart >= 0 && tagEnd > tagStart ? html.slice(tagStart, tagEnd) : '';
    const tags = (tagPart.match(/<span[^>]*>([\s\S]*?)<\/span>/g) || [])
      .map((item) => bzText(item))
      .filter(Boolean);
    const status = tags[0] || '';
    const typeName = tags.slice(1).join('/');

    const chapters = bzCollectChapters(html);
    if (!title || !chapters.length) throw new Error('漫画详情或章节目录为空');

    return {
      vod_id: inputValue,
      vod_name: title,
      vod_pic: cover,
      type_name: typeName,
      vod_remarks: status,
      vod_author: author,
      vod_content: desc,
      vod_play_from: '漫画',
      vod_play_url: chapters.join('#')
    };
  },

  搜索: async function (wd, quick, pg) {
    const keyword = String(wd || this.KEY || '').trim();
    if (!keyword) return [];
    const html = await request(BZ_HOST + '/search?' + bzQueryValue('wd') + '=' + encodeURIComponent(keyword), {
      headers: BZ_HEADERS
    });
    return bzLoadCards(html);
  },

  lazy: async function (flag, id) {
    const source = String(id || '').replace(/&amp;/g, '&');
    const match = source.match(/comic_id=([^&]+)&section_slot=([^&]+)&chapter_slot=([^&]+)/);
    if (!match) throw new Error('章节地址缺少漫画参数');

    const readerUrl = BZ_READER_HOST + '/baozimhapp/comic/chapter/' +
      encodeURIComponent(match[1]) + '/' +
      encodeURIComponent(match[2]) + '_' + encodeURIComponent(match[3]) + '.html';
    const html = await request(readerUrl, { headers: BZ_HEADERS });
    const imageTags = String(html).match(/<img[^>]+data-src="(https?:\/\/[^"]+)"/g) || [];
    const images = imageTags.map((tag) => tag.match(/data-src="(https?:\/\/[^"]+)"/)[1])
      .filter((url) => /\/scomic\//.test(url))
      .map((url) => url.replace('.com/', '.com/w640/'));

    if (!images.length) throw new Error('章节图片为空');
    return {
      parse: 0,
      url: 'pics://' + images.join('&&'),
      header: BZ_HEADERS
    };
  }
};
