/*
@header({
  类型: '影视',
  title: '吐槽',
  lang: 'ds',
  searchable: 2,
  filterable: 1,
  quickSearch: 1
})
*/

const TC_UA = 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36';

function tcAbs(path) {
  const value = String(path || '').trim();
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) return value;
  return rule.host.replace(/\/+$/, '') + (value.startsWith('/') ? value : '/' + value);
}

function tcClean(value) {
  return String(value === undefined || value === null ? '' : value)
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tcText(value) {
  return tcClean(tcDecodeHtml(value));
}

function tcDecodeHtml(value) {
  return String(value || '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ');
}

function tcPicFromStyle(style) {
  const match = String(style || '').match(/url\((['"]?)(.*?)\1\)/i);
  return match ? tcAbs(match[2]) : '';
}

function tcNodeStyle(node) {
  return String(node || '');
}

function tcDesc(node) {
  const info = tcClean(pdfh(node, '.i&&Text'));
  const views = tcClean(pdfh(node, '.c&&Text'));
  let uploader = info;
  if (views && info.indexOf(views) === 0) {
    uploader = info.slice(views.length).trim();
  }
  const values = [uploader, views].filter((item) => item && item !== '______');
  return values.join(' · ') || '吐槽';
}

function tcParseList(html) {
  // 真机引擎的 CSS 选择器实现可能不一致，这里优先按页面结构直接解析。
  const results = [];
  const itemRe = /<a\s+href=["'](?!\/["']?)([^"']+)["'][^>]*>\s*<img(?=[^>]*style=["'][^"']*background-image\s*:\s*url\()([^>]*)>[\s\S]*?<div\s+class=["']t["']>([\s\S]*?)<\/div>\s*<div\s+class=["']i["']>\s*(?:<div\s+class=["']c["']>([\s\S]*?)<\/div>)([\s\S]*?)<\/div>/ig;
  let match;
  while ((match = itemRe.exec(String(html || ''))) !== null) {
    const href = String(match[1] || '').trim();
    const pic = tcPicFromStyle(match[2]);
    const title = tcText(match[3]);
    const views = tcText(match[4]);
    const uploader = tcText(match[5]).replace(/^_{2,}|_{2,}$/g, '');
    const descParts = [uploader, views].filter((item) => item && item !== '______');
    if (!title || !href) continue;
    results.push({
      title: title,
      pic_url: pic,
      desc: descParts.join(' · ') || '吐槽',
      content: '',
      url: tcAbs(href)
    });
  }
  if (results.length) return results;

  const nodes = pdfa(html, '.loop_content .item');
  const out = [];
  nodes.forEach((node) => {
    const href = pd(node, 'a&&href', rule.host);
    const style = tcNodeStyle(node);
    const pic = tcPicFromStyle(style);
    const title = tcClean(pdfh(node, '.t&&Text'));
    if (!title || !href) return;
    out.push({
      title: title,
      pic_url: pic,
      desc: tcDesc(node),
      content: '',
      url: tcAbs(href)
    });
  });
  return out;
}

function tcCategoryUrl(classId, page, order) {
  return rule.host + '/list/' + encodeURIComponent(String(classId || '11')) +
    '/index_' + encodeURIComponent(String(Math.max(Number(page) || 1, 1))) +
    '.html?order=' + encodeURIComponent(order || 'updatetime DESC');
}

function tcSearchUrl(keyword, page) {
  return rule.host + '/index.php?' + [
    'm=content',
    'c=search',
    'a=init',
    'catid=24',
    'dosubmit=1',
    'orderby=' + encodeURIComponent('a.id DESC'),
    'info%5Btitle%5D=' + encodeURIComponent(keyword),
    'page=' + encodeURIComponent(String(Math.max(Number(page) || 1, 1)))
  ].join('&');
}

var rule = {
  类型: '影视',
  title: '吐槽',
  logo: 'https://www.tucao.my/favicon.ico',
  version: '1.0.2',
  host: 'https://www.tucao.my',
  homeUrl: '/list/11/index_1.html?order=updatetime%20DESC',
  url: '/list/fyclass/index_fypage.html',
  searchUrl: '/index.php?m=content&c=search&a=init&catid=24&dosubmit=1&orderby=a.id%20DESC&info%5Btitle%5D=**&page=fypage',
  searchable: 2,
  quickSearch: 1,
  filterable: 1,
  timeout: 12000,
  headers: {
    'User-Agent': TC_UA,
    Referer: 'https://www.tucao.my/',
    Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Accept-Language': 'zh-CN,zh;q=0.9'
  },
  class_name: '新番&剧场&完结',
  class_url: '11&26&10',
  filter: {
    '11': [
      {
        key: 'by',
        name: '排序',
        value: [
          { n: '更新时间', v: 'updatetime DESC' },
          { n: '最新 ID', v: 'id DESC' },
          { n: '热度', v: 'views DESC' }
        ]
      }
    ],
    '26': [
      {
        key: 'by',
        name: '排序',
        value: [
          { n: '更新时间', v: 'updatetime DESC' },
          { n: '最新 ID', v: 'id DESC' },
          { n: '热度', v: 'views DESC' }
        ]
      }
    ],
    '10': [
      {
        key: 'by',
        name: '排序',
        value: [
          { n: '更新时间', v: 'updatetime DESC' },
          { n: '最新 ID', v: 'id DESC' },
          { n: '热度', v: 'views DESC' }
        ]
      }
    ]
  },
  filter_def: {
    '11': { by: 'updatetime DESC' },
    '26': { by: 'updatetime DESC' },
    '10': { by: 'updatetime DESC' }
  },
  play_parse: true,
  play_json: [],

  推荐: async function () {
    const html = await request(tcCategoryUrl('11', 1, 'updatetime DESC'), {
      headers: this.headers
    });
    return tcParseList(html);
  },

  一级: async function (tid, pg, filter, extend) {
    const classId = String(tid || this.MY_CATE || '11').trim() || '11';
    const page = Number(this.MY_PAGE || pg || 1) || 1;
    const ext = extend || filter || {};
    const order = String(ext.by || ext.order || ext.order_by || 'updatetime DESC');
    const html = await request(tcCategoryUrl(classId, page, order), {
      headers: this.headers
    });
    return tcParseList(html);
  },

  二级: async function (ids) {
    const detailUrl = tcAbs(Array.isArray(ids) ? ids[0] : ids);
    const html = await request(detailUrl, { headers: this.headers });

    const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    const h1Html = h1Match ? h1Match[1] : String(pdfh(html, 'h1&&Html') || '');
    const typeParts = [];
    h1Html.replace(/<a[^>]*>([\s\S]*?)<\/a>/ig, function (all, text) {
      const name = tcClean(text);
      if (name) typeParts.push(name);
      return all;
    });
    const mainTitle = tcClean(h1Html
      .replace(/<span[^>]*class=["']subtitle["'][^>]*>[\s\S]*?<\/span>/ig, '')
      .replace(/<b[^>]*>[\s\S]*?<\/b>/ig, '')
      .replace(/<a[^>]*>[\s\S]*?<\/a>/ig, '')
      .replace(/<[^>]+>/g, '')
      .replace(/\s*\/\s*/g, ' '));

    const ogMatch = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
    const thumbMatch = html.match(/vdata_thumb[\s\S]{0,800}?background-image\s*:\s*url\((['"]?)(.*?)\1\)/i);
    const pic = ogMatch ? tcAbs(ogMatch[1]) : (thumbMatch ? tcAbs(thumbMatch[2]) : '');
    const content = tcClean(pdfh(html, '.show_content&&Text'))
      .replace(/^简介[：:]\s*/, '');

    const playerHtml = pdfh(html, '#player_code&&Html') || '';
    const liMatch = playerHtml.match(/<li[^>]*>([\s\S]*?)<\/li>/i);
    const rawData = tcDecodeHtml(liMatch ? liMatch[1] : '').trim();
    const episodes = [];
    rawData.split('**').forEach((segment, index) => {
      const cleanSegment = segment.trim();
      if (!cleanSegment) return;
      const separator = cleanSegment.indexOf('|');
      const rawUrl = separator >= 0 ? cleanSegment.slice(0, separator) : cleanSegment;
      let title = separator >= 0 ? tcClean(cleanSegment.slice(separator + 1)) : '';
      const playUrl = tcAbs(rawUrl.replace(/^.*file=/, '')).replace(/#/g, '%23');
      if (!/^https?:\/\//i.test(playUrl)) return;
      if (!title) title = '第' + (index + 1) + '集';
      episodes.push(title.replace(/[#$]/g, ' ') + '$' + playUrl);
    });

    return {
      vod_id: detailUrl,
      vod_name: mainTitle || tcClean(h1Html),
      vod_pic: pic,
      type_name: typeParts.slice(0, 2).join('/'),
      vod_remarks: episodes.length ? episodes.length + '集' : '',
      vod_year: '',
      vod_area: '',
      vod_actor: '',
      vod_director: '',
      vod_content: content,
      vod_play_from: episodes.length ? '吐槽' : '',
      vod_play_url: episodes.join('#')
    };
  },

  搜索: async function (wd, quick, pg) {
    const keyword = String(wd || this.KEY || '').trim();
    if (!keyword) return [];
    const page = Number(this.MY_PAGE || pg || 1) || 1;
    const html = await request(tcSearchUrl(keyword, page), {
      headers: this.headers
    });
    return tcParseList(html);
  },

  lazy: async function (flag, id) {
    const playUrl = String(id || '').trim();
    if (!/^https?:\/\//i.test(playUrl)) throw new Error('缺少可播放地址');
    return {
      parse: 0,
      url: playUrl,
      header: {
        'User-Agent': TC_UA,
        Referer: rule.host + '/'
      }
    };
  }
};
