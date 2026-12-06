/**
 * 艾莫图书馆 · 少女前线全系列剧情
 * 数据来源：elmolibrary.com 静态数据
 *  - 书单：首页 boot-*.js 内联三段 —— TL.lib(少前1/2) + NC_LIB(云图计划) + RC_LIB(逆向坍塌)，共 408 本
 *  - 正文：/data/b/<bookId>.js 的 TL.book({...})，ch[].l 为四语对照数组
 * 语言偏好：_lang 0=中文 1=英文 2=日文 3=韩文（缺失回退英文）
 */
var rule = {
  类型: '小说',
  title: '少女前线剧情',
  version: '1.4.0',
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
  class_name: '少前1主线&少前1活动&少前1支线&少前2主线&少前2活动&少前2支线&少前2人形&少前2其他&云图主线&云图活动&云图宿舍&云图其他&逆向坍塌主线&逆向坍塌支线&逆向坍塌其他',
  class_url: 'gfl1-main&gfl1-event&gfl1-side&gfl2-main&gfl2-event&gfl2-side&gfl2-doll&gfl2-other&nc-main&nc-event&nc-dorm&nc-other&rc-main&rc-side&rc-other',
  _lang: 0,
  _lib: null,

  // 括号配对提取（跳过字符串内容）；from 可为起始括号之前的任意位置
  _slice: function (src, from) {
    var i = from;
    // 向前找到第一个 [ { 或 (
    while (i < src.length && '[{('.indexOf(src.charAt(i)) < 0) i++;
    if (i >= src.length) return '';
    var open = src.charAt(i);
    var close = open === '[' ? ']' : (open === '{' ? '}' : ')');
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

  // JS 对象字面量 → JSON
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
        // 双引号字符串：内部 \" 是合法转义，需完整保留；遇到未转义的 " 才结束
        out += c;
        i++;
        while (i < n) {
          var e = text.charAt(i);
          if (e === '\\') {
            var en = text.charAt(i + 1);
            if (en === '"') { out += '\\"'; i += 2; continue; }
            if (en === '\\') { out += '\\\\'; i += 2; continue; }
            if (en === 'n') { out += '\\n'; i += 2; continue; }
            if (en === 'r') { out += '\\r'; i += 2; continue; }
            if (en === 't') { out += '\\t'; i += 2; continue; }
            out += '\\\\' + en;
            i += 2;
            continue;
          }
          if (e === '"') { out += e; i++; break; }
          if (e === '\n') { out += '\\n'; i++; continue; }
          if (e === '\r') { out += '\\r'; i++; continue; }
          if (e === '\t') { out += '\\t'; i++; continue; }
          if (e < ' ') { out += '\\u' + e.charCodeAt(0).toString(16); i++; continue; }
          out += e;
          i++;
        }
        continue;
      }
      if (c === '!' && text.charAt(i + 1) === '0') { out += 'true'; i += 2; continue }
      if (c === '!' && text.charAt(i + 1) === '1') { out += 'false'; i += 2; continue }
      out += c;
      i++;
    }
    out = rule._quoteKeys(out);
    out = out.replace(/,\s*([\]}])/g, '$1');
    return out;
  },

  // 给未加引号的键补引号；必须在字符串之外操作，否则会误伤 "Chapter 1, Prologue: Ambush"
  _quoteKeys: function (text) {
    var out = '';
    var inStr = false, esc = false;
    var n = text.length;
    for (var i = 0; i < n; i++) {
      var c = text.charAt(i);
      if (inStr) {
        out += c;
        if (esc) { esc = false; continue; }
        if (c === '\\') { esc = true; continue; }
        if (c === '"') inStr = false;
        continue;
      }
      if (c === '"') { inStr = true; out += c; continue; }
      // 在字符串外：尝试匹配  {key:  或  ,key:
      if (c === '{' || c === ',') {
        out += c;
        var j = i + 1;
        while (j < n && (text.charAt(j) === ' ' || text.charAt(j) === '\n' || text.charAt(j) === '\t')) {
          out += text.charAt(j);
          j++;
        }
        var km = text.slice(j).match(/^([A-Za-z_$][A-Za-z0-9_$]*)\s*:/);
        if (km) {
          out += '"' + km[1] + '"' + text.slice(j + km[1].length, j + km[0].length);
          i = j + km[0].length - 1;
        } else {
          i = j - 1;
        }
        continue;
      }
      out += c;
    }
    return out;
  },

  // 书单由三段内联数据组成，逐段提取合并
  _loadLib: async function () {
    if (rule._lib && rule._lib.length) return rule._lib;
    var html = await request(rule.host + '/', { headers: rule.headers });
    var m = String(html || '').match(/boot-[a-z0-9]+\.js/);
    if (!m) throw new Error('未找到 boot 脚本');
    var js = String(await request(rule.host + '/' + m[0], { headers: rule.headers }) || '');

    var books = [];
    // 少前1 + 少前2
    var at1 = js.indexOf('TL.lib(');
    if (at1 >= 0) {
      var t1 = rule._slice(js, js.indexOf('[', at1));
      if (t1) books = books.concat(JSON.parse(rule._toJson(t1)));
    }
    // 云图计划
    var at2 = js.indexOf('window.NC_LIB=');
    if (at2 >= 0) {
      var t2 = rule._slice(js, at2);
      if (t2) books = books.concat(JSON.parse(rule._toJson(t2)));
    }
    // 逆向坍塌
    var at3 = js.indexOf('window.RC_LIB=');
    if (at3 >= 0) {
      var t3 = rule._slice(js, at3);
      if (t3) books = books.concat(JSON.parse(rule._toJson(t3)));
    }
    if (!books.length) throw new Error('书单提取失败');
    rule._lib = books;
    return books;
  },

  _loadBook: async function (bookId) {
    var text = String(await request(rule.host + '/data/b/' + bookId + '.js', { headers: rule.headers }) || '');
    var at = text.indexOf('TL.book(');
    if (at < 0) throw new Error('书籍数据缺失');
    var argText = rule._slice(text, text.indexOf('(', at));
    return JSON.parse(rule._toJson(argText.slice(1, -1)));
  },

  // 云图计划的正文不在 book 文件里，而是按语言分 4 个分片：
  //   /data/nc/f_cn.js, f_cn.1.js, f_cn.2.js, f_cn.3.js
  // 每个文件执行 TL.ncfind(语言, 键数组, 文本数组)，键格式为 "书序.章序.段序"。
  _ncCache: null,
  _loadNcText: async function (lang) {
    var key = 'cn';
    if (rule._lang === 1) key = 'en';
    else if (rule._lang === 2) key = 'ja';
    else if (rule._lang === 3) key = 'ko';
    if (rule._ncCache && rule._ncCache.lang === key) return rule._ncCache.map;

    var keys = [];
    var texts = [];
    for (var part = 0; part < 6; part++) {
      var p = part === 0
        ? '/data/nc/f_' + key + '.js'
        : '/data/nc/f_' + key + '.' + part + '.js';
      var body;
      try {
        body = String(await request(rule.host + p, { headers: rule.headers }) || '');
      } catch (e) { break; }
      if (!body || body.indexOf('TL.ncfind') < 0) break;

      // 从 TL.ncfind( 后提取两个数组
      var at = body.indexOf('TL.ncfind(');
      var p1 = body.indexOf(',', at);           // 语言参数后
      var arr1 = rule._slice(body, p1);          // 键数组
      var after1 = body.indexOf(arr1, p1) + arr1.length;
      var arr2 = rule._slice(body, after1);      // 文本数组
      if (!arr1 || !arr2) break;
      var ks = JSON.parse(rule._toJson(arr1));
      var ts = JSON.parse(rule._toJson(arr2));
      keys = keys.concat(ks);
      texts = texts.concat(ts);
    }
    if (!keys.length) throw new Error('云图正文加载失败');

    var map = {};
    for (var i = 0; i < keys.length; i++) map[keys[i]] = texts[i];
    rule._ncCache = { lang: key, map: map };
    return map;
  },

  // 云图计划：书序是 NC_LIB 数组内的相对下标（不是合并后总表下标）
  _ncBookIndex: null,
  _ncIndex: async function () {
    if (rule._ncBookIndex) return rule._ncBookIndex;
    var html = await request(rule.host + '/', { headers: rule.headers });
    var m = String(html || '').match(/boot-[a-z0-9]+\.js/);
    if (!m) throw new Error('未找到 boot 脚本');
    var js = String(await request(rule.host + '/' + m[0], { headers: rule.headers }) || '');
    var at = js.indexOf('window.NC_LIB=');
    if (at < 0) throw new Error('未找到 NC_LIB');
    var arr = rule._slice(js, at);
    var ncBooks = JSON.parse(rule._toJson(arr));
    var idx = {};
    for (var i = 0; i < ncBooks.length; i++) idx[ncBooks[i].id] = i;
    rule._ncBookIndex = idx;
    return idx;
  },

  // 云图章节节点表：/data/nc/nodes.js → window.NC_NODES[bookId]
  _ncNodes: null,
  _loadNcNodes: async function () {
    if (rule._ncNodes) return rule._ncNodes;
    var text = String(await request(rule.host + '/data/nc/nodes.js', { headers: rule.headers }) || '');
    var at = text.indexOf('window.NC_NODES=');
    if (at < 0) throw new Error('云图节点表缺失');
    var objText = rule._slice(text, at);
    if (!objText) throw new Error('云图节点表提取失败');
    rule._ncNodes = JSON.parse(rule._toJson(objText));
    return rule._ncNodes;
  },

  // t / ch[].t 顺序：[英文, 中文, 日文, 韩文]
  // _lang 0=中文→1，1=英文→0，2=日文→2，3=韩文→3
  // 目标语言为空时依次回退，最后取任意非空值（部分章节只有编号，如 ["","51021","",""]）
  _pick: function (arr, lang) {
    if (!arr || !arr.length) return '';
    var order = [[1, 0, 2, 3], [0, 1, 2, 3], [2, 0, 1, 3], [3, 0, 1, 2]][lang] || [1, 0, 2, 3];
    for (var i = 0; i < order.length; i++) {
      var v = arr[order[i]];
      if (v !== undefined && v !== null && String(v).trim() !== '') return String(v).trim();
    }
    return '';
  },

  一级: async function (tid, pg, filter, extend) {
    var books = await rule._loadLib();
    var parts = String(tid || 'gfl1-main').split('-');
    var g = parts[0], c = parts[1];
    var list = [];
    for (var i = 0; i < books.length; i++) {
      if (books[i].g === g && books[i].c === c) list.push(books[i]);
    }
    list.sort(function (a, b) { return (a.o || 0) - (b.o || 0); });
    var out = [];
    for (var j = 0; j < list.length; j++) {
      var b = list[j];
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

    // 云图计划的章节在 nodes.js 里，book 文件只有章节标题
    var chapters = book.ch || [];
    if (book.g === 'nc') {
      var nodes = await rule._loadNcNodes();
      var nodeList = nodes[bookId];
      if (nodeList && nodeList.length) {
        // nodes 的条目顺序与 book.ch 对应；节点 [节点ID, 编号, 场景, 序号]
        chapters = [];
        for (var n = 0; n < nodeList.length; n++) {
          var nt = (book.ch && book.ch[n] && book.ch[n].t) || ['', nodeList[n][1]];
          chapters.push({ t: nt, no: nodeList[n][3] });
        }
      }
    }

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
    if (!ch && book.g !== 'nc') {
      return { parse: 0, url: 'novel://' + JSON.stringify({ title: '提示', content: '章节不存在' }) };
    }

    var chTitle = rule._pick(ch && ch.t, rule._lang) || ('第' + (idx + 1) + '章');
    var lines = [];

    if (book.g === 'nc') {
      // 云图计划：正文按 "书序.章序.段序" 存在语言分片里
      var ncIdx = await rule._ncIndex();
      var bookNo = ncIdx[bookId];
      if (bookNo === undefined) throw new Error('云图书序缺失');
      var nodes = await rule._loadNcNodes();
      var nodeList = nodes[bookId] || [];
      // 章序使用节点的「序号-1」
      var chNo = nodeList[idx] ? (nodeList[idx][3] - 1) : idx;
      var textMap = await rule._loadNcText();
      for (var s = 0; s < 500; s++) {
        var v = textMap[bookNo + '.' + chNo + '.' + s];
        if (v === undefined) break;
        v = String(v || '').trim();
        if (v) lines.push(v);
      }
    } else {
      var l = ch.l;
      // sc 字段是「行号 → 配图路径」映射，如 {"2":"/rc/img/cg/secretfile_area4.webp"}
      var sc = ch.sc || {};
      // 部分支线书（装扮故事等）的正文按章拆成独立文件：/data/b/<bookId>/<idx>.js
      // 格式为 TL.part("id", 章号, {t, sp, l})
      if (!l) {
        try {
          var partText = String(await request(rule.host + '/data/b/' + bookId + '/' + idx + '.js', { headers: rule.headers }) || '');
          if (partText.indexOf('TL.part(') >= 0) {
            var braceAt = partText.indexOf('{', partText.indexOf('TL.part('));
            var objText = rule._slice(partText, braceAt);
            if (objText) {
              var part = JSON.parse(rule._toJson(objText));
              l = part.l || [];
              if (part.sc && Object.keys(part.sc).length) sc = part.sc;
              if (!chTitle && part.t) chTitle = rule._pick(part.t, rule._lang);
            }
          }
        } catch (e) { /* 单章失败不阻断 */ }
      }
      l = l || [];
      // row 结构：[类型, 序号, 英文, 中文, 日文, 韩文]
      var langIdx = [3, 2, 4, 5][rule._lang];
      if (langIdx === undefined) langIdx = 3;
      for (var k = 0; k < l.length; k++) {
        var row = l[k];
        // 该行若有配图，先输出图片标记（阅读器按 ^@@IMG:x0x0@@url@@$ 渲染）
        var imgPath = sc[k] !== undefined ? sc[k] : sc[String(k)];
        if (imgPath) {
          var imgUrl = String(imgPath);
          if (imgUrl.charAt(0) === '/') imgUrl = rule.host + imgUrl;
          else if (imgUrl.indexOf('//') === 0) imgUrl = 'https:' + imgUrl;
          else if (!/^https?:/i.test(imgUrl)) imgUrl = rule.host + '/' + imgUrl;
          lines.push('@@IMG:0x0@@' + imgUrl + '@@');
        }
        if (!row || row.length < 3) continue;
        var t = row[langIdx];
        if (t === undefined || t === null || t === '') t = row[2];
        t = String(t || '').trim();
        if (t) lines.push(t);
      }
    }

    var content = lines.join('\n\n');
    if (!content) content = '（本章暂无文本内容）';
    return { parse: 0, url: 'novel://' + JSON.stringify({ title: chTitle, content: content }) };
  }
};
