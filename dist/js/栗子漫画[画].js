/*
@header({
  类型: '漫画',
  title: '栗子漫画',
  lang: 'ds',
  searchable: 1,
  filterable: 1,
  quickSearch: 1
})
*/

const LZ_SALT = '6yOB7NONSOyeU7XAZkHdcJKpWdYmeBNW';
const LZ_DNS_KEY = 'f8d992c74b29491d8a3e3fd5f07389d8';
const LZ_DNS_NAMES = ['adnet.lizimh.com', 'adnet.lizi.lat'];
const LZ_FALLBACK_HOSTS = ['http://ai.xajtl.com/', 'http://crm.weichu.asia/'];
const LZ_CDN = 'https://cf-1.imgio.club';
const LZ_UA = 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36';

const LZ_TAGS = [
  '热血', '格斗', '武侠', '魔幻', '魔法', '冒险', '爱情', '搞笑', '校园',
  '科幻', '后宫', '励志', '职场', '美食', '社会', '黑道', '战争', '历史',
  '悬疑', '竞技', '体育', '恐怖', '推理', '生活', '伪娘', '治愈', '神鬼',
  '四格', '百合', '耽美', '舞蹈', '侦探', '宅男', '音乐', '萌系', '古风',
  '恋爱', '都市', '穿越', '游戏', '其他', '日常', '腹黑', '仙侠', '修仙',
  '纯爱', '唯美', '青春', '彩虹', '权谋', '宅斗', '装逼', '浪漫', '偶像',
  '大女主', '复仇', '虐心', '灵异', '逆袭', '妖怪', '架空', '动作', '宫斗',
  '脑洞', '战斗', '怪物', '系统', '智斗', '机甲', '高甜', '异能', '末日',
  '奇幻', '正能量', '宫廷', '亲情', '剧情', '轻小说', '暗黑', '长条', '玄幻',
  '霸总', '其它', '节操', '欧风', '女神', '转生', '异形', '反套路', '重生',
  '性转'
];

function lzCrypto() {
  const crypto = typeof CryptoJS !== 'undefined' ? CryptoJS : getCryptoJS();
  if (!crypto) throw new Error('CryptoJS 不可用');
  return crypto;
}

function lzMd5(text) {
  return lzCrypto().MD5(String(text)).toString();
}

function lzToday() {
  return new Date().toISOString().slice(0, 10);
}

function lzNormalizeHost(host) {
  const value = String(host || '').trim();
  if (!/^https?:\/\//i.test(value)) return '';
  return value.replace(/\/+$/, '') + '/';
}

function lzDecryptDns(text) {
  const crypto = lzCrypto();
  const key = crypto.enc.Utf8.parse(LZ_DNS_KEY);
  const decrypted = crypto.AES.decrypt(String(text), key, {
    mode: crypto.mode.ECB,
    padding: crypto.pad.Pkcs7
  });
  return decrypted.toString(crypto.enc.Utf8);
}

async function lzDiscoverHost(force) {
  const savedHost = lzNormalizeHost(getItem('lizi_host', ''));
  const savedDay = getItem('lizi_host_day', '');
  if (!force && savedHost && savedDay === lzToday()) {
    rule._host = savedHost;
    return savedHost;
  }

  const candidates = [];
  const seen = {};
  for (const name of LZ_DNS_NAMES) {
    try {
      const dnsUrl = 'https://doh.pub/dns-query?name=' + encodeURIComponent(name) + '&type=TXT';
      const text = await request(dnsUrl, {
        headers: {
          Accept: 'application/dns-json',
          'User-Agent': LZ_UA
        }
      });
      const payload = typeof text === 'string' ? JSON.parse(text) : text;
      const answers = payload && Array.isArray(payload.Answer) ? payload.Answer : [];
      answers.forEach((answer) => {
        let value = String(answer && answer.data || '').trim();
        if (value.length > 1 && value.startsWith('"') && value.endsWith('"')) {
          value = value.slice(1, -1).trim();
        }
        try {
          const host = lzNormalizeHost(lzDecryptDns(value));
          if (host && !seen[host]) {
            seen[host] = true;
            candidates.push(host);
          }
        } catch (e) {
          log('[栗子漫画] TXT 解密失败：' + e.message);
        }
      });
    } catch (e) {
      log('[栗子漫画] DoH 解析失败：' + name + ' => ' + e.message);
    }
  }

  LZ_FALLBACK_HOSTS.forEach((host) => {
    const normalized = lzNormalizeHost(host);
    if (normalized && !seen[normalized]) {
      seen[normalized] = true;
      candidates.push(normalized);
    }
  });

  for (const host of candidates) {
    try {
      const path = '/app/api/health';
      const t = Math.floor(Date.now() / 1000).toString();
      const url = host + path.slice(1) + '?lzsign=' + lzMd5(LZ_SALT + path + t) + '&t=' + t;
      const text = await request(url, {
        headers: {
          'User-Agent': LZ_UA,
          Referer: host
        },
        timeout: 8000
      });
      const payload = typeof text === 'string' ? JSON.parse(text) : text;
      if (payload && payload.status === true) {
        setItem('lizi_host', host);
        setItem('lizi_host_day', lzToday());
        rule._host = host;
        log('[栗子漫画] 业务域更新：' + host);
        return host;
      }
    } catch (e) {
      log('[栗子漫画] 业务域失败：' + host + ' => ' + e.message);
    }
  }

  throw new Error('栗子漫画动态业务域不可用');
}

async function lzApi(path, params, retry) {
  const host = await lzDiscoverHost(false);
  const t = Math.floor(Date.now() / 1000).toString();
  const query = Object.keys(params || {}).map((key) => {
    const value = params[key];
    return encodeURIComponent(key) + '=' + encodeURIComponent(String(value));
  }).join('&');
  const url = host + path.slice(1) +
    (query ? '?' + query + '&' : '?') +
    'lzsign=' + lzMd5(LZ_SALT + path + t) + '&t=' + t;

  let text;
  try {
    text = await request(url, {
      headers: {
        'User-Agent': LZ_UA,
        Referer: host,
        Accept: 'application/json,text/plain,*/*'
      }
    });
  } catch (e) {
    if (retry === false) throw e;
    await lzDiscoverHost(true);
    return lzApi(path, params, false);
  }

  let payload;
  try {
    payload = typeof text === 'string' ? JSON.parse(text) : text;
  } catch (e) {
    throw new Error('栗子漫画接口返回非 JSON：' + path);
  }
  if (!payload || Number(payload.code) !== 201) {
    throw new Error('栗子漫画接口失败：' + path + ' => ' + ((payload && payload.msg) || '未知错误'));
  }
  return payload.data || {};
}

function lzCover(path) {
  const value = String(path || '').trim();
  return /^https?:\/\//i.test(value) ? value : LZ_CDN + value;
}

function lzList(data) {
  const rows = data && Array.isArray(data.category_list) ? data.category_list : [];
  const statusNames = { 1: '连载', 2: '完结' };
  return rows.map((item) => {
    const id = String(item && item.id || '').trim();
    const title = String(item && item.name || '').trim();
    if (!id || !title) return null;
    const parts = [statusNames[item.isend] || '', String(item.author || '').trim()]
      .map((value) => value.trim())
      .filter(Boolean);
    return {
      title: title,
      pic_url: lzCover(item.picY),
      desc: parts.join(' / ') || (item.nums ? item.nums + '话' : ''),
      content: String(item.content || '').trim(),
      url: id
    };
  }).filter(Boolean);
}

var rule = {
  类型: '漫画',
  title: '栗子漫画',
  logo: 'https://yinghezhinan.com/wp-content/uploads/2026/02/lizi.webp',
  version: '1.0.0',
  host: 'http://ai.xajtl.com',
  homeUrl: '/app/api/category/list?page=1',
  url: '/app/api/category/list?page=fypage',
  searchUrl: '/app/api/search/full?q=**',
  detailUrl: '/app/api/detail/fyid',
  searchable: 1,
  quickSearch: 1,
  filterable: 1,
  timeout: 15000,
  headers: {
    'User-Agent': LZ_UA
  },
  class_name: '全部漫画',
  class_url: 'all',
  filter: {
    all: [
      {
        key: 'tag',
        name: '题材',
        value: [{n:'全部',v:''},{n:'热血',v:'热血'},{n:'格斗',v:'格斗'},{n:'武侠',v:'武侠'},{n:'魔幻',v:'魔幻'},{n:'魔法',v:'魔法'},{n:'冒险',v:'冒险'},{n:'爱情',v:'爱情'},{n:'搞笑',v:'搞笑'},{n:'校园',v:'校园'},{n:'科幻',v:'科幻'},{n:'后宫',v:'后宫'},{n:'励志',v:'励志'},{n:'职场',v:'职场'},{n:'美食',v:'美食'},{n:'社会',v:'社会'},{n:'黑道',v:'黑道'},{n:'战争',v:'战争'},{n:'历史',v:'历史'},{n:'悬疑',v:'悬疑'},{n:'竞技',v:'竞技'},{n:'体育',v:'体育'},{n:'恐怖',v:'恐怖'},{n:'推理',v:'推理'},{n:'生活',v:'生活'},{n:'伪娘',v:'伪娘'},{n:'治愈',v:'治愈'},{n:'神鬼',v:'神鬼'},{n:'四格',v:'四格'},{n:'百合',v:'百合'},{n:'耽美',v:'耽美'},{n:'舞蹈',v:'舞蹈'},{n:'侦探',v:'侦探'},{n:'宅男',v:'宅男'},{n:'音乐',v:'音乐'},{n:'萌系',v:'萌系'},{n:'古风',v:'古风'},{n:'恋爱',v:'恋爱'},{n:'都市',v:'都市'},{n:'穿越',v:'穿越'},{n:'游戏',v:'游戏'},{n:'其他',v:'其他'},{n:'日常',v:'日常'},{n:'腹黑',v:'腹黑'},{n:'仙侠',v:'仙侠'},{n:'修仙',v:'修仙'},{n:'纯爱',v:'纯爱'},{n:'唯美',v:'唯美'},{n:'青春',v:'青春'},{n:'彩虹',v:'彩虹'},{n:'权谋',v:'权谋'},{n:'宅斗',v:'宅斗'},{n:'装逼',v:'装逼'},{n:'浪漫',v:'浪漫'},{n:'偶像',v:'偶像'},{n:'大女主',v:'大女主'},{n:'复仇',v:'复仇'},{n:'虐心',v:'虐心'},{n:'灵异',v:'灵异'},{n:'逆袭',v:'逆袭'},{n:'妖怪',v:'妖怪'},{n:'架空',v:'架空'},{n:'动作',v:'动作'},{n:'宫斗',v:'宫斗'},{n:'脑洞',v:'脑洞'},{n:'战斗',v:'战斗'},{n:'怪物',v:'怪物'},{n:'系统',v:'系统'},{n:'智斗',v:'智斗'},{n:'机甲',v:'机甲'},{n:'高甜',v:'高甜'},{n:'异能',v:'异能'},{n:'末日',v:'末日'},{n:'奇幻',v:'奇幻'},{n:'正能量',v:'正能量'},{n:'宫廷',v:'宫廷'},{n:'亲情',v:'亲情'},{n:'剧情',v:'剧情'},{n:'轻小说',v:'轻小说'},{n:'暗黑',v:'暗黑'},{n:'长条',v:'长条'},{n:'玄幻',v:'玄幻'},{n:'霸总',v:'霸总'},{n:'其它',v:'其它'},{n:'节操',v:'节操'},{n:'欧风',v:'欧风'},{n:'女神',v:'女神'},{n:'转生',v:'转生'},{n:'异形',v:'异形'},{n:'反套路',v:'反套路'},{n:'重生',v:'重生'},{n:'性转',v:'性转'}]
      },
      {
        key: 'class',
        name: '地区',
        value: [
          { n: '全部', v: '' },
          { n: '国漫', v: '1' },
          { n: '日漫', v: '2' },
          { n: '韩漫', v: '3' },
          { n: '美漫', v: '4' }
        ]
      },
      {
        key: 'isend',
        name: '状态',
        value: [
          { n: '全部', v: '' },
          { n: '连载', v: '1' },
          { n: '完结', v: '2' }
        ]
      }
    ]
  },
  filter_def: {
    all: {
      tag: '',
      class: '',
      isend: ''
    }
  },
  _host: '',
  play_parse: true,
  play_json: [],

  推荐: async function () {
    const data = await lzApi('/app/api/category/list', { page: 1 });
    return lzList(data);
  },

  一级: async function (tid, pg, filter, extend) {
    const ext = extend || filter || {};
    const page = Math.max(Number(this.MY_PAGE || pg || 1), 1);
    const data = await lzApi('/app/api/category/list', {
      page: page,
      tag: ext.tag || '',
      class: ext.class || '',
      isend: ext.isend || ''
    });
    return lzList(data);
  },

  二级: async function (ids) {
    const comicId = String(Array.isArray(ids) ? ids[0] : ids || '').trim();
    if (!comicId) throw new Error('缺少漫画 ID');
    const data = await lzApi('/app/api/detail/' + encodeURIComponent(comicId));
    const chapters = Array.isArray(data.chapters) ? data.chapters : [];
    const episodes = chapters.map((chapter) => {
      const cid = String(chapter && chapter.id || '').trim();
      const name = String(chapter && chapter.name || '').trim().replace(/[#$]/g, ' ');
      return cid && name ? name + '$' + cid : '';
    }).filter(Boolean);
    if (!episodes.length) throw new Error('栗子漫画详情没有章节');

    const statusNames = { 1: '连载', 2: '完结' };
    return {
      vod_id: comicId,
      vod_name: String(data.name || ''),
      vod_pic: lzCover(data.picY),
      type_name: String(data.tags || ''),
      vod_remarks: episodes.length + '话',
      vod_year: statusNames[data.isend] || '',
      vod_area: '',
      vod_actor: String(data.author || ''),
      vod_director: '',
      vod_content: String(data.content || ''),
      vod_play_from: '漫画图片',
      vod_play_url: episodes.join('#')
    };
  },

  搜索: async function (wd, quick, pg) {
    const keyword = String(wd || this.KEY || '').trim();
    if (!keyword) return [];
    const data = await lzApi('/app/api/search/full', { q: keyword });
    const rows = data && Array.isArray(data.search_full) ? data.search_full : [];
    return rows.map((item) => {
      const id = String(item && item.id || '').trim();
      const title = String(item && item.name || '').trim();
      if (!id || !title) return null;
      return {
        title: title,
        pic_url: lzCover(item.picY),
        desc: item.nums ? item.nums + '话' : '',
        content: String(item.content || ''),
        url: id
      };
    }).filter(Boolean);
  },

  lazy: async function (flag, id) {
    const chapterId = String(id || '').trim();
    if (!chapterId) throw new Error('缺少章节 ID');
    const data = await lzApi('/app/api/chapter/' + encodeURIComponent(chapterId));
    const paths = Array.isArray(data.pics) ? data.pics : [];
    const images = paths.map((path) => lzCover(path))
      .filter((url) => /^https?:\/\//i.test(url));
    if (!images.length) throw new Error('栗子漫画章节没有图片');
    return {
      parse: 0,
      url: 'pics://' + images.join('&&'),
      header: {
        'User-Agent': LZ_UA,
        Referer: LZ_CDN + '/'
      }
    };
  }
};
