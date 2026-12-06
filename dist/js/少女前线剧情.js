/**
 * 艾莫图书馆 · 少女前线剧情
 * 数据来源：elmolibrary.com 静态数据
 *  - 书单：首页 boot-*.js 内联的 TL.lib([...])，226 本 / 8 分类
 *  - 正文：/data/b/<bookId>.js 的 TL.book({...})，ch[].l 为四语对照数组
 * 语言偏好：_lang 0=中文 1=英文 2=日文 3=韩文（缺失时回退英文）
 */
var rule = {
  类型: '小说',
  title: '少女前线剧情',
  version: '1.0.0',
  host: 'https://elmolibrary.com',
  url: '/data/b/fyid.js',
  play_parse: true,
  play_json: [],
  searchable: 0,
  quickSearch: 0,
  filterable: 0,
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Referer': 'https://elmolibrary.com/'
  },
  class_name: '少前1主线&少前1活动&少前1支线&少前2主线&少前2活动&少前2支线&少前2人形&少前2其他',
  class_url: 'gfl1-main&gfl1-event&gfl1-side&gfl2-main&gfl2-event&gfl2-side&gfl2-doll&gfl2-other',
  _lang: 0,
  _lib: null,

  // 提取括号配对的数组/对象文本（跳过字符串内容）
  _slice: function (src, from) {
    var i = from;
    var open = src.charAt(i);
    if (open !== '[' && open !== '(') return '';
    var close = open === '[' ? ']' : ')';
    var depth = 0, inStr = false, quote = '', esc = false, begin = i;
    for (; i < src.length; i++) {
      var c = src.charAt(i);
      if (inStr) {
        if (esc) { esc = false; continue; }
        if (c === '\\') { esc = true; continue; }
        if (c === quote) inStr = false;
        continue;
      }
      if (c === '"' || c === "'" || c === '`') { inStr = true; quote = c; continue; }
      if (c === open) depth++;
      else if (c === close) { depth--; if (depth === 0) return src.slice(begin, i + 1); }
    }
    return '';
  },

  // 把 JS 对象字面量规范化为 JSON：单引号转双引号、!0/!1 转布尔、补键引号、转义控制字符
  _toJson: function (text) {
    var out = '';
    var i = 0;
    var n = text.length;
    while (i < n) {
      var c = text.charAt(i);
      if (c === "'" || c === '`') {
        var q = c;
        i++;
        out += '"';
        while (i < n) {
          var d = text.charAt(i);
          if (d === '\\') {
            var nx = text.charAt(i + 1);
            if (nx === q) { out += q; i += 2; continue; }
            if (nx === '\\') { out += '\\\\'; i += 2; continue; }
            out += d + nx;
            i += 2;
            continue;
          }
          if (d === q) { i++; break; }
          if (d === '"') { out += '\\"'; i++; continue; }
          if (d === '\n') { out += '\\n'; i++; continue; }
          if (d === '\r') { out += '\\r'; i++; continue }
          if (d === '\t') { out += '\\t'; i++; continue }
          if (d < ' ') { out += '\\u' + d.charCodeAt(0).toString(16); i++; continue }
          out += d;
          i++;
        }
        out += '"';
        continue;
      }
      if (c === '"') {
        out += c;
        i++;
        while (i < n) {
          var e = text.charAt(i);
          if (e === '\\') { out += e + text.charAt(i + 1); i += 2; continue; }
          out += e;
          i++;
          if (e === '"') break;
        }
        continue;
      }
      if (c === '!' && text.charAt(i + 1) === '0') { out += 'true'; i += 2; continue }
      if (c === '!' && text.charAt(i + 1) === '1') { out += 'false'; i += 2; continue }
      out += c;
      i++;
    }
    out = out.replace(/([{,]\s*)([A-Za-z_$][A-Za-z0-9_$]*)\s*:/g, '$1"$2":');
    out = out.replace(/,\s*([\]}])/g, '$1');
    return out;
  },

  _loadLib: async function () {
    if (rule._lib && rule._lib.length) return rule._lib;
    var html = await request(rule.host + '/', { headers: rule.headers });
    var m = String(html || '').match(/boot-[a-z0-9]+\.js/);
    if (!m) throw new Error('未找到 boot 脚本');
    var js = String(await request(rule.host + '/' + m[0], { headers: rule.headers }) || '');
    var at = js.indexOf('TL.lib(');
    if (at < 0) throw new Error('未找到 TL.lib');
    var arrText = rule._slice(js, js.indexOf('[', at));
    if (!arrText) throw new Error('书单提取失败');
    var books = JSON.parse(rule._toJson(arrText));
    rule._lib = books;
    return books;
  },

  _loadBook: async function (bookId) {
    var text = String(await request(rule.host + '/data/b/' + bookId + '.js', { headers: rule.headers }) || '');
    var at = text.indexOf('TL.book(');
    if (at < 0) throw new Error('书籍数据缺失');
    var argText = rule._slice(text, text.indexOf('(', at));
    // _slice 对 ( ) 也适用：去掉外层括号
    var inner = argText.slice(1, -1);
    return JSON.parse(rule._toJson(inner));
  },

  // t / ch[].t 数组顺序：[英文, 中文, 日文, 韩文]
  // _lang 0=中文→1，1=英文→0，2=日文→2，3=韩文→3
  _pick: function (arr, lang) {
    if (!arr || !arr.length) return '';
    var idx = [1, 0, 2, 3][lang];
    if (idx === undefined) idx = 1;
    var v = arr[idx];
    if (v === undefined || v === null || v === '') v = arr[0];
    return String(v || '').trim();
  },

  一级: async function (tid, pg, filter, extend) {
    var books = await rule._loadLib();
    var parts = String(tid || 'gfl1-main').split('-');
    var g = parts[0], c = parts[1];
    var list = books.filter(function (b) { return b.g === g && b.c === c; });
    list.sort(function (a, b) { return (a.o || 0) - (b.o || 0); });
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      out.push({
        vod_id: b.id,
        vod_name: rule._pick(b.t, rule._lang),
        vod_pic: '',
        vod_remarks: ((b.ch && b.ch.length) || 0) + '章 · ' + (b.n || 0) + '段'
      });
    }
    return out;
  },

  二级: async function (ids) {
    var raw = this.vid || this.orId || (Array.isArray(ids) ? ids[0] : ids) || '';
    var bookId = String(raw).replace(/^book_/, '');
    var book = await rule._loadBook(bookId);
    var title = rule._pick(book.t, rule._lang);
    var chapters = book.ch || [];
    var urls = [];
    for (var j = 0; j < chapters.length; j++) {
      var ct = rule._pick(chapters[j].t, rule._lang) || ('第' + (j + 1) + '章');
      ct = ct.replace(/[#$]/g, ' ');
      urls.push(ct + '$' + bookId + '@@' + j);
    }
    return {
      vod_id: bookId,
      vod_name: title,
      vod_pic: '',
      vod_remarks: chapters.length + '章',
      vod_content: '艾莫图书馆 · 少女前线剧情档案（共 ' + chapters.length + ' 章）',
      vod_play_from: '剧情',
      vod_play_url: urls.join('#')
    };
  },

  lazy: async function (flag, id) {
    var m = String(id).match(/^(.+)@@(\d+)$/);
    if (!m) return { parse: 0, url: 'novel://' + JSON.stringify({ title: '提示', content: '章节地址无效' }) };
    var bookId = m[1];
    var idx = parseInt(m[2], 10);
    var book = await rule._loadBook(bookId);
    var ch = (book.ch || [])[idx];
    if (!ch) return { parse: 0, url: 'novel://' + JSON.stringify({ title: '提示', content: '章节不存在' }) };

    var chTitle = rule._pick(ch.t, rule._lang) || ('第' + (idx + 1) + '章');
    var lines = [];
    var l = ch.l || [];
    // row 结构：[类型, 序号, 英文, 中文, 日文, 韩文]
    // 语言下标映射：_lang 0=中文→row[3]，1=英文→row[2]，2=日文→row[4]，3=韩文→row[5]
    var langIdx = [3, 2, 4, 5][rule._lang];
    if (langIdx === undefined) langIdx = 3;
    for (var k = 0; k < l.length; k++) {
      var row = l[k];
      if (!row || row.length < 3) continue;
      var v = row[langIdx];
      if (v === undefined || v === null || v === '') v = row[2];
      v = String(v || '').trim();
      if (v) lines.push(v);
    }
    var content = lines.join('\n\n');
    if (!content) content = '（本章暂无文本内容）';
    return { parse: 0, url: 'novel://' + JSON.stringify({ title: chTitle, content: content }) };
  }
};
