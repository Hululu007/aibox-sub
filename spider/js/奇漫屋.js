/*
@header({
  类型: '漫画',
  title: '奇漫屋',
  logo: 'https://m.qimanwu.app/template/wap/14/picture/title_logo.png',
  lang: 'ds',
  searchable: 1,
  filterable: 0,
  quickSearch: 0
})
*/

const QMW_UA = 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Mobile Safari/537.36';
const QMW_IMAGE_HEADERS = {
  'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
  'Accept-Language': 'zh-CN',
  'Referer': 'https://m.qimanwu.app/',
  'sec-ch-ua': '"Chromium";v="143", "Chromium";v="143", "Not A(Brand";v="24"',
  'sec-ch-ua-mobile': '?1',
  'sec-ch-ua-platform': '"Android"',
  'Sec-Fetch-Dest': 'image',
  'Sec-Fetch-Mode': 'no-cors',
  'Sec-Fetch-Site': 'cross-site',
  'User-Agent': QMW_UA
};
const QMW_IMAGE_HOSTS = [
  's2.325784.xyz',
  'img1.baipiaoguai.org',
  'cover1.baozimh.org',
  'cncover.godamanga.online',
  'g-mh.online',
  'p.qpic.cn',
  'img.dytt-tupian.com',
  'bgmimg.anibt.net',
  'lz.sinaimg.cn'
];

function qmwClean(value) {
  return String(value === undefined || value === null ? '' : value)
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function qmwMatchLabel(html, label) {
  const pattern = new RegExp(label + '：([\\s\\S]*?)</(?:p|span)>', 'i');
  return qmwClean((html.match(pattern) || [])[1]).replace(/^\/+|\/+$/g, '');
}

function qmwAllowedImageUrl(url) {
  try {
    const parsed = new URL(String(url || ''));
    if (!/^https?:$/.test(parsed.protocol) || parsed.username || parsed.password) return false;
    const host = parsed.hostname.toLowerCase();
    return QMW_IMAGE_HOSTS.some((allowed) => host === allowed || host.endsWith('.' + allowed));
  } catch (e) {
    return false;
  }
}

function qmwImageKind(buffer) {
  const data = Buffer.from(buffer || []);
  if (data.length < 12) return '';
  if (data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff) return 'jpeg';
  if (data[0] === 0x89 && data[1] === 0x50 && data[2] === 0x4e && data[3] === 0x47) return 'png';
  if (data.slice(0, 4).toString('ascii') === 'RIFF' && data.slice(8, 12).toString('ascii') === 'WEBP') return 'webp';
  if (data.slice(0, 3).toString('ascii') === 'GIF') return 'gif';
  if (data.slice(4, 8).toString('ascii') === 'ftyp') return 'avif';
  const head = data.slice(0, 100).toString('utf8').replace(/^\uFEFF/, '').trim();
  if (/^<\?xml[\s\S]*<svg[\s>]|^<svg[\s>]/i.test(head)) return 'svg';
  return '';
}

function qmwBufferToWords(buffer) {
  const data = Buffer.from(buffer || []);
  const words = [];
  for (let i = 0; i < data.length; i += 4) {
    words.push((
      ((data[i] || 0) << 24) |
      ((data[i + 1] || 0) << 16) |
      ((data[i + 2] || 0) << 8) |
      (data[i + 3] || 0)
    ) >>> 0);
  }
  return CryptoJS.lib.WordArray.create(words, data.length);
}

function qmwWordsToBase64(words) {
  return CryptoJS.enc.Base64.stringify(words);
}

function qmwImageContentType(kind) {
  return kind === 'svg' ? 'image/svg+xml' : 'image/' + kind;
}

function qmwNormalizeCoverUrl(url) {
  const value = String(url || '').trim();
  try {
    const parsed = new URL(value);
    if (parsed.hostname.toLowerCase() === 's2.325784.xyz') return value;
    if (/^(www\.)?qimanwu\.app$/.test(parsed.hostname)) return value;
    return 'https://s2.325784.xyz/' + Buffer.from(value).toString('base64');
  } catch (e) {
    return value;
  }
}

async function qmwFetchImageData(imageUrl) {
  const targets = [String(imageUrl)];
  try {
    const parsed = new URL(String(imageUrl));
    const alternate = String(imageUrl).replace(parsed.hostname, 'img1.baipiaoguai.org');
    if (alternate !== String(imageUrl)) targets.push(alternate);
  } catch (e) {}

  let lastError = 'empty image response';
  for (const target of targets) {
    try {
      const response = await axios({
        method: 'GET',
        url: target,
        headers: QMW_IMAGE_HEADERS,
        responseType: 'arraybuffer',
        timeout: 20000,
        validateStatus: () => true
      });
      if (Number(response.status) < 200 || Number(response.status) >= 300) {
        lastError = 'HTTP ' + response.status;
        continue;
      }
      let bytes = Buffer.from(response.data || []);
      let kind = qmwImageKind(bytes);
      if (!kind) {
        const Crypto = typeof CryptoJS !== 'undefined' ? CryptoJS : getCryptoJS();
        if (!Crypto) throw new Error('CryptoJS unavailable');
        const key = Crypto.enc.Utf8.parse('my2ecret782ecret');
        const decrypted = Crypto.AES.decrypt({
          ciphertext: qmwBufferToWords(bytes)
        }, key, {
          iv: key,
          mode: Crypto.mode.CBC,
          padding: Crypto.pad.NoPadding
        });
        bytes = Buffer.from(qmwWordsToBase64(decrypted), 'base64');
        kind = qmwImageKind(bytes);
      }
      if (!kind) {
        lastError = 'non-image response';
        continue;
      }
      return { kind: kind, base64: bytes.toString('base64') };
    } catch (e) {
      lastError = e.message || String(e);
    }
  }
  throw new Error('奇漫屋图片获取失败：' + lastError);
}

var rule = {
  类型: '漫画',
  title: '奇漫屋',
  logo: 'https://m.qimanwu.app/template/wap/14/picture/title_logo.png',
  version: '1.0.0',
  host: 'https://m.qimanwu.app',
  homeUrl: '/',
  url: '/custom/search/fypage.html?page=fypage',
  searchUrl: '/search/**/fypage',
  searchable: 1,
  quickSearch: 0,
  filterable: 0,
  timeout: 15000,
  headers: { 'User-Agent': QMW_UA },
  class_name: '精品推荐&最新更新&热门推荐&排行榜&已完结&连载中&国产漫画&日本漫画&韩国漫画&欧美漫画',
  class_url: 'custom/boutique&custom/update&custom/recom&custom/top&custom/end&custom/serialize&category/list/1&category/list/2&category/list/3&category/list/4',
  play_parse: true,
  play_json: [],

  _proxyImage: function (url) {
    const image = qmwNormalizeCoverUrl(url);
    if (!image || !qmwAllowedImageUrl(image)) return image;
    let proxyBase = '';
    try {
      if (typeof getProxyUrl === 'function') proxyBase = getProxyUrl();
    } catch (e) {}
    if (!proxyBase) return image;
    const separator = proxyBase.includes('?') ? '&' : '?';
    return proxyBase + separator + 'url=' + encodeURIComponent(image);
  },

  _mapCard: function (item) {
    const title = qmwClean(pdfh(item, '.title&&Text')) ||
      qmwClean(pdfh(item, '.nameBar&&Text')) ||
      qmwClean(pdfh(item, 'img&&alt')) ||
      qmwClean(pdfh(item, 'p&&Text'));
    const href = pd(item, 'a&&href', rule.host);
    if (!title || !href) return null;
    const paragraphs = pdfa(item, 'p');
    const author = paragraphs.length > 1 ? qmwClean(pdfh(paragraphs[1], 'Text')) : '';
    const latest = paragraphs.length ? qmwClean(pdfh(paragraphs[paragraphs.length - 1], 'Text')) : '';
    return {
      title: title.replace(/[#$]/g, ' '),
      pic_url: rule._proxyImage(pd(item, 'img&&src', rule.host) || pd(item, 'img&&data-original', rule.host)),
      desc: author || latest,
      content: qmwClean(pdfh(item, '.subtitle&&Text')),
      url: href
    };
  },

  推荐: async function () {
    const html = await request(rule.host + '/', { headers: { 'User-Agent': QMW_UA } });
    const out = [];
    const seen = {};
    const push = (item) => {
      if (item && item.url && !seen[item.url]) {
        seen[item.url] = true;
        out.push(item);
      }
    };

    const sections = pdfa(html, '.am-scrollable-horizontal');
    const sectionNames = ['精品推荐', '最新更新', '编辑推荐'];
    sections.slice(0, 3).forEach((section, index) => {
      pdfa(section, 'ul li').forEach((item) => {
        const card = rule._mapCard(item);
        if (card && !card.desc) card.desc = sectionNames[index] || '';
        push(card);
      });
    });

    pdfa(html, '.m_list_1 a').forEach((item) => push(rule._mapCard(item)));
    return out;
  },

  一级: async function (tid, pg) {
    const page = Number(this.MY_PAGE || pg || 1) || 1;
    const path = '/' + String(tid || this.MY_CATE || 'custom/boutique').trim() + '/page/' + page;
    const html = await request(rule.host + path, { headers: { 'User-Agent': QMW_UA } });
    return pdfa(html, '#rankList_1 li').map((item) => rule._mapCard(item)).filter(Boolean);
  },

  二级: async function (ids) {
    const id = String((Array.isArray(ids) ? ids[0] : ids) || '').trim();
    const detailUrl = /^https?:\/\//i.test(id) ? id : rule.host + id;
    const html = await request(detailUrl, { headers: { 'User-Agent': QMW_UA } });
    const chapterNodes = pdfa(html, '.chapterList li');
    const episodes = [];
    const seen = {};

    chapterNodes.forEach((node) => {
      const name = qmwClean(pdfh(node, 'a&&Text'));
      const href = pd(node, 'a&&href', rule.host);
      if (!name || !href || seen[href]) return;
      seen[href] = true;
      episodes.push(name.replace(/[#$]/g, ' ') + '$' + href);
    });

    return {
      vod_id: id,
      vod_name: qmwClean(pdfh(html, '.title&&Text')),
      vod_pic: rule._proxyImage(pd(html, '.cover&&src', rule.host)),
      vod_remarks: qmwMatchLabel(html, '更新至'),
      vod_year: qmwMatchLabel(html, '更新时间').split(' ')[0] || '',
      vod_area: '',
      vod_actor: qmwMatchLabel(html, '作者'),
      vod_director: '',
      type_name: qmwMatchLabel(html, '类型'),
      vod_content: qmwClean(pdfh(html, '.detailContent&&Text')).replace(/收起$/, ''),
      vod_play_from: '漫画章节',
      vod_play_url: episodes.join('#')
    };
  },

  搜索: async function (wd, quick, pg) {
    const keyword = String(wd || this.KEY || '').trim();
    if (!keyword) return [];
    const page = Number(this.MY_PAGE || pg || 1) || 1;
    const url = rule.host + '/search/' + encodeURIComponent(keyword) + '/' + page;
    const html = await request(url, { headers: { 'User-Agent': QMW_UA } });
    return pdfa(html, '#rankList_1 li').map((item) => rule._mapCard(item)).filter(Boolean);
  },

  lazy: async function (flag, id) {
    const pageUrl = /^https?:\/\//i.test(id) ? id : rule.host + id;
    const html = await request(pageUrl, { headers: { 'User-Agent': QMW_UA } });
    const match = html.match(/params\s*=\s*'(.*?)'/);
    if (!match) throw new Error('奇漫屋未找到章节数据');

    const Crypto = typeof CryptoJS !== 'undefined' ? CryptoJS : getCryptoJS();
    if (!Crypto) throw new Error('CryptoJS unavailable');
    const words = Crypto.enc.Base64.parse(match[1]);
    const iv = Crypto.lib.WordArray.create(words.words.slice(0, 16));
    const cipherData = Crypto.lib.WordArray.create(words.words.slice(4));
    const plain = Crypto.AES.decrypt({
      ciphertext: Crypto.enc.Hex.parse(Crypto.enc.Hex.stringify(cipherData))
    }, Crypto.enc.Utf8.parse('9S8$vJnU2ANeSRoF'), { iv: iv }).toString(Crypto.enc.Utf8);

    let payload;
    try {
      payload = JSON.parse(plain);
    } catch (e) {
      throw new Error('奇漫屋章节数据解密失败');
    }
    if (!payload || payload.host !== 'm.qimanwu.app' || !Array.isArray(payload.images) || !payload.images.length) {
      throw new Error('奇漫屋章节图片为空');
    }

    const images = payload.images.map((image) => rule._proxyImage(image)).filter(Boolean);
    if (!images.length) throw new Error('奇漫屋章节图片地址无效');
    return {
      parse: 0,
      url: 'pics://' + images.join('&&'),
      header: { 'User-Agent': QMW_UA }
    };
  },

  proxy_rule: async function (params) {
    let imageUrl = decodeURIComponent(String(params.url || '')).trim();
    try {
      imageUrl = decodeURIComponent(imageUrl);
    } catch (e) {}
    if (!qmwAllowedImageUrl(imageUrl)) return [403, 'text/plain', 'invalid image host'];
    const imageData = await qmwFetchImageData(imageUrl);
    return [200, qmwImageContentType(imageData.kind), imageData.base64, {
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600'
    }, 1];
  }
};
