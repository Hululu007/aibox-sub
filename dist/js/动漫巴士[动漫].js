/*
@header({
  searchable: 2,
  filterable: 0,
  quickSearch: 0,
  title: '动漫巴士',
  lang: 'ds'
})
*/

var rule = {
  类型: '影视',
  title: '动漫巴士',
  host: 'https://dm84.tv',
  homeUrl: '/',
  url: '/list-fyclass-fypage.html',
  searchUrl: '/s----------fypage.html?wd=**',
  searchable: 2,
  quickSearch: 0,
  filterable: 0,
  headers: {
    'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
    'Referer': 'https://dm84.tv/',
    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8'
  },
  timeout: 8000,
  version: '1.0.1',
  class_name: '国漫&日漫&欧美动漫&电影',
  class_url: '1&2&3&4',
  play_parse: true,
  limit: 6,
  double: true,

  _fixUrl: function (url) {
    if (!url) return '';
    if (/^https?:\/\//i.test(url)) return url;
    if (url.startsWith('//')) return 'https:' + url;
    if (url.startsWith('/')) return rule.host + url;
    return rule.host + '/' + url;
  },

  _clean: function (txt) {
    return (txt || '').replace(/\s+/g, ' ').trim();
  },

  _fetch: async function (url) {
    url = rule._fixUrl(url);
    return await request(url, { headers: rule.headers });
  },

  _episodeNumber: function (name) {
    const text = rule._clean(name);
    const numericMatches = [...text.matchAll(/(\d+(?:\.\d+)?)(?=\s*(?:集|话|話|期|章|回|$))/g)];
    if (numericMatches.length) {
      return Number(numericMatches[numericMatches.length - 1][1]);
    }
    const chinese = text.match(/第\s*([零〇一二两三四五六七八九十百]+)\s*(?:集|话|話|期|章|回)/);
    if (chinese) {
      return rule._chineseEpisodeNumber(chinese[1]);
    }
    return NaN;
  },

  _chineseEpisodeNumber: function (text) {
    const digits = { 零: 0, '〇': 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
    const value = String(text || '').trim();
    if (!value) return NaN;
    if (!/[十百]/.test(value)) {
      let out = '';
      for (const ch of value) {
        if (digits[ch] === undefined) return NaN;
        out += String(digits[ch]);
      }
      return Number(out);
    }
    let total = 0;
    let current = 0;
    for (const ch of value) {
      if (digits[ch] !== undefined) {
        current = digits[ch];
      } else if (ch === '十') {
        total += (current || 1) * 10;
        current = 0;
      } else if (ch === '百') {
        total += (current || 1) * 100;
        current = 0;
      }
    }
    return total + current;
  },

  _sortEpisodesAscending: function (items) {
    return items
      .map((item, index) => {
        const name = String(item || '').split('$')[0];
        return {
          item,
          index,
          number: rule._episodeNumber(name),
        };
      })
      .sort((a, b) => {
        const aHas = Number.isFinite(a.number);
        const bHas = Number.isFinite(b.number);
        if (aHas && bHas && a.number !== b.number) return a.number - b.number;
        if (aHas !== bHas) return aHas ? -1 : 1;
        return a.index - b.index;
      })
      .map((entry) => entry.item);
  },

  _parseList: function (html) {
    const { pdfa, pdfh, pd } = this;
    const d = [];
    const items = pdfa(html, '.v_list .item');
    items.forEach((it) => {
      let title = rule._clean(pdfh(it, '.title&&Text')) || rule._clean(pdfh(it, '.title&&title'));
      let pic = pdfh(it, '.cover&&data-bg') || pdfh(it, '.cover&&data-original') || pdfh(it, '.cover&&src');
      let desc = rule._clean(pdfh(it, '.desc&&Text'));
      let url = pdfh(it, '.title&&href') || pdfh(it, '.cover&&href');
      if (title && url && !/javascript:/i.test(url)) {
        d.push({ title, pic_url: rule._fixUrl(pic), desc, url });
      }
    });
    return setResult(d);
  },

  推荐: async function () {
    const { input } = this;
    const html = await rule._fetch(input || rule.host + '/');
    return rule._parseList.call(this, html);
  },

  一级: async function () {
    const { input } = this;
    let html = await rule._fetch(input);
    return rule._parseList.call(this, html);
  },

  二级: async function (ids) {
    const { input, pdfa, pdfh, pd } = this;
    const html = await rule._fetch(input || ids[0]);
    const vod = {
      vod_id: ids[0],
      vod_name: rule._clean(pdfh(html, '.v_title&&a&&Text')) || rule._clean(pdfh(html, 'h1&&Text')),
      vod_pic: rule._fixUrl(pdfh(html, '.v_content .cover img&&src') || pdfh(html, 'meta[property="og:image"]&&content')),
      type_name: rule._clean(pdfh(html, '.nav_row .current&&Text')),
      vod_remarks: rule._clean(pdfh(html, '.v_desc .desc&&Text')),
      vod_year: '',
      vod_area: '',
      vod_actor: '',
      vod_director: '',
      vod_content: ''
    };

    const descText = rule._clean(pdfh(html, '.v_desc&&Text'));
    const descParts = descText.split('|').map((s) => rule._clean(s)).filter(Boolean);
    if (descParts.length > 1) vod.vod_year = descParts[1] || '';
    if (descParts.length > 2) vod.vod_area = descParts[2] || '';

    const ps = pdfa(html, '#intro p');
    const contentParts = [];
    ps.forEach((p) => {
      const t = rule._clean(pdfh(p, 'p&&Text') || pdfh(p, 'Text'));
      if (/^导演[：:]/.test(t)) vod.vod_director = t.replace(/^导演[：:]/, '').trim();
      else if (/^主演[：:]/.test(t)) vod.vod_actor = t.replace(/^主演[：:]/, '').trim();
      else if (/^剧情[：:]/.test(t)) contentParts.push(t.replace(/^剧情[：:]/, '').trim());
      else if (t && !/^编剧[：:]|^又名[：:]/.test(t)) contentParts.push(t);
    });
    vod.vod_content = contentParts.join('\n');

    const tabs = pdfa(html, '.play_from li').map((it) => rule._clean(pdfh(it, 'li&&Text') || pdfh(it, 'Text'))).filter(Boolean);
    const groups = pdfa(html, '#play_list ul.play_list');
    const playUrls = [];
    groups.forEach((group) => {
      const arr = [];
      const eps = pdfa(group, 'a');
      eps.forEach((a) => {
        const name = rule._clean(pdfh(a, 'a&&Text') || pdfh(a, 'Text'));
        const href = pdfh(a, 'a&&href');
        if (name && href && !/javascript:/i.test(href)) arr.push(name + '$' + rule._fixUrl(href));
      });
      if (arr.length) playUrls.push(rule._sortEpisodesAscending(arr).join('#'));
    });
    vod.vod_play_from = (tabs.length ? tabs : playUrls.map((_, i) => '线路' + (i + 1))).join('$$$');
    vod.vod_play_url = playUrls.join('$$$');
    return vod;
  },

  搜索: async function () {
    const { input } = this;
    const html = await rule._fetch(input);
    return rule._parseList.call(this, html);
  },

  lazy: async function (flag, id, flags) {
    if (/\.(m3u8|mp4|flv)(\?|$)/i.test(id)) {
      return { parse: 0, url: id, header: rule.headers };
    }
    try {
      const html = await rule._fetch(id);
      const iframe = (html.match(/<iframe[^>]+src=["']([^"']+)/i) || [])[1] || '';
      if (iframe) {
        return { parse: 1, url: rule._fixUrl(iframe), header: rule.headers };
      }
    } catch (e) {
      log('[dm84 lazy] ' + e.message);
    }
    return { parse: 1, url: id, header: rule.headers };
  }
};
