/*
@header({
  title: '一起看影院',
  '类型': '影视',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds'
})
*/

var rule = {};
rule.title = "一起看影院";
rule.类型 = '影视';
rule.host = 'https://www.tunziyuan.com';
rule.url = '/search.php?page=fypage&searchtype=5&fyfilter';
rule.filter_url = 'tid={{fl.class}}&order={{fl.order}}&area={{fl.area}}&year={{fl.year}}';
rule.filterable = 1;
rule.filter = {"1": [{"key": "class", "name": "类型", "value": [{"n": "全部", "v": "1"}, {"n": "动作片", "v": "5"}, {"n": "爱情片", "v": "6"}, {"n": "科幻片", "v": "7"}, {"n": "恐怖片", "v": "8"}, {"n": "战争片", "v": "9"}, {"n": "喜剧片", "v": "10"}, {"n": "纪录片", "v": "11"}, {"n": "剧情片", "v": "12"}, {"n": "悬疑片", "v": "28"}, {"n": "犯罪片", "v": "29"}, {"n": "电影解说", "v": "59"}]}, {"key": "area", "name": "地区", "value": [{"n": "全部", "v": ""}, {"n": "大陆", "v": "大陆"}, {"n": "香港", "v": "香港"}, {"n": "台湾", "v": "台湾"}, {"n": "欧美", "v": "欧美"}, {"n": "日本", "v": "日本"}, {"n": "韩国", "v": "韩国"}, {"n": "泰国", "v": "泰国"}, {"n": "其他", "v": "其他"}]}, {"key": "year", "name": "年份", "value": [{"n": "全部", "v": ""}, {"n": "2026", "v": "2026"}, {"n": "2025", "v": "2025"}, {"n": "2024", "v": "2024"}, {"n": "2023", "v": "2023"}, {"n": "2022", "v": "2022"}, {"n": "2021", "v": "2021"}, {"n": "2020", "v": "2020"}, {"n": "2019", "v": "2019"}, {"n": "2018", "v": "2018"}, {"n": "2017", "v": "2017"}, {"n": "2016", "v": "2016"}, {"n": "2015", "v": "2015"}, {"n": "2014", "v": "2014"}, {"n": "2013", "v": "2013"}]}, {"key": "order", "name": "排序", "value": [{"n": "最新", "v": "time"}, {"n": "最热", "v": "hit"}, {"n": "推荐", "v": "commend"}]}], "2": [{"key": "class", "name": "类型", "value": [{"n": "全部", "v": "2"}, {"n": "国产剧", "v": "13"}, {"n": "港剧", "v": "14"}, {"n": "欧美剧", "v": "15"}, {"n": "韩剧", "v": "16"}, {"n": "台湾剧", "v": "32"}, {"n": "日本剧", "v": "33"}, {"n": "海外剧", "v": "34"}, {"n": "泰剧", "v": "42"}, {"n": "亚洲剧", "v": "60"}]}, {"key": "area", "name": "地区", "value": [{"n": "全部", "v": ""}, {"n": "大陆", "v": "大陆"}, {"n": "香港", "v": "香港"}, {"n": "台湾", "v": "台湾"}, {"n": "欧美", "v": "欧美"}, {"n": "日本", "v": "日本"}, {"n": "韩国", "v": "韩国"}, {"n": "泰国", "v": "泰国"}, {"n": "其他", "v": "其他"}]}, {"key": "year", "name": "年份", "value": [{"n": "全部", "v": ""}, {"n": "2026", "v": "2026"}, {"n": "2025", "v": "2025"}, {"n": "2024", "v": "2024"}, {"n": "2023", "v": "2023"}, {"n": "2022", "v": "2022"}, {"n": "2021", "v": "2021"}, {"n": "2020", "v": "2020"}, {"n": "2019", "v": "2019"}, {"n": "2018", "v": "2018"}, {"n": "2017", "v": "2017"}, {"n": "2016", "v": "2016"}, {"n": "2015", "v": "2015"}, {"n": "2014", "v": "2014"}, {"n": "2013", "v": "2013"}]}, {"key": "order", "name": "排序", "value": [{"n": "最新", "v": "time"}, {"n": "最热", "v": "hit"}, {"n": "推荐", "v": "commend"}]}], "3": [{"key": "class", "name": "类型", "value": [{"n": "全部", "v": "3"}, {"n": "国产综艺", "v": "45"}, {"n": "日韩综艺", "v": "46"}, {"n": "港台综艺", "v": "47"}, {"n": "欧美综艺", "v": "48"}]}, {"key": "area", "name": "地区", "value": [{"n": "全部", "v": ""}, {"n": "大陆", "v": "大陆"}, {"n": "香港", "v": "香港"}, {"n": "台湾", "v": "台湾"}, {"n": "欧美", "v": "欧美"}, {"n": "日本", "v": "日本"}, {"n": "韩国", "v": "韩国"}, {"n": "泰国", "v": "泰国"}, {"n": "其他", "v": "其他"}]}, {"key": "year", "name": "年份", "value": [{"n": "全部", "v": ""}, {"n": "2026", "v": "2026"}, {"n": "2025", "v": "2025"}, {"n": "2024", "v": "2024"}, {"n": "2023", "v": "2023"}, {"n": "2022", "v": "2022"}, {"n": "2021", "v": "2021"}, {"n": "2020", "v": "2020"}, {"n": "2019", "v": "2019"}, {"n": "2018", "v": "2018"}, {"n": "2017", "v": "2017"}, {"n": "2016", "v": "2016"}, {"n": "2015", "v": "2015"}, {"n": "2014", "v": "2014"}, {"n": "2013", "v": "2013"}]}, {"key": "order", "name": "排序", "value": [{"n": "最新", "v": "time"}, {"n": "最热", "v": "hit"}, {"n": "推荐", "v": "commend"}]}], "4": [{"key": "class", "name": "类型", "value": [{"n": "全部", "v": "4"}, {"n": "国产动漫", "v": "49"}, {"n": "日韩动漫", "v": "50"}, {"n": "欧美动漫", "v": "51"}, {"n": "动漫电影", "v": "52"}, {"n": "港台动漫", "v": "53"}, {"n": "海外动漫", "v": "54"}]}, {"key": "area", "name": "地区", "value": [{"n": "全部", "v": ""}, {"n": "大陆", "v": "大陆"}, {"n": "香港", "v": "香港"}, {"n": "台湾", "v": "台湾"}, {"n": "欧美", "v": "欧美"}, {"n": "日本", "v": "日本"}, {"n": "韩国", "v": "韩国"}, {"n": "泰国", "v": "泰国"}, {"n": "其他", "v": "其他"}]}, {"key": "year", "name": "年份", "value": [{"n": "全部", "v": ""}, {"n": "2026", "v": "2026"}, {"n": "2025", "v": "2025"}, {"n": "2024", "v": "2024"}, {"n": "2023", "v": "2023"}, {"n": "2022", "v": "2022"}, {"n": "2021", "v": "2021"}, {"n": "2020", "v": "2020"}, {"n": "2019", "v": "2019"}, {"n": "2018", "v": "2018"}, {"n": "2017", "v": "2017"}, {"n": "2016", "v": "2016"}, {"n": "2015", "v": "2015"}, {"n": "2014", "v": "2014"}, {"n": "2013", "v": "2013"}]}, {"key": "order", "name": "排序", "value": [{"n": "最新", "v": "time"}, {"n": "最热", "v": "hit"}, {"n": "推荐", "v": "commend"}]}], "30": [{"key": "class", "name": "类型", "value": [{"n": "全部", "v": "30"}, {"n": "抖音短剧", "v": "43"}, {"n": "快手短剧", "v": "44"}]}, {"key": "area", "name": "地区", "value": [{"n": "全部", "v": ""}, {"n": "大陆", "v": "大陆"}, {"n": "香港", "v": "香港"}, {"n": "台湾", "v": "台湾"}, {"n": "欧美", "v": "欧美"}, {"n": "日本", "v": "日本"}, {"n": "韩国", "v": "韩国"}, {"n": "泰国", "v": "泰国"}, {"n": "其他", "v": "其他"}]}, {"key": "year", "name": "年份", "value": [{"n": "全部", "v": ""}, {"n": "2026", "v": "2026"}, {"n": "2025", "v": "2025"}, {"n": "2024", "v": "2024"}, {"n": "2023", "v": "2023"}, {"n": "2022", "v": "2022"}, {"n": "2021", "v": "2021"}, {"n": "2020", "v": "2020"}, {"n": "2019", "v": "2019"}, {"n": "2018", "v": "2018"}, {"n": "2017", "v": "2017"}, {"n": "2016", "v": "2016"}, {"n": "2015", "v": "2015"}, {"n": "2014", "v": "2014"}, {"n": "2013", "v": "2013"}]}, {"key": "order", "name": "排序", "value": [{"n": "最新", "v": "time"}, {"n": "最热", "v": "hit"}, {"n": "推荐", "v": "commend"}]}]};
rule.filter_def = {"1": {"class": "1", "area": "", "year": "", "order": "time"}, "2": {"class": "2", "area": "", "year": "", "order": "time"}, "3": {"class": "3", "area": "", "year": "", "order": "time"}, "4": {"class": "4", "area": "", "year": "", "order": "time"}, "30": {"class": "30", "area": "", "year": "", "order": "time"}};
rule.class_name = '电影&电视剧&综艺&动漫&短剧';
rule.class_url = '1&2&3&4&30';
rule.searchUrl = '/search.php?searchword=**&page=fypage';
rule.searchable = 2;
rule.quickSearch = 0;
rule.play_parse = true;
rule.推荐 = '*';
rule.一级 = 'li.fed-list-item;a.fed-list-title&&Text;a.fed-list-pics&&data-original;.fed-list-remarks&&Text;a.fed-list-title&&href';
rule.二级 = async function () {
	try {
		const html = await request(this.input);
		const meta = {};
		let m;
		const ogRe = /<meta\s+property="og:([^"]+)"\s+content="([^"]*)"/g;
		while ((m = ogRe.exec(html)) !== null) {
			meta[m[1]] = m[2];
		}
		let name = '';
		const ogTitle = meta['title'] || '';
		let mm = ogTitle.match(/《([^》]+)》/);
		if (mm) {
			name = mm[1].trim();
		} else if (ogTitle) {
			name = ogTitle.split('-')[0].trim();
		}
		if (!name) {
			mm = html.match(/<title>([^<]+)<\/title>/);
			if (mm) {
				name = mm[1].split('-')[0].replace(/[《》]/g, '').trim();
			}
		}
		const pic = meta['image'] || '';
		const area = meta['video:area'] || '';
		const lang = meta['video:language'] || '';
		const typeName = meta['video:class'] || '';
		const director = meta['video:director'] || '';
		const actor = meta['video:actor'] || '';
		let content = meta['description'] || '';
		if (!content) {
			const mc = html.match(/<meta name="description" content="([^"]*)"/);
			if (mc) content = mc[1];
		}
		const bodyText = html.replace(/<[^>]+>/g, ' ');
		let year = '';
		mm = bodyText.match(/[（(]\s*(\d{4})\s*[）)]/);
		if (mm) {
			year = mm[1];
		} else {
			mm = bodyText.match(/\b(19\d{2}|20\d{2})\b/);
			if (mm) year = mm[1];
		}
		let remarks = '';
		mm = html.match(/fed-list-remarks[^>]*>([^<]+)<\/span>/);
		if (mm && mm[1].trim()) {
			remarks = mm[1].trim();
		}
		if (!remarks) {
			const pats = [
				/更新至第?\s*[\d]+集/, /更新第?\s*[\d]+集/, /连载至\s*[\d]+集/,
				/更新至[\d]+[期年月]/, /全[\d]+集/,
				/已完结|全集|正片|HD中字|HD国语|TC中字|抢先版|高清|超清/
			];
			for (let i = 0; i < pats.length; i++) {
				const r2 = bodyText.match(pats[i]);
				if (r2) { remarks = r2[0]; break; }
			}
		}
		const tabNames = [];
		const dtRe = /<dt[^>]*class="[^"]*tabt3[^"]*"[^>]*>([\s\S]*?)<\/dt>/g;
		let dm;
		while ((dm = dtRe.exec(html)) !== null) {
			const spRe = /<span[^>]*>([\s\S]*?)<\/span>/g;
			let sm;
			while ((sm = spRe.exec(dm[1])) !== null) {
				let nm = sm[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
				nm = nm.replace(/\s*\d+集$/, '').trim();
				if (nm) tabNames.push(nm);
			}
		}
		const groups = [];
		const ddRe = /<dd[^>]*id="(playList\d+)"[^>]*>([\s\S]*?)<\/dd>/g;
		let ddm;
		while ((ddm = ddRe.exec(html)) !== null) {
			const eps = [];
			const aRe = /<a[^>]*href="(\/zyplay\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
			let am;
			while ((am = aRe.exec(ddm[2])) !== null) {
				let epName = am[2].replace(/<[^>]+>/g, '').trim() || '播放';
				let epUrl = am[1];
				if (epUrl.indexOf('http') !== 0) {
					epUrl = HOST + epUrl;
				}
				eps.push([epName, epUrl]);
			}
			if (eps.length) groups.push(eps);
		}
		const playFrom = [];
		const playUrls = [];
		const numOf = (s) => { const m2 = String(s).match(/(\d+)/); return m2 ? parseInt(m2[1], 10) : -1; };
		for (let i = 0; i < groups.length; i++) {
			let eps = groups[i];
			const nums = [];
			const others = [];
			for (let j = 0; j < eps.length; j++) {
				if (numOf(eps[j][0]) > 0) nums.push(eps[j]); else others.push(eps[j]);
			}
			nums.sort((a, b) => numOf(a[0]) - numOf(b[0]));
			eps = nums.concat(others);
			const parts = [];
			for (let k = 0; k < eps.length; k++) parts.push(eps[k][0] + '$' + eps[k][1]);
			playFrom.push(tabNames[i] || ('线路' + (i + 1)));
			playUrls.push(parts.join('#'));
		}
		const vid = (this.input.match(/zyvod\/(\d+)/) || [])[1] || '';
		const vod = {
			vod_id: vid,
			vod_name: name || ('视频' + vid),
			vod_pic: pic,
			type_name: typeName,
			vod_year: year,
			vod_area: area,
			vod_lang: lang,
			vod_director: director,
			vod_actor: actor,
			vod_remarks: remarks,
			vod_content: content,
			vod_play_from: playFrom.join('$$$') || '默认',
			vod_play_url: playUrls.join('$$$'),
		};
		return vod;
	} catch (e) {
		if (log) log('二级错误: ' + (e && e.message));
		throw e;
	}
};
rule.搜索 = '*';
rule.lazy = async function () {
	try {
		const html = await request(this.input);
		let url = '';
		let m = html.match(/var\s+now\s*=\s*"([^"]+)"/);
		if (m) {
			url = m[1].replace(/\\\//g, '/').trim();
		}
		if (!url) {
			m = html.match(/"url"\s*:\s*"([^"]+\.(?:m3u8|mp4)[^"]*)"/);
			if (m) {
				url = m[1].replace(/\\\//g, '/').trim();
			}
		}
		if (url) {
			return { parse: 0, jx: 0, url: url, header: { 'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1', 'Referer': HOST + '/' } };
		}
		return { parse: 1, jx: 1, url: this.input };
	} catch (e) {
		return { parse: 1, jx: 1, url: this.input };
	}
};
rule.headers = {'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1', 'Accept-Language': 'zh-CN,zh;q=0.9'};
