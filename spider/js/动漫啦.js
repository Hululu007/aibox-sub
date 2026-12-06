/*
@header({
  类型: '漫画',
  title: '动漫啦',
  lang: 'ds',
  searchable: 1,
  filterable: 0,
  quickSearch: 1
})
*/

const DML_HOST = 'https://www.dongman.la';
const DML_IMG_HOST = 'https://img.dongman.la';
const DML_UA = 'Mozilla/5.0 (Windows NT 10.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

function dmlDecodeHtml(value) {
  return String(value || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/[ \t\r\n]+/g, ' ')
    .trim();
}

function dmlMatch(text, pattern, group) {
  const match = String(text || '').match(pattern);
  return match ? match[group === undefined ? 1 : group] : '';
}

function dmlAbsUrl(value, base) {
  value = String(value || '').trim().replace(/^['"]|['"]$/g, '');
  if (!value || value.startsWith('javascript:') || value.startsWith('data:')) return '';
  if (/^https?:\/\//i.test(value)) return value;
  const root = String(base || DML_HOST).replace(/\/+$/, '');
  if (value.startsWith('//')) return 'https:' + value;
  if (value.startsWith('/')) return root + value;
  return root + '/' + value;
}

function dmlCover(value) {
  const url = dmlAbsUrl(value, DML_IMG_HOST);
  if (!url || !/^https?:\/\//i.test(url)) return '';
  if (/\/uploads\/?$/.test(url)) return '';
  return url;
}

function dmlList(html) {
  const source = String(html || '');
  const section = dmlMatch(source, /<div class="cy_list_mh">([\s\S]*?)<div class="NewPages">/i);
  const body = section || source;
  const blocks = body.match(/<ul\b[\s\S]*?<\/ul>/gi) || [];
  const seen = {};
  const result = [];

  blocks.forEach((block) => {
    const id = dmlMatch(block, /\/manhua\/detail\/(\d+)/i);
    const rawTitle = dmlMatch(block, /<li class="title">\s*<a[^>]*>([\s\S]*?)<\/a>/i) ||
      dmlMatch(block, /<img[^>]+alt=["']([^"']+)/i);
    const title = dmlDecodeHtml(rawTitle).replace(/漫画$/, '');
    const pic = dmlCover(dmlMatch(block, /<img[^>]+src=["']([^"']+)/i));
    if (!id || !title || !pic || seen[id]) return;

    seen[id] = true;
    const status = dmlDecodeHtml(dmlMatch(block, /<li class="zuozhe">([\s\S]*?)<\/li>/i));
    const latest = dmlDecodeHtml(dmlMatch(block, /<li class="updata">([\s\S]*?)<\/li>/i))
      .replace(/^最新[:：]\s*/, '');
    const intro = dmlDecodeHtml(dmlMatch(block, /<li class="info">([\s\S]*?)<\/li>/i))
      .replace(/^简介[:：]\s*/, '');
    result.push({
      title: title,
      pic_url: pic,
      desc: [status, latest].filter(Boolean).join(' · '),
      content: intro,
      url: id
    });
  });
  return result;
}

function dmlChapters(html) {
  const listHtml = dmlMatch(html, /<ul id="mh-chapter-list-ol-0">([\s\S]*?)<\/ul>/i);
  const items = listHtml.match(/<li\b[\s\S]*?<\/li>/gi) || [];
  return items.map((item) => {
    const id = dmlMatch(item, /href=['"][^'"]*\/manhua\/chapter\/\d+\/(\d+)\//i);
    const title = dmlDecodeHtml(dmlMatch(item, /title=['"]([^'"]+)/i)) ||
      dmlDecodeHtml(dmlMatch(item, /<p>([\s\S]*?)<\/p>/i));
    return id && title ? { id: id, title: title } : null;
  }).filter(Boolean).reverse();
}

function dmlDetailField(block, label) {
  const rows = block.match(/<span[^>]*>[\s\S]*?<\/span>/gi) || [];
  for (const row of rows) {
    const text = dmlDecodeHtml(row);
    const match = text.match(new RegExp('^' + label + '[:：]\\s*(.*)$'));
    if (match) return match[1].trim();
  }
  return '';
}

function dmlMetaContent(html, name) {
  return dmlDecodeHtml(dmlMatch(html, new RegExp(
    '<meta\\s+(?:property|name)=["\']' + name + '["\']\\s+content=["\']([^"\']+)', 'i'
  )));
}

function dmlPagedImages(html) {
  const main = dmlMatch(html, /<main\b([\s\S]*?)<\/main>/i);
  const image = dmlAbsUrl(dmlMatch(main, /<img[^>]+src=["']([^"']+)/i), DML_IMG_HOST);
  const total = Number(dmlMatch(html, /第\s*\d+\s*\/\s*(\d+)\s*页/)) ||
    Number(dmlMatch(html, /(\d+)P</));
  const match = image.match(/^(.*?)(\d+)(\.(?:jpe?g|png|webp|gif|avif))$/i);
  if (!image || !total || !match) return [];

  const images = [];
  for (let index = 1; index <= Math.min(total, 300); index++) {
    images.push(match[1] + String(index).padStart(match[2].length, '0') + match[3]);
  }
  return images;
}

var rule = {
  类型: '漫画',
  title: '动漫啦',
  logo: DML_HOST + '/favicon.ico',
  version: '1.0.0',
  host: 'https://www.dongman.la',
  homeUrl: '/manhua/japan/1.html',
  url: '/manhua/fyclass/fypage.html',
  searchUrl: '/manhua/so/**/fypage.html',
  detailUrl: '/manhua/detail/fyid/',
  searchable: 1,
  quickSearch: 1,
  filterable: 0,
  timeout: 15000,
  headers: {
    'User-Agent': DML_UA,
    Referer: DML_HOST + '/'
  },
  class_name: '日本漫画&港台漫画&欧美漫画&国产漫画&韩国漫画&连载中&已完结&恐怖灵异&少年热血&少女爱情&武侠格斗&竞技体育&侦探悬疑&幽默搞笑&科幻魔法&其他漫画&耽美百合',
  class_url: 'japan&hongkongtaiwan&oumei&guochan&hanguo&serial&finish&node/1&node/2&node/3&node/4&node/5&node/6&node/7&node/8&node/9&node/10',
  play_parse: true,
  play_json: [],

  推荐: async function () {
    const html = await request(this.homeUrl, {
      headers: this.headers,
      timeout: this.timeout
    });
    return dmlList(html);
  },

  一级: async function (tid, pg) {
    const path = String(tid || 'japan').replace(/[^0-9a-z/-]/gi, '').replace(/^\/+|\/+$/g, '');
    const page = Math.max(Number(pg || this.MY_PAGE || 1), 1);
    const url = this.host + '/manhua/' + path + '/' + page + '.html';
    const html = await request(url, {
      headers: this.headers,
      timeout: this.timeout
    });
    return dmlList(html);
  },

  二级: async function (ids) {
    const comicId = String(Array.isArray(ids) ? ids[0] : ids || '').match(/\d+/);
    if (!comicId) throw new Error('缺少漫画 ID');
    const id = comicId[0];
    const url = this.host + '/manhua/detail/' + id + '/';
    const html = await request(url, {
      headers: this.headers,
      timeout: this.timeout
    });

    const infoBlock = dmlMatch(
      html,
      /<div class="cy_info detail-info">([\s\S]*?)<div class="cy_anniu">/i
    );
    const chapters = dmlChapters(html);
    if (!chapters.length) throw new Error('动漫啦详情没有章节');

    const cover = dmlCover(
      dmlMetaContent(html, 'og:image') ||
      dmlMatch(infoBlock, /<img[^>]+src=["']([^"']+)/i)
    );
    const statusNames = { '连载中': '连载', '完结': '完结' };
    const status = dmlDetailField(infoBlock, '状态');

    return {
      vod_id: id,
      vod_name: dmlDecodeHtml(dmlMatch(html, /<h1 class="detail-info-title">([\s\S]*?)<\/h1>/i)),
      vod_pic: cover,
      type_name: dmlMetaContent(html, 'og:novel:category'),
      vod_remarks: chapters.length + '话',
      vod_year: statusNames[status] || status,
      vod_area: dmlDetailField(infoBlock, '地区'),
      vod_actor: dmlMetaContent(html, 'og:novel:author'),
      vod_director: '',
      vod_content: dmlMetaContent(html, 'og:description') ||
        dmlDecodeHtml(dmlMatch(html, /<p id="comic-description">([\s\S]*?)<\/p>/i)),
      vod_play_from: '漫画图片',
      vod_play_url: chapters.map((chapter) => {
        return chapter.title.replace(/[#$]/g, ' ') + '$' + id + '@' + chapter.id;
      }).join('#')
    };
  },

  搜索: async function (wd, quick, pg) {
    const keyword = String(wd || this.KEY || '').trim();
    if (!keyword) return [];
    const page = Math.max(Number(pg || 1), 1);
    const url = this.host + '/manhua/so/' + encodeURIComponent(keyword) + '/' + page + '.html';
    const html = await request(url, {
      headers: this.headers,
      timeout: this.timeout
    });
    return dmlList(html);
  },

  lazy: async function (flag, id) {
    const ids = String(id || '').split('@').map((value) => {
      const match = value.match(/\d+/);
      return match ? match[0] : '';
    });
    if (ids.length !== 2 || !ids[0] || !ids[1]) throw new Error('缺少漫画或章节 ID');
    const url = this.host + '/manhua/chapter/' + ids[0] + '/' + ids[1] + '/all.html';
    const html = await request(url, {
      headers: this.headers,
      timeout: this.timeout
    });

    const seen = {};
    let images = (String(html).match(/data-src=["']([^"']+)["']/gi) || []).map((value) => {
      return dmlAbsUrl(value.replace(/^data-src=["']/i, '').replace(/["']$/, ''), DML_IMG_HOST);
    });
    if (!images.length) {
      const pageUrl = this.host + '/manhua/chapter/' + ids[0] + '/' + ids[1] + '/1.html';
      const pageHtml = await request(pageUrl, {
        headers: this.headers,
        timeout: this.timeout
      });
      images = dmlPagedImages(pageHtml);
    }
    images = images.filter((value) => {
      if (!/^https?:\/\//i.test(value) || seen[value]) return false;
      seen[value] = true;
      return true;
    });
    if (!images.length) throw new Error('动漫啦章节没有图片');

    return {
      parse: 0,
      url: 'pics://' + images.join('&&'),
      header: {
        'User-Agent': DML_UA,
        Referer: DML_HOST + '/'
      }
    };
  }
};
