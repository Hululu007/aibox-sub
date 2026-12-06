/*
@header({
  searchable: 2,
  filterable: 0,
  quickSearch: 0,
  title: 'owllook🍥',
  lang: 'ds'
})
*/

// owllook🍥 —— 小说搜索聚合源（drpy JS 版，由海阔源转换）
// 数据来自 owlook.com.cn 搜索引擎：搜索 -> 目录(chapter) -> 正文(owllook_content 通用解析)
// 该站为聚合搜索，不同书来自不同源站，正文靠服务端通用解析兜底。

var rule = {
  author: 'Sky/转换',
  类型: '小说',
  title: 'owllook🍥',
  host: 'https://owlook.com.cn',
  homeUrl: '/',
  url: '/search?wd=fyclass',
  searchUrl: '/search?wd=**',
  searchable: 2,
  quickSearch: 0,
  filterable: 0,
  play_parse: true,
  timeout: 15000,
  logo: 'https://owlook.com.cn/static/novels/img/logo_home.png',
  class_name: '',
  class_url: '',
  headers: {
    'User-Agent': 'Mozilla/5.0 (Linux; Android 12; SM-G991B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
    'Referer': 'https://owlook.com.cn/'
  },

  _text: function (v) {
    return String(v == null ? '' : v).replace(/\s+/g, ' ').trim();
  },
  _abs: function (u) {
    u = String(u || '').trim();
    if (!u) return '';
    if (/^https?:\/\//i.test(u)) return u;
    if (u.indexOf('//') === 0) return 'https:' + u;
    if (u.indexOf('/') === 0) return rule.host + u;
    return rule.host + '/' + u;
  },
  _req: async function (url, options) {
    var res = await request(rule._abs(url), Object.assign({ headers: rule.headers }, options || {}));
    // drpyS 的全局 request 返回 {code, headers, content} 对象，正文在 content；
    // 兼容个别环境直接返回字符串的情况。
    if (res && typeof res === 'object') return String(res.content || '');
    return String(res || '');
  },
  // drpy 引擎不支持选择器内的 || （只有 && 之后的属性才拆 ||），
  // 所以多候选选择器必须在 JS 层逐个尝试，取第一个非空结果。
  _pickText: function (html, selectors) {
    for (var i = 0; i < selectors.length; i++) {
      try {
        var v = rule._text(pdfh(html, selectors[i]));
        if (v) return v;
      } catch (e) {}
    }
    return '';
  },
  _pickHtml: function (html, selectors) {
    for (var i = 0; i < selectors.length; i++) {
      try {
        var v = pdfh(html, selectors[i]);
        if (v && String(v).trim()) return v;
      } catch (e) {}
    }
    return '';
  },
  _pickList: function (html, selectors) {
    for (var i = 0; i < selectors.length; i++) {
      try {
        var arr = pdfa(html, selectors[i]);
        if (arr && arr.length) return arr;
      } catch (e) {}
    }
    return [];
  },

  推荐: async function () {
    // 纯搜索源，首页仅提示（setResult 读海阔风格字段 title/url/desc/pic_url）
    return setResult([
      {
        title: 'owllook🍥 · 搜索一下即刻观看',
        pic_url: rule.logo,
        desc: '玄幻 / 修真 / 都市 / 穿越 / 网游 / 科幻',
        content: '请使用上方搜索框搜索书名',
        url: 'hiker://empty'
      }
    ]);
  },

  一级: async function () {
    return setResult([]);
  },

  搜索: async function (wd, quick, pg) {
    var keyword = rule._text(wd || (this && this.KEY) || '');
    var page = Number(pg || (this && this.MY_PAGE) || 1) || 1;
    if (!keyword || page > 1) return setResult([]);

    var html = await rule._req('/search?wd=' + encodeURIComponent(keyword));
    var items = pdfa(html, '.result_item') || [];
    var list = [];
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var name = rule._text(pdfh(it, 'a&&Text'));
      // 用 pdfh 取原始 href（不能用 pd：owllook 的 /chapter?url=http... 内嵌 http，
      // pd 的自动拼接会从内嵌 http 处截断，导致丢失 /chapter?url= 前缀变成 404）。
      var href = rule._text(pdfh(it, 'a&&href'));
      if (!name || !href) continue;
      var from = rule._text(pdfh(it, '.netloc i&&Text'));
      // drpyS 的 setResult 读的是海阔风格字段：title/url/desc/pic_url/img，
      // 不是 vod_name/vod_id（那是影视源字段）。用错会被映射成空。
      list.push({
        title: name,
        url: rule._abs(href),
        desc: from ? '来源:' + from : '',
        pic_url: rule.logo,
        content: from
      });
    }
    return setResult(list);
  },

  二级: async function (ids) {
    var detailUrl = rule._abs(Array.isArray(ids) ? ids[0] : (this && this.input));
    var html = await rule._req(detailUrl);

    // 目录页隐藏字段。注意：#content_url 常常只是页码数字(如 "0")，不可用作基地址；
    // 真正的书页地址在 #url，章节相对链接要拼它。
    var bookUrl = rule._text(pdfh(html, '#url&&value'));
    var novelsName = rule._text(pdfh(html, '#novels_name&&value'));
    // 书页基目录（去掉末尾文件名，保留目录用于拼相对章节）
    var bookBase = bookUrl.replace(/[^/]*$/, '');
    if (!/\/$/.test(bookBase) && bookBase) bookBase += '/';

    var name = rule._pickText(html, ['h1&&Text', 'h2&&Text', 'h3&&Text']) || novelsName || '未知书名';
    var pic = pd(html, 'img&&src', rule.host) || rule.logo;

    // 章节列表在 .box_con 容器里（owllook 目录页固定结构）
    var anchors = rule._pickList(html, ['.box_con&&a', 'dl&&a', 'ul&&a', 'body&&a']);

    var seen = {};
    var chapters = [];
    for (var j = 0; j < anchors.length; j++) {
      var a = anchors[j];
      var cname = rule._text(pdfh(a, 'a&&Text'));
      var chref = rule._text(pdfh(a, 'a&&href')); // 原始 href，不自动拼接
      if (!cname || !chref) continue;
      // 过滤导航/分类/推荐等非章节链接
      if (/^(首页|首|上一页|下一页|末页|>|<|登录|注册|查看源网址|返回|书架|设置|目录)/.test(cname)) continue;
      if (/\/list\/|\/sort\/|register|login|md\/qidian|dyyy360|\/user|javascript:/i.test(chref)) continue;
      // 拼完整源站章节地址：绝对URL直接用，否则拼书页基目录
      var full;
      if (/^https?:\/\//i.test(chref)) {
        full = chref;
      } else if (chref.indexOf('/') === 0) {
        // 站内绝对路径，拼源站域名
        var host = (bookUrl.match(/^(https?:\/\/[^/]+)/i) || [])[1] || '';
        full = host + chref;
      } else {
        full = bookBase + chref;
      }
      // 章节链接必须落在书目录 bookBase 之下，借此排除站点 logo/首页/分类等导航链接
      // （如 http://xxx.com/ 站点根、/list/ 分类页，它们不在书目录下）。
      if (!full) continue;
      if (bookBase && full.indexOf(bookBase) !== 0) continue;
      if (seen[full]) continue;
      seen[full] = 1;

      var api = rule.host + '/owllook_content?url=' + encodeURIComponent(full) +
        '&name=' + encodeURIComponent(cname) +
        '&chapter_url=' + encodeURIComponent(bookUrl || detailUrl) +
        '&novels_name=' + encodeURIComponent(novelsName || name);
      chapters.push(cname + '$' + api + '@@' + full);
    }

    return {
      vod_id: detailUrl,
      vod_name: name,
      vod_pic: pic,
      type_name: '小说',
      vod_remarks: novelsName || '',
      vod_area: 'owllook',
      vod_content: '数据来源于 owlook.com.cn 搜索引擎，本规则不提供任何内容',
      vod_play_from: 'owllook正文',
      vod_play_url: chapters.join('#')
    };
  },

  lazy: async function (flag, id) {
    var raw = String((this && this.input) || id || '');
    // 章节格式：正文接口URL@@源站章节URL
    var parts = raw.split('@@');
    var apiUrl = parts[0];
    var srcUrl = parts[1] || '';

    var title = '';
    var content = '';

    // 1) 优先走 owllook_content 通用解析
    try {
      var html = await rule._req(apiUrl);
      title = rule._pickText(html, ['h1&&Text', 'h2&&Text', 'h3&&Text']);
      content = rule._pickHtml(html, ['#content&&Html', '#chaptercontent&&Html', '#BookText&&Html', '.show-content&&Html', '#nr1&&Html']);
      content = rule._cleanContent(content);
    } catch (e) {}

    // 2) 兜底：owllook 解析失败则直接抓源站章节页
    if ((!content || content.length < 20) && srcUrl) {
      try {
        var html2 = await rule._req(srcUrl);
        if (!title) title = rule._pickText(html2, ['h1&&Text', 'h2&&Text', 'h3&&Text']);
        var c2 = rule._pickHtml(html2, ['#content&&Html', '#chaptercontent&&Html', '#BookText&&Html', '.show-content&&Html', '#nr1&&Html', '#nr&&Html', '.content&&Html']);
        var cleaned = rule._cleanContent(c2);
        if (cleaned && cleaned.length > (content || '').length) content = cleaned;
      } catch (e2) {}
    }

    if (!content) content = '本章内容解析失败，可能该书源站已失效。';

    // AIBOX 阅读器对 novel:// 后的内容直接 jsonDecode（见 novel_reader_page/detail/download），
    // 所以必须是「原始 JSON」，不能 encodeURIComponent（否则解析失败会把 %7B%22... 原样当正文显示）。
    // JSON.stringify 已正确转义换行/引号，无需再编码。返回对象并显式 parse:0，让阅读器直接用。
    return {
      parse: 0,
      url: 'novel://' + JSON.stringify({ title: title || '正文', content: content })
    };
  },

  _cleanContent: function (htmlStr) {
    var s = String(htmlStr || '');
    if (!s) return '';
    s = s
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/p>/gi, '\n')
      .replace(/<p[^>]*>/gi, '')
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&emsp;/gi, ' ')
      .replace(/&ensp;/gi, ' ')
      .replace(/&#160;/gi, ' ')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'")
      .replace(/&amp;/gi, '&');
    // 按行清洗：去掉行首行尾空白（源站的缩进/全角空格），过滤广告/导航残留行
    var junk = /(请记住本站|一秒记住|天才一秒|手机阅读|最新章节|加入书签|推荐本书|投推荐票|上一章|下一章|返回目录|章节目录|txt下载|手机版|笔尖中文|笔趣|owl?look|^www\.|^https?:\/\/|\.(com|net|org|cc|la)\b.*(小说|阅读|首页))/i;
    var lines = s.split('\n');
    var out = [];
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i].replace(/^[\s　 ]+|[\s　 ]+$/g, '');
      if (!ln) continue;
      if (junk.test(ln)) continue;
      out.push(ln);
    }
    // 段落间用单空行分隔；行首缩进交给阅读器统一处理，避免“缩进+空行”双重排版
    return out.join('\n\n').trim();
  }
};
