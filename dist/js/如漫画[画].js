/*
@header({
  类型: '漫画',
  title: '如漫画',
  logo: 'http://m.rumanhua2.com/static/images/favicon.ico',
  lang: 'ds',
  searchable: 1,
  filterable: 0,
  quickSearch: 0
})
*/

const RM_HOST = 'http://m.rumanhua2.com';
const RM_UA = 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Mobile Safari/537.36';
const RM_HEADERS = {
  'User-Agent': RM_UA,
  'Referer': RM_HOST + '/'
};
const RM_READER_KEYS = [
  'smkhy258',
  'smkd95fv',
  'md496952',
  'cdcsdwq',
  'vbfsa256',
  'cawf151c',
  'cd56cvda',
  '8kihnt9',
  'dso15tlo',
  '5ko6plhy'
];

function rmClean(value) {
  return String(value === undefined || value === null ? '' : value)
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function rmSafeTitle(value) {
  return rmClean(value).replace(/[#$]/g, ' ');
}

function rmDetailUrl(id) {
  return RM_HOST + '/' + encodeURIComponent(String(id || '').replace(/^\/+|\/+$/g, '')) + '/';
}

async function rmPostJson(path, body, referer) {
  const text = await request(RM_HOST + path, {
    method: 'POST',
    headers: Object.assign({
      'Content-Type': 'application/x-www-form-urlencoded'
    }, RM_HEADERS, referer ? { Referer: referer } : {}),
    body: body
  });
  return JSON.parse(text);
}

function rmApiCard(item) {
  const id = item.id || item.bookId;
  const title = item.bookName || item.name;
  if (!id || !title) return null;
  return {
    title: rmSafeTitle(title),
    pic_url: item.imgurl || item.coverPic || '',
    desc: rmClean(item.remarks || item.latestChapterName),
    content: rmClean(item.intro),
    url: rmDetailUrl(id)
  };
}

function rmHtmlCard(item, hostOverride) {
  const href = pd(item, '.simple-info a&&href', hostOverride || RM_HOST) ||
    pd(item, 'a&&href', hostOverride || RM_HOST);
  const title = rmClean(pdfh(item, 'h2&&Text')) ||
    rmClean(pdfh(item, '.card-title&&Text')) ||
    rmClean(pdfh(item, 'a&&title'));
  if (!href || !title) return null;
  const paragraphs = pdfa(item, 'p');
  const latest = paragraphs.map((node) => rmClean(pdfh(node, 'Text')))
    .find((text) => /^最新/.test(text)) || '';
  const author = paragraphs.length > 1 ? rmClean(pdfh(paragraphs[0], 'Text')) : '';
  return {
    title: rmSafeTitle(title),
    pic_url: pd(item, 'img&&data-src', hostOverride || RM_HOST) || pd(item, 'img&&src', hostOverride || RM_HOST),
    desc: latest.replace(/^最新[:：]/, ''),
    content: rmClean(pdfh(item, '.cartoon-introduction&&Text')),
    url: href
  };
}

function rmDecodeReader(html) {
  const idMatch = html.match(/<div[^>]+class=["']readerContainer["'][^>]*data-id=["'](\d+)["']/i) ||
    html.match(/<div[^>]+data-id=["'](\d+)["'][^>]*class=["']readerContainer["']/i);
  const scriptMatch = html.match(/<script[^>]+type=["']text\/javascript["'][^>]*>([\s\S]*?)<\/script>/i);
  if (!idMatch || !scriptMatch || !scriptMatch[1].includes('__c0rst96')) {
    throw new Error('如漫画：未找到章节数据');
  }

  const script = scriptMatch[1];
  if (script.length > 240000 || !/^eval\(function\(p,a,c,k,e,d\)/i.test(script.trim())) {
    throw new Error('如漫画：章节数据脚本异常');
  }
  const unpack = new Function(script + '\n;return __c0rst96;');
  const encoded = unpack.call({});
  if (!encoded) throw new Error('如漫画：章节图片数据为空');

  const key = RM_READER_KEYS[Number(idMatch[1])];
  if (!key) throw new Error('如漫画：未知阅读器密钥序号 ' + idMatch[1]);
  const mixedSource = Buffer.from(encoded, 'base64').toString('latin1');
  let mixed = '';
  for (let i = 0; i < mixedSource.length; i++) {
    mixed += String.fromCharCode(mixedSource.charCodeAt(i) ^ key.charCodeAt(i % key.length));
  }
  try {
    const list = JSON.parse(Buffer.from(mixed, 'base64').toString('utf8'));
    return Array.isArray(list) ? list.filter(Boolean).map(String) : [];
  } catch (e) {
    throw new Error('如漫画：章节图片解析失败');
  }
}

function rmAbsoluteUrl(value) {
  const url = rmClean(value);
  if (!url) return '';
  if (/^https?:\/\//i.test(url)) return url;
  return RM_HOST + (url.startsWith('/') ? url : '/' + url);
}

function rmParseDetail(html, detailUrl) {
  const coverMatch = html.match(/class=["'][^"']*thumbnail[^"']*[\s\S]{0,600}?<img[^>]+data-src=["']([^"']+)["']/i);
  const infoStart = html.search(/class=["'][^"']*comic-info-detail[^"']*["']/i);
  const listStart = html.search(/class=["'][^"']*chaplist-box[^"']*["']/i);
  const infoBlock = infoStart >= 0 && listStart > infoStart ? html.slice(infoStart, listStart) : '';
  const tagBlock = infoBlock.match(/class=["'][^"']*comic-tags[^"']*["'][^>]*>([\s\S]*?)<\/p>/i);
  const tags = tagBlock ? Array.from(tagBlock[1].matchAll(/<span[^>]*>([\s\S]*?)<\/span>/gi))
    .map((match) => rmClean(match[1])).filter(Boolean) : [];
  const paragraphs = infoBlock ? Array.from(infoBlock.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi))
    .map((match) => rmClean(match[1])) : [];
  const findPrefix = (prefix) => paragraphs.find((text) => text.startsWith(prefix)) || '';

  const chapterStart = listStart;
  const listOpen = chapterStart >= 0 ? html.indexOf('<ul', chapterStart) : -1;
  const listClose = listOpen >= 0 ? html.indexOf('</ul>', listOpen) : -1;
  const chapterBlock = listOpen >= 0 && listClose > listOpen ?
    html.slice(listOpen, listClose + 5) : '';
  const chapters = [];
  if (chapterBlock) {
    const anchorPattern = /<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
    let anchor;
    while ((anchor = anchorPattern.exec(chapterBlock))) {
      chapters.push({
        name: rmSafeTitle(anchor[2]),
        url: rmAbsoluteUrl(anchor[1])
      });
    }
  }

  return {
    name: rmClean((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1]),
    pic: rmAbsoluteUrl(coverMatch && coverMatch[1]),
    typeName: tags.join(' '),
    updateTime: findPrefix('更新').replace(/^更新[:：]/, ''),
    author: findPrefix('作者').replace(/^作者[:：]/, ''),
    latest: findPrefix('最新').replace(/^最新[:：]/, ''),
    chapters
  };
}

var rule = {
  类型: '漫画',
  title: '如漫画',
  logo: 'http://m.rumanhua2.com/static/images/favicon.ico',
  version: '1.0.0',
  host: 'http://m.rumanhua2.com',
  homeUrl: '/',
  url: '/data/sort',
  searchUrl: '/s',
  searchable: 1,
  quickSearch: 0,
  filterable: 0,
  timeout: 15000,
  headers: RM_HEADERS,
  class_name: '冒险&热血&都市&玄幻&悬疑&耽美&恋爱&生活&搞笑&穿越&修真&后宫&女主&古风&连载&完结&精品榜&人气榜&推荐榜&黑马榜&最近更新&新漫画',
  class_url: 'sort-1&sort-2&sort-3&sort-4&sort-5&sort-6&sort-7&sort-8&sort-9&sort-10&sort-11&sort-12&sort-13&sort-14&sort-15&sort-16&rank-1&rank-2&rank-3&rank-4&rank-5&rank-6',
  play_parse: true,
  play_json: [],

  推荐: async function () {
    const html = await request(rule.host + '/', { headers: RM_HEADERS });
    const sections = pdfa(html, '.mults');
    const out = [];
    sections.forEach((section) => {
      pdfa(section, 'ul li').forEach((item) => {
        const card = rule._mapHomeCard(item);
        if (card) out.push(card);
      });
    });
    return out;
  },

  一级: async function (tid, pg) {
    const page = Number(this.MY_PAGE || pg || 1) || 1;
    const value = String(tid || this.MY_CATE || 'sort-1');
    const match = value.match(/^(sort|rank)-(\d+)$/);
    if (!match) return [];
    const kind = match[1];
    const id = Number(match[2]);

    if (kind === 'rank' && (id === 4 || id === 5)) {
      if (page !== 1) return [];
      const html = await request(rule.host + '/rank/' + id, { headers: RM_HEADERS });
      return pdfa(html, '.rank-list li')
        .map((item) => rule._mapRankCard(item))
        .filter(Boolean);
    }

    const data = await rmPostJson('/data/' + kind, 's=' + id + '&p=' + page, rule.homeUrl);
    if (String(data.code) !== '200' || !Array.isArray(data.data)) return [];
    return data.data.map(rmApiCard).filter(Boolean);
  },

  二级: async function (ids) {
    const input = String((Array.isArray(ids) ? ids[0] : ids) || '').trim();
    const detailUrl = /^https?:\/\//i.test(input) ? input : rmDetailUrl(input);
    const html = await request(detailUrl, { headers: RM_HEADERS });

    const detail = rmParseDetail(html, detailUrl);
    const htmlChapters = detail.chapters.slice().reverse();

    let apiChapters = [];
    try {
      const comicId = detailUrl.replace(/^https?:\/\/[^/]+\//, '').replace(/\/+$/, '');
      const response = await rmPostJson('/morechapter', 'id=' + encodeURIComponent(comicId), detailUrl);
      if (String(response.code) === '200' && Array.isArray(response.data)) {
        apiChapters = response.data.map((item) => ({
          name: rmSafeTitle(item.chaptername || ''),
          url: detailUrl.replace(/\/+$/, '') + '/' + encodeURIComponent(item.chapterid) + '.html'
        }));
      }
    } catch (e) {}

    const chapters = apiChapters.reverse().concat(htmlChapters);
    const seen = {};
    const episodes = [];
    chapters.forEach((chapter) => {
      if (!chapter.name || !chapter.url || seen[chapter.url]) return;
      seen[chapter.url] = true;
      episodes.push(chapter.name + '$' + chapter.url);
    });

    return {
      vod_id: detailUrl,
      vod_name: detail.name,
      vod_pic: detail.pic,
      vod_remarks: detail.latest,
      vod_year: '',
      vod_area: '',
      vod_actor: '',
      vod_director: detail.author,
      type_name: detail.typeName,
      vod_content: '',
      vod_play_from: '漫画章节',
      vod_play_url: episodes.join('#'),
      _update_time: detail.updateTime
    };
  },

  搜索: async function (wd, quick, pg) {
    const keyword = String(wd || this.KEY || '').trim();
    if (!keyword) return [];
    const data = await rmPostJson('/s', 'k=' + encodeURIComponent(keyword), rule.homeUrl);
    if (String(data.code) !== '200' || !Array.isArray(data.data)) return [];
    return data.data.map(rmApiCard).filter(Boolean);
  },

  lazy: async function (flag, id) {
    const pageUrl = /^https?:\/\//i.test(id) ? id : rmDetailUrl(id);
    const html = await request(pageUrl, { headers: RM_HEADERS });
    const images = rmDecodeReader(html);
    if (!images.length) throw new Error('如漫画：本章无图片');
    return {
      parse: 0,
      url: 'pics://' + images.join('&&'),
      header: RM_HEADERS
    };
  },

  _mapHomeCard: function (item) {
    const href = pd(item, 'a&&href', rule.host);
    const title = rmClean(pdfh(item, 'a&&title')) ||
      rmClean(pdfh(item, '.card-title&&Text'));
    if (!href || !title) return null;
    return {
      title: rmSafeTitle(title),
      pic_url: pd(item, 'img&&data-src', rule.host) || pd(item, 'img&&src', rule.host),
      desc: rmClean(pdfh(item, 'p:last-of-type&&Text')),
      content: '',
      url: href
    };
  },

  _mapRankCard: function (item) {
    const card = rmHtmlCard(item);
    if (!card) return null;
    return card;
  }
};
