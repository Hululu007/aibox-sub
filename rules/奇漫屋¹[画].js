/*
@header({
  类型: '漫画',
  title: '奇漫屋¹',
  lang: 'ds',
  searchable: 1,
  filterable: 1,
  quickSearch: 0
})
*/

const QM_HOST = 'https://www.mqzjw.com';
const QM_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36',
  Referer: QM_HOST + '/',
  Accept: 'application/json, text/plain, text/html,*/*',
  'Accept-Language': 'zh-CN,zh;q=0.9'
};
const QM_PIC_KEY = 'TRHvYbpGlNFoOdLaXrKRYgvdGwGfjnJj';
const QM_PIC_IV = 'kBKXQIpFYTDOHGLQlRUklPLtNPcBKSve';

function qmText(value) {
  return String(value === undefined || value === null ? '' : value)
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function qmQuery(params) {
  const rows = [];
  Object.keys(params).forEach((key) => {
    const value = params[key];
    if (value !== undefined && value !== null && value !== '') {
      rows.push(encodeURIComponent(key) + '=' + encodeURIComponent(String(value)));
    }
  });
  return rows.join('&');
}

function qmComicList(payload) {
  const rows = payload && Array.isArray(payload.data) ? payload.data : [];
  return rows.map((item) => {
    const id = String(item && item.id || '').trim();
    const title = qmText(item && item.name);
    if (!id || !title) return null;
    const descParts = [
      qmText(item && item.serialize),
      qmText(item && item.author),
      item && item.chapter_name ? '更新:' + qmText(item.chapter_name) : ''
    ].filter(Boolean);
    return {
      title: title,
      pic_url: String((item && (item.pic || item.picx)) || ''),
      desc: descParts.join(' / '),
      content: qmText(item && (item.content || item.notice || item.text)),
      url: id
    };
  }).filter(Boolean);
}

async function qmComicApi(params) {
  const text = await request(QM_HOST + '/index.php/api/data/comic?' + qmQuery(params), {
    headers: QM_HEADERS
  });
  const payload = typeof text === 'string' ? JSON.parse(text) : text;
  if (!payload || Number(payload.code) !== 1 || !Array.isArray(payload.data)) {
    throw new Error('奇漫屋列表接口失败：' + ((payload && payload.msg) || '结构错误'));
  }
  return payload;
}

function qmKnownTags() {
  const rows = [
    ['科幻', '865'], ['剧情', '866'], ['搞笑', '867'], ['都市', '868'],
    ['生子', '869'], ['ABO', '870'], ['架空', '871'], ['校园', '872'],
    ['虐恋', '873'], ['古风', '874'], ['甜宠', '875'], ['玄幻', '876'],
    ['重生', '877'], ['悬疑', '878'], ['热血', '879'], ['穿越', '880'],
    ['灵异', '881'], ['恋爱', '882'], ['同人', '883'], ['彩虹', '884'],
    ['其他', '885'], ['纯爱', '886'], ['奇幻', '887'], ['短篇', '888']
  ];
  return rows.map((row) => ({ n: row[0], v: row[1] }));
}

async function qmImageUrlOk(url) {
  try {
    const raw = await request(url, {
      headers: {
        'User-Agent': QM_HEADERS['User-Agent'],
        Referer: QM_HOST + '/'
      },
      withHeaders: true,
      toBase64: true,
      timeout: 8000
    });
    const meta = JSON.parse(raw);
    const status = Number(meta.statusCode || meta.status || 200);
    return status < 400;
  } catch (e) {
    log('[奇漫屋] 章节末图探测失败：' + url + ' => ' + e.message);
    return false;
  }
}

var rule = {
  类型: '漫画',
  title: '奇漫屋¹',
  logo: 'https://www.mqzjw.com/template/wap/baozi_wap/baozi/logos12.png',
  version: '1.0.1',
  host: 'https://www.mqzjw.com',
  homeUrl: '/index.php/api/data/comic?type%5Border%5D=hits&page=1&size=20',
  url: '/index.php/api/data/comic?type%5Border%5D=hits&page=fypage&size=20',
  searchUrl: '/index.php/api/data/comic?key=**&page=fypage&size=20',
  detailUrl: '/book/fyid.html',
  searchable: 1,
  quickSearch: 0,
  filterable: 1,
  timeout: 15000,
  headers: QM_HEADERS,
  class_name: '全部漫画',
  class_url: 'all',
  filter: {
    all: [
      {
        key: 'tag',
        name: '分类',
        value: [{ n: '全部', v: '' }].concat(qmKnownTags())
      },
      {
        key: 'finish',
        name: '状态',
        value: [
          { n: '全部', v: '0' },
          { n: '连载', v: '1' },
          { n: '完结', v: '2' }
        ]
      },
      {
        key: 'order',
        name: '排序',
        value: [
          { n: '热度', v: 'hits' },
          { n: '最新上架', v: 'addtime' },
          { n: '最新 ID', v: 'id' }
        ]
      }
    ]
  },
  filter_def: {
    all: {
      tag: '',
      finish: '0',
      order: 'hits'
    }
  },
  play_parse: true,
  play_json: [],

  class_parse: async function () {
    let tags = [];
    try {
      const html = await request(QM_HOST + '/category/', { headers: rule.headers });
      const seen = {};
      const tagRe = /<a\s+href=["']\/category\/tags\/(\d+)["'][^>]*>\s*([\s\S]*?)<\/a>/ig;
      let match;
      while ((match = tagRe.exec(String(html || ''))) !== null) {
        const id = String(match[1] || '').trim();
        const name = qmText(match[2]);
        if (!id || !name || seen[id]) continue;
        seen[id] = true;
        tags.push({ n: name, v: id });
      }
    } catch (e) {
      log('[奇漫屋] 分类页解析失败，使用内置标签：' + e.message);
    }
    if (!tags.length) tags = qmKnownTags();

    const filters = [{
      key: 'tag',
      name: '分类',
      value: [{ n: '全部', v: '' }].concat(tags)
    }, {
      key: 'finish',
      name: '状态',
      value: [
        { n: '全部', v: '0' },
        { n: '连载', v: '1' },
        { n: '完结', v: '2' }
      ]
    }, {
      key: 'order',
      name: '排序',
      value: [
        { n: '热度', v: 'hits' },
        { n: '最新上架', v: 'addtime' },
        { n: '最新 ID', v: 'id' }
      ]
    }];

    const classes = [{ type_id: 'all', type_name: '全部漫画' }];
    const classFilters = {};
    const classFilterDef = {};
    classes.forEach((item) => {
      classFilters[item.type_id] = filters;
      classFilterDef[item.type_id] = {
        tag: '',
        finish: '0',
        order: 'hits'
      };
    });
    rule.filter = classFilters;
    rule.filter_def = classFilterDef;
    return {
      class: classes,
      filters: classFilters,
      filter_def: classFilterDef
    };
  },

  推荐: async function () {
    const payload = await qmComicApi({
      'type[order]': 'hits',
      page: 1,
      size: 20
    });
    return qmComicList(payload);
  },

  一级: async function (tid, pg, filter, extend) {
    const ext = extend || filter || {};
    const data = await qmComicApi({
      'type[tags]': ext.tag || '',
      'type[order]': ext.order || 'hits',
      'type[list]': '0',
      'type[pay]': '0',
      'type[finish]': ext.finish || '0',
      page: Math.max(Number(this.MY_PAGE || pg || 1), 1),
      size: 20
    });
    return qmComicList(data);
  },

  二级: async function (ids) {
    const comicId = String(Array.isArray(ids) ? ids[0] : ids || '').trim();
    if (!comicId) throw new Error('缺少漫画 ID');
    const detailUrl = rule.host + '/book/' + encodeURIComponent(comicId) + '.html';
    const html = await request(detailUrl, { headers: rule.headers });

    const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    const title = qmText(h1Match ? h1Match[1] : '').replace(/\s*开始阅读\s*/, '');
    const boxMatch = html.match(/de-info__box[\s\S]{0,1200}?<img[^>]+(?:src|data-src)=["']([^"']+)["']/i);
    const pic = boxMatch ? String(boxMatch[1]) : '';
    const descMatch = html.match(/<p[^>]+class=["'][^"']*comics-detail__desc[^"']*["'][^>]*>([\s\S]*?)<\/p>/i);
    const authorMatch = html.match(/<h2[^>]+class=["'][^"']*comics-detail__author[^"']*["'][^>]*>([\s\S]*?)<\/h2>/i);
    const statusMatch = html.match(/<span[^>]+class=["']tag["'][^>]*>\s*(连载|完结)\s*<\/span>/i);

    const catalogStart = html.indexOf('id="chapter-items"');
    const catalogEnd = html.indexOf('id="chapters_other_list"', catalogStart);
    const catalogHtml = catalogStart >= 0
      ? html.slice(catalogStart, catalogEnd > catalogStart ? catalogEnd : undefined)
      : html;
    const chapters = [];
    const chapterRe = /<div[^>]+class=["'][^"']*comics-chapters["'][^>]*>\s*<a\s+href=["']\/bookstt\/([^"']+)["'][^>]*>([\s\S]*?)<\/a>/ig;
    let match;
    while ((match = chapterRe.exec(catalogHtml)) !== null) {
      const chapterId = String(match[1] || '').trim();
      const name = qmText(match[2]).replace(/[#$]/g, ' ');
      if (chapterId && name) chapters.push(name + '$' + chapterId);
    }
    if (!chapters.length) throw new Error('奇漫屋详情未解析到章节：' + comicId);

    return {
      vod_id: comicId,
      vod_name: title,
      vod_pic: pic,
      type_name: statusMatch ? statusMatch[1] : '漫画',
      vod_remarks: chapters.length + '话',
      vod_year: '',
      vod_area: '',
      vod_actor: qmText(authorMatch ? authorMatch[1] : ''),
      vod_director: '',
      vod_content: qmText(descMatch ? descMatch[1] : ''),
      vod_play_from: '漫画图片',
      vod_play_url: chapters.join('#')
    };
  },

  搜索: async function (wd, quick, pg) {
    const keyword = String(wd || this.KEY || '').trim();
    if (!keyword) return [];
    const payload = await request(rule.host + '/index.php/api/data/comic?' + qmQuery({
      key: keyword,
      page: Math.max(Number(this.MY_PAGE || pg || 1), 1),
      size: 20
    }), { headers: rule.headers });
    const data = typeof payload === 'string' ? JSON.parse(payload) : payload;
    return qmComicList(data);
  },

  lazy: async function (flag, id) {
    const Crypto = typeof CryptoJS !== 'undefined' ? CryptoJS : getCryptoJS();
    if (!Crypto) throw new Error('CryptoJS 不可用');
    const cid = decodeURIComponent(String(id || '').trim());
    if (!/^\d+$/.test(cid)) throw new Error('缺少章节 ID');
    const apiUrl = rule.host + '/index.php/api/data/pic?' + qmQuery({
      cid: cid,
      page: 1,
      size: 5000
    });
    const text = await request(apiUrl, {
      headers: Object.assign({}, rule.headers, {
        Referer: rule.host + '/'
      })
    });
    const payload = typeof text === 'string' ? JSON.parse(text) : text;
    if (!payload || Number(payload.code) !== 1 || !payload.data) {
      throw new Error('奇漫屋图片接口失败：' + ((payload && payload.msg) || '空数据'));
    }

    const key = Crypto.enc.Utf8.parse(QM_PIC_KEY);
    const iv = Crypto.enc.Utf8.parse(QM_PIC_IV.slice(0, 16));
    const decrypted = Crypto.AES.decrypt(String(payload.data), key, {
      iv: iv,
      mode: Crypto.mode.CBC,
      padding: Crypto.pad.Pkcs7
    });
    let rows;
    try {
      rows = JSON.parse(decrypted.toString(Crypto.enc.Utf8));
    } catch (e) {
      throw new Error('奇漫屋图片数据解密失败');
    }
    const images = (Array.isArray(rows) ? rows : []).map((row) => {
      return row && typeof row === 'object' ? String(row.img || '') : String(row || '');
    }).filter((url) => /^https?:\/\//i.test(url));
    for (let i = 0; i < Math.min(5, images.length - 1); i++) {
      if (await qmImageUrlOk(images[images.length - 1])) break;
      images.pop();
    }
    if (!images.length) throw new Error('奇漫屋章节没有可用图片');

    return {
      parse: 0,
      url: 'pics://' + images.join('&&'),
      header: {
        'User-Agent': rule.headers['User-Agent'],
        Referer: rule.host + '/'
      }
    };
  }
};
