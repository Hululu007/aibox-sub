/*
@header({
  类型: '影视',
  title: '稀饭动漫',
  lang: 'ds',
  searchable: 2,
  filterable: 1,
  quickSearch: 0
})
*/

var _xfApiHost = 'https://rzmsnqblptbceicadbyd.supabase.co';
var _xfWebHost = 'https://next.xifanacg.com';
var _xfApiKey = 'sb_publishable_aCb7uwyLN6H-sMjze4dRGA_2MDuROLF';

function _xfWebHeaders() {
  return {
    'User-Agent': 'Mozilla/5.0 (Linux; Android 12; Pixel 4) AppleWebKit/537.36 Chrome/124.0 Mobile Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
  };
}

function _xfApiHeaders() {
  return {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    'apikey': _xfApiKey,
    'Authorization': 'Bearer ' + _xfApiKey,
    'x-region': 'ap-southeast-1',
    'x-client-info': 'supabase-ssr/0.10.3 createBrowserClient',
    'Origin': _xfWebHost,
    'User-Agent': 'Mozilla/5.0'
  };
}

function _xfParseJson(value, message) {
  if (value && typeof value === 'object') return value;
  try {
    return JSON.parse(String(value || ''));
  } catch (e) {
    throw new Error(message || '稀饭动漫接口返回了无效 JSON');
  }
}

function _xfClean(value) {
  return String(value == null ? '' : value).replace(/[#$]/g, ' ').replace(/\s+/g, ' ').trim();
}

function _xfAbsolute(value) {
  var url = String(value || '').trim();
  if (!url) return '';
  if (/^https?:\/\//i.test(url)) return url;
  return _xfWebHost + (url.charAt(0) === '/' ? url : '/' + url);
}

function _xfDirect(value) {
  var url = String(value || '').trim();
  var path = url.split('?')[0].split('#')[0].toLowerCase();
  return /^(?:magnet:|ftp:|thunder:)/i.test(url)
    || ['.m3u8', '.mp4', '.flv', '.mkv', '.webm'].some(function (suffix) {
      return path.slice(-suffix.length) === suffix;
    });
}

function _xfJsonLd(html) {
  var docs = [];
  var re = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  var match;
  while ((match = re.exec(String(html || ''))) !== null) {
    try {
      var value = JSON.parse(match[1]);
      docs.push(value);
      if (value && Array.isArray(value['@graph'])) {
        value['@graph'].forEach(function (item) { docs.push(item); });
      }
    } catch (e) {}
  }
  return docs;
}

function _xfListFromJsonLd(html) {
  var docs = _xfJsonLd(html);
  var source = null;
  for (var i = 0; i < docs.length; i++) {
    if (docs[i] && docs[i]['@type'] === 'ItemList' && Array.isArray(docs[i].itemListElement)) {
      source = docs[i].itemListElement;
      break;
    }
  }
  if (!source) return [];
  return source.map(function (entry) {
    var item = entry && entry.item ? entry.item : entry;
    var idMatch = String(item && (item.url || item['@id']) || '').match(/\/anime\/(\d+)/);
    return {
      title: _xfClean(item && item.name),
      pic_url: String(item && item.image || ''),
      desc: _xfClean(item && item.datePublished || ''),
      content: _xfClean(item && item.description || ''),
      url: idMatch ? idMatch[1] : ''
    };
  }).filter(function (item) { return item.title && item.url; });
}

function _xfListFromLinks(html) {
  var text = String(html || '');
  var re = /href=["']\/anime\/(\d+)["'][^>]*aria-label=["']([^"']+)["']/gi;
  var seen = {};
  var items = [];
  var match;
  while ((match = re.exec(text)) !== null) {
    if (seen[match[1]]) continue;
    seen[match[1]] = true;
    items.push({ title: _xfClean(match[2]), pic_url: '', desc: '', content: '', url: match[1] });
  }
  return items;
}

function _xfListMap(html) {
  var map = {};
  _xfListFromJsonLd(html).forEach(function (item) {
    map[item.url] = item;
  });
  return map;
}

function _xfListFallback(html, descPrefix) {
  return _xfListFromJsonLd(html).map(function (item, index) {
    item.desc = _xfClean((descPrefix ? descPrefix(index) : '') || item.desc);
    return item;
  });
}

function _xfScheduleList(html, dayIndex) {
  var text = String(html || '');
  var start = text.indexOf('id="day-' + dayIndex + '"');
  if (start < 0) return [];
  var end = text.length;
  for (var i = 0; i < 7; i++) {
    if (i === dayIndex) continue;
    var next = text.indexOf('id="day-' + i + '"', start + 1);
    if (next >= 0 && next < end) end = next;
  }

  var dayNames = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
  var block = text.slice(start, end);
  var base = _xfListMap(html);
  var re = /href=["']\/anime\/(\d+)["']/gi;
  var seen = {};
  var items = [];
  var match;
  while ((match = re.exec(block)) !== null) {
    var id = match[1];
    if (seen[id]) continue;
    seen[id] = true;
    var anchorEnd = block.indexOf('</a>', match.index);
    var segment = block.slice(match.index, anchorEnd >= 0 ? anchorEnd + 4 : match.index + 5000);
    var episodeMatch = segment.match(/<div[^>]*class=["'][^"']*absolute inset-x-0 bottom-0[^"']*["'][^>]*>([^<]+)<\/div>/i);
    var titleMatch = segment.match(/aria-label=["']([^"']+)["']/i);
    var imageMatch = segment.match(/<img[^>]*src=["']([^"']+)["']/i);
    var source = base[id] || {};
    var episode = _xfClean(episodeMatch && episodeMatch[1]);
    var title = _xfClean(source.title || (titleMatch && titleMatch[1]));
    if (!title) continue;
    items.push({
      title: title,
      pic_url: String(source.pic_url || (imageMatch && imageMatch[1]) || '').replace(/&amp;/g, '&'),
      desc: dayNames[dayIndex] + (episode ? ' · ' + episode : ''),
      content: String(source.content || ''),
      url: id
    });
  }
  return items;
}

function _xfRankingList(html, kind) {
  var labels = {
    trending_week: '热度榜',
    rating: '评分榜',
    rising: '飙升榜',
    hidden_gem: '宝藏榜',
    danmaku_heat: '弹幕榜'
  };
  var text = String(html || '');
  var list = _xfListFromJsonLd(html);
  return list.map(function (item, index) {
    var marker = 'href="/anime/' + item.url + '"';
    var start = text.indexOf(marker);
    var segment = '';
    if (start >= 0) {
      var end = text.indexOf('</a>', start);
      segment = text.slice(start, end >= 0 ? end + 4 : start + 6000);
    }
    var scoreMatch = segment.match(/aria-label=["']评分\s*([^"']+)["']/i);
    var heatMatch = segment.match(/<\/svg>\s*([\d.]+\s*[kKmMwW万]?)\s*(?:<!--[\s\S]*?-->)?\s*(?:周热度|热度)/i);
    var notes = [(labels[kind] || '排行榜') + ' 第' + (index + 1) + '名'];
    if (scoreMatch) notes.push('评分 ' + _xfClean(scoreMatch[1]));
    if (heatMatch) notes.push('热度 ' + _xfClean(heatMatch[1]));
    item.desc = notes.join(' · ');
    return item;
  });
}

function _xfRecentList(html) {
  var text = String(html || '');
  var base = _xfListMap(html);
  var re = /<li[^>]*class=["'][^"']*\brelative\b[^"']*["'][^>]*>([\s\S]*?)<\/li>/gi;
  var seen = {};
  var items = [];
  var match;
  while ((match = re.exec(text)) !== null) {
    var block = match[1];
    var idMatch = block.match(/href=["']\/anime\/(\d+)["']/i);
    if (!idMatch || seen[idMatch[1]]) continue;
    var id = idMatch[1];
    seen[id] = true;
    var source = base[id] || {};
    var titleMatch = block.match(/<p[^>]*title=["']([^"']+)["']/i) || block.match(/aria-label=["']([^"']+)["']/i);
    var imageMatch = block.match(/<img[^>]*src=["']([^"']+)["']/i);
    var dateMatch = block.match(/aria-label=["']更新日期\s*([^"']+)["']/i);
    var scoreMatch = block.match(/aria-label=["']评分\s*([^"']+)["']/i);
    var episodeMatch = block.match(/<div[^>]*class=["'][^"']*absolute right-0 bottom-0[^"']*["'][^>]*>([^<]+)<\/div>/i);
    var notes = [];
    if (dateMatch) notes.push(_xfClean(dateMatch[1]));
    if (episodeMatch) notes.push(_xfClean(episodeMatch[1]));
    if (scoreMatch) notes.push('评分 ' + _xfClean(scoreMatch[1]));
    var title = _xfClean(source.title || (titleMatch && titleMatch[1]));
    if (!title) continue;
    items.push({
      title: title,
      pic_url: String(source.pic_url || (imageMatch && imageMatch[1]) || '').replace(/&amp;/g, '&'),
      desc: notes.join(' · ') || _xfClean(source.desc),
      content: String(source.content || ''),
      url: id
    });
  }
  return items;
}

function _xfMapAnime(item) {
  var total = Number(item && item.total_episodes || 0);
  var current = Number(item && item.current_episodes || 0);
  var state = item && item.is_finished ? '已完结' : '连载中';
  var episode = total ? current + '/' + total : (current ? '更新至' + current + '集' : state);
  var score = Number(item && item.bangumi_score || 0);
  var remark = episode + ' · ' + state + (score ? ' · ' + score + '分' : '');
  return {
    title: _xfClean(item && item.title),
    pic_url: String(item && item.cover_url || ''),
    desc: remark,
    content: _xfClean(item && item.description),
    url: String(item && item.id || '')
  };
}

async function _xfSearchApi(options) {
  options = options || {};
  var body = {
    search_term: String(options.keyword || ''),
    page_number: Math.max(1, parseInt(options.page, 10) || 1),
    items_per_page: 24,
    sort_by: String(options.sort || 'release_date'),
    sort_order: String(options.order || (options.sort === 'title' ? 'asc' : 'desc')),
    filter_type_id: null,
    filter_meta_tags: options.tags && options.tags.length ? options.tags : null,
    filter_is_finished: typeof options.finished === 'boolean' ? options.finished : null,
    filter_format: options.format || null,
    filter_release_year: options.year ? Number(options.year) : null,
    filter_only_published: true
  };
  var text = await request(_xfApiHost + '/rest/v1/rpc/search_animes', {
    method: 'POST',
    headers: _xfApiHeaders(),
    body: JSON.stringify(body)
  });
  var data = _xfParseJson(text, '稀饭动漫列表接口返回异常');
  if (!Array.isArray(data)) throw new Error('稀饭动漫列表接口未返回数组');
  return data.map(_xfMapAnime).filter(function (item) { return item.title && item.url; });
}

function _xfNextPayload(html) {
  var text = String(html || '');
  var re = /self\.__next_f\.push\(\[1,"((?:[^"\\]|\\.)*)"\]\)/g;
  var match;
  var payload = '';
  while ((match = re.exec(text)) !== null) {
    try {
      payload += JSON.parse('"' + match[1] + '"');
    } catch (e) {}
  }
  if (payload) return payload;
  return text.replace(/\\"/g, '"').replace(/\\\\/g, '\\');
}

function _xfExtractJsonValue(text, anchor) {
  var index = String(text || '').indexOf(anchor);
  if (index < 0) return null;
  var start = index + anchor.length;
  while (/\s/.test(text.charAt(start))) start++;
  var open = text.charAt(start);
  var close = open === '{' ? '}' : (open === '[' ? ']' : '');
  if (!close) return null;

  var depth = 0;
  var inString = false;
  var escaped = false;
  for (var i = start; i < text.length; i++) {
    var ch = text.charAt(i);
    if (inString) {
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') {
      inString = true;
      continue;
    }
    if (ch === open) depth++;
    else if (ch === close) {
      depth--;
      if (depth === 0) {
        try {
          return JSON.parse(text.slice(start, i + 1));
        } catch (e) {
          return null;
        }
      }
    }
  }
  return null;
}

function _xfDetailId(value) {
  var text = String(Array.isArray(value) ? value[0] : value || '');
  var match = text.match(/\/anime\/(\d+)/);
  if (match) return match[1];
  match = text.match(/(?:^|\D)(\d+)(?:\D|$)/);
  return match ? match[1] : '';
}

function _xfJoin(value) {
  if (Array.isArray(value)) return value.map(_xfClean).filter(Boolean).join(', ');
  return _xfClean(value);
}

function _xfEpisodeTitle(episode, index) {
  var number = Number(episode && episode.episode_number || index + 1);
  var title = _xfClean(episode && episode.title);
  if (episode && episode.kind === 'movie') return title || '剧场版';
  var prefix = '第' + number + '集';
  var numberedTitle = new RegExp('^第0*' + number + '集$');
  if (!title || numberedTitle.test(title) || title === String(number)) return prefix;
  return prefix + ' ' + title;
}

async function _xfResolveEpisode(episodeId) {
  var endpoint = _xfApiHost + '/functions/v1/issue-web-playback?forceFunctionRegion=ap-southeast-1';
  var actions = ['hls', 'fallback'];
  var lastError = '';
  for (var i = 0; i < actions.length; i++) {
    try {
      var text = await request(endpoint, {
        method: 'POST',
        headers: _xfApiHeaders(),
        body: JSON.stringify({ action: actions[i], episode_id: Number(episodeId) })
      });
      var data = _xfParseJson(text, '播放接口返回异常');
      if (data && data.ok !== false && data.url) return String(data.url);
      lastError = _xfClean(data && data.error || '播放地址为空');
    } catch (e) {
      lastError = String(e && e.message || e);
    }
  }
  throw new Error('稀饭动漫解析失败: ' + (lastError || '无可用播放线路'));
}

var rule = {
  类型: '影视',
  title: '稀饭动漫',
  version: '1.1.0',
  host: 'https://next.xifanacg.com',
  homeUrl: '/',
  url: '/browse?format=fyclass&page=fypage',
  searchUrl: '/search?q=**&page=fypage',
  headers: _xfWebHeaders(),
  timeout: 20000,
  searchable: 2,
  quickSearch: 0,
  filterable: 1,
  play_parse: true,
  play_json: [],
  limit: 24,
  double: false,
  class_name: '分类&周表&排行榜&更新',
  class_url: 'anime&weekly&rank&recent',
  filter: {
    anime: [
      {
        key: 'format',
        name: '形式',
        value: [
          { n: '全部', v: '' },
          { n: 'TV动画', v: 'tv' },
          { n: '剧场版', v: 'movie' },
          { n: 'OVA', v: 'ova' },
          { n: 'OAD', v: 'oad' },
          { n: 'Web动画', v: 'web' },
          { n: '其他', v: 'other' }
        ]
      },
      {
        key: 'finished',
        name: '状态',
        value: [
          { n: '全部', v: '' },
          { n: '连载中', v: '0' },
          { n: '已完结', v: '1' }
        ]
      },
      {
        key: 'year',
        name: '年份',
        value: [
          { n: '全部', v: '' },
          { n: '2026', v: '2026' },
          { n: '2025', v: '2025' },
          { n: '2024', v: '2024' },
          { n: '2023', v: '2023' },
          { n: '2022', v: '2022' },
          { n: '2021', v: '2021' },
          { n: '2020', v: '2020' },
          { n: '2019', v: '2019' },
          { n: '2018', v: '2018' },
          { n: '2017', v: '2017' },
          { n: '2016', v: '2016' },
          { n: '2015', v: '2015' },
          { n: '2014', v: '2014' },
          { n: '2013', v: '2013' },
          { n: '2012', v: '2012' },
          { n: '2011', v: '2011' },
          { n: '2010', v: '2010' },
          { n: '2009', v: '2009' },
          { n: '2008', v: '2008' },
          { n: '2007', v: '2007' },
          { n: '2006', v: '2006' },
          { n: '2005', v: '2005' },
          { n: '2004', v: '2004' },
          { n: '2003', v: '2003' },
          { n: '2002', v: '2002' },
          { n: '2001', v: '2001' },
          { n: '2000', v: '2000' }
        ]
      },
      {
        key: 'tag',
        name: '标签',
        value: [
          { n: '全部', v: '' },
          { n: '小说改', v: '小说改' },
          { n: '奇幻', v: '奇幻' },
          { n: '战斗', v: '战斗' },
          { n: '漫画改', v: '漫画改' },
          { n: '校园', v: '校园' },
          { n: '原创', v: '原创' },
          { n: '恋爱', v: '恋爱' },
          { n: '日常', v: '日常' },
          { n: '百合', v: '百合' },
          { n: '后宫', v: '后宫' },
          { n: '科幻', v: '科幻' },
          { n: '游戏改', v: '游戏改' },
          { n: '悬疑', v: '悬疑' },
          { n: '冒险', v: '冒险' },
          { n: '穿越', v: '穿越' },
          { n: '音乐', v: '音乐' },
          { n: '运动', v: '运动' },
          { n: '机战', v: '机战' },
          { n: '喜剧', v: '喜剧' },
          { n: '少年向', v: '少年向' },
          { n: '推理', v: '推理' },
          { n: '少女向', v: '少女向' },
          { n: '职场', v: '职场' },
          { n: '美食', v: '美食' },
          { n: '青年向', v: '青年向' }
        ]
      },
      {
        key: 'sort',
        name: '排序',
        value: [
          { n: '最新', v: 'release_date' },
          { n: '热度', v: 'view_count' },
          { n: '评分', v: 'bangumi_score' },
          { n: '标题', v: 'title' }
        ]
      }
    ],
    weekly: [
      {
        key: 'day',
        name: '星期',
        value: [
          { n: '今天', v: '' },
          { n: '周日', v: '6' },
          { n: '周一', v: '0' },
          { n: '周二', v: '1' },
          { n: '周三', v: '2' },
          { n: '周四', v: '3' },
          { n: '周五', v: '4' },
          { n: '周六', v: '5' }
        ]
      }
    ],
    rank: [
      {
        key: 'kind',
        name: '榜单',
        value: [
          { n: '热度', v: 'trending_week' },
          { n: '评分', v: 'rating' },
          { n: '飙升', v: 'rising' },
          { n: '宝藏', v: 'hidden_gem' },
          { n: '弹幕', v: 'danmaku_heat' }
        ]
      }
    ]
  },
  filter_def: {
    anime: { format: '', finished: '', year: '', tag: '', sort: 'release_date' },
    weekly: { day: '' },
    rank: { kind: 'trending_week' }
  },

  推荐: async function () {
    try {
      var html = await request(_xfWebHost + '/', { headers: _xfWebHeaders() });
      var items = _xfListFromJsonLd(html);
      if (items.length) return items;
    } catch (e) {}
    return _xfSearchApi({ page: 1, sort: 'release_date', order: 'desc' });
  },

  一级: async function (tid, page, ext) {
    ext = ext || {};
    var pageNumber = Math.max(1, parseInt(page, 10) || 1);
    if (tid === 'weekly') {
      if (pageNumber > 1) return [];
      var rawDay = String(ext.day == null ? '' : ext.day);
      var dayIndex = rawDay === '' ? (new Date().getDay() + 6) % 7 : parseInt(rawDay, 10);
      if (isNaN(dayIndex) || dayIndex < 0 || dayIndex > 6) dayIndex = 0;
      var scheduleHtml = await request(_xfWebHost + '/schedule', { headers: _xfWebHeaders() });
      var scheduleItems = _xfScheduleList(scheduleHtml, dayIndex);
      if (scheduleItems.length) return scheduleItems;
      var dayNames = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
      return _xfListFallback(scheduleHtml, function () { return dayNames[dayIndex]; });
    }
    if (tid === 'rank') {
      if (pageNumber > 1) return [];
      var allowedKinds = ['trending_week', 'rating', 'rising', 'hidden_gem', 'danmaku_heat'];
      var kind = String(ext.kind || 'trending_week');
      if (allowedKinds.indexOf(kind) < 0) kind = 'trending_week';
      var rankHtml = await request(_xfWebHost + '/rankings?kind=' + encodeURIComponent(kind), { headers: _xfWebHeaders() });
      return _xfRankingList(rankHtml, kind);
    }
    if (tid === 'recent') {
      if (pageNumber > 1) return [];
      var recentHtml = await request(_xfWebHost + '/recent', { headers: _xfWebHeaders() });
      var recentItems = _xfRecentList(recentHtml);
      if (recentItems.length) return recentItems;
      return _xfListFallback(recentHtml, function () { return '最近更新'; });
    }

    var format = String(ext.format || '');
    var finished = null;
    var finishedValue = ext.finished != null ? ext.finished : ext.state;
    if (String(finishedValue) === '0') finished = false;
    if (String(finishedValue) === '1') finished = true;
    var tags = [];
    if (Array.isArray(ext.tag)) tags = ext.tag;
    else if (ext.tag) tags = String(ext.tag).split(',');
    tags = tags.map(_xfClean).filter(Boolean);
    var year = String(ext.year || '');
    if (year && !/^\d{4}$/.test(year)) year = '';
    var sort = String(ext.sort || 'release_date');
    return _xfSearchApi({
      page: pageNumber,
      format: format,
      finished: finished,
      year: year,
      tags: tags,
      sort: sort,
      order: sort === 'title' ? 'asc' : 'desc'
    });
  },

  搜索: async function (wd, quick, page) {
    var keyword = _xfClean((this && this.KEY) || wd || '');
    if (!keyword) return [];
    return _xfSearchApi({ keyword: keyword, page: page, sort: 'relevance', order: 'desc' });
  },

  二级: async function (ids) {
    var id = _xfDetailId(ids);
    if (!id) throw new Error('稀饭动漫详情 ID 无效');
    var html = await request(_xfWebHost + '/anime/' + id, { headers: _xfWebHeaders() });
    var payload = _xfNextPayload(html);
    var anime = _xfExtractJsonValue(payload, '"anime":') || {};
    var sources = _xfExtractJsonValue(payload, '"sources":') || [];
    var docs = _xfJsonLd(html);
    var schema = {};
    for (var i = 0; i < docs.length; i++) {
      if (docs[i] && (docs[i]['@type'] === 'Movie' || docs[i]['@type'] === 'TVSeries')) {
        schema = docs[i];
        break;
      }
    }

    var from = [];
    var groups = [];
    (Array.isArray(sources) ? sources : []).forEach(function (source, sourceIndex) {
      var episodes = Array.isArray(source && source.episodes) ? source.episodes : [];
      var list = [];
      episodes.forEach(function (episode, episodeIndex) {
        if (!episode || !episode.id) return;
        var playId = 'xfplay:' + encodeURIComponent(JSON.stringify({
          source: String(source.code || ''),
          episode: Number(episode.id)
        }));
        list.push(_xfEpisodeTitle(episode, episodeIndex) + '$' + playId);
      });
      if (list.length) {
        from.push(_xfClean(source.name || source.code || ('线路' + (sourceIndex + 1))));
        groups.push(list.join('#'));
      }
    });

    var total = Number(anime.total_episodes || schema.numberOfEpisodes || 0);
    var current = Number(anime.current_episodes || 0);
    var remarks = anime.is_finished ? '已完结' : (current ? '更新至' + current + '集' : '连载中');
    if (total) remarks += ' · 共' + total + '集';
    return {
      vod_id: id,
      vod_name: String(anime.title || schema.name || ''),
      vod_pic: String(anime.cover_url || schema.image || ''),
      type_name: _xfJoin(anime.meta_tags || schema.genre),
      vod_remarks: remarks,
      vod_year: String(anime.release_year || String(schema.datePublished || '').slice(0, 4) || ''),
      vod_area: _xfJoin(schema.countryOfOrigin || ''),
      vod_actor: _xfJoin(anime.actors || ''),
      vod_director: _xfJoin(anime.director || ''),
      vod_content: String(anime.description || schema.description || ''),
      vod_play_from: from.join('$$$'),
      vod_play_url: groups.join('$$$')
    };
  },

  lazy: async function (flag, playUrl) {
    var raw = String(playUrl || (this && this.input) || '').trim();
    if (_xfDirect(raw)) return { parse: 0, url: raw, header: {} };
    if (raw.indexOf('xfplay:') !== 0) return { parse: 1, url: raw };
    var input = _xfParseJson(decodeURIComponent(raw.slice(7)), '播放参数损坏');
    if (!input.episode) throw new Error('播放参数缺少 episode_id');
    var url = await _xfResolveEpisode(input.episode);
    return { parse: 0, url: url, header: {} };
  }
};
