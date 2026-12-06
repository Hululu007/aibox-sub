/*
@header({
  类型: '影视',
  title: '厂长资源',
  lang: 'ds',
  searchable: 1,
  filterable: 0,
  quickSearch: 0
})
*/

function decodeEntities(value) {
  return String(value || '')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&nbsp;/gi, ' ');
}

function textOf(value) {
  return decodeEntities(String(value || '').replace(/<[^>]*>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function baseOrigin(url) {
  const matched = String(url || '').match(/^(https?:\/\/[^/]+)/i);
  return matched ? matched[1] : 'https://www.4kcz.com';
}

function absUrl(raw, base) {
  let url = decodeEntities(String(raw || '').trim());
  if (!url) return '';
  if (/^https?:\/\//i.test(url)) return url;
  if (url.indexOf('//') === 0) return 'https:' + url;
  if (url.charAt(0) === '/') return baseOrigin(base) + url;
  return baseOrigin(base) + '/' + url.replace(/^\.\//, '');
}

function safeTitle(value) {
  return String(value || '')
    .replace(/[#$]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim() || '播放';
}

function isBlocked(html) {
  const text = String(html || '');
  if (!/\.safeline|安全验证|sl-session/.test(text)) return false;
  return !/class="paly_list_btn"/.test(text) &&
    !/class="bt_img/.test(text) &&
    !/class="search_list/.test(text);
}

var rule = {
  类型: '影视',
  title: '厂长资源',
  version: '1.0.0',
  host: 'https://www.4kcz.com',
  logo: 'https://npm.xn--swt777gelc.xyz/wp-content/uploads/2021/10/5c7a67356cec28.ico',
  homeUrl: '/',
  url: '/fyclass/page/fypage',
  searchUrl: '/nimasile?q=**',
  searchable: 1,
  quickSearch: 0,
  filterable: 0,
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
    'Accept-Language': 'zh-CN,zh;q=0.9'
  },
  timeout: 10000,
  class_name: '全部&最新电影&豆瓣Top250&剧场版&国产剧&美剧&韩剧&番剧&日剧&海外剧',
  class_url: 'movie_bt&zuixindianying&dbtop250&dongmanjuchangban&gcj&meijutt&hanjutv&fanju&riju&haiwaijuqita',
  play_parse: true,
  play_json: [],
  limit: 6,
  double: false,

  推荐: '.bt_img:eq(0) li;h3.dytit a&&Text;img&&data-original||src;.jidi&&Text;h3.dytit a&&href',
  一级: '.bt_img li;h3.dytit a&&Text;img&&data-original||src;.jidi&&Text;h3.dytit a&&href',
  搜索: '.search_list li;h3.dytit a&&Text;img&&src;.inzhuy&&Text;h3.dytit a&&href',

  二级: async function () {
    const input = String(this.input || '').trim();
    if (!input) return {};

    const detailUrl = absUrl(input);
    const headers = Object.assign({}, rule.headers || {}, { Referer: rule.host + '/' });
    const html = await request(detailUrl, { headers: headers });
    if (isBlocked(html)) throw new Error('站点触发安全验证，请稍后重试或更换网络');

    const title = textOf((html.match(/<h1>([\s\S]*?)<\/h1>/i) || [, ''])[1]) ||
      textOf((html.match(/<h3 class="dy_tit_big fl">([\s\S]*?)<var>/i) || [, ''])[1]);
    const subTitle = textOf((html.match(/<div class="moviedteail_tt">[\s\S]*?<\/h1>\s*<span>([\s\S]*?)<\/span>/i) || [, ''])[1]);
    const pic = absUrl(decodeEntities((html.match(/<div class="dyimg fl">\s*<img src="([^"]+)"/i) || [, ''])[1]));

    const metaHtml = (html.match(/<ul class="moviedteail_list">([\s\S]*?)<\/ul>/i) || [, ''])[1];
    const metaLines = (metaHtml.match(/<li>([\s\S]*?)<\/li>/gi) || []).map(textOf);
    const field = function (name) {
      const line = metaLines.find(function (item) { return item.indexOf(name) === 0; });
      return line ? line.slice(name.length).trim() : '';
    };

    const content = textOf((html.match(/<div class="yp_context">([\s\S]*?)<\/div>/i) || [, ''])[1]);
    const playBlock = (html.match(/<div class="paly_list_btn">([\s\S]*?)<\/div>/i) || [, ''])[1];
    const episodes = [];
    const linkPattern = /<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
    let match;
    while ((match = linkPattern.exec(playBlock)) !== null) {
      const episodeUrl = absUrl(decodeEntities(match[1]), detailUrl);
      if (!episodeUrl) continue;
      const episodeName = safeTitle(textOf(match[2]) || ('第' + (episodes.length + 1) + '集'));
      episodes.push(episodeName + '$' + episodeUrl);
    }

    return {
      vod_name: title,
      vod_sub: subTitle,
      vod_pic: pic,
      vod_remarks: field('年份：') || metaLines[0] || '',
      vod_year: field('年份：'),
      vod_area: field('地区：'),
      vod_actor: field('主演：'),
      vod_director: field('导演：'),
      vod_content: content,
      vod_play_from: episodes.length ? '在线播放' : '',
      vod_play_url: episodes.join('#')
    };
  },

  lazy: async function (flag, id) {
    const input = String(id || this.input || '').trim();
    if (!input) return { parse: 1, url: '', header: {} };

    if (/^(magnet:|thunder:|ftp:)/i.test(input) ||
        /\.(mp4|m3u8|flv|mkv|ts|webm)(\?|#|$)/i.test(input) ||
        /mime_type=video_mp4/i.test(input)) {
      return { parse: 0, url: input, header: {} };
    }

    const playUrl = absUrl(input);
    if (!/^https?:\/\//i.test(playUrl)) return { parse: 1, url: playUrl, header: {} };

    try {
      const baseHeaders = Object.assign({}, rule.headers || {}, { Referer: rule.host + '/' });
      const page = await request(playUrl, { headers: baseHeaders });
      if (isBlocked(page)) return { parse: 1, url: playUrl, header: baseHeaders };

      const iframeMatch = page.match(/<iframe[^>]+src=["']([^"']+)["']/i);
      if (!iframeMatch) return { parse: 1, url: playUrl, header: baseHeaders };

      const iframeUrl = absUrl(decodeEntities(iframeMatch[1]), playUrl);
      const iframeHeaders = Object.assign({}, baseHeaders, { Referer: playUrl });
      const player = await request(iframeUrl, { headers: iframeHeaders });

      const videoMatch = player.match(/const\s+mysvg\s*=\s*["']([^"']+)["']/i) ||
        player.match(/art\.url\s*=\s*["']([^"']+)["']/i) ||
        player.match(/(https?:[^"'\s<>]+m3u8[^"'\s<>]*)/i) ||
        player.match(/(https?:[^"'\s<>]+mp4[^"'\s<>]*)/i);

      if (videoMatch && videoMatch[1]) {
        return { parse: 0, url: decodeEntities(videoMatch[1]), header: {} };
      }
      return { parse: 1, url: iframeUrl, header: iframeHeaders };
    } catch (error) {
      return { parse: 1, url: playUrl, header: rule.headers || {} };
    }
  }
};
