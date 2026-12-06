/*
@header({
  title: '漫闪',
  '类型': '影视',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds'
})
*/

var rule = {
    类型: '影视',
    title: '漫闪',
    version: '1.0.0',
    host: 'https://app.manshan.fun',
    url: '/app/tab/getList',
    searchUrl: '/app/video/search?keyWord=**',
    searchable: 2,
    filterable: 1,
    quickSearch: 0,
    play_parse: true,
    play_json: [],
    headers: {
        'User-Agent': 'Dart/3.11 (dart:io)'
    },
    class_name: '推荐&日漫&国漫&4K&分类&周表',
    class_url: '3740c6fc9f992bd660303d2a23f6ebb5&d1832ba165d0538f8c72ea09e84fd413&b7cbe964263375d9d825e452deb16a61&6ee3bcd148d1dcb98550d00b93232f24&cate&week',
    filter: {
        cate: [
            {key:'sort',name:'排序',value:[{n:'全部',v:'最新'},{n:'最新',v:'最新'},{n:'最热',v:'最热'},{n:'好评',v:'好评'}]},
            {key:'category',name:'分类',value:[{n:'全部',v:'全部'},{n:'国产动漫',v:'国产动漫'},{n:'日韩动漫',v:'日韩动漫'},{n:'港台动漫',v:'港台动漫'},{n:'欧美动漫',v:'欧美动漫'},{n:'动漫电影',v:'动漫电影'},{n:'国产剧',v:'国产剧'},{n:'欧美剧',v:'欧美剧'},{n:'韩剧',v:'韩剧'},{n:'港剧',v:'港剧'},{n:'日剧',v:'日剧'},{n:'其他',v:'其他'}]},
            {key:'genres',name:'类型',value:[{n:'全部',v:'全部'},{n:'喜剧',v:'喜剧'},{n:'动画',v:'动画'},{n:'短片',v:'短片'},{n:'家庭',v:'家庭'},{n:'儿童',v:'儿童'},{n:'奇幻',v:'奇幻'},{n:'剧情',v:'剧情'},{n:'运动',v:'运动'},{n:'科幻',v:'科幻'},{n:'动作',v:'动作'},{n:'爱情',v:'爱情'},{n:'歌舞',v:'歌舞'},{n:'音乐',v:'音乐'},{n:'悬疑',v:'悬疑'},{n:'冒险',v:'冒险'},{n:'战争',v:'战争'},{n:'历史',v:'历史'},{n:'恐怖',v:'恐怖'},{n:'惊悚',v:'惊悚'},{n:'古装',v:'古装'},{n:'犯罪',v:'犯罪'},{n:'西部',v:'西部'},{n:'灾难',v:'灾难'},{n:'武侠',v:'武侠'},{n:'戏曲',v:'戏曲'},{n:'传记',v:'传记'},{n:'同性',v:'同性'},{n:'纪录片',v:'纪录片'},{n:'短剧',v:'短剧'},{n:'生活',v:'生活'},{n:'都市',v:'都市'},{n:'未知',v:'未知'},{n:'脱口秀',v:'脱口秀'},{n:'热血',v:'热血'},{n:'Ai剧',v:'Ai剧'},{n:'暗恋',v:'暗恋'},{n:'动画片',v:'动画片'},{n:'言情',v:'言情'},{n:'日本',v:'日本'},{n:'动态漫',v:'动态漫'},{n:'原创',v:'原创'},{n:'百合',v:'百合'},{n:'男性传奇',v:'男性传奇'},{n:'电视剧',v:'电视剧'},{n:'少年',v:'少年'},{n:'罪案',v:'罪案'},{n:'热血战斗',v:'热血战斗'},{n:'競技',v:'競技'},{n:'搞笑',v:'搞笑'},{n:'校园',v:'校园'}]},
            {key:'year',name:'年份',value:[{n:'全部',v:'全部'},{n:'2030',v:'2030'},{n:'2028',v:'2028'},{n:'2027',v:'2027'},{n:'2026',v:'2026'},{n:'2025',v:'2025'},{n:'2024',v:'2024'},{n:'2023',v:'2023'},{n:'2022',v:'2022'},{n:'2021',v:'2021'},{n:'2020',v:'2020'},{n:'2019',v:'2019'},{n:'2018',v:'2018'},{n:'2017',v:'2017'},{n:'2016',v:'2016'},{n:'2015',v:'2015'},{n:'2014',v:'2014'},{n:'2013',v:'2013'},{n:'2012',v:'2012'},{n:'2011',v:'2011'},{n:'2010',v:'2010'}]}
        ],
        week: [
            {key:'week',name:'周表',value:[{n:'周一',v:'周一'},{n:'周二',v:'周二'},{n:'周三',v:'周三'},{n:'周四',v:'周四'},{n:'周五',v:'周五'},{n:'周六',v:'周六'},{n:'周日',v:'周日'}]}
        ]
    },
    一级: async function () {
        const Crypto = typeof CryptoJS !== 'undefined' ? CryptoJS : (typeof getCryptoJS === 'function' ? getCryptoJS() : null);
        const host = 'https://app.manshan.fun';
        const ua = 'Dart/3.11 (dart:io)';
        if (!Crypto) throw new Error('CryptoJS unavailable');
        function md5b64(s){
            return Crypto.enc.Base64.stringify(Crypto.MD5(s));
        }
        function b64url(s){
            return s.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        }
        function fixPath(p){
            p = String(p || '').split('?')[0];
            if (!p.startsWith('/')) p = '/' + p;
            return p;
        }
        function buildUrl(urlPath, time){
            time = time || Math.round(Date.now() / 1000);
            const path = fixPath(urlPath);
            const raw = '' + time + path + "zhl's river app";
            const sign = b64url(md5b64(raw));
            return host + urlPath + (urlPath.includes('?') ? '&' : '?') + 'sign=' + sign + '&time=' + time;
        }
        function cleantext(s){
            return String(s || '').replace(/\\"/g, '"');
        }
        function decryptAes(text){
            let cipher = String(text || '').trim();
            if (cipher.startsWith('"') && cipher.endsWith('"')) {
                cipher = JSON.parse(cipher);
            }
            cipher = cleantext(cipher);
            const keyWord = Crypto.enc.Hex.parse('7a6875686f6e676c6569706569706569');
            const decrypted = Crypto.AES.decrypt(cipher, keyWord, {
                mode: Crypto.mode.ECB,
                padding: Crypto.pad.Pkcs7
            });
            return decrypted.toString(CryptoJS.enc.Utf8);
        }
        async function api(path, method){
            const html = await request(buildUrl(path), {headers:{'User-Agent': ua}, method: method || 'GET'});
            return JSON.parse(decryptAes(html));
        }
        function mapVod(item){
            return {
                title: item.title || '',
                desc: item.remarks || item.actor || item.douBanScore || '',
                pic_url: item.pic || item.thumb || '',
                url: item.id || ''
            };
        }

        const tid = this.tid || '3740c6fc9f992bd660303d2a23f6ebb5';
        const pg = this.pg || 1;
        const ext = this.extend || {};

        if (tid === 'week') {
            const weekMap = ['周日','周一','周二','周三','周四','周五','周六'];
            const weekName = ext.week || weekMap[new Date().getDay()];
            const weekRes = await api('/app/week/getList', 'POST');
            const weekData = (weekRes.data || []).find(x => x.title === weekName) || (weekRes.data || [])[0] || {};
            const ids = String(weekData.videoIds || '').split(',').filter(Boolean);
            const out = [];
            for (const id of ids) {
                const res = await api('/app/video/getDetail?videoId=' + encodeURIComponent(id));
                const detail = (res.data || {});
                out.push(mapVod(detail));
            }
            return out;
        }

        if (tid === 'cate') {
            const sort = ext.sort || '最新';
            const category = ext.category || '全部';
            const genres = ext.genres || '全部';
            const year = ext.year || '全部';
            const path = '/app/category/getVideoList?sort=' + encodeURIComponent(sort) + '&category=' + encodeURIComponent(category) + '&genres=' + encodeURIComponent(genres) + '&year=' + encodeURIComponent(year) + '&pageNo=' + encodeURIComponent(pg) + '&pageSize=21';
            const res = await api(path);
            return (res.data || []).map(mapVod);
        }

        const res = await api('/app/video/getList?tabId=' + encodeURIComponent(tid));
        const sections = Array.isArray(res.data) ? res.data : [];
        const out = [];
        sections.forEach(sec => {
            const list = Array.isArray(sec.videoList) ? sec.videoList : [];
            list.forEach(x => out.push(mapVod(x)));
        });
        return out;
    },
    二级: async function (ids) {
        const Crypto = typeof CryptoJS !== 'undefined' ? CryptoJS : (typeof getCryptoJS === 'function' ? getCryptoJS() : null);
        const host = 'https://app.manshan.fun';
        const ua = 'Dart/3.11 (dart:io)';
        if (!Crypto) throw new Error('CryptoJS unavailable');
        function md5b64(s){ return Crypto.enc.Base64.stringify(Crypto.MD5(s)); }
        function b64url(s){ return s.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
        function fixPath(p){ p = String(p || '').split('?')[0]; if (!p.startsWith('/')) p = '/' + p; return p; }
        function buildUrl(urlPath, time){ time = time || Math.round(Date.now() / 1000); const path = fixPath(urlPath); const raw = '' + time + path + "zhl's river app"; const sign = b64url(md5b64(raw)); return host + urlPath + (urlPath.includes('?') ? '&' : '?') + 'sign=' + sign + '&time=' + time; }
        function cleantext(s){ return String(s || '').replace(/\\"/g, '"'); }
        function decryptAes(text){ let cipher = String(text || '').trim(); if (cipher.startsWith('"') && cipher.endsWith('"')) cipher = JSON.parse(cipher); cipher = cleantext(cipher); const keyWord = Crypto.enc.Hex.parse('7a6875686f6e676c6569706569706569'); const decrypted = Crypto.AES.decrypt(cipher, keyWord, { mode: Crypto.mode.ECB, padding: Crypto.pad.Pkcs7 }); return decrypted.toString(Crypto.enc.Utf8); }
        const vid = this.input || (ids && ids[0]) || '';
        const html = await request(buildUrl('/app/video/getDetail?videoId=' + encodeURIComponent(vid)), {headers:{'User-Agent': ua}});
        const detail = JSON.parse(decryptAes(html)).data || {};
        const eps = Array.isArray(detail.episodeList) ? detail.episodeList : [];
        return {
            vod_id: detail.id || vid,
            vod_name: detail.title || '',
            vod_pic: detail.pic || '',
            vod_remarks: detail.remarks || '',
            vod_year: detail.year || '',
            vod_area: detail.area || '',
            vod_actor: detail.actor || '',
            vod_director: detail.director || '',
            vod_content: detail.description || '',
            vod_play_from: '漫闪',
            vod_play_url: eps.map(ep => (ep.title || '') + '$' + encodeURIComponent(JSON.stringify({episodeId: ep.id || '', videoTitle: detail.title || ''}))).join('#')
        };
    },
    搜索: async function () {
        const Crypto = typeof CryptoJS !== 'undefined' ? CryptoJS : (typeof getCryptoJS === 'function' ? getCryptoJS() : null);
        const host = 'https://app.manshan.fun';
        const ua = 'Dart/3.11 (dart:io)';
        if (!Crypto) throw new Error('CryptoJS unavailable');
        function md5b64(s){ return Crypto.enc.Base64.stringify(Crypto.MD5(s)); }
        function b64url(s){ return s.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
        function fixPath(p){ p = String(p || '').split('?')[0]; if (!p.startsWith('/')) p = '/' + p; return p; }
        function buildUrl(urlPath, time){ time = time || Math.round(Date.now() / 1000); const path = fixPath(urlPath); const raw = '' + time + path + "zhl's river app"; const sign = b64url(md5b64(raw)); return host + urlPath + (urlPath.includes('?') ? '&' : '?') + 'sign=' + sign + '&time=' + time; }
        function cleantext(s){ return String(s || '').replace(/\\"/g, '"'); }
        function decryptAes(text){ let cipher = String(text || '').trim(); if (cipher.startsWith('"') && cipher.endsWith('"')) cipher = JSON.parse(cipher); cipher = cleantext(cipher); const keyWord = Crypto.enc.Hex.parse('7a6875686f6e676c6569706569706569'); const decrypted = Crypto.AES.decrypt(cipher, keyWord, { mode: Crypto.mode.ECB, padding: Crypto.pad.Pkcs7 }); return decrypted.toString(Crypto.enc.Utf8); }
        const KEY = this.KEY || '';
        const html = await request(buildUrl('/app/video/search?keyWord=' + encodeURIComponent(KEY)), {headers:{'User-Agent': ua}});
        const data = JSON.parse(decryptAes(html)).data || [];
        return data.map(item => ({title:item.title || '',desc:item.remarks || item.actor || '',pic_url:item.pic || '',url:item.id || ''}));
    },
    lazy: async function (flag, id, flags) {
        const Crypto = typeof CryptoJS !== 'undefined' ? CryptoJS : (typeof getCryptoJS === 'function' ? getCryptoJS() : null);
        const host = 'https://app.manshan.fun';
        const ua = 'Dart/3.11 (dart:io)';
        if (!Crypto) throw new Error('CryptoJS unavailable');
        function md5b64(s){ return Crypto.enc.Base64.stringify(Crypto.MD5(s)); }
        function b64url(s){ return s.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
        function fixPath(p){ p = String(p || '').split('?')[0]; if (!p.startsWith('/')) p = '/' + p; return p; }
        function buildUrl(urlPath, time){ time = time || Math.round(Date.now() / 1000); const path = fixPath(urlPath); const raw = '' + time + path + "zhl's river app"; const sign = b64url(md5b64(raw)); return host + urlPath + (urlPath.includes('?') ? '&' : '?') + 'sign=' + sign + '&time=' + time; }
        function cleantext(s){ return String(s || '').replace(/\\"/g, '"'); }
        function decryptAes(text){ let cipher = String(text || '').trim(); if (cipher.startsWith('"') && cipher.endsWith('"')) cipher = JSON.parse(cipher); cipher = cleantext(cipher); const keyWord = Crypto.enc.Hex.parse('7a6875686f6e676c6569706569706569'); const decrypted = Crypto.AES.decrypt(cipher, keyWord, { mode: Crypto.mode.ECB, padding: Crypto.pad.Pkcs7 }); return decrypted.toString(Crypto.enc.Utf8); }
        function deviceid(length){ length = length || 16; const chars = []; for (let i = 0; i < length; i++) chars.push(Math.floor(Math.random() * 16).toString(16)); return chars.join(''); }
        let playMeta = {};
        try { playMeta = JSON.parse(decodeURIComponent(id || '')); } catch (e) {}
        const title = playMeta.videoTitle || '';
        const episodeId = playMeta.episodeId || id || '';
        const html = await request(buildUrl('/app/episode/jx?videoTitle=' + encodeURIComponent(title) + '&episodeId=' + encodeURIComponent(episodeId) + '&deviceId=' + deviceid(16)), {headers:{'User-Agent': ua}});
        const play = JSON.parse(decryptAes(html)).data || {};
        const resolutionList = Array.isArray(play.resolutionList) ? play.resolutionList : [];
        const playHeader = play.playHeader || {};
        if (resolutionList.length > 1) {
            return {
                parse: 0,
                urls: resolutionList.map(x => x.url),
                names: resolutionList.map(x => x.name || '默认'),
                headers: resolutionList.map(() => ({
                    'User-Agent': playHeader.UserAgent || ua,
                    'Referer': playHeader.Referer || '',
                    'Cookie': playHeader.Cookie || ''
                }))
            };
        }
        const first = resolutionList[0] || {};
        return {
            parse: 0,
            url: first.url || '',
            header: {
                'User-Agent': playHeader.UserAgent || ua,
                'Referer': playHeader.Referer || '',
                'Cookie': playHeader.Cookie || ''
            }
        };
    }
};
