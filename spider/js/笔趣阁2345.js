/*
@header({
  searchable: 2,
  filterable: 0,
  quickSearch: 0,
  title: '笔趣阁2345[书]',
  author: 'Codex',
  '类型': '小说',
  lang: 'ds'
})
*/

function bgClean(text) {
  return String(text || '')
    .replace(/\u00a0/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&#160;/g, ' ')
    .replace(/[\t\r]+/g, ' ')
    .replace(/\n[ \t]+/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function bgEscapeRegExp(text) {
  return String(text || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function bgAbs(url) {
  let value = String(url || '').trim();
  if (!value) return '';
  if (/^https?:\/\/example\.com\//i.test(value)) {
    value = value.replace(/^https?:\/\/example\.com/i, '');
  }
  if (/^https?:\/\/www\.biquge2345\.comhttps?:\/\//i.test(value)) {
    value = value.replace(/^https?:\/\/www\.biquge2345\.com/i, '');
  }
  if (/^https?:\/\/m\.biquge2345\.comhttps?:\/\//i.test(value)) {
    value = value.replace(/^https?:\/\/m\.biquge2345\.com/i, '');
  }
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith('//')) return 'https:' + value;
  if (value.startsWith('/')) return rule.host + value;
  return rule.host + '/' + value.replace(/^\.\//, '');
}

async function bgRequest(url, options) {
  const finalUrl = bgAbs(url);
  const opts = Object.assign({}, options || {});
  const method = String(opts.method || 'GET').toUpperCase();
  const headers = Object.assign({}, rule.headers, opts.headers || {});
  const data = opts.data != null ? opts.data : opts.body;

  try {
    if (typeof req === 'function') {
      const resp = await req(finalUrl, {
        method: method,
        headers: headers,
        data: data,
        postType: opts.postType,
      });
      if (typeof resp === 'string') return resp;
      if (resp && typeof resp.content === 'string') return resp.content;
      if (resp && typeof resp.data === 'string') return resp.data;
      if (resp && typeof resp.body === 'string') return resp.body;
    }
  } catch (e) {}

  try {
    if (method === 'POST' && typeof post === 'function') {
      const resp = await post(finalUrl, data || '', { headers: headers });
      if (typeof resp === 'string') return resp;
      if (resp && typeof resp.content === 'string') return resp.content;
      if (resp && typeof resp.data === 'string') return resp.data;
      if (resp && typeof resp.body === 'string') return resp.body;
    }
  } catch (e) {}

  try {
    if (typeof request === 'function') {
      const resp = await request(finalUrl, {
        method: method,
        headers: headers,
        body: data,
        data: data,
        postType: opts.postType,
      });
      return typeof resp === 'string' ? resp : String(resp || '');
    }
  } catch (e) {}

  try {
    if (typeof getHtml === 'function') {
      const resp = await getHtml(finalUrl, {
        method: method,
        headers: headers,
        body: data,
        data: data,
        postType: opts.postType,
      });
      return typeof resp === 'string' ? resp : String(resp || '');
    }
  } catch (e) {}

  return '';
}

function bgExtractMeta(html, property) {
  const re = new RegExp(
    '<meta[^>]+property=["\']' + bgEscapeRegExp(property) + '["\'][^>]+content=["\']([^"\']*)["\']',
    'i'
  );
  const match = String(html || '').match(re);
  return match && match[1] ? bgClean(match[1]) : '';
}

function bgParseUpdateRows(html, ctx) {
  const rows = ctx.pdfa(html, '.lastupdate li') || [];
  return rows.map((item) => {
    const title = bgClean(ctx.pdfh(item, 'span.name a&&Text'));
    const url = bgAbs(ctx.pd(item, 'span.name a&&href', rule.host));
    const latest = bgClean(ctx.pdfh(item, 'span.jie a&&Text'));
    const author = bgClean(ctx.pdfh(item, 'span.zuo a&&Text'));
    const time = bgClean(ctx.pdfh(item, 'span.time&&Text'));
    const cate = bgClean(String(ctx.pdfh(item, 'span.lei a&&Text') || '').replace(/^\[|\]$/g, ''));
    return {
      title,
      pic_url: '',
      desc: [cate, author, time].filter(Boolean).join(' | '),
      content: latest,
      url,
    };
  }).filter((item) => item.title && item.url);
}

function bgParseCoverCards(html, ctx) {
  const sections = [
    '.tou_left_head li',
    '.fenlei .danben',
    '.shoucang .danben',
  ];
  const list = [];
  const seen = {};
  sections.forEach((selector) => {
    const items = ctx.pdfa(html, selector) || [];
    items.forEach((item) => {
      const title = bgClean(
        ctx.pdfh(item, 'a.tou_left_head_name&&Text') ||
        ctx.pdfh(item, 'h3 a&&Text') ||
        ctx.pdfh(item, 'a.sort_5tu_name&&Text') ||
        ctx.pdfh(item, 'a&&title')
      );
      const url = bgAbs(
        ctx.pd(item, 'a.tou_left_head_name&&href', rule.host) ||
        ctx.pd(item, 'h3 a&&href', rule.host) ||
        ctx.pd(item, 'a.sort_5tu_name&&href', rule.host) ||
        ctx.pd(item, '.danben_p3&&href', rule.host) ||
        ctx.pd(item, 'a&&href', rule.host)
      );
      const pic = bgAbs(ctx.pd(item, 'img&&src', rule.host));
      const author = bgClean(
        ctx.pdfh(item, '.tou_left_head_author&&Text') ||
        ctx.pdfh(item, '.danben_p1&&Text') ||
        ctx.pdfh(item, 'a.sort_5tu_author&&Text')
      );
      const intro = bgClean(ctx.pdfh(item, '.danben_p2&&Text'));
      if (!title || !url || seen[url]) return;
      seen[url] = true;
      list.push({
        title,
        pic_url: pic,
        desc: author,
        content: intro,
        url,
      });
    });
  });
  return list;
}

function bgParsePageCount(html, fallback) {
  const textMatch = String(html || '').match(/第\s*\d+\s*\/\s*(\d+)\s*页/);
  if (textMatch && textMatch[1]) {
    const pagecount = parseInt(textMatch[1], 10);
    if (pagecount > 0) return pagecount;
  }
  const tailMatch = String(html || '').match(/尾页<\/a><\/div>\s*<div class="page_1">[\s\S]*?第\d+\/(\d+)页/i);
  if (tailMatch && tailMatch[1]) {
    const pagecount = parseInt(tailMatch[1], 10);
    if (pagecount > 0) return pagecount;
  }
  return fallback || 1;
}

function bgNormalizeNovelContent(html, title) {
  let content = String(html || '')
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<p[^>]*>/gi, '')
    .replace(/<a[^>]*>[\s\S]*?<\/a>/gi, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\u3000/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&#160;/g, ' ')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n[ \t]+/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  if (title) {
    content = content.replace(new RegExp('^' + bgEscapeRegExp(title) + '\\s*'), '').trim();
  }

  content = content
    .replace(/^.*?(一秒记住【笔趣阁】.*?|笔趣阁\(?.*?更新快，无弹窗！)\s*$/gm, '')
    .replace(/^.*?下载APP，无广告、完整阅读.*$/gm, '')
    .replace(/^.*?章节报错（免登陆）.*$/gm, '')
    .replace(/^.*?上一章\s*目录\s*存书签\s*下一章.*$/gm, '')
    .replace(/^.*?上一章\s*目录\s*存书签\s*下一页.*$/gm, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return content;
}

var rule = {
  author: 'Fortune',
  类型: '小说',
  title: '笔趣阁2345[书]',
  host: 'https://www.biquge2345.com',
  homeUrl: '/',
  url: '/sort/fyclass_fypage/',
  searchUrl: '/s.php',
  searchable: 2,
  quickSearch: 0,
  filterable: 0,
  play_parse: true,
  timeout: 10000,
  logo: 'https://www.biquge2345.com/style/favicon.ico',
  class_name: '玄幻魔法&仙侠修真&都市言情&网游动漫&科幻小说&恐怖灵异&历史军事&其他小说&全本小说',
  class_url: '1&2&3&4&5&6&7&8&9',
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36',
    'Referer': 'https://www.biquge2345.com/',
  },
  推荐: async function () {
    const html = await bgRequest(rule.homeUrl);
    const cards = bgParseCoverCards(html, this);
    if (cards.length) {
      return setResult(cards.slice(0, 12));
    }
    return setResult(bgParseUpdateRows(html, this).slice(0, 20));
  },
  一级: async function (tid, pg) {
    const cate = String(tid || this.MY_CATE || '1').trim() || '1';
    const page = Number(pg || this.MY_PAGE || 1) || 1;
    const fallbackUrl = `/sort/${cate}_${page}/`;
    const requestUrl = /\/sort\/\d+_\d+\//.test(String(this.input || '')) ? this.input : fallbackUrl;
    let html = typeof getHtml === 'function' ? await getHtml(requestUrl) : await bgRequest(requestUrl);
    let list = bgParseUpdateRows(html, this);
    if (!list.length && requestUrl !== fallbackUrl) {
      html = typeof getHtml === 'function' ? await getHtml(fallbackUrl) : await bgRequest(fallbackUrl);
      list = bgParseUpdateRows(html, this);
    }
    return setResult(list);
  },
  二级: async function (ids) {
    const detailUrl = bgAbs(Array.isArray(ids) ? ids[0] : this.input);
    const html = await bgRequest(detailUrl);
    const name = bgExtractMeta(html, 'og:novel:book_name') || bgClean(this.pdfh(html, '.border_left h1&&Text'));
    const author = bgExtractMeta(html, 'og:novel:author') || bgClean(this.pdfh(html, '.border_left h1 span&&Text')).replace(/著$/, '').trim();
    const typeName = bgExtractMeta(html, 'og:novel:category') || bgClean(String(this.pdfh(html, '.hang_1 a:eq(0)&&Text') || '').replace(/^类型[:：]/, ''));
    const status = bgExtractMeta(html, 'og:novel:status') || bgClean(String(this.pdfh(html, '.hang_1 a:eq(1)&&Text') || '').replace(/^状态[:：]/, ''));
    const update = bgExtractMeta(html, 'og:novel:update_time');
    const latest = bgExtractMeta(html, 'og:novel:latest_chapter_name') || bgClean(this.pdfh(html, '.border_left_list .fen_3 li:eq(0) a&&title'));
    const intro = bgExtractMeta(html, 'og:description') || bgClean(this.pdfh(html, '.hang_3 a&&Text'));
    const pic = bgExtractMeta(html, 'og:image') || bgAbs(this.pd(html, '.border_left img&&src', rule.host));
    const chapters = (this.pdfa(html, '.border_chapter .fen_4 a') || []).map((item) => {
      const chapterName = bgClean(this.pdfh(item, 'a&&Text') || this.pdfh(item, 'a&&title'));
      const chapterUrl = bgAbs(this.pd(item, 'a&&href', rule.host));
      return chapterName && chapterUrl ? chapterName + '$' + chapterUrl : '';
    }).filter(Boolean);

    return {
      vod_id: detailUrl,
      vod_name: name,
      vod_pic: pic,
      type_name: typeName,
      vod_remarks: [typeName, status, update || latest].filter(Boolean).join(' | '),
      vod_year: update,
      vod_area: typeName,
      vod_actor: author,
      vod_director: author,
      vod_content: intro,
      vod_play_from: '正文',
      vod_play_url: chapters.join('#'),
    };
  },
  搜索: async function (wd, quick, pg) {
    const keyword = bgClean(wd || this.KEY || '');
    const page = Number(pg || this.MY_PAGE || 1) || 1;
    if (!keyword || page > 1) return setResult([]);
    const html = await bgRequest(rule.searchUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Origin': rule.host,
        'Referer': rule.host + '/',
      },
        body: `s=${encodeURIComponent(keyword)}&submit=`,
    });
    const list = bgParseUpdateRows(html, this);
    return setResult(list);
  },
  lazy: async function () {
    const chapterUrl = bgAbs(this.input);
    const html = await bgRequest(chapterUrl);
    const title = bgClean(this.pdfh(html, 'h1&&Text'));
    const contentHtml = this.pdfh(html, '#txt&&Html') || '';
    const content = bgNormalizeNovelContent(contentHtml, title);
    return {
      parse: 0,
      url: `novel://${JSON.stringify({ title, content })}`,
      js: '',
    };
  },
};
