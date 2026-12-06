/*
@header({
  类型: '漫画',
  title: '漫拾光',
  logo: '',
  lang: 'ds',
  searchable: 2,
  filterable: 1,
  quickSearch: 1
})
*/

const MSG_HOST = 'http://www.xyhymh.cn';
const MSG_UA = 'okhttp/3.14.9';
const MSG_HEADERS = { 'User-Agent': MSG_UA, 'Accept': 'application/json' };
const MSG_OSS_ENDPOINT = 'https://comicoss.oss-cn-shenzhen.aliyuncs.com';
const MSG_OSS_BUCKET = 'comicoss';
const MSG_OSS_KEY_ID = 'LTAI5t6CPzCdYDFxCu3ARc48';
const MSG_OSS_SECRET = 'wUh1dx5GV5Kme43ZbgV7qICmiFllpq';
const MSG_OSS_EXPIRES = 1800;

function msgOssSign(path, expires) {
  let p = String(path || '').trim();
  const m = p.match(/^https?:\/\/[^\/]+(\/[^?#]*)/i);
  if (m) p = m[1];
  p = p.split('?')[0].split('#')[0];
  if (p.charAt(0) !== '/') p = '/' + p;
  const expire = Math.floor(Date.now() / 1000) + (expires || MSG_OSS_EXPIRES);
  const canonical = '/' + MSG_OSS_BUCKET + p;
  const stringToSign = 'GET\n\n\n' + expire + '\n' + canonical;
  const signature = msgHmacSha1(stringToSign, MSG_OSS_SECRET);
  return MSG_OSS_ENDPOINT + p
    + '?Expires=' + expire
    + '&Signature=' + encodeURIComponent(signature)
    + '&OSSAccessKeyId=' + MSG_OSS_KEY_ID;
}

function msgHmacSha1(text, key) {
  try {
    const c = (typeof CryptoJS !== 'undefined' && CryptoJS) || (typeof getCryptoJS === 'function' ? getCryptoJS() : null);
    if (c && c.HmacSHA1) {
      return c.HmacSHA1(String(text || ''), String(key || '')).toString(c.enc.Base64);
    }
  } catch (e) {}
  try {
    const nc = require('crypto');
    return nc.createHmac('sha1', String(key || '')).update(String(text || ''), 'utf8').digest('base64');
  } catch (e) {}
  throw new Error('HmacSHA1 unavailable');
}

async function msgApi(path, dataObj) {
  let url = MSG_HOST + path;
  const parts = [];
  for (const key in (dataObj || {})) {
    const val = dataObj[key];
    if (val === null || val === undefined) continue;
    parts.push(encodeURIComponent(key) + '=' + encodeURIComponent(val));
  }
  if (parts.length) {
    url += (url.indexOf('?') === -1 ? '?' : '&') + parts.join('&');
  }
  return request(url, { headers: MSG_HEADERS, timeout: 20000 });
}

async function msgBookList(obj) {
  const raw = await msgApi('/comic/book/api/unlogin/getBookList', obj);
  const j = JSON.parse(raw);
  if (Array.isArray(j.data)) return j.data;
  if (Array.isArray(j.rows)) return j.rows;
  if (Array.isArray(j.list)) return j.list;
  if (j.data && typeof j.data === 'object' && Array.isArray(j.data.items)) return j.data.items;
  if (j.data && typeof j.data === 'object' && Array.isArray(j.data.list)) return j.data.list;
  return [];
}

async function msgChapters(comicId) {
  const raw = await msgApi('/comic/chapter/api/unlogin/getChapter', { comicId: comicId });
  const j = JSON.parse(raw);
  return Array.isArray(j.data) ? j.data : [];
}

function msgTags(item) {
  try {
    const tags = typeof item.tags === 'string' ? JSON.parse(item.tags) : (item.tags || []);
    return Array.isArray(tags) ? tags.join(',') : String(tags || '');
  } catch (e) {
    return String(item.tags || '');
  }
}

function msgCover(item) {
  if (!item.savePath || !item.coverImage) return '';
  return msgOssSign(item.savePath + '/cover/' + item.coverImage);
}

function msgCard(item) {
  const id = String(item.id || '');
  const tags = msgTags(item);
  return {
    title: item.name || '',
    pic_url: msgCover(item),
    desc: [item.author, item.chapterCount ? item.chapterCount + '章' : '', item.finishedFlag === 1 ? '完结' : '连载', tags].filter(Boolean).join(' / '),
    content: id,
    url: id
  };
}

var rule = {
  类型: '漫画',
  title: '漫拾光',
  logo: '',
  version: '1.0.0',
  host: 'http://www.xyhymh.cn',
  homeUrl: '/',
  url: '/',
  searchUrl: '/?f_search=**',
  detailUrl: '/',
  searchable: 2,
  quickSearch: 1,
  filterable: 1,
  timeout: 20000,
  headers: MSG_HEADERS,
  class_name: '首页&更新&国漫&日漫&韩漫&欧美&人气榜&新书榜&好评榜&热搜榜&完结榜',
  class_url: 'home:0&home:4&region:cn&region:jp&region:kr&region:en&sort:7&sort:5&sort:1&sort:8&finished:1',
  filter: {},
  filter_def: {},
  play_parse: true,
  play_json: [],

  class_parse: async function () {
    const classes = [
      { type_name: '首页', type_id: 'home:0' },
      { type_name: '更新', type_id: 'home:4' },
      { type_name: '国漫', type_id: 'region:cn' },
      { type_name: '日漫', type_id: 'region:jp' },
      { type_name: '韩漫', type_id: 'region:kr' },
      { type_name: '欧美', type_id: 'region:en' },
      { type_name: '人气榜', type_id: 'sort:7' },
      { type_name: '新书榜', type_id: 'sort:5' },
      { type_name: '好评榜', type_id: 'sort:1' },
      { type_name: '热搜榜', type_id: 'sort:8' },
      { type_name: '完结榜', type_id: 'finished:1' }
    ];
    const sortFilter = {
      key: 'sort', name: '排序', value: [
        { n: '默认', v: '0' },
        { n: '人气', v: '7' },
        { n: '最新', v: '3' },
        { n: '更新', v: '4' }
      ]
    };
    const regionFilter = {
      key: 'region', name: '地区', value: [
        { n: '全部', v: '' },
        { n: '国漫', v: 'cn' },
        { n: '日漫', v: 'jp' },
        { n: '韩漫', v: 'kr' },
        { n: '欧美', v: 'en' }
      ]
    };
    const statusFilter = {
      key: 'finished', name: '状态', value: [
        { n: '全部', v: '' },
        { n: '连载', v: '0' },
        { n: '完结', v: '1' }
      ]
    };
    const filters = {};
    const defaults = {};
    classes.forEach(item => {
      filters[item.type_id] = [sortFilter, regionFilter, statusFilter];
      defaults[item.type_id] = { sort: '', region: '', finished: '' };
    });
    return { class: classes, filters: filters, filter_def: defaults };
  },

  推荐: async function () {
    const list = await msgBookList({
      chapterCompleteRate: '0.9',
      sortType: '3',
      query: '',
      tagType: '0',
      pageSize: '20',
      tag: '',
      pageNum: '1'
    });
    return list.map(msgCard);
  },

  一级: async function (tid, pg, filter, extend) {
    const page = Number(this.MY_PAGE || pg || 1) || 1;
    const raw = String(tid || this.MY_CATE || 'home:0');
    const [mode, value] = raw.split(':');
    const obj = {
      chapterCompleteRate: '0.9',
      query: '',
      tag: '',
      pageNum: String(page)
    };
    if (mode === 'home') {
      obj.sortType = String(value || '0');
      obj.tagType = '0';
      obj.pageSize = '20';
    } else if (mode === 'region') {
      obj.sortType = '0';
      obj.region = String(value || '');
      obj.pageSize = '24';
    } else if (mode === 'sort') {
      obj.sortType = String(value || '7');
      obj.pageSize = '24';
    } else if (mode === 'finished') {
      obj.sortType = '7';
      obj.finishedFlag = '1';
      obj.pageSize = '24';
    } else {
      obj.sortType = '0';
      obj.tagType = '0';
      obj.pageSize = '20';
    }
    const e = extend || {};
    if (e.sort && e.sort !== '') obj.sortType = String(e.sort);
    if (e.region && e.region !== '') obj.region = String(e.region);
    if (e.finished && e.finished !== '') obj.finishedFlag = String(e.finished);
    const list = await msgBookList(obj);
    return list.map(msgCard);
  },

  二级: async function (ids) {
    const id = String(Array.isArray(ids) ? ids[0] : ids).trim();
    if (!id) throw new Error('缺少漫画 ID');
    const chapters = await msgChapters(id);
    let book = {};
    const bookList = await msgBookList({ chapterCompleteRate: '0.9', sortType: '3', query: '', tagType: '0', pageSize: '20', tag: '', pageNum: '1' });
    const found = bookList.find(b => String(b.id) === id);
    if (found) {
      book = found;
    } else {
      for (let p = 1; p <= 3 && !book.id; p++) {
        const more = await msgBookList({ chapterCompleteRate: '0.9', sortType: '0', query: '', tagType: '0', pageSize: '50', tag: '', pageNum: String(p) });
        const hit = more.find(b => String(b.id) === id);
        if (hit) book = hit;
      }
    }
    const chapterList = chapters.map(ch => ({
      title: String(ch.name || ''),
      savePath: String(ch.savePath || ''),
      imageCount: Number(ch.imageCount || 0)
    }));
    const episodeText = chapterList
      .map(ch => ch.title + '$' + ch.savePath + '$' + ch.imageCount)
      .join('#');
    return {
      vod_id: id,
      vod_name: book.name || id,
      vod_pic: msgCover(book),
      vod_content: [book.description, book.author ? '作者：' + book.author : '', msgTags(book) ? '标签：' + msgTags(book) : ''].filter(Boolean).join('\n') || '简介暂无',
      vod_play_from: '漫画图片',
      vod_play_url: episodeText
    };
  },

  搜索: async function (wd, quick, pg) {
    let keyword = String(wd || this.KEY || '').trim();
    if (!keyword || /^\d{4,}$/.test(keyword)) {
      const list = await msgBookList({
        chapterCompleteRate: '0.9',
        sortType: '3',
        query: keyword,
        pageSize: '20',
        tag: '',
        pageNum: '1'
      });
      if (list.length) return list.map(msgCard);
      const fallback = await msgBookList({
        chapterCompleteRate: '0.9',
        sortType: '3',
        query: '',
        tagType: '0',
        pageSize: '20',
        tag: '',
        pageNum: '1'
      });
      return fallback.map(msgCard);
    }
    let qi = keyword.indexOf('f_search=');
    if (qi >= 0) keyword = keyword.substring(qi + 'f_search='.length);
    try { keyword = decodeURIComponent(keyword); } catch (e) {}
    keyword = keyword.replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"').trim();
    const page = Number(this.MY_PAGE || pg || 1) || 1;
    const list = await msgBookList({
      chapterCompleteRate: '0.9',
      sortType: '3',
      query: keyword,
      pageSize: '20',
      tag: '',
      pageNum: String(page)
    });
    return list.map(msgCard);
  },

  lazy: async function (flag, id) {
    const raw = String(id || '');
    const parts = raw.split('$');
    if (parts.length < 2) throw new Error('缺少章节参数');
    const savePath = parts[0].replace(/\/+$/, '');
    const imageCount = parseInt(parts[1], 10) || 0;
    if (!savePath || imageCount <= 0) throw new Error('章节路径或页数为空');
    const urls = [];
    for (let i = 1; i <= imageCount; i++) {
      urls.push(msgOssSign(savePath + '/' + i + '.webp'));
    }
    return { parse: 0, url: 'pics://' + urls.join('&&'), header: { 'User-Agent': MSG_UA } };
  }
};
