/*
@header({
  searchable: 2,
  filterable: 0,
  quickSearch: 0,
  title: '蜜柑计划',
  lang: 'ds'
})
*/

const MIKAN_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

function mikanClean(text) {
  return String(text || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x([0-9a-f]+);/ig, (_, value) => {
      try {
        return String.fromCodePoint(parseInt(value, 16));
      } catch (e) {
        return '';
      }
    })
    .replace(/&#(\d+);/g, (_, value) => {
      try {
        return String.fromCodePoint(parseInt(value, 10));
      } catch (e) {
        return '';
      }
    })
    .replace(/&nbsp;/ig, ' ')
    .replace(/&amp;/ig, '&')
    .replace(/&quot;/ig, '"')
    .replace(/&#39;/g, "'")
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function mikanAbs(url, host) {
  const value = String(url || '').trim().replace(/&amp;/g, '&');
  const base = String(host || rule.host || '').replace(/\/+$/g, '');
  if (!value) return '';
  if (/^magnet:/i.test(value)) return value;
  if (value.startsWith('//')) return 'https:' + value;
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith('/')) return base + value;
  return base + '/' + value.replace(/^\.\//, '');
}

function mikanFirst(value) {
  return String(value || '').split('$$$')[0].split('#')[0].trim();
}

function mikanEpisodeName(text) {
  return mikanClean(text)
    .replace(/\[复制磁连\]/g, '')
    .replace(/[$#]/g, ' ')
    .trim();
}

function mikanStripEpisodeSize(text) {
  return mikanEpisodeName(text)
    .replace(/\s*[·|]\s*\d(?:[\d,.]*)\s*(?:KB|MB|GB|TB)\b\s*$/i, '')
    .replace(/\s*\[\s*\d(?:[\d,.]*)\s*(?:KB|MB|GB|TB)\s*\]\s*$/i, '')
    .trim();
}

function mikanIsEpisodeToken(token) {
  const value = mikanClean(token).replace(/^\[|\]$/g, '').trim();
  if (!value) return false;
  return /^(?:S\d{1,2}E\d{1,3}|S\d{3}|(?:EP|E)\s*\d{1,3}(?:\.\d+)?|第\s*\d{1,3}(?:\.\d+)?\s*[话話集]|(?:\d{1,3}(?:\.\d+)?)(?:\s*(?:-|~|～|至)\s*\d{1,3}(?:\.\d+)?)?(?:\s*[vV]\d+)?)$/i.test(value);
}

function mikanEpisodeTokenStart(text) {
  const value = String(text || '');
  let start = -1;
  let match;
  const bracketRe = /\[[^\[\]]{1,100}\]/g;
  while ((match = bracketRe.exec(value)) !== null) {
    if (mikanIsEpisodeToken(match[0])) start = match.index;
  }

  const bareRe = /(?:^|[\s_\-–—:：/\\])((?:S\d{1,2}E\d{1,3}|S\d{3}|(?:EP|E)\s*\d{1,3}(?:\.\d+)?|第\s*\d{1,3}(?:\.\d+)?\s*[话話集]|(?:\d{1,3}(?:\.\d+)?)(?:\s*(?:-|~|～|至)\s*\d{1,3}(?:\.\d+)?)?(?:\s*[vV]\d+)?))(?=\s*(?:$|[\[(（]|[-_·,，]))/ig;
  while ((match = bareRe.exec(value)) !== null) {
    const tokenOffset = match[0].indexOf(match[1]);
    if (tokenOffset >= 0) start = Math.max(start, match.index + tokenOffset);
  }
  return start;
}

function mikanNormalizeEpisodeTail(tail) {
  let value = mikanStripEpisodeSize(tail)
    .replace(/^[\s_\-–—:：/\\|]+/g, '')
    .trim();
  if (!value) return '';

  value = value.replace(/[（(]\s*([^()（）]{1,120})\s*[）)]/g, '[$1]');

  const plainRe = /^((?:S\d{1,2}E\d{1,3}|S\d{3}|(?:EP|E)\s*\d{1,3}(?:\.\d+)?|第\s*\d{1,3}(?:\.\d+)?\s*[话話集]|(?:\d{1,3}(?:\.\d+)?)(?:\s*(?:-|~|～|至)\s*\d{1,3}(?:\.\d+)?)?(?:\s*[vV]\d+)?))(?=\s*(?:$|[\[(]|[-_·,，]|\s))/i;
  const plain = value.match(plainRe);
  if (plain && value.charAt(0) !== '[') {
    const token = plain[1].replace(/\s+/g, '');
    value = '[' + token + ']' + value.slice(plain[1].length);
  }

  value = value.replace(/\s*[\{｛][^{}｛｝]{1,200}[\}｝]\s*$/g, '');

  return value
    .replace(/\[\s+/g, '[')
    .replace(/\s+\]/g, ']')
    .replace(/\]\s*(?:[-_·,，|/\\]+)?\s+\[/g, '][')
    .replace(/\]\s*[-_·,，|/\\]+\s*\[/g, '][')
    .replace(/\s+/g, ' ')
    .trim();
}

function mikanCompactEpisodeName(text) {
  const name = mikanStripEpisodeSize(text);
  if (!name) return '';
  const start = mikanEpisodeTokenStart(name);
  if (start < 0) return name;
  return mikanNormalizeEpisodeTail(name.slice(start)) || name;
}

function mikanMagnet(value) {
  const text = String(value || '').trim().replace(/&amp;/g, '&');
  const match = text.match(/magnet:\?xt=urn:btih:[^"' <>\]]+/i);
  return match ? match[0] : '';
}

async function mikanFetchText(url, options) {
  const opts = options || {};
  const method = String(opts.method || 'GET').toUpperCase();
  const headers = Object.assign({
    'User-Agent': MIKAN_UA,
    'Referer': opts.referer || rule.host + '/',
  }, opts.headers || {});

  try {
    if (typeof req === 'function') {
      const resp = await req(url, {
        method: method,
        headers: headers,
        data: opts.body || opts.data || '',
        body: opts.body || opts.data || '',
      });
      if (typeof resp === 'string') return resp;
      if (resp && typeof resp.content === 'string') return resp.content;
      if (resp && typeof resp.data === 'string') return resp.data;
      if (resp && typeof resp.body === 'string') return resp.body;
    }
  } catch (e) {}

  try {
    const resp = await request(url, {
      method: method,
      headers: headers,
      body: opts.body || opts.data || '',
      data: opts.body || opts.data || '',
    });
    return typeof resp === 'string' ? resp : String(resp || '');
  } catch (e) {}

  return '';
}

function mikanAttr(ctx, node, selectors) {
  for (const selector of selectors) {
    const value = ctx.pdfh(node, selector);
    if (value) return value;
  }
  return '';
}

function mikanEpisodeAnchor(ctx, row) {
  const anchors = ctx.pdfa(row, 'a');
  for (const anchor of anchors) {
    const href = mikanAbs(ctx.pd(anchor, 'a&&href', rule.host) || ctx.pd(anchor, 'href', rule.host), rule.host);
    if (!/\/Home\/Episode\//i.test(href)) continue;
    return {
      href: href,
      title: mikanEpisodeName(ctx.pdfh(anchor, 'a&&Text') || ctx.pdfh(anchor, 'Text')),
    };
  }
  return { href: '', title: '' };
}

function mikanRowTexts(ctx, row) {
  return ctx.pdfa(row, 'td')
    .map((td) => mikanClean(ctx.pdfh(td, 'Text')))
    .filter(Boolean);
}

function mikanRowMagnet(ctx, row) {
  return mikanMagnet(
    mikanAttr(ctx, row, [
      '.js-magnet&&data-clipboard-text',
      'a.js-magnet&&data-clipboard-text',
      'input.js-episode-select&&data-magnet',
      'a[href^="magnet:"]&&href',
    ])
  );
}

function mikanParseReleaseRows(ctx, html, limit) {
  const out = [];
  const seen = {};
  const rows = ctx.pdfa(html, 'table tbody tr');
  for (const row of rows) {
    const anchor = mikanEpisodeAnchor(ctx, row);
    const magnet = mikanRowMagnet(ctx, row);
    if (!anchor.href || !anchor.title || !magnet || seen[anchor.href]) continue;
    const texts = mikanRowTexts(ctx, row);
    const size = texts.find((item) => /\d(?:[\d,.]*)\s*(?:KB|MB|GB|TB)\b/i.test(item)) || '';
    const time = texts.find((item) => /(\d{4}\/\d{2}\/\d{2}|今天|昨天|前天)/.test(item)) || '';
    const group = texts.find((item) => item !== anchor.title && item !== size && item !== time && item !== '[复制磁连]') || '';
    const desc = [group, time, size].filter(Boolean).join(' · ');
    seen[anchor.href] = 1;
    out.push({
      title: anchor.title,
      desc: desc || '磁力资源',
      pic_url: '',
      url: anchor.href,
    });
    if (limit && out.length >= limit) break;
  }
  return out;
}

function mikanParseBangumiCards(ctx, html, day, limit) {
  const selector = day === 'all'
    ? '.sk-bangumi .an-ul li'
    : '.sk-bangumi[data-dayofweek="' + day + '"] .an-ul li';
  const out = [];
  const seen = {};
  const cards = ctx.pdfa(html, selector);
  for (const card of cards) {
    const href = mikanAbs(ctx.pd(card, 'a.an-text&&href', rule.host) || ctx.pd(card, 'a&&href', rule.host), rule.host);
    if (!/\/Home\/Bangumi\/\d+/i.test(href) || seen[href]) continue;
    const title = mikanClean(
      ctx.pdfh(card, 'a.an-text&&title') ||
      ctx.pdfh(card, 'a.an-text&&Text') ||
      ctx.pdfh(card, 'a&&Text')
    );
    if (!title) continue;
    const pic = mikanAbs(
      mikanAttr(ctx, card, [
        'span.js-expand_bangumi&&data-src',
        '.b-lazy&&data-src',
        'img&&data-src',
        'img&&src',
      ]),
      rule.host
    );
    const date = mikanClean(ctx.pdfh(card, '.date-text&&Text'));
    const count = mikanClean(ctx.pdfh(card, '.num-node&&Text'));
    const desc = [date, count ? '更新至 ' + count : ''].filter(Boolean).join(' · ');
    seen[href] = 1;
    out.push({
      title: title,
      desc: desc || '番组磁力合集',
      pic_url: pic,
      url: href,
    });
    if (limit && out.length >= limit) break;
  }
  return out;
}

function mikanTitleFromHtml(ctx, html, options) {
  const preferEpisode = options && options.preferEpisode;
  const episodeTitle = mikanClean(
    ctx.pdfh(html, '.episode-title&&Text') ||
    ctx.pdfh(html, 'title&&Text')
  ).replace(/\s*-\s*Mikan Project\s*$/i, '').replace(/\s*\[[\d,.]+\s*(?:KB|MB|GB|TB)\]\s*$/i, '');
  const bangumiTitle = mikanClean(ctx.pdfh(html, '.bangumi-title&&Text'));
  if (preferEpisode && episodeTitle) return episodeTitle;
  if (bangumiTitle) return bangumiTitle;
  if (episodeTitle) return episodeTitle;
  return mikanClean(
    ctx.pdfh(html, 'title&&Text')
  ).replace(/\s*-\s*Mikan Project\s*$/i, '');
}

function mikanBangumiPic(ctx, html) {
  const selectors = [
    'img[src*="/images/Bangumi/"]&&src',
    'img.m-detail-avatar&&src',
    '.leftbar-container img&&src',
  ];
  for (const selector of selectors) {
    const pic = mikanAbs(ctx.pd(html, selector, rule.host), rule.host);
    if (!pic || /subscribed-badge|download_icon|mikan-pic|mikan-text|SSWJ/i.test(pic)) continue;
    return pic;
  }
  return '';
}

function mikanPlayItems(ctx, html) {
  const items = [];
  const rows = ctx.pdfa(html, 'table tbody tr');
  for (const row of rows) {
    const anchor = mikanEpisodeAnchor(ctx, row);
    const magnet = mikanRowMagnet(ctx, row);
    if (!magnet) continue;
    const texts = mikanRowTexts(ctx, row);
    const size = texts.find((item) => /\d(?:[\d,.]*)\s*(?:KB|MB|GB|TB)\b/i.test(item)) || '';
    const time = texts.find((item) => /(\d{4}\/\d{2}\/\d{2}|今天|昨天|前天)/.test(item)) || '';
    const name = mikanCompactEpisodeName(anchor.title || time || '磁力资源');
    items.push({
      name: name || (size ? '磁力资源 · ' + size : '磁力资源'),
      url: magnet,
    });
  }
  if (!items.length) {
    const magnet = mikanMagnet(html);
    if (magnet) {
      const title = mikanTitleFromHtml(ctx, html, { preferEpisode: true }) || '磁力播放';
      items.push({
        name: mikanCompactEpisodeName(title) || title,
        url: magnet,
      });
    }
  }
  return items;
}

function mikanPlayUrl(items) {
  const seen = {};
  return items
    .filter((item) => {
      if (!item.url || seen[item.url]) return false;
      seen[item.url] = 1;
      return true;
    })
    .map((item, index) => {
      const name = mikanCompactEpisodeName(item.name || ('磁力' + (index + 1))) || ('磁力' + (index + 1));
      return name + '$' + item.url;
    })
    .join('#');
}

var rule = {
  类型: '影视',
  title: '蜜柑计划',
  version: '1.0.1',
  host: 'https://mikan.tangbai.cc',
  homeUrl: '/',
  url: '/Home/Classic/fypage',
  searchUrl: '/Home/Search?searchstr=**',
  searchable: 2,
  quickSearch: 0,
  filterable: 0,
  play_parse: true,
  timeout: 15000,
  limit: 6,
  double: true,
  headers: {
    'User-Agent': MIKAN_UA,
    'Referer': 'https://mikan.tangbai.cc/',
  },
  class_name: '最近更新&周一&周二&周三&周四&周五&周六&周日',
  class_url: 'latest&1&2&3&4&5&6&0',

  推荐: async function () {
    const html = await mikanFetchText(rule.host + '/', { referer: rule.host + '/' });
    return setResult(mikanParseBangumiCards(this, html, 'all', 60));
  },

  一级: async function (tid, pg) {
    const typeId = String(tid || 'latest').trim() || 'latest';
    const page = Math.max(1, Number(pg || 1) || 1);
    if (typeId === 'latest') {
      const path = page <= 1 ? '/Home/Classic' : '/Home/Classic/' + page;
      const html = await mikanFetchText(rule.host + path, { referer: rule.host + '/' });
      return setResult(mikanParseReleaseRows(this, html, 80));
    }
    const html = await mikanFetchText(rule.host + '/', { referer: rule.host + '/' });
    return setResult(mikanParseBangumiCards(this, html, typeId, 80));
  },

  二级: async function (ids) {
    const detailUrl = mikanAbs(mikanFirst(Array.isArray(ids) ? ids[0] : ids), rule.host);
    if (/^magnet:/i.test(detailUrl)) {
      return {
        vod_id: detailUrl,
        vod_name: '磁力资源',
        vod_pic: '',
        type_name: 'BT',
        vod_remarks: '磁力播放',
        vod_content: '磁力链接已直连本地 BT 引擎。',
        vod_play_from: '磁力',
        vod_play_url: '磁力播放$' + detailUrl,
      };
    }

    const html = await mikanFetchText(detailUrl, { referer: rule.host + '/' });
    const isBangumi = /\/Home\/Bangumi\/\d+/i.test(detailUrl);
    const title = mikanTitleFromHtml(this, html, { preferEpisode: !isBangumi }) || '蜜柑磁力';
    const items = mikanPlayItems(this, html);
    const infos = this.pdfa(html, '.bangumi-info')
      .map((item) => mikanClean(this.pdfh(item, 'Text')))
      .filter(Boolean);
    const content = mikanClean(this.pdfh(html, '.leftbar-container&&Text') || this.pdfh(html, '#sk-body&&Text'));

    return {
      vod_id: detailUrl,
      vod_name: title,
      vod_pic: mikanBangumiPic(this, html),
      type_name: isBangumi ? '番组磁力' : '磁力资源',
      vod_remarks: items.length ? (items.length + ' 个磁力') : '暂无磁力',
      vod_year: (content.match(/\b(19|20)\d{2}\b/) || [])[0] || '',
      vod_area: '日本',
      vod_actor: '',
      vod_director: '',
      vod_content: infos.length ? infos.join('\n') : content,
      vod_play_from: '磁力',
      vod_play_url: mikanPlayUrl(items),
    };
  },

  搜索: async function (wd) {
    const keyword = String(wd || '').trim();
    if (!keyword) return setResult([]);
    const html = await mikanFetchText(rule.host + '/Home/Search?searchstr=' + encodeURIComponent(keyword), {
      referer: rule.host + '/',
    });
    return setResult(mikanParseReleaseRows(this, html, 80));
  },

  lazy: async function (flag, id) {
    const url = mikanFirst(id);
    if (/^magnet:/i.test(url)) {
      return {
        parse: 0,
        url: url,
        mediaType: 'bt',
        header: {},
      };
    }
    if (/\.torrent(?:[?#]|$)/i.test(url)) {
      return {
        parse: 0,
        url: mikanAbs(url, rule.host),
        mediaType: 'bt:torrent',
        header: {
          'User-Agent': MIKAN_UA,
          'Referer': rule.host + '/',
        },
      };
    }
    return {
      parse: 1,
      url: mikanAbs(url, rule.host),
      header: {
        'User-Agent': MIKAN_UA,
        'Referer': rule.host + '/',
      },
    };
  },
};
