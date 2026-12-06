/*
@header({
  类型: '小说',
  title: '小说阅读网',
  lang: 'ds',
  searchable: 2,
  filterable: 0,
  quickSearch: 0
})
*/

var rule = {
  类型: '小说',
  title: '小说阅读网',
  version: '1.0.0',
  host: 'https://www.readnovel.com',
  homeUrl: '/',
  url: '/category/fyclass_f1_f1_f1_f1_f1_0_fypage',
  searchUrl: '/so/**',
  searchable: 2,
  quickSearch: 0,
  filterable: 0,
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36',
    Referer: 'https://www.readnovel.com/'
  },
  timeout: 10000,
  class_name: '现代言情&古代言情&浪漫青春&玄幻言情&仙侠奇缘&悬疑&科幻空间&游戏竞技&短篇小说&轻小说',
  class_url: '30020&30013&30031&30001&30008&30036&30042&30050&30083&30055',
  limit: 20,
  double: false,

  推荐: '.type-new-list li;h4 a&&Text;img&&src;p&&Text;h4 a&&href',
  一级: '.right-book-list li;h3 a&&Text;.book-img img&&src;.intro&&Text;h3 a&&href',
  二级: {
    title: '.book-title&&Text;.book-tags&&Text',
    img: '.book-img img&&src',
    desc: '.book-tags&&Text;.book-update-time&&Text;.book-author&&Text;.book-total&&Text;.intro&&Text',
    content: '.intro&&Text',
    tabs: '.catalog-content-wrap .volume',
    tab_text: 'h3&&Text',
    lists: '.volume:eq(#id) li a',
    list_text: 'body&&Text',
    list_url: 'a&&href'
  },
  搜索: '#result-list .book-img-text li;h4 a&&Text;.book-img-box img&&src;.intro&&Text;h4 a&&href',

  play_parse: true,
  play_json: [],
  lazy: async function (flag, id) {
    let chapterUrl = String(id || this.input || '').trim();
    if (!chapterUrl) {
      return { parse: 0, url: 'novel://' + JSON.stringify({ title: '章节', content: '' }) };
    }
    if (chapterUrl.indexOf('//') === 0) {
      chapterUrl = 'https:' + chapterUrl;
    } else if (chapterUrl.indexOf('/') === 0) {
      chapterUrl = this.host + chapterUrl;
    }
    const html = await request(chapterUrl, { headers: this.headers });
    const title = pdfh(html, '.j_chapterName&&Text') || '章节';
    let content = pdfh(html, '.ywskythunderfont&&Text') || '';
    content = String(content)
      .replace(/window\.fkp\s*=\s*[\s\S]*$/, '')
      .replace(/\s+$/, '')
      .trim();
    return {
      parse: 0,
      url: 'novel://' + JSON.stringify({ title: String(title).trim(), content })
    };
  }
};
