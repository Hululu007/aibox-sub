/*
@header({
  searchable: 2,
  filterable: 1,
  quickSearch: 1,
  lang: 'ds',
  '类型': '影视',
  title: 'Hanime1',
  logo: 'https://hanimeone.me/favicon.ico',
  more: {
    aibox: {
      setup: {
        version: 1,
        title: 'Hanime1 访问线路',
        description: '主站遇到 Cloudflare 时，默认使用可访问的 HanimeOne 镜像；也可以手动切换回 Hanime1 主站。',
        required: false,
        trigger: 'manual',
        sections: [
          {
            key: 'network',
            title: '访问线路',
            icon: 'network'
          }
        ],
        fields: [
          {
            key: 'origin',
            type: 'radio',
            label: '站点线路',
            section: 'network',
            default: 'mirror',
            options: [
              {
                label: 'HanimeOne 镜像（推荐）',
                value: 'mirror'
              },
              {
                label: 'Hanime1 主站',
                value: 'primary'
              }
            ]
          },
          {
            key: 'cookie',
            type: 'cookie',
            label: 'Cloudflare Cookie（可选）',
            section: 'network',
            description: '主站或镜像出现验证页时，在内置网页中完成验证后自动回填。'
          }
        ],
        webLogin: {
          label: '打开网页验证',
          url: 'https://hanime1.me/',
          allowedHosts: [
            'hanime1.me',
            'hanimeone.me',
            'challenges.cloudflare.com'
          ],
          cookieDomains: [
            'hanime1.me',
            'hanimeone.me'
          ],
          cookieNames: [
            'cf_clearance',
            '__cf_bm'
          ],
          requiredCookies: [
            'cf_clearance'
          ],
          resultKey: 'cookie'
        }
      }
    }
  }
})
*/

/**
 * Hanime1 / HanimeOne H 动漫源。
 *
 * 站点使用静态 HTML：
 *   /search -> 分类、搜索、筛选
 *   /watch?v=... -> 详情与多清晰度 MP4
 *
 * hanime1.me 当前可能出现 Cloudflare 挑战，默认使用同站镜像
 * hanimeone.me；用户可在源配置中切回主站。
 */

const HN_PRIMARY = 'https://hanimeone.me';
const HN_MIRROR = 'https://hanimeone.me';
const HN_UA = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Mobile Safari/537.36';

const HN_GENRES = [
  { id: 'all', name: '全部', value: '' },
  { id: 'urifan', name: '裏番', value: '裏番' },
  { id: 'ramen', name: '泡麵番', value: '泡麵番' },
  { id: 'motion', name: 'Motion Anime', value: 'Motion Anime' },
  { id: 'cg3d', name: '3DCG', value: '3DCG' },
  { id: 'd25', name: '2.5D', value: '2.5D' },
  { id: 'anime2d', name: '2D動畫', value: '2D動畫' },
  { id: 'ai', name: 'AI生成', value: 'AI生成' },
  { id: 'mmd', name: 'MMD', value: 'MMD' },
  { id: 'cosplay', name: 'Cosplay', value: 'Cosplay' },
  { id: 'new', name: '新番預告', value: '新番預告' },
];

const HN_TAG_GROUPS = {
  '影片屬性': ['無碼', 'AI解碼', '中文字幕', '中文配音', '同人作品', '斷面圖', 'ASMR', '1080p', '60FPS'],
  '人物關係': ['近親', '姐', '妹', '母', '女兒', '師生', '情侶', '青梅竹馬', '同事'],
  '角色設定': ['JK', '處女', '御姐', '熟女', '人妻', '女教師', '男教師', '女醫生', '女病人', '護士', 'OL', '女警', '大小姐', '偶像', '女僕', '巫女', '魔女', '修女', '風俗娘', '公主', '女忍者', '女戰士', '女騎士', '魔法少女', '異種族', '天使', '妖精', '魔物娘', '魅魔', '吸血鬼', '女鬼', '獸娘', '福瑞', '乳牛', '機械娘', '碧池', '痴女', '雌小鬼', '不良少女', '傲嬌', '病嬌', '無口', '無表情', '眼神死', '正太', '偽娘', '扶他'],
  '外貌身材': ['短髮', '馬尾', '雙馬尾', '丸子頭', '巨乳', '乳環', '舌環', '貧乳', '黑皮膚', '曬痕', '眼鏡娘', '獸耳', '尖耳朵', '異色瞳', '美人痣', '肌肉女', '白虎', '陰毛', '腋毛', '大屌', '黑屌', '著衣', '水手服', '體操服', '泳裝', '比基尼', '死庫水', '和服', '兔女郎', '圍裙', '啦啦隊', '絲襪', '吊襪帶', '熱褲', '迷你裙', '性感內衣', '緊身衣', '丁字褲', '高跟鞋', '睡衣', '婚紗', '旗袍', '古裝', '哥德', '口罩', '刺青', '淫紋', '身體寫字'],
  '情境場所': ['校園', '教室', '圖書館', '保健室', '體育倉庫', '游泳池', '愛情賓館', '醫院', '辦公室', '浴室', '窗邊', '公共廁所', '公眾場合', '戶外野戰', '電車', '車震', '遊艇', '露營帳篷', '電影院', '健身房', '沙灘', '溫泉', '夜店', '監獄', '教堂'],
  '故事劇情': ['純愛', '戀愛喜劇', '後宮', '十指緊扣', '開大車', 'NTR', '精神控制', '藥物', '痴漢', '阿嘿顏', '哭泣', '精神崩潰', '獵奇', 'BDSM', '綑綁', '眼罩', '項圈', '調教', '異物插入', '尋歡洞', '肉便器', '性奴隸', '胃凸', '強制', '輪姦', '凌辱', '性暴力', '逆強制', '女王樣', '榨精', '母女丼', '姐妹丼', '出軌', '醉酒', '攝影', '睡眠姦', '機械姦', '蟲姦', '性轉換', '百合', '耽美', '時間停止', '異世界', '怪獸', '哥布林', '世界末日'],
  '性交體位': ['手交', '指交', '玩乳頭', '乳交', '乳頭交', '肛交', '雙洞齊下', '腳交', '素股', '拳交', '3P', '群交', '口交', '跪舔', '深喉嚨', '口爆', '吞精', '舔蛋蛋', '舔穴', '69', '自慰', '腋交', '舔腋下', '髮交', '舔耳朵', '舔腳', '內射', '外射', '顏射', '潮吹', '懷孕', '噴奶', '放尿', '排便', '騎乘位', '背後位', '側面位', '顏面騎乘', '火車便當', '一字馬', '性玩具', '飛機杯', '跳蛋', '毒龍鑽', '觸手', '獸交', '頸手枷', '扯頭髮', '掐脖子', '打屁股', '肉棒打臉', '陰道外翻', '男乳首責', '接吻', '舌吻', 'POV'],
};

const HN_SORTS = [
  { n: '最新上市', v: '最新上市' },
  { n: '最新上傳', v: '最新上傳' },
  { n: '本日排行', v: '本日排行' },
  { n: '本週排行', v: '本週排行' },
  { n: '本月排行', v: '本月排行' },
  { n: '觀看次數', v: '觀看次數' },
  { n: '讚好比例', v: '讚好比例' },
  { n: '時長最長', v: '時長最長' },
  { n: '他們在看', v: '他們在看' },
];

const HN_DATES = ['過去 24 小時', '過去 2 天', '過去 1 週', '過去 1 個月', '過去 3 個月', '過去 1 年'];
const HN_DURATIONS = ['1 分鐘 +', '5 分鐘 +', '10 分鐘 +', '20 分鐘 +', '30 分鐘 +', '60 分鐘 +', '0 - 10 分鐘', '0 - 20 分鐘'];

function hnOptions(values) {
  return [{ n: '全部', v: '' }].concat(values.map((value) => ({ n: value, v: value })));
}

function hnFilter() {
  const result = [
    { key: 'sort', name: '排序方式', value: hnOptions(HN_SORTS.map((x) => x.v)) },
    { key: 'date', name: '發布日期', value: hnOptions(HN_DATES) },
    { key: 'duration', name: '時長', value: hnOptions(HN_DURATIONS) },
    { key: 'broad', name: '標籤匹配', value: [{ n: '精確匹配', v: '' }, { n: '廣泛匹配', v: 'on' }] },
  ];
  Object.keys(HN_TAG_GROUPS).forEach((group, index) => {
    result.push({
      key: 'tag_' + index,
      name: group,
      value: hnOptions(HN_TAG_GROUPS[group]),
    });
  });
  return result;
}

var rule = {
  类型: '影视',
  title: 'Hanime1',
  version: '1.0.0',
  host: 'https://hanimeone.me',
  homeUrl: '/search',
  url: '/search?genre=fyclass&page=fypage',
  searchUrl: '/search?query=**&page=fypage',
  searchable: 2,
  quickSearch: 1,
  filterable: 1,
  play_parse: true,
  play_json: [],
  timeout: 25000,
  headers: {
    'User-Agent': HN_UA,
    Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Accept-Language': 'zh-TW,zh;q=0.9,en;q=0.8',
  },
  class_name: '全部&裏番&泡麵番&Motion Anime&3DCG&2.5D&2D動畫&AI生成&MMD&Cosplay&新番預告',
  class_url: 'all&urifan&ramen&motion&cg3d&d25&anime2d&ai&mmd&cosplay&new',
  filter: {
    all: [
      { key: 'sort', name: '排序方式', value: [{ n: '全部', v: '' }] },
    ],
  },

  more: {
    aibox: {
      setup: {
        version: 1,
        title: 'Hanime1 访问线路',
        description: '主站遇到 Cloudflare 时，默认使用可访问的 HanimeOne 镜像；也可以手动切换回 Hanime1 主站。',
        required: false,
        trigger: 'manual',
        sections: [
          { key: 'network', title: '访问线路', icon: 'network' },
        ],
        fields: [
          {
            key: 'origin',
            type: 'radio',
            label: '站点线路',
            section: 'network',
            default: 'mirror',
            options: [
              { label: 'HanimeOne 镜像（推荐）', value: 'mirror' },
              { label: 'Hanime1 主站', value: 'primary' },
            ],
          },
          {
            key: 'cookie',
            type: 'cookie',
            label: 'Cloudflare Cookie（可选）',
            section: 'network',
            description: '主站或镜像出现验证页时，在内置网页中完成验证后自动回填。',
          },
        ],
        webLogin: {
          label: '打开网页验证',
          url: 'https://hanime1.me/',
          allowedHosts: ['hanime1.me', 'hanimeone.me', 'challenges.cloudflare.com'],
          cookieDomains: ['hanime1.me', 'hanimeone.me'],
          cookieNames: ['cf_clearance', '__cf_bm'],
          requiredCookies: ['cf_clearance'],
          resultKey: 'cookie',
        },
      },
    },
  },

  预处理: async function (env) {
    const setup = env && env.aibox && env.aibox.setup ? env.aibox.setup : {};
    rule._hnOrigin = setup.origin === 'primary' ? HN_PRIMARY : HN_MIRROR;
    rule.host = rule._hnOrigin;
    rule.headers = {
      'User-Agent': HN_UA,
      Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'Accept-Language': 'zh-TW,zh;q=0.9,en;q=0.8',
    };
    if (setup.cookie) rule.headers.Cookie = String(setup.cookie);
  },

  _hnDecode: function (value) {
    return String(value || '')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'")
      .replace(/&#(\d+);/g, function (_, code) {
        return String.fromCharCode(parseInt(code, 10));
      });
  },

  _hnText: function (value) {
    return rule._hnDecode(String(value || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
  },

  _hnAttr: function (block, attr) {
    const doubleQuoted = String(block || '').match(new RegExp(attr + '=\\s*"([^"]*)"', 'i'));
    if (doubleQuoted) return rule._hnDecode(doubleQuoted[1]);
    const singleQuoted = String(block || '').match(new RegExp(attr + "=\\s*'([^']*)'", 'i'));
    return singleQuoted ? rule._hnDecode(singleQuoted[1]) : '';
  },

  _hnInner: function (block, className) {
    const pattern = '<[^>]+class=["\\x27][^"\\x27]*\\b' + className + '\\b[^"\\x27]*["\\x27][^>]*>([\\s\\S]*?)</[^>]+>';
    const m = String(block || '').match(new RegExp(pattern, 'i'));
    return m ? rule._hnText(m[1]) : '';
  },

  _hnAbsolute: function (url, origin) {
    const value = String(url || '').trim();
    if (!value) return '';
    if (/^https?:\/\//i.test(value)) return value;
    return String(origin || rule._hnOrigin || HN_MIRROR).replace(/\/+$/, '') + '/' + value.replace(/^\/+/, '');
  },

  _hnVideoId: function (url) {
    const m = String(url || '').match(/[?&]v=([^&#]+)/i);
    return m ? decodeURIComponent(m[1]) : '';
  },

  _hnIsChallenge: function (html) {
    return /Just a moment|cf-chl-|challenge-platform|Attention Required|Enable JavaScript and cookies/i.test(String(html || ''));
  },

  _hnGet: async function (path) {
    const preferred = rule._hnOrigin || HN_MIRROR;
    const origins = preferred === HN_PRIMARY ? [HN_PRIMARY, HN_MIRROR] : [HN_MIRROR, HN_PRIMARY];
    let lastError = null;
    for (const origin of origins) {
      try {
        const html = await request(origin + path, {
          headers: Object.assign({}, rule.headers, { Referer: origin + '/' }),
          timeout: rule.timeout,
        });
        const text = String(html || '');
        if (text.length > 500 && !rule._hnIsChallenge(text)) {
          rule._hnOrigin = origin;
          rule.host = origin;
          return text;
        }
        lastError = new Error('站点返回了 Cloudflare 验证页');
      } catch (e) {
        lastError = e;
      }
    }
    throw new Error('Hanime1 页面暂时无法访问：' + (lastError ? lastError.message : '无响应'));
  },

  _hnQuery: function (tid, page, query, filter, extend) {
    const selected = {};
    const add = function (key, value) {
      if (value !== undefined && value !== null && String(value) !== '') {
        selected[key] = String(value);
      }
    };
    const raw = extend && typeof extend === 'object'
      ? extend
      : filter && typeof filter === 'object'
        ? filter
        : {};
    let genre = '';
    const genreItem = HN_GENRES.find((item) => item.id === String(tid || 'all'));
    if (genreItem) genre = genreItem.value;
    if (genre) add('genre', genre);
    if (query) add('query', query);
    add('page', Math.max(1, parseInt(page || 1, 10) || 1));
    add('sort', raw.sort || '');
    add('date', raw.date || '');
    add('duration', raw.duration || '');
    if (raw.broad === 'on' || raw.broad === true || raw.broad === '1') add('broad', 'on');
    const tags = [];
    Object.keys(HN_TAG_GROUPS).forEach((group, index) => {
      const value = raw['tag_' + index];
      if (value) tags.push(value);
    });
    const directTags = raw.tags || raw.tag;
    if (Array.isArray(directTags)) tags.push.apply(tags, directTags);
    else if (directTags) tags.push.apply(tags, String(directTags).split(/[|,，、]/g));
    const parts = Object.keys(selected).map((key) => encodeURIComponent(key) + '=' + encodeURIComponent(selected[key]));
    tags.filter(Boolean).forEach((tag) => parts.push('tags%5B%5D=' + encodeURIComponent(tag)));
    return '/search?' + parts.join('&');
  },

  _hnCards: function (html) {
    const cards = [];
    const re = /<div\b[^>]*class=["']video-item-container["'][^>]*>([\s\S]*?)(?=<div\b[^>]*class=["']video-item-container["']|<\/body>|$)/gi;
    let match;
    while ((match = re.exec(String(html || '')))) {
      const block = match[0];
      const hrefMatch = block.match(/href=["']([^"']*\/watch\?v=[^"']+)["']/i);
      if (!hrefMatch) continue;
      const href = rule._hnDecode(hrefMatch[1]);
      const id = rule._hnVideoId(href);
      if (!id) continue;
      const imageMatch = block.match(/<img\b[^>]*class=["'][^"']*main-thumb[^"']*["'][^>]*(?:src|data-src)=["']([^"']+)["']/i)
        || block.match(/<img\b[^>]*(?:src|data-src)=["']([^"']+)["']/i);
      const title = rule._hnInner(block, 'title') || rule._hnAttr(block, 'title') || ('Hanime1 ' + id);
      const author = rule._hnInner(block, 'subtitle');
      const duration = rule._hnInner(block, 'duration');
      const stats = rule._hnInner(block, 'stats-container');
      cards.push({
        vod_id: 'hn:' + id,
        vod_name: title.replace(/\s+/g, ' ').trim(),
        vod_pic: imageMatch ? rule._hnDecode(imageMatch[1]) : '',
        vod_remarks: [duration, author, stats].filter(Boolean).join(' · '),
        vod_content: [author, stats].filter(Boolean).join(' · '),
      });
    }
    return cards;
  },

  _hnMeta: function (html, name) {
    const re = new RegExp('<meta[^>]+name=["\\x27]' + name + '["\\x27][^>]+content=["\\x27]([^"\\x27]*)["\\x27]', 'i');
    const hit = String(html || '').match(re);
    return hit ? rule._hnDecode(hit[1]) : '';
  },

  _hnSources: function (html) {
    const list = [];
    const re = /<source\b[^>]*>/gi;
    let match;
    while ((match = re.exec(String(html || '')))) {
      const tag = match[0];
      const src = rule._hnAttr(tag, 'src');
      if (!src || !/^https?:\/\//i.test(src)) continue;
      list.push({ size: parseInt(rule._hnAttr(tag, 'size'), 10) || 0, url: src });
    }
    return list.sort((a, b) => b.size - a.size);
  },

  _hnList: async function (tid, page, query, filter, extend) {
    const html = await rule._hnGet(rule._hnQuery(tid, page, query, filter, extend));
    return rule._hnCards(html);
  },

  推荐: async function () {
    return setResult(await rule._hnList('all', 1, '', {}, { sort: '最新上傳' }));
  },

  一级: async function (tid, pg, filter, extend) {
    const page = Math.max(1, parseInt(pg || this.MY_PAGE || 1, 10) || 1);
    return setResult(await rule._hnList(tid || 'all', page, '', filter, extend));
  },

  搜索: async function (wd, quick, pg) {
    const keyword = String(this.KEY || wd || '').trim();
    if (!keyword) return setResult([]);
    const page = Math.max(1, parseInt(pg || this.MY_PAGE || 1, 10) || 1);
    return setResult(await rule._hnList('all', page, keyword, {}, {}));
  },

  二级: async function (ids) {
    const raw = Array.isArray(ids) ? ids[0] : ids || this.input;
    const id = String(raw || '').replace(/^hn:/i, '').trim();
    if (!/^\d+$/.test(id)) throw new Error('无效的 Hanime1 视频 ID');
    const html = await rule._hnGet('/watch?v=' + encodeURIComponent(id));
    const sources = rule._hnSources(html);
    const title = rule._hnMeta(html, 'title')
      .replace(/\s*-\s*H動漫\/裏番\/線上看.*$/i, '')
      .trim() || ('Hanime1 ' + id);
    const poster = rule._hnAttr((String(html).match(/<video\b[^>]*>/i) || [''])[0], 'poster');
    const description = rule._hnMeta(html, 'description');
    const keywords = rule._hnMeta(html, 'keywords');
    if (!sources.length) throw new Error('播放页没有找到 MP4 清晰度');
    const playUrl = sources.map((item) => {
      const label = item.size ? item.size + 'P' : '播放';
      return label.replace(/[#$]/g, '') + '$' + item.url.replace(/#/g, '%23');
    }).join('#');
    return {
      vod_id: 'hn:' + id,
      vod_name: title,
      vod_pic: poster,
      vod_remarks: keywords,
      vod_content: [description, keywords].filter(Boolean).join(' · '),
      vod_play_from: 'Hanime1',
      vod_play_url: playUrl,
    };
  },

  lazy: async function (flag, id) {
    const raw = String(id || '').replace(/^hn:/i, '').trim();
    const html = await rule._hnGet('/watch?v=' + encodeURIComponent(raw));
    const sources = rule._hnSources(html);
    if (!sources.length) throw new Error('播放页没有找到可用视频地址');
    return {
      parse: 0,
      url: sources[0].url,
      header: Object.assign({}, rule.headers, { Referer: (rule._hnOrigin || HN_MIRROR) + '/watch?v=' + encodeURIComponent(raw) }),
    };
  },
};

HN_GENRES.forEach((item) => {
  rule.filter[item.id] = hnFilter();
});
