/*
@header({
  title: '青空次元',
  '类型': '影视',
  searchable: 2,
  filterable: 1,
  quickSearch: 0,
  lang: 'ds'
})
*/

var rule = {
    类型: '影视',
    title: '青空次元',
    version: '1.0.0',
    host: 'https://api.sorani.cc',
    url: '/sorani-cms/api/video?page=fypage&size=24&enabled=true&sortMode=latest&sortDesc=true',
    searchUrl: '/sorani-cms/api/video?page=fypage&size=50&keyword=**&enabled=true&sortMode=latest&sortDesc=true',
    searchable: 2,
    filterable: 1,
    quickSearch: 0,
    headers: {
        'User-Agent': 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Mobile Safari/537.36'
    },
    class_name: '全部&TV番剧&剧场动画&特摄剧场',
    class_url: 'all&1&2&5',
    filter_url: '/sorani-cms/api/video?page=fypage&size=24&categoryId=fyclass&status={{fl.status}}&year={{fl.year}}&initial={{fl.initial}}&tags={{fl.tag}}&enabled=true&sortMode={{fl.sort}}&sortDesc=true',
    filter: {
        '0': [
            {'key': 'tag', 'name': '标签', 'value': [{'n': '全部', 'v': ''},{'n': '奇幻', 'v': '奇幻'},{'n': '搞笑', 'v': '搞笑'},{'n': '战斗', 'v': '战斗'},{'n': '校园', 'v': '校园'},{'n': '冒险', 'v': '冒险'},{'n': '恋爱', 'v': '恋爱'},{'n': '科幻', 'v': '科幻'},{'n': '治愈', 'v': '治愈'},{'n': '热血', 'v': '热血'},{'n': '百合', 'v': '百合'},{'n': '后宫', 'v': '后宫'},{'n': '悬疑', 'v': '悬疑'},{'n': '励志', 'v': '励志'},{'n': '青春', 'v': '青春'},{'n': '轻小说', 'v': '轻小说'},{'n': '剧情', 'v': '剧情'},{'n': '机战', 'v': '机战'},{'n': '竞技', 'v': '竞技'},{'n': '萝莉', 'v': '萝莉'},{'n': '异世界', 'v': '异世界'},{'n': '神魔', 'v': '神魔'},{'n': '泡面番', 'v': '泡面番'},{'n': '魔法', 'v': '魔法'},{'n': '运动', 'v': '运动'},{'n': '战争', 'v': '战争'},{'n': '女性向', 'v': '女性向'},{'n': '日常', 'v': '日常'},{'n': '肉番', 'v': '肉番'},{'n': '推理', 'v': '推理'},{'n': '歌舞', 'v': '歌舞'},{'n': '犯罪', 'v': '犯罪'},{'n': '社会', 'v': '社会'},{'n': '职场', 'v': '职场'},{'n': '恐怖', 'v': '恐怖'},{'n': '美少女', 'v': '美少女'},{'n': '游戏', 'v': '游戏'},{'n': '历史', 'v': '历史'},{'n': '耽美', 'v': '耽美'},{'n': '欢乐向', 'v': '欢乐向'},{'n': '血腥', 'v': '血腥'},{'n': '吸血鬼', 'v': '吸血鬼'},{'n': '伪娘', 'v': '伪娘'},{'n': '惊悚', 'v': '惊悚'}]},
            {'key': 'year', 'name': '年份', 'value': [{'n': '全部', 'v': ''},{'n': '2026', 'v': '2026'},{'n': '2025', 'v': '2025'},{'n': '2024', 'v': '2024'},{'n': '2023', 'v': '2023'},{'n': '2022', 'v': '2022'},{'n': '2021', 'v': '2021'},{'n': '2020', 'v': '2020'},{'n': '2019', 'v': '2019'},{'n': '2018', 'v': '2018'},{'n': '2017', 'v': '2017'},{'n': '2016', 'v': '2016'},{'n': '2015', 'v': '2015'},{'n': '2014', 'v': '2014'},{'n': '2013', 'v': '2013'},{'n': '2012', 'v': '2012'},{'n': '2011', 'v': '2011'},{'n': '2010', 'v': '2010'},{'n': '2009', 'v': '2009'},{'n': '2008', 'v': '2008'},{'n': '2007', 'v': '2007'},{'n': '2006', 'v': '2006'},{'n': '2005', 'v': '2005'},{'n': '2004', 'v': '2004'},{'n': '2003', 'v': '2003'},{'n': '2002', 'v': '2002'},{'n': '2001', 'v': '2001'},{'n': '2000', 'v': '2000'},{'n': '90年代', 'v': '1990s'},{'n': '80年代', 'v': '1980s'},{'n': '70年代', 'v': '1970s'},{'n': '更早', 'v': 'before-1970'}]},
            {'key': 'initial', 'name': '字母', 'value': [{'n': '全部', 'v': ''},{'n': '0-9', 'v': '0-9'},{'n': 'A', 'v': 'A'},{'n': 'B', 'v': 'B'},{'n': 'C', 'v': 'C'},{'n': 'D', 'v': 'D'},{'n': 'E', 'v': 'E'},{'n': 'F', 'v': 'F'},{'n': 'G', 'v': 'G'},{'n': 'H', 'v': 'H'},{'n': 'I', 'v': 'I'},{'n': 'J', 'v': 'J'},{'n': 'K', 'v': 'K'},{'n': 'L', 'v': 'L'},{'n': 'M', 'v': 'M'},{'n': 'N', 'v': 'N'},{'n': 'O', 'v': 'O'},{'n': 'P', 'v': 'P'},{'n': 'Q', 'v': 'Q'},{'n': 'R', 'v': 'R'},{'n': 'S', 'v': 'S'},{'n': 'T', 'v': 'T'},{'n': 'U', 'v': 'U'},{'n': 'V', 'v': 'V'},{'n': 'W', 'v': 'W'},{'n': 'X', 'v': 'X'},{'n': 'Y', 'v': 'Y'},{'n': 'Z', 'v': 'Z'}]},
            {'key': 'status', 'name': '状态', 'value': [{'n': '全部', 'v': ''},{'n': '连载中', 'v': '0'},{'n': '已完结', 'v': '1'},{'n': '即将播出', 'v': '3'}]},
            {'key': 'sort', 'name': '排序', 'value': [{'n': '最新', 'v': 'latest'},{'n': '热门', 'v': 'trending'},{'n': '好评', 'v': 'rating'}]}
        ],
        '1': [
            {'key': 'tag', 'name': '标签', 'value': [{'n': '全部', 'v': ''},{'n': '奇幻', 'v': '奇幻'},{'n': '搞笑', 'v': '搞笑'},{'n': '战斗', 'v': '战斗'},{'n': '校园', 'v': '校园'},{'n': '冒险', 'v': '冒险'},{'n': '恋爱', 'v': '恋爱'},{'n': '科幻', 'v': '科幻'},{'n': '治愈', 'v': '治愈'},{'n': '热血', 'v': '热血'},{'n': '百合', 'v': '百合'},{'n': '后宫', 'v': '后宫'},{'n': '悬疑', 'v': '悬疑'},{'n': '励志', 'v': '励志'},{'n': '青春', 'v': '青春'},{'n': '轻小说', 'v': '轻小说'},{'n': '剧情', 'v': '剧情'},{'n': '机战', 'v': '机战'},{'n': '竞技', 'v': '竞技'},{'n': '萝莉', 'v': '萝莉'},{'n': '异世界', 'v': '异世界'},{'n': '神魔', 'v': '神魔'},{'n': '泡面番', 'v': '泡面番'},{'n': '魔法', 'v': '魔法'},{'n': '运动', 'v': '运动'},{'n': '战争', 'v': '战争'},{'n': '女性向', 'v': '女性向'},{'n': '日常', 'v': '日常'},{'n': '肉番', 'v': '肉番'},{'n': '推理', 'v': '推理'},{'n': '歌舞', 'v': '歌舞'},{'n': '犯罪', 'v': '犯罪'},{'n': '社会', 'v': '社会'},{'n': '职场', 'v': '职场'},{'n': '恐怖', 'v': '恐怖'},{'n': '美少女', 'v': '美少女'},{'n': '游戏', 'v': '游戏'},{'n': '历史', 'v': '历史'},{'n': '耽美', 'v': '耽美'},{'n': '欢乐向', 'v': '欢乐向'},{'n': '血腥', 'v': '血腥'},{'n': '吸血鬼', 'v': '吸血鬼'},{'n': '伪娘', 'v': '伪娘'},{'n': '惊悚', 'v': '惊悚'}]},
            {'key': 'year', 'name': '年份', 'value': [{'n': '全部', 'v': ''},{'n': '2026', 'v': '2026'},{'n': '2025', 'v': '2025'},{'n': '2024', 'v': '2024'},{'n': '2023', 'v': '2023'},{'n': '2022', 'v': '2022'},{'n': '2021', 'v': '2021'},{'n': '2020', 'v': '2020'},{'n': '2019', 'v': '2019'},{'n': '2018', 'v': '2018'},{'n': '2017', 'v': '2017'},{'n': '2016', 'v': '2016'},{'n': '2015', 'v': '2015'},{'n': '2014', 'v': '2014'},{'n': '2013', 'v': '2013'},{'n': '2012', 'v': '2012'},{'n': '2011', 'v': '2011'},{'n': '2010', 'v': '2010'},{'n': '2009', 'v': '2009'},{'n': '2008', 'v': '2008'},{'n': '2007', 'v': '2007'},{'n': '2006', 'v': '2006'},{'n': '2005', 'v': '2005'},{'n': '2004', 'v': '2004'},{'n': '2003', 'v': '2003'},{'n': '2002', 'v': '2002'},{'n': '2001', 'v': '2001'},{'n': '2000', 'v': '2000'},{'n': '90年代', 'v': '1990s'},{'n': '80年代', 'v': '1980s'},{'n': '70年代', 'v': '1970s'},{'n': '更早', 'v': 'before-1970'}]},
            {'key': 'initial', 'name': '字母', 'value': [{'n': '全部', 'v': ''},{'n': '0-9', 'v': '0-9'},{'n': 'A', 'v': 'A'},{'n': 'B', 'v': 'B'},{'n': 'C', 'v': 'C'},{'n': 'D', 'v': 'D'},{'n': 'E', 'v': 'E'},{'n': 'F', 'v': 'F'},{'n': 'G', 'v': 'G'},{'n': 'H', 'v': 'H'},{'n': 'I', 'v': 'I'},{'n': 'J', 'v': 'J'},{'n': 'K', 'v': 'K'},{'n': 'L', 'v': 'L'},{'n': 'M', 'v': 'M'},{'n': 'N', 'v': 'N'},{'n': 'O', 'v': 'O'},{'n': 'P', 'v': 'P'},{'n': 'Q', 'v': 'Q'},{'n': 'R', 'v': 'R'},{'n': 'S', 'v': 'S'},{'n': 'T', 'v': 'T'},{'n': 'U', 'v': 'U'},{'n': 'V', 'v': 'V'},{'n': 'W', 'v': 'W'},{'n': 'X', 'v': 'X'},{'n': 'Y', 'v': 'Y'},{'n': 'Z', 'v': 'Z'}]},
            {'key': 'status', 'name': '状态', 'value': [{'n': '全部', 'v': ''},{'n': '连载中', 'v': '0'},{'n': '已完结', 'v': '1'},{'n': '即将播出', 'v': '3'}]},
            {'key': 'sort', 'name': '排序', 'value': [{'n': '最新', 'v': 'latest'},{'n': '热门', 'v': 'trending'},{'n': '好评', 'v': 'rating'}]}
        ],
        '2': [
            {'key': 'tag', 'name': '标签', 'value': [{'n': '全部', 'v': ''},{'n': '奇幻', 'v': '奇幻'},{'n': '搞笑', 'v': '搞笑'},{'n': '战斗', 'v': '战斗'},{'n': '校园', 'v': '校园'},{'n': '冒险', 'v': '冒险'},{'n': '恋爱', 'v': '恋爱'},{'n': '科幻', 'v': '科幻'},{'n': '治愈', 'v': '治愈'},{'n': '热血', 'v': '热血'},{'n': '百合', 'v': '百合'},{'n': '后宫', 'v': '后宫'},{'n': '悬疑', 'v': '悬疑'},{'n': '励志', 'v': '励志'},{'n': '青春', 'v': '青春'},{'n': '轻小说', 'v': '轻小说'},{'n': '剧情', 'v': '剧情'},{'n': '机战', 'v': '机战'},{'n': '竞技', 'v': '竞技'},{'n': '萝莉', 'v': '萝莉'},{'n': '异世界', 'v': '异世界'},{'n': '神魔', 'v': '神魔'},{'n': '泡面番', 'v': '泡面番'},{'n': '魔法', 'v': '魔法'},{'n': '运动', 'v': '运动'},{'n': '战争', 'v': '战争'},{'n': '女性向', 'v': '女性向'},{'n': '日常', 'v': '日常'},{'n': '肉番', 'v': '肉番'},{'n': '推理', 'v': '推理'},{'n': '歌舞', 'v': '歌舞'},{'n': '犯罪', 'v': '犯罪'},{'n': '社会', 'v': '社会'},{'n': '职场', 'v': '职场'},{'n': '恐怖', 'v': '恐怖'},{'n': '美少女', 'v': '美少女'},{'n': '游戏', 'v': '游戏'},{'n': '历史', 'v': '历史'},{'n': '耽美', 'v': '耽美'},{'n': '欢乐向', 'v': '欢乐向'},{'n': '血腥', 'v': '血腥'},{'n': '吸血鬼', 'v': '吸血鬼'},{'n': '伪娘', 'v': '伪娘'},{'n': '惊悚', 'v': '惊悚'}]},
            {'key': 'year', 'name': '年份', 'value': [{'n': '全部', 'v': ''},{'n': '2026', 'v': '2026'},{'n': '2025', 'v': '2025'},{'n': '2024', 'v': '2024'},{'n': '2023', 'v': '2023'},{'n': '2022', 'v': '2022'},{'n': '2021', 'v': '2021'},{'n': '2020', 'v': '2020'},{'n': '2019', 'v': '2019'},{'n': '2018', 'v': '2018'},{'n': '2017', 'v': '2017'},{'n': '2016', 'v': '2016'},{'n': '2015', 'v': '2015'},{'n': '2014', 'v': '2014'},{'n': '2013', 'v': '2013'},{'n': '2012', 'v': '2012'},{'n': '2011', 'v': '2011'},{'n': '2010', 'v': '2010'},{'n': '2009', 'v': '2009'},{'n': '2008', 'v': '2008'},{'n': '2007', 'v': '2007'},{'n': '2006', 'v': '2006'},{'n': '2005', 'v': '2005'},{'n': '2004', 'v': '2004'},{'n': '2003', 'v': '2003'},{'n': '2002', 'v': '2002'},{'n': '2001', 'v': '2001'},{'n': '2000', 'v': '2000'},{'n': '90年代', 'v': '1990s'},{'n': '80年代', 'v': '1980s'},{'n': '70年代', 'v': '1970s'},{'n': '更早', 'v': 'before-1970'}]},
            {'key': 'initial', 'name': '字母', 'value': [{'n': '全部', 'v': ''},{'n': '0-9', 'v': '0-9'},{'n': 'A', 'v': 'A'},{'n': 'B', 'v': 'B'},{'n': 'C', 'v': 'C'},{'n': 'D', 'v': 'D'},{'n': 'E', 'v': 'E'},{'n': 'F', 'v': 'F'},{'n': 'G', 'v': 'G'},{'n': 'H', 'v': 'H'},{'n': 'I', 'v': 'I'},{'n': 'J', 'v': 'J'},{'n': 'K', 'v': 'K'},{'n': 'L', 'v': 'L'},{'n': 'M', 'v': 'M'},{'n': 'N', 'v': 'N'},{'n': 'O', 'v': 'O'},{'n': 'P', 'v': 'P'},{'n': 'Q', 'v': 'Q'},{'n': 'R', 'v': 'R'},{'n': 'S', 'v': 'S'},{'n': 'T', 'v': 'T'},{'n': 'U', 'v': 'U'},{'n': 'V', 'v': 'V'},{'n': 'W', 'v': 'W'},{'n': 'X', 'v': 'X'},{'n': 'Y', 'v': 'Y'},{'n': 'Z', 'v': 'Z'}]},
            {'key': 'status', 'name': '状态', 'value': [{'n': '全部', 'v': ''},{'n': '连载中', 'v': '0'},{'n': '已完结', 'v': '1'},{'n': '即将播出', 'v': '3'}]},
            {'key': 'sort', 'name': '排序', 'value': [{'n': '最新', 'v': 'latest'},{'n': '热门', 'v': 'trending'},{'n': '好评', 'v': 'rating'}]}
        ],
        '5': [
            {'key': 'tag', 'name': '标签', 'value': [{'n': '全部', 'v': ''},{'n': '奇幻', 'v': '奇幻'},{'n': '搞笑', 'v': '搞笑'},{'n': '战斗', 'v': '战斗'},{'n': '校园', 'v': '校园'},{'n': '冒险', 'v': '冒险'},{'n': '恋爱', 'v': '恋爱'},{'n': '科幻', 'v': '科幻'},{'n': '治愈', 'v': '治愈'},{'n': '热血', 'v': '热血'},{'n': '百合', 'v': '百合'},{'n': '后宫', 'v': '后宫'},{'n': '悬疑', 'v': '悬疑'},{'n': '励志', 'v': '励志'},{'n': '青春', 'v': '青春'},{'n': '轻小说', 'v': '轻小说'},{'n': '剧情', 'v': '剧情'},{'n': '机战', 'v': '机战'},{'n': '竞技', 'v': '竞技'},{'n': '萝莉', 'v': '萝莉'},{'n': '异世界', 'v': '异世界'},{'n': '神魔', 'v': '神魔'},{'n': '泡面番', 'v': '泡面番'},{'n': '魔法', 'v': '魔法'},{'n': '运动', 'v': '运动'},{'n': '战争', 'v': '战争'},{'n': '女性向', 'v': '女性向'},{'n': '日常', 'v': '日常'},{'n': '肉番', 'v': '肉番'},{'n': '推理', 'v': '推理'},{'n': '歌舞', 'v': '歌舞'},{'n': '犯罪', 'v': '犯罪'},{'n': '社会', 'v': '社会'},{'n': '职场', 'v': '职场'},{'n': '恐怖', 'v': '恐怖'},{'n': '美少女', 'v': '美少女'},{'n': '游戏', 'v': '游戏'},{'n': '历史', 'v': '历史'},{'n': '耽美', 'v': '耽美'},{'n': '欢乐向', 'v': '欢乐向'},{'n': '血腥', 'v': '血腥'},{'n': '吸血鬼', 'v': '吸血鬼'},{'n': '伪娘', 'v': '伪娘'},{'n': '惊悚', 'v': '惊悚'}]},
            {'key': 'year', 'name': '年份', 'value': [{'n': '全部', 'v': ''},{'n': '2026', 'v': '2026'},{'n': '2025', 'v': '2025'},{'n': '2024', 'v': '2024'},{'n': '2023', 'v': '2023'},{'n': '2022', 'v': '2022'},{'n': '2021', 'v': '2021'},{'n': '2020', 'v': '2020'},{'n': '2019', 'v': '2019'},{'n': '2018', 'v': '2018'},{'n': '2017', 'v': '2017'},{'n': '2016', 'v': '2016'},{'n': '2015', 'v': '2015'},{'n': '2014', 'v': '2014'},{'n': '2013', 'v': '2013'},{'n': '2012', 'v': '2012'},{'n': '2011', 'v': '2011'},{'n': '2010', 'v': '2010'},{'n': '2009', 'v': '2009'},{'n': '2008', 'v': '2008'},{'n': '2007', 'v': '2007'},{'n': '2006', 'v': '2006'},{'n': '2005', 'v': '2005'},{'n': '2004', 'v': '2004'},{'n': '2003', 'v': '2003'},{'n': '2002', 'v': '2002'},{'n': '2001', 'v': '2001'},{'n': '2000', 'v': '2000'},{'n': '90年代', 'v': '1990s'},{'n': '80年代', 'v': '1980s'},{'n': '70年代', 'v': '1970s'},{'n': '更早', 'v': 'before-1970'}]},
            {'key': 'initial', 'name': '字母', 'value': [{'n': '全部', 'v': ''},{'n': '0-9', 'v': '0-9'},{'n': 'A', 'v': 'A'},{'n': 'B', 'v': 'B'},{'n': 'C', 'v': 'C'},{'n': 'D', 'v': 'D'},{'n': 'E', 'v': 'E'},{'n': 'F', 'v': 'F'},{'n': 'G', 'v': 'G'},{'n': 'H', 'v': 'H'},{'n': 'I', 'v': 'I'},{'n': 'J', 'v': 'J'},{'n': 'K', 'v': 'K'},{'n': 'L', 'v': 'L'},{'n': 'M', 'v': 'M'},{'n': 'N', 'v': 'N'},{'n': 'O', 'v': 'O'},{'n': 'P', 'v': 'P'},{'n': 'Q', 'v': 'Q'},{'n': 'R', 'v': 'R'},{'n': 'S', 'v': 'S'},{'n': 'T', 'v': 'T'},{'n': 'U', 'v': 'U'},{'n': 'V', 'v': 'V'},{'n': 'W', 'v': 'W'},{'n': 'X', 'v': 'X'},{'n': 'Y', 'v': 'Y'},{'n': 'Z', 'v': 'Z'}]},
            {'key': 'status', 'name': '状态', 'value': [{'n': '全部', 'v': ''},{'n': '连载中', 'v': '0'},{'n': '已完结', 'v': '1'},{'n': '即将播出', 'v': '3'}]},
            {'key': 'sort', 'name': '排序', 'value': [{'n': '最新', 'v': 'latest'},{'n': '热门', 'v': 'trending'},{'n': '好评', 'v': 'rating'}]}
        ]
    },
    推荐: async function () {
        let html = await request(this.input || 'https://api.sorani.cc/sorani-cms/api/video?page=1&size=20&enabled=true&sortMode=trending&sortDesc=true', { headers: this.headers });
        let json = JSON.parse(html);
        let list = json.data.records;
        let d = [];
        list.forEach(x => {
            d.push({
                title: x.title,
                desc: x.latestEpisodeLabel || '',
                pic_url: x.cover || '',
                url: 'https://api.sorani.cc/sorani-cms/api/video/' + x.id
            });
        });
        return d;
    },
    一级: async function () {
        let pg = this.pg || 1;
        let tid = this.tid || '';
        let ext = this.extend || {};
        let url = this.input || '';
        if (tid === 'all') tid = '';
        if (url.includes('categoryId=all')) {
            url = url.replace(/([?&])categoryId=all&?/, '$1').replace(/[?&]$/, '');
        }
        if (!url || /fypage|fyclass|\{\{fl\./.test(url)) {
            let params = {
                page: pg,
                size: '24',
                enabled: 'true',
                sortMode: ext.sort || 'latest',
                sortDesc: 'true'
            };
            if (tid) params.categoryId = tid;
            if (ext.tag) params.tags = ext.tag;
            if (ext.year) params.year = ext.year;
            if (ext.initial) params.initial = ext.initial;
            if (ext.status) params.status = ext.status;
            let query = Object.keys(params)
                .filter(k => params[k] !== undefined && params[k] !== null && params[k] !== '')
                .map(k => k + '=' + encodeURIComponent(params[k]))
                .join('&');
            url = 'https://api.sorani.cc/sorani-cms/api/video?' + query;
        }
        let html = await request(url, { headers: this.headers });
        let json = JSON.parse(html);
        let list = (((json || {}).data || {}).records) || [];
        let d = [];
        list.forEach(x => {
            d.push({
                title: x.title,
                desc: x.latestEpisodeLabel || '',
                pic_url: x.cover || '',
                url: 'https://api.sorani.cc/sorani-cms/api/video/' + x.id
            });
        });
        return d;
    },
    二级: async function (ids) {
        const inputUrl = this.input || (ids && ids[0]) || '';
        let html = await request(inputUrl, { headers: this.headers });
        let data = JSON.parse(html).data || {};
        let pic = data.cover || '';
        if (pic && !/^https?:\/\//.test(pic)) {
            pic = 'https://api.sorani.cc' + pic;
        }
        const actorList = Array.isArray(data.actors) ? data.actors : [];
        const firstActor = actorList.slice(0, 1).map(a => a.actorName).filter(Boolean).join(' ');
        const allActors = actorList.map(a => a.actorName).filter(Boolean).join(' ');
        const episodes = Array.isArray(data.episodes) ? data.episodes : [];
        const playUrl = episodes.map(ep => `${ep.title}$${ep.episodeId}`).join('#');
        return {
            vod_id: String(data.id || ''),
            vod_name: data.title || '',
            vod_pic: pic,
            vod_remarks: [data.statusText || '', data.year ? String(data.year) : ''].filter(Boolean).join(' | '),
            vod_year: data.year ? String(data.year) : '',
            vod_area: data.area || '',
            vod_director: data.director || '未知',
            vod_actor: allActors || firstActor || '未知',
            vod_content: data.summary || '',
            vod_play_from: '青空次元',
            vod_play_url: playUrl
        };
    },
    搜索: async function () {
        let pg = this.pg || 1;
        let KEY = this.KEY || '';
        let url = this.input || '';
        if (!url || /fypage|\*\*/.test(url)) {
            url = 'https://api.sorani.cc/sorani-cms/api/video?page=' + encodeURIComponent(pg) + '&size=50&keyword=' + encodeURIComponent(KEY) + '&enabled=true&sortMode=latest&sortDesc=true';
        }
        let html = await request(url, { headers: this.headers });
        let json = JSON.parse(html);
        let list = (((json || {}).data || {}).records) || [];
        let d = [];
        list.forEach(x => {
            d.push({
                title: x.title,
                desc: x.latestEpisodeLabel || '',
                pic_url: x.cover || '',
                url: 'https://api.sorani.cc/sorani-cms/api/video/' + x.id
            });
        });
        return d;
    },
    play_parse: true,
    play_json: [],
    lazy: async function (flag, id) {
        let html = await request('https://api.sorani.cc/sorani-cms/api/video/episode/' + id + '/play?lineCode=anime_jp_m3u8', {
            headers: {
                'Referer': 'https://www.sorani.net/'
            }
        });
        let playUrl = JSON.parse(html).data.playUrl;
        return {
            parse: 0,
            url: playUrl,
            header: {
                'Referer': 'https://www.sorani.net/'
            }
        };
    }
};