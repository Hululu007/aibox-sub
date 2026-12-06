/*
@header({
  类型: '漫画',
  title: 'MYCOMIC',
  logo: 'https://biccam.com/img/favicon.png',
  lang: 'ds',
  searchable: 2,
  filterable: 1,
  quickSearch: 1
})
*/

const MC_HOST = 'https://mycomic.com';
const MC_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
  Referer: MC_HOST + '/',
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
  'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8'
};

const MC_TAGS = [
  { n: '魔幻', v: 'mohuan' },
  { n: '魔法', v: 'mofa' },
  { n: '热血', v: 'rexue' },
  { n: '冒险', v: 'maoxian' },
  { n: '悬疑', v: 'xuanyi' },
  { n: '侦探', v: 'zhentan' },
  { n: '爱情', v: 'aiqing' },
  { n: '校园', v: 'xiaoyuan' },
  { n: '搞笑', v: 'gaoxiao' },
  { n: '四格', v: 'sige' },
  { n: '科幻', v: 'kehuan' },
  { n: '神鬼', v: 'shengui' },
  { n: '舞蹈', v: 'wudao' },
  { n: '音乐', v: 'yinyue' },
  { n: '百合', v: 'baihe' },
  { n: '后宫', v: 'hougong' },
  { n: '机战', v: 'jizhan' },
  { n: '格斗', v: 'gedou' },
  { n: '恐怖', v: 'kongbu' },
  { n: '萌系', v: 'mengxi' },
  { n: '武侠', v: 'wuxia' },
  { n: '社会', v: 'shehui' },
  { n: '历史', v: 'lishi' },
  { n: '耽美', v: 'danmei' },
  { n: '励志', v: 'lizhi' },
  { n: '职场', v: 'zhichang' },
  { n: '生活', v: 'shenghuo' },
  { n: '治愈', v: 'zhiyu' },
  { n: '伪娘', v: 'weiniang' },
  { n: '黑道', v: 'heidao' },
  { n: '战争', v: 'zhanzheng' },
  { n: '竞技', v: 'jingji' },
  { n: '体育', v: 'tiyu' },
  { n: '美食', v: 'meishi' },
  { n: '腐女', v: 'funv' },
  { n: '宅男', v: 'zhainan' },
  { n: '推理', v: 'tuili' },
  { n: '杂志', v: 'zazhi' }
];

const MC_AREAS = [
  { n: '日本', v: 'japan' },
  { n: '港台', v: 'hongkong' },
  { n: '欧美', v: 'europe' },
  { n: '内地', v: 'china' },
  { n: '韩国', v: 'korea' },
  { n: '其他', v: 'other' }
];

const MC_AUDIENCES = [
  { n: '少女', v: 'shaonv' },
  { n: '少年', v: 'shaonian' },
  { n: '青年', v: 'qingnian' },
  { n: '儿童', v: 'ertong' },
  { n: '通用', v: 'tongyong' }
];

function mcYears() {
  const values = [];
  for (let year = 2026; year >= 2010; year--) {
    values.push({ n: String(year), v: String(year) });
  }
  values.push(
    { n: '00年代', v: '200x' },
    { n: '90年代', v: '199x' },
    { n: '80年代', v: '198x' },
    { n: '70年代或更早', v: '197x' }
  );
  return values;
}

function mcText(value) {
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

function mcAbs(url) {
  const value = String(url || '').trim();
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) return value;
  return MC_HOST + (value.startsWith('/') ? '' : '/') + value;
}

async function mcRequest(url) {
  const headers = { ...MC_HEADERS };
  const cookie = getItem('MYCOMIC_COOKIE', '');
  if (cookie) headers.Cookie = cookie;

  const html = await request(url, { headers: headers });
  const text = String(html || '');
  if (/Just a moment\.\.\.|challenge-platform\/h\/b/i.test(text.slice(0, 8000))) {
    throw new Error('站点 Cloudflare 防护拦截请求；需先在设备浏览器通过验证并提供 MYCOMIC_COOKIE');
  }
  if (!text.trim()) throw new Error('MYCOMIC 返回空响应：' + url);
  return text;
}

function mcMeta(html, key) {
  const escaped = String(key).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp('<meta[^>]+(?:property|name)="' + escaped + '"[^>]*content="([^"]*)"', 'i');
  return mcText((String(html).match(re) || [])[1]);
}

function mcQueryValue(value) {
  return encodeURIComponent(String(value === undefined || value === null ? '' : value));
}

function mcListUrl(page, extend) {
  const raw = extend || {};
  const params = [];
  if (raw.country) params.push('filter%5Bcountry%5D=' + mcQueryValue(raw.country));
  if (raw.tag) params.push('filter%5Btag%5D=' + mcQueryValue(raw.tag));
  if (raw.audience) params.push('filter%5Baudience%5D=' + mcQueryValue(raw.audience));
  if (raw.year) params.push('filter%5Byear%5D=' + mcQueryValue(raw.year));
  if (raw.end !== undefined && raw.end !== '') params.push('filter%5Bend%5D=' + mcQueryValue(raw.end));
  params.push('sort=' + mcQueryValue(raw.sort || '-id'));
  params.push('page=' + mcQueryValue(page));
  return '/cn/comics?' + params.join('&');
}

function mcLoadCards(html) {
  return (pdfa(html, '.group') || []).map((card) => {
    const title = mcText(pdfh(card, '.mt-2&&Text')) || mcText(pdfh(card, 'img&&alt'));
    const href = mcAbs(pd(card, 'a&&href', MC_HOST));
    const pic = mcAbs(pd(card, 'img&&data-src||src', MC_HOST));
    const desc = mcText(pdfh(card, '.text-white&&Text')).replace(/\s*\[完\]\s*$/, ' [完]');
    const proxyPic = typeof rule !== 'undefined' && rule._proxyImage ? rule._proxyImage(pic) : pic;
    return {
      title: title,
      pic_url: proxyPic,
      desc: desc,
      content: desc ? ('更新：' + desc) : '',
      url: href
    };
  }).filter((item) => item.title && item.url);
}

function mcChapterGroups(html) {
  const sections = String(html).split('<div class="mt-8 mb-12">').slice(1);
  const groups = [];
  const seen = {};

  sections.forEach((section) => {
    const title = mcText((section.match(/data-flux-subheading=""[^>]*>\s*<div[^>]*>\s*([^<]+?)\s*<\/div>/) || [])[1]) || '正文';
    const payload = (section.match(/chapters:\s*(\[\{[\s\S]*?\}\])/) || [])[1];
    if (!payload) return;

    let rows;
    try {
      rows = JSON.parse(payload.replace(/&quot;/g, '"'));
    } catch (error) {
      throw new Error('章节内嵌数据解析失败');
    }

    const chapters = (Array.isArray(rows) ? rows : []).slice().reverse()
      .map((row) => {
        const name = mcText(row.title).replace(/[#$]/g, ' ').trim();
        const id = String(row.id || '').trim();
        return name && id ? name + '$' + MC_HOST + '/cn/chapters/' + id : '';
      })
      .filter(Boolean);

    if (!chapters.length || seen[title]) return;
    seen[title] = true;
    groups.push({ title: title.replace(/[#$]/g, ' ').trim(), chapters: chapters });
  });

  return groups;
}

var rule = {
  类型: '漫画',
  title: 'MYCOMIC',
  logo: 'https://biccam.com/img/favicon.png',
  version: '1.0.1',
  host: 'https://mycomic.com',
  homeUrl: '/cn/comics?sort=-id&page=1',
  url: '/cn/comics?sort=fysort&page=fypage',
  searchUrl: '/cn/comics?q=**&page=fypage',
  detailUrl: '/cn/comics/fyid',
  searchable: 2,
  quickSearch: 1,
  filterable: 1,
  timeout: 15000,
  headers: MC_HEADERS,
  class_name: '所有&' + MC_TAGS.map((item) => item.n).join('&'),
  class_url: '&' + MC_TAGS.map((item) => item.v).join('&'),
  filter: {},
  filter_def: {},
  play_parse: true,
  play_json: [],

  _proxyImage: function (value) {
    const imageUrl = mcAbs(String(value || '').trim());
    if (!imageUrl) return '';

    let proxyBase = '';
    try {
      if (typeof getProxyUrl === 'function') proxyBase = getProxyUrl();
    } catch (error) {}
    try {
      if (!proxyBase && this && typeof this.getProxyUrl === 'function') proxyBase = this.getProxyUrl();
    } catch (error) {}
    if (!proxyBase) return imageUrl;

    const separator = proxyBase.indexOf('?') >= 0 ? '&' : '?';
    return proxyBase + separator + 'url=' + encodeURIComponent(imageUrl);
  },

  _allowedImageUrl: function (value) {
    const imageUrl = String(value || '').trim();
    if (!/^https?:\/\//i.test(imageUrl)) return false;
    try {
      const parsed = new URL(imageUrl);
      if (parsed.username || parsed.password) return false;
      const host = String(parsed.hostname || '').toLowerCase();
      return host === 'biccam.com' || host.endsWith('.biccam.com');
    } catch (error) {
      return false;
    }
  },

  _imageMediaType: function (buffer) {
    const bytes = Buffer.from(buffer || []);
    if (bytes.length < 12) return '';
    if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'image/jpeg';
    if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return 'image/png';
    if (bytes.slice(0, 4).toString('ascii') === 'RIFF' && bytes.slice(8, 12).toString('ascii') === 'WEBP') return 'image/webp';
    if (bytes.slice(0, 3).toString('ascii') === 'GIF') return 'image/gif';
    if (bytes.slice(4, 8).toString('ascii') === 'ftyp' && ['avif', 'avis'].includes(bytes.slice(8, 12).toString('ascii'))) return 'image/avif';
    if (/^\s*(<\?xml[\s\S]+)?<svg[\s>]/i.test(bytes.toString('utf8').slice(0, 200))) return 'image/svg+xml';
    return '';
  },

  proxy_rule: async function (params) {
    let imageUrl = '';
    try {
      imageUrl = decodeURIComponent(String((params || {}).url || ''));
    } catch (error) {
      imageUrl = String((params || {}).url || '');
    }
    if (!this._allowedImageUrl(imageUrl)) return [400, 'text/plain', 'Invalid MYCOMIC image URL'];

    try {
      const response = await axios({
        method: 'GET',
        url: imageUrl,
        headers: {
          'User-Agent': MC_HEADERS['User-Agent'],
          Referer: MC_HOST + '/',
          Accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8'
        },
        responseType: 'arraybuffer',
        timeout: this.timeout,
        maxRedirects: 3,
        validateStatus: (status) => status >= 200 && status < 300
      });

      const buffer = Buffer.from(response.data || []);
      const mediaType = this._imageMediaType(buffer);
      if (!buffer.length || !mediaType) {
        return [502, 'text/plain', 'MYCOMIC image proxy received a non-image response'];
      }
      return [
        200,
        mediaType,
        buffer.toString('base64'),
        {
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': 'public, max-age=86400'
        },
        1
      ];
    } catch (error) {
      return [502, 'text/plain', 'MYCOMIC image proxy failed: ' + String(error?.message || error)];
    }
  },

  class_parse: async function () {
    const classes = [{ type_id: '', type_name: '所有' }].concat(MC_TAGS.map((item) => ({
      type_id: item.v,
      type_name: item.n
    })));

    const commonFilters = [
      { key: 'sort', name: '排序', value: [
        { n: '最新上架', v: '-id' },
        { n: '最近更新', v: '-update' },
        { n: '最高人气', v: '-views' }
      ] },
      { key: 'country', name: '地区', value: [{ n: '所有', v: '' }].concat(MC_AREAS) },
      { key: 'tag', name: '题材', value: [{ n: '所有', v: '' }].concat(MC_TAGS) },
      { key: 'audience', name: '受众', value: [{ n: '所有', v: '' }].concat(MC_AUDIENCES) },
      { key: 'year', name: '年份', value: [{ n: '所有', v: '' }].concat(mcYears()) },
      { key: 'end', name: '进度', value: [
        { n: '所有', v: '' },
        { n: '连载中', v: '0' },
        { n: '已完结', v: '1' }
      ] }
    ];

    const filters = {};
    const defaults = {};
    classes.forEach((item) => {
      filters[item.type_id] = commonFilters;
      defaults[item.type_id] = {
        sort: '-id',
        country: '',
        tag: '',
        audience: '',
        year: '',
        end: ''
      };
    });

    rule.filter = filters;
    rule.filter_def = defaults;
    return { class: classes, filters: filters };
  },

  推荐: async function () {
    return mcLoadCards(await mcRequest(MC_HOST + mcListUrl(1, {})));
  },

  一级: async function (tid, pg, filter, extend) {
    const page = Number(this.MY_PAGE || pg || 1) || 1;
    const raw = extend || filter || {};
    const options = {
      sort: raw.sort || '-id',
      country: raw.country || '',
      tag: raw.tag !== undefined ? raw.tag : String(tid || this.MY_CATE || ''),
      audience: raw.audience || '',
      year: raw.year || '',
      end: raw.end || ''
    };
    return mcLoadCards(await mcRequest(MC_HOST + mcListUrl(page, options)));
  },

  二级: async function (ids) {
    const inputValue = String((Array.isArray(ids) ? ids[0] : ids) || '').trim();
    if (!inputValue) throw new Error('缺少漫画 ID');
    const detailUrl = /^https?:\/\//i.test(inputValue) ? inputValue : mcAbs('/cn/comics/' + inputValue);
    const html = await mcRequest(detailUrl);

    let title = mcMeta(html, 'og:title').replace(/\s*-\s*MYCOMIC.*$/, '');
    const cover = mcMeta(html, 'og:image');
    const desc = mcMeta(html, 'og:description');
    const author = mcMeta(html, 'author');
    const typeName = mcMeta(html, 'keywords');
    const status = (html.match(/连载中|已完结/) || [''])[0];
    const count = (html.match(/共\s*(\d+)\s*(?:话|卷)/) || [])[1] || '';
    const groups = mcChapterGroups(html);

    if (!title) title = mcText(pdfh(html, '.mt-2&&Text'));
    if (!title || !groups.length) throw new Error('漫画详情或章节目录为空');

    return {
      vod_id: inputValue,
      vod_name: title,
      vod_pic: this._proxyImage(cover),
      type_name: typeName,
      vod_remarks: [status, count ? '共' + count + '话' : ''].filter(Boolean).join(' / '),
      vod_author: author,
      vod_content: desc,
      vod_play_from: groups.map((group) => group.title).join('$$$'),
      vod_play_url: groups.map((group) => group.chapters.join('#')).join('$$$')
    };
  },

  搜索: async function (wd, quick, pg) {
    const keyword = String(wd || this.KEY || '').trim();
    if (!keyword) return [];
    const page = Number(this.MY_PAGE || pg || 1) || 1;
    const html = await mcRequest(MC_HOST + '/cn/comics?q=' + mcQueryValue(keyword) + '&page=' + page);
    return mcLoadCards(html);
  },

  lazy: async function (flag, id) {
    const chapterUrl = /^https?:\/\//i.test(String(id)) ? String(id) : mcAbs('/cn/chapters/' + id);
    const html = await mcRequest(chapterUrl);
    const tags = String(html).match(/<img\b[^>]*\bclass="[^"]*\bpage\b[^"]*"[^>]*>/g) || [];
    const images = tags.map((tag) => (tag.match(/\s(?:data-src|src)="([^"]+)"/) || [])[1])
      .filter((url) => url && /biccam\.com\/chapters\//.test(url))
      .map((url) => this._proxyImage(mcAbs(url)));

    if (!images.length) throw new Error('章节图片为空');
    return {
      parse: 0,
      url: 'pics://' + images.join('&&'),
      header: MC_HEADERS
    };
  }
};
