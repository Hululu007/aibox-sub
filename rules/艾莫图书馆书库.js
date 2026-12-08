/**
 * 艾莫图书馆书库
 * 数据来源：elmolibrary.com 静态数据
 *  - 书单：首页 boot-*.js 内联三段 —— TL.lib(少前1/2) + NC_LIB(云图计划) + RC_LIB(逆向坍塌)，共 408 本
 *  - 正文：/data/b/<bookId>.js 的 TL.book({...})，ch[].l 为四语对照数组
 * 语言偏好：_lang 0=中文 1=英文 2=日文 3=韩文（缺失回退英文）
 */
var rule = {
  类型: '小说',
  title: '艾莫图书馆书库',
  version: '1.0.0',
  host: 'https://elmolibrary.com',
  url: '/data/b/fyid.js',
  play_parse: true,
  play_json: [],
  searchable: 1,
  quickSearch: 0,
  filterable: 0,
  // 搜索在本地书单上完成，不需要真的请求这个地址；
  // 但引擎要求 searchUrl 非空才会调用自定义「搜索」函数。
  searchUrl: '/data/b/search',
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Referer': 'https://elmolibrary.com/'
  },
  class_name: '少前1主线&少前1活动&少前1支线&少前2主线&少前2活动&少前2支线&少前2人形&少前2其他&云图主线&云图活动&云图宿舍&云图其他&逆向坍塌主线&逆向坍塌支线&逆向坍塌其他&官方漫画',
  class_url: 'gfl1-main&gfl1-event&gfl1-side&gfl2-main&gfl2-event&gfl2-side&gfl2-doll&gfl2-other&nc-main&nc-event&nc-dorm&nc-other&rc-main&rc-side&rc-other&comic-intl',
  // 官方漫画（国际版）
  _COMIC: [["comic-intl-g2-4koma","gfl2","comic","少女前线2：追放 · 官方四格 作者：MICA / Official Social 国际版","img/comics/g2/jp/comic/01_1.jpg","仅在其他服务器发布（非当前语言） (35)",[{"t":"第 1 话 努力家美玲","imgs":["img/comics/g2/jp/comic/01_1.jpg"],"texts":["Commander\n之前那笔委托的报酬应该快到账了。美玲，确认一下。\nMayling\n收到！我看看……\nMayling\n到账啦！这次可是大单子呢！\nMayling\n有了这笔钱，就能好好补充物资了！\nCommander\n补充物资吗……嗯，你先列张清单吧。\nMayling\n好的！嗯……\nMayling\n各种口径的子弹少不了，还有艾莫号的维修材料和零件！旧掉的工具也得全部换新的！\nMayling\n还有我和指挥官的防护服、纸巾……对了，食材也多囤点！好期待闪电队长的新菜谱！\nCommander\n啊……\nMayling\n大概就是这样！我都算好账了，没问题的！钱本来就是要花出去才有意义嘛！\nCommander\n你、你是打算全花光吗？！\nSFX\n发抖 颤抖（指挥官石化灰白化）"]},{"t":"第 2 话 神秘的纳美西丝","imgs":["img/comics/g2/jp/comic/02_1.jpg"],"texts":["Mayling\n纳美西丝小姐！我的扳手找不到了……\nMayling\n能帮我占卜一下吗？\nNemesis\n……夜空中摇曳的墨色云霭……\nMayling\n哇啊……每次看都觉得好厉害的能力啊！\nMayling\n虽然完全听不懂在说什么……\nKrolik\n她说东西就在你自己身上。\nMayling\n诶？！我吗？\nKrolik\n对啊。\nMayling\n真的在随身小包里！\nMayling\n纳美西丝小姐的占卜果然好神啊！\nNemesis\n……流转……凝视着寂静之痕……\nMayling\n多亏你帮了大忙！下次有事还找纳美西丝小姐——\nSFX\n沙沙沙（蟑螂窜了出来）\nMayling\n啊！！是蟑螂！\nMayling\n它跑掉了！\nNemesis\n漆黑……混沌……愚者的视线缠绕不去……\nMayling\n请冷静一点！我马上就去把它消灭掉！"]},{"t":"第 3 话 保镖克罗丽科","imgs":["img/comics/g2/jp/comic/03_1.jpg"],"texts":["Krolik\n你们在干嘛呢？\nGroza\n我们在复盘之前的任务，顺便商量接下来的训练方针。\nKrolik\n哦，让我看看。\nGroza\n当时指挥官陷入危机，克罗丽科应对得很漂亮呢。\nKrolik\n那当然！我之前都提醒过你多少回了！\nCommander\n抱歉抱歉……\nKrolik\n你到底听进去没有啊？算了，反正有我在后面看着你就行。\nGroza\n克罗丽科你自己也多注意些吧。\nKrolik\n哈？！什么意思啊？！\nGroza\n下次别直接把指挥官扛起来跑了，身体吃不消的。\nCommander\n怎么听起来还会有下次一样？！\nKrolik\n哈啊？！当时情况紧急能怎么办嘛！……知道啦，我会注意的！"]},{"t":"第 4 话 维普蕾是偶像","imgs":["img/comics/g2/jp/comic/04_1.jpg"],"texts":["Mayling\n请再往高抬一点！\nMayling\n就差最后一口气了！\nColphne\n已经到极限了！为什么这东西这么重啊？！\nColphne\n啊……维普蕾。\nColphne\n我们要把这个搬到仓库去，能稍微帮个忙吗？\nVepley\n诶？想要维普蕾帮忙吗？\nVepley\n可是维普蕾是偶像呀……\nVepley\n这么重的东西……\nColphne\n哎呀？那边是不是有只老鼠？\nVepley\n呀——！在哪在哪在哪！\nVepley\n人家今天穿的还是新鞋呢！！\nColphne\n好啦，抓到了！（老鼠？这里根本没有那种东西哦~）\nMayling\n啊哈哈……"]},{"t":"第 5 话 奇怪的佩里缇亚","imgs":["img/comics/g2/jp/comic/05_1.jpg"],"texts":["SFX\n盯——盯——（寇尔芙直勾勾盯着）\nPeritya\n嗯？怎么了吗？\nColphne\n没什么啦~只是发现佩里缇亚小姐是异色瞳呢。\nPeritya\n啊，这个嘛……\nColphne\n掉出来了？！\nSFX\n吓了一跳！！\nColphne\n等等！\nPeritya\n这个是捡来的，挺漂亮的吧？性能也不错，你要试试吗？\nColphne\n请更爱惜自己的素体好不好！寇尔芙来帮你重新装好吧！\nPeritya\n啊。\nPeritya\n掉、掉下来了！"]},{"t":"第 6 话 圣诞节","imgs":["img/comics/g2/jp/comic/06_1.jpg"],"texts":["Groza\n大家圣诞快乐！我准备了圣诞晚餐哦。\nGroza\n今天就悠闲地度过吧。\nCommander\n是火鸡！而且还有这么多菜……\nCommander\n好久没吃大餐了。采购和准备一定很辛苦吧，谢谢你。\nGroza\n没什么，快吃吧。\nGroza\n买不到材料，我就用土豆代替了。味道可能有点特别哦。\nCaption\n土豆（其实全是土豆）\nGroza\n为了把它做得像火鸡，我可费了不少功夫。大家会喜欢吗？\nKrolik\n切！凭什么大清早就要削土豆啊……！麻烦死了！\nColphne\n好啦~连寇尔芙也在帮忙呢~\nColphne\n从早上就开始给土豆上色了哦~\nColphne\n（小声）这里……要涂点焦糖烤痕……\nCommander\n至于做到这种地步吗？！"]},{"t":"第 7 话 常服大放送！","imgs":["img/comics/g2/jp/comic/07_1.jpg"],"texts":["Groza\n大家过来，这是常服。美玲准备好了，快过来拿吧。\nMayling\n人人有份哦！\nKrolik\n怎、怎么突然发这个……\nVepley\n哇哦~！这配色……！\nVepley\n我好像懂了……立刻开始特训☆\nKrolik\n哈啊？\nVepley\n因为这……肯定是演出服吧？！连每个人的应援色都分好了呢！\nVepley\n立刻出道没商量☆\nVepley\n由维普蕾当C位——唔噗！\nKrolik\n她又开始发癫了——\nMayling\n那、那个……\nMayling\n真不是要出道啦……只是普通便服而已……"]},{"t":"第 8 话 梦想总是可以有的","imgs":["img/comics/g2/jp/comic/08_1.jpg"],"texts":["Commander\n唔……\nMayling\n指挥官你在干什么呀？\nCommander\n我在想艾莫号的经费问题。今后人形肯定会越来越多吧。\nCommander\n现在这点人还勉强够住，\nCommander\n早晚得把艾莫号扩建一下。\nCommander\n我想让大家都过得舒舒服服的。\nMayling\n真好呀！我也会帮忙的！\nCommander\n好！那就先扩招个400位人形吧！\nCommander\n一定会像当年在格里芬一样热闹开心！\nMayling\n诶？\nCommander\n宿舍往高处加盖，再建个室内靶场！目标是打造铜墙铁壁的移动要塞！\nMayling\n槽点多到不知从哪吐槽……要不咱们先看一眼账本吧？"]},{"t":"第 9 话 维普蕾的坏习惯","imgs":["img/comics/g2/jp/comic/09_1.jpg"],"texts":["Groza\n维普蕾，你在干嘛呢？\nVepley\n在为下一场演唱会排练呀！\nGroza\n你说的不会是上次打仗打到一半突然唱起来那个吧？\nGroza\n我不是说过执行任务时要认真吗？\nVepley\n大家一起~嗨起来！\nGroza\n那样只会让你变成活靶子，根本帮不上忙。\nGroza\n擅自行动会导致任务失败，今后不准……\nNote\n（不知什么时候已经从台上下来了）\nVepley\n呜哇~不能唱了吗？！真的吗？真的不能吗？！\nGroza\n对，不行就是不行！任务中要和大家配合好节奏。\nVepley\nOK！我会改进的！\nGroza\n我都说了不是让你改进演唱会啦！！"]},{"t":"第 10 话 工作的意义","imgs":["img/comics/g2/jp/comic/10_1.jpg"],"texts":["Lenna\n哈喽美玲！近来可好？难道正在加班呢？\nMayling\n啊，莱娜小姐！见到你真高兴！\nLenna\n指挥官还好吗？工作顺不顺利？\nMayling\n工作吗？很有成就感哦！虽然也不能说完全没抱怨……\nMayling\n要是指挥官别总接一堆委托、打完仗一大堆人形要维修、艾莫号也别动不动无缘无故出故障的话……\nLenna\n原、原来如此……加油啊……\nMayling\n你那边怎么样呀？\nLenna\n我吗？马马虎虎吧~就是文书工作有点烦人……\nMayling\n这样啊~\nMayling\n不过其他的工作还是很有成就感的吧？\nLenna\n嗯……一个人负责格琳娜姐的贴身警卫成了日常，还老被拉去打并不擅长的正面作战——\nLenna\n还得整天跟不认识的人应酬聊天，连见莱娅姐的时间都变少了……\nMayling\n咱、咱俩都很不容易呢！"]},{"t":"第 11 话 儿童节","imgs":["img/comics/g2/jp/comic/11_1.jpg"],"texts":["Vepley\n今天是儿童节！要让小朋友们都开开心心的哦！\nLotta\n好多气球呀！\nColphne\n装饰我可是费了不少心思哦~\nNemesis\n为嫩芽带来欢欣的魔术……\nSFX\n噔噔——！\nKrolik\n变魔术就变魔术吧，凭什么要我当助手啊？！\nVepley\n因为是兔子呀？\nNemesis\n受自身之刃而犹存生机……\nVepley\n等、等一下！！\nKrolik\n你该不会打算拿我的剑把我切两半吧？！\nVepley\n还是观众一起参与才够热闹嘛！\nCommander\n看起来挺热闹的。\nKrolik\n快来个人拦住她！为什么这个魔术还要抡大锤啊？！\nCommander\n平时太忙了，难得有这种日子，总得认真准备一下。\nCommander\n给你们的礼物，大家一起用心做的。\nColphne\n小兔子和麋鹿！好厉害！"]},{"t":"第 12 话 节俭家的衣柜","imgs":["img/comics/g2/jp/comic/12_1.jpg"],"texts":["SFX\n盯——\nKrolik\n换好了，帮我把护甲整理一下。\nKrolik\n……嗯？衣服上沾了什么吗？\nMayling\n没有，就是觉得这身便服真好看呀……我也想要这样的衣服。\nKrolik\n你不本来就有一堆衣服吗？反正你自己在房间里也不穿这种风格吧。\nMayling\n啊……那个嘛……\nCaption\n过去的某一天\nCommander\n穿着感觉怎么样？看着还挺舒服的。\nMayling\n是、是啊……确实不错。\nCommander\n好，那干脆多买几套吧。\nMayling\n诶？买一模一样的吗？！\nCommander\n批发囤货更便宜嘛，省下来的钱还能补贴伙食费。\nKrolik\n不管打得多惨烈，只有你衣服永远这么干净，原来就是这个原因吗？！衣服不是该多备几套不同款式的吗？结果全都是同一款啊！\nMayling\n这也没办法嘛！！是真的省下了好多伙食费啊！"]},{"t":"第 13 话 沾满鲜血的清单","imgs":["img/comics/g2/jp/comic/13_1.jpg"],"texts":["Commander\n嗯？这个好像没有了啊……\nCommander\n跟美玲说一声补上吧。\nColphne\n指挥官，您在做什么呢？\nColphne\n是在盘点医疗物资吗？\nCommander\n哦，是寇尔芙啊。嗯，必需物资有点见底了。\nColphne\n嗯嗯……嗯？这数量是不是有点多过头了？\nColphne\n而且这类牙科耗材可贵了，平时基本用不到呀。\nCommander\n这你就不懂了，这种东西必须常备。你试过牙断了还想好好吃饭的滋味吗？\nNarration\n当年为了活下去简直是生不如死的折磨……\nColphne\n您过去到底经历过什么啊？！"]},{"t":"第 14 话 格琳娜姐，你没事吧？","imgs":["img/comics/g2/jp/comic/14_1.jpg"],"texts":["Kalina\n好的，明白了，那就回头再聊。\nLenna\n格琳娜姐？怎么了？\nKalina\n唉……快没时间了……\nLenna\n药、药片？！难道生病了吗？！\nSFX\n咳咳\nKalina\n已经到极限了……得赶快吃下去……\nLenna\n格琳娜姐！怎么硬撑成这样啊……你要多爱惜自己呀！\nKalina\n莱、莱娜？！\nLenna\n我一定会治好你的！！\nKalina\n等等，这是误会呀……只是打电话太久吃的润喉糖而已……\nLenna\n诶？那刚才说什么“快没时间了”……\nKalina\n啊，快赶不上开会时间了……\nSFX\n咚咚（莱娜敲头） 莱娜：“别吓我呀！” / 格琳娜：“好痛……”"]},{"t":"第 15 话 垃圾处理作战","imgs":["img/comics/g2/jp/comic/15_1.jpg"],"texts":["Mayling\n最近垃圾量越积越多了，该怎么办好呢？\nCommander\n垃圾变多了？之前的处理办法不行吗？\nMayling\n您先去现场亲眼看看吧。\nMayling\n这些是一周囤下来的垃圾。\nMayling\n没用的就直接扔掉，其他的拿去回收再利用。\nCommander\n嗯，这样挺好。\nMayling\n还有这些是3天份的厨余垃圾……八成以上都是某间屋子吃剩下的。\nMayling\n所以这方面得特别留意。\nCommander\n……要不干脆造个焚化炉算了？\nMayling\n那样既不环保，冒烟还会暴露我们的位置呢。\nCommander\n说得也是……"]},{"t":"第 16 话 恶作剧的代价","imgs":["img/comics/g2/jp/comic/16_1.jpg"],"texts":["Mayling\n嘿~原来指挥官也会搞恶作剧啊！那我也不能输！\nKrolik\n别往我衣柜里乱塞饼干啊！！\nCommander\n哈哈……抱歉抱歉，以为你喜欢吃嘛！\nKrolik\n别的东西都放不进去了好不好！！\nMayling\n为了万无一失，连剧本我都准备好了♪ 恶作剧立刻启动！\nSFX\n嘎吱——（开门声）\nMayling\n指挥官你听我说~！\nCommander\n啊美玲，出大事了，这个月赤字太惨了。看来只能狠心削减开支了。\nLedger\n本月账本：严重赤字\nCommander\n半年之内全面禁喝米酒。\nCommander\n那、那个……是不是玩过头了？\nCommander\n开玩笑的啦美玲！喂，美玲……\nMayling\n“不要啊啊啊！！”（灵魂出窍，萎了）\nCaption\n花了整整两天她才缓过来。"]},{"t":"第 17 话 米什缇的毛绒惊魂夜","imgs":["img/comics/g2/jp/comic/17_1.jpg"],"texts":["Klukai\n唔……好困，我去睡了。\nKlukai\n算了，随你……要是有事马上给我起来。\nMechty\n好~（哈欠）\nMechty\n嘿嘿……今天可要睡个饱才行！\nMechty\n嗯——找个睡起来舒舒服服的地方……\nCaption\n过了一会儿……\nKlukai\n那家伙跑哪儿去了？\nMechty\n躲在这里绝对不会被发现的~\nMechty\n梦乡我来啦！\nKlukai\n！！\nCaption\n当天夜里\nKlukai\n这个抱起来还真不错嘛……\nMechty\n虽说没关系啦……但能稍微轻一点吗……（紧抱）"]},{"t":"第 22 话 莱娜的回礼","imgs":["img/comics/g2/kr/comic/22_1.jpg","img/comics/g2/kr/comic/22_2.jpg","img/comics/g2/kr/comic/22_3.jpg"],"texts":["Lenna\n好——漂亮啊~！！一定要好好给指挥官准备回礼才行~！\nLenna\n跟我穿情侣装怎么样~？\nLenna\n不行不行，完全不适合指挥官吧……\nLenna\n唔~~\nSFX\n闪亮登场！（脑补指挥官穿上偶像打歌服＋墨镜）","SFX\n（妄想中）“独一无二的亲手做巧克力♥”\nLenna\n可是我根本不会做呀！\nLenna\n现在才开始学已经来不及啦~！","Sign\n指挥官（门牌）\nLenna\n非今天不可啊……\nSFX\n噔噔~！（熊耳发箍）\nLenna\n“果然还是一家人最棒了~！！”"]},{"t":"第 23 话 纳美西丝的温柔","imgs":["img/comics/g2/en/comic/23_1.jpg"],"texts":["Narration\n运气也是赏金猎人实力的一部分。\nCommander\n纳美西丝，我想看看下个月的财政运势。（拜托别再赤字了。）\nSFX\n（点头）\nNarration\n清楚认识自身的能力非常重要。\nNemesis\n*&$%^^$)^&%#\nKrolik\n这种事你居然也能算得出来吗？！\nKrolik\n哇……噗哈哈哈哈！她说下个月百分百必赤字啊，指挥官！\nCommander\n什么？！\nCommander\n不可能！！！\nCommander\n好吧，那……嗯？\nCommander\n纳美西丝？\nKrolik\n她说叫你别担心，\nKrolik\n无论发生什么，她都会在旁边帮你的。——切，干嘛说这么肉麻的话啊？！\nCommander\n谢了……不过……你是打算靠“棱镜”来帮忙吗？\nKrolik\n“棱镜”非常有用……？切，只有你才觉得它管用吧！"]},{"t":"第 24 话 坏脾气的克罗丽科","imgs":["img/comics/g2/en/comic/24_1.jpg"],"texts":["Vepley\n哇☆是克罗丽科呀！\nVepley\n今天也超帅气！\nVepley\n维普蕾去打个招呼吧！\nVepley\n啊……那、那个……\nSFX\n吸鼻子~ / （凶狠瞪视！！！）\nKrolik\n哈？有啥事吗？！\nVepley\n没、没什么……克罗丽科好凶！\nVepley\n打招呼失败……\nKrolik\n哈？切。\nKrolik\n没事叫我干嘛？！真是浪费时间！\nVepley\n嘿嘿，虽说看起来凶巴巴的，但其实好可爱呀，就像欧布沙尔一样！\nSFX\n蹦蹦！蹦蹦！！（小兔跃起） / 克罗丽科：？"]},{"t":"第 25 话 说服力与口径成正比","imgs":["img/comics/g2/en/comic/25_1.jpg"],"texts":["Mayling\n佩里缇亚小姐，你在吗？我来送还你的便服，顺便进行房间例行检查！\nPeritya\n请进，我在里面呢。\nSFX\n（窸窸窣窣）\nMayling\n电子设备一切正常……墙壁和窗户状况良好……\nMayling\n看起来都没什么问题。隔音效果怎么样呀？\nPeritya\n隔音吗？宿舍区这里应该不会有什么吵闹的动静吧？\nMayling\n诶……啥？\nPeritya\n要是真有什么噪音的话，我们还有最简单……也最直接的解决办法。\nPeritya\n大家都懂这个道理，应该不成问题吧？\nSFX\n咔嚓——！（拉动机枪枪栓）\nMayling\n啊，那个……姑且确认一下，你没在宿舍里开过枪吧？请告诉我你没有……\nKlukai / Groza / Doll\n塞布丽娜！赶紧给我滚出来！\nSFX\n咚！咚！咚！咚！（猛砸宿舍门）\nDoll\n你半夜在房间里干什么呢？！怎么飘出这么浓的饭菜香味？！\nDoll\n都怪你！指挥官夜间巡逻时顺手吃了一口夜宵，现在脸肿得跟猪头一样！"]},{"t":"第 26 话 米什缇与咖啡","imgs":["img/comics/g2/kr/comic/26_1.jpg","img/comics/g2/kr/comic/26_2.jpg"],"texts":["Klukai\n功能饮料倒是给她喝过，不过……\nLenna\n你给米什缇试过喝咖啡吗？\nLenna\n嘿嘿，连喝咖啡的样子也超可爱呀~\nSFX\n咕噜 咕噜","SFX\n瞪大！！\nLenna\n看，她睁开眼睛了！\nKlukai & Lenna\n好可爱！！\nSFX\n呆萌眨眼（亮晶晶）"]},{"t":"第 27 话 你怎么会在这里","imgs":["img/comics/g2/kr/comic/27_1.jpg","img/comics/g2/kr/comic/27_2.jpg"],"texts":["Mechty\n我说可露凯——嗯？难得见她连床铺都没收拾啊。\nMechty\n嘛……要不先躺一会儿等等她好了。\nCaption\n过了一会儿 / Zzz… / 嗡——（开门声）\nKlukai\n呼——累死了……","Klukai\n指挥官也累了吗？……说想让我抱抱你？\nSFX\n戳 戳\nKlukai\n嗯哼~该怎么满足你呢~\nMechty\n唔嗯~\nSFX\n刷地红透！！"]},{"t":"第 28 话 特效药","imgs":["img/comics/g2/kr/comic/28_1.jpg","img/comics/g2/kr/comic/28_2.jpg"],"texts":["Narration\n感冒发烧的米什缇。\nKlukai\n来，喝完药才能快点好起来。\nSFX\n摇头 摇头\nKlukai\n哎呀呀。\nKlukai\n那可没办法啦~\nLenna\n终于轮到我出场了吗？","Klukai\n直到你肯喝药为止——\nLenna\n死亡挠痒痒大作战启动！！\nNarration\n瞬间痊愈了。\nMechty\n我、我喝药就是了！"]},{"t":"第 29 话 到底谁在吃白饭？","imgs":["img/comics/g2/kr/comic/29_1.jpg","img/comics/g2/kr/comic/29_2.jpg"],"texts":["Centaureissi\n今天是朱克罗咖啡厅的\nCentaureissi\n大扫除日！\nSFX\n嚓！（架势十足）\nSharkry\n哇啊~冲呀冲呀~！\nCentaureissi\n让我们齐心协力……\nSFX\n咻溜咻溜（踩着扫地机器人溜冰）","Sharkry\n糟糕，被堵个正着！\nSFX\n猛烈一脚踢！！ / 夏克里：“收到！！”\nCentaureissi\n请再认真一点干活好吗！"]},{"t":"第 30 话 极具“挑战性”的合照","imgs":["img/comics/g2/en/comic/30_1.jpg"],"texts":["Alva\n好。\nMechty\n哦啦哦啦！大家一起来张合照吧~\nVoymastina\n……\nMechty\n完全框不进去嘛！你们两个也太高了吧！\nSFX\n嗖——（威玛西娜单手拎起米什缇）\nVoymastina\n我来试试吧。\nAlva / Voymastina\n这样如何？"]},{"t":"第 31 话 “沉重”的关爱","imgs":["img/comics/g2/en/comic/31_1.jpg"],"texts":["Helen\n啊，请等一下。\nDushevnaya\n勇者的征途就要开启！出发吧！\nDushevnaya\n准备完毕！\nHelen\n对了！还有装下这一切的大背包！\nHelen\n得带齐换洗衣物、零食、饮料、甜点……还有一把枪！\nHelen\n谁知道外面会发生什么呢，还是把可能用得上的全带上最稳妥。\nVisual\n（杜莎妮背着比人还巨大的登山包举步维艰，海伦在后开心挥手目送）"]},{"t":"第 32 话 贝丝蒂的日常","imgs":["img/comics/g2/kr/comic/32_1.jpg"],"texts":["Narration\n贝丝蒂，深爱着达令。\nNarration\n纵使分别了整整十年，\nNarration\n她也从未怀疑过自己与达令的两情相悦！\nNarration\n或许正因如此……\nNarration\n每当心爱的达令暂时离开艾莫号，\nNarration\n她就会想立刻见到对方，急得手足无措！\nBasti\n得发条信息……呜……好想达令……\nNarration\n可十年都熬过来了，这点时间算得了什么！\nBasti\n别垂头丧气！我要是难受，达令也会伤心的！\nBasti\n打起精神来！\nBasti\n我就知道会有今天，早就准备好了！\nCaption\n锵~！手工制作指挥官棉娃娃\nBasti\n那今天就给达令棉花娃娃按个摩松松筋骨♥\nAlva\n你干嘛把棉娃娃捏得那么死？\nBasti\n什么捏死？这叫给它定型捏出好看的轮廓！\nAlva\n（小字）看着怎么像有深仇大恨一样……（嘎吱嘎吱揉捏）"]},{"t":"第 33 话 DESTINATION","imgs":["img/comics/g2/kr/comic/33_1.jpg"],"texts":["Yoohee\n大事不好了！！！\nTag\n幼熙\nYoohee\n演出用的舞台灯光全都不见了！！\nSharkry\n朱克罗咖啡厅刚好进了批新灯光哦~？要不要一起办场演出呀~♥？\nTag\n夏克里\nVepley\n演出？！也算上维普蕾一份吧~☆！\nTag\n维普蕾\nSharkry\n来得正好~！朱克罗艾莫号分店马上就要开业了，届时一起举办庆典演出吧！\nYoohee & Vepley\n哦哦~！！\nDolls\n管它什么安静的艾莫号——朱克罗艾莫号分店开业庆典演出，正式开始~！\nCommander\n我明明把那批舞台灯光卖出去了啊，为什么还是变成了这样……"]},{"t":"第 34 话 可她是闪电呀？","imgs":["img/comics/g2/kr/comic/34_1.jpg"],"texts":["Makiatto / Maker\n今天亲手做了指挥官玩偶哦！怎么样？很可爱吧！\nMaker\n每个人都有份，大家快来拿吧！\nMaker\n嘿嘿，怎么样？跟指挥官挺像的吧？带回去好好珍惜哦！\nSFX\n（乖巧点头）\nMaker\n啊，闪电！正等你过来领呢！怎么样？喜欢吗？\nSFX\n（闪电点头）心里想：“还有没有别的款呢……”\nColphne\n终于轮到我啦。\nGroza / Maker\n闪电：“嗯？哎呀~~~？” / 制作人：“你刚刚不是才拿走一个吗？”\nGroza\n你在说什么呢？（怀里偷偷藏着好几个）"]},{"t":"第 35 话 索普受害者协会","imgs":["img/comics/g2/en/comic/35_1.jpg"],"texts":["Robella\n没有呢。美玲你也在找东西吗？我的扩音器也不见了。如果你看到它，能帮我带回来吗？\nMayling\n好的没问题！\nMayling\n早安，洛贝拉！你有在附近见过这个零件吗？\nMayling\n咦？这个零件？我从来没订购过这个型号啊。会是谁的呢……？\nMayling\n嗯……这零件八成不是她的。\nDushevnaya\n美玲……紧急事态！我的瞄准镜被邪恶的小偷盗走了！害得本勇者现在连500米内的目标都打不中了！\nVoymastina\n昨晚训练时还在的。不过无妨，用拳头就足够了。\nMayling\n威玛西娜，要出任务吗？咦？等等，破罪者的钻头怎么不见了？\nMayling\n我好像知道是谁干的了……\nMayling\n快把大家的零件都还回去！\nMayling\n索普！！！\nSoppo\n扩音器·钻头·大枪……大功告成！！！"]},{"t":"第 36 话 虽为搭档却似天敌","imgs":["img/comics/g2/kr/comic/36_1.jpg"],"texts":["Robella\n啊，糟了……\nRobella\n没想到这东西到现在还没销毁掉……趁没被索普发现，晚点偷偷拿去扔了吧。\nSFX\n紧盯~~ 小框：已经被发现啦\nCaption\n偷偷捡走 / 哗啦哗啦摇晃\nSoppo\n焊得乱七八糟的铁盒？里面装着啥呀？管它呢，直接拆开看！\nSoppo\n呼，终于撬开啦！比想象中费劲多了呢~\nSoppo\n到底装了什么，才封得这么严实啊？\nSoppo\n嗯？笔记本？\nNarration\n天哪！笔记本的真面目堪称震撼！那是格里芬时期记下的《洛贝拉帅气姿势创意百选》！但这分明是努力的结晶！索普不禁为洛贝拉隐藏的苦功深深折服！\nNotebook\n姿势创意21：“哪种姿势对指挥官最显可靠？” / 宣判前确认事项：“细数你的罪恶吧”→站位与45度迎风方向确认好披风猎猎作响。\nSoppo\n这么厉害的努力必须大赞特赞！！马上拿去给指挥官看！！"]},{"t":"第 37 话 声音接单营业中","imgs":["img/comics/g2/kr/comic/37_1.jpg"],"texts":["Mityl\n声线模仿与演技大师——米蒂尔闪亮登场★请多指教啦~\nLotta & Vepley\n声音模仿？？维普蕾想看想看！\nMityl\n先清清嗓子……\nMityl (as Groza)\n（模仿闪电）“寇尔芙，别走神，集中注意力。”\nColphne\n吓！\nVepley & Lotta\n跟闪电队长简直一模一样！！太神奇了！太厉害了！\nMityl\n嘿嘿~\nLotta\n那顺便也唱一下《少女掉线》的主题曲嘛~\nVepley\n接着用维普蕾的声音唱一遍维普蕾的新歌！！\nMityl\n诶……诶诶？？\nCommander\n所以你一整天唱个不停，结果把嗓子给唱哑了……？\nMityl\n人家实在是没法拒绝那种亮晶晶的眼神嘛……"]},{"t":"第 38 话 청소 교육","imgs":["img/comics/g2/kr/comic/38_1.jpg","img/comics/g2/kr/comic/38_2.jpg"],"texts":[]},{"t":"第 39 话 스프링트랩 어쩌고저쩌고","imgs":["img/comics/g2/kr/comic/39_1.jpg","img/comics/g2/kr/comic/39_2.jpg"],"texts":[]}]],["comic-intl-nc-4koma","nc","comic","云图计划 · 官方四格 作者：aningay / @NeuralCloudJP 国际版","img/comics/nc/jp/comic/01_1.jpg","云图计划 · 10 话（非中文服务器版本）",[{"t":"第 1 话 芙洛伦的乐趣","imgs":["img/comics/nc/jp/comic/01_1.jpg"],"texts":["Florence\n哈啊——\nFlorence\n拿教授来玩吧！\nFlorence\n对了！\nFlorence\n好无聊！\nFlorence\n无聊死了！\nFlorence\n教授～要不要和我做点开心的事呀？无聊得快死掉了呢♥\n扑通扑通\nFlorence\n可要抓紧哦♥\nFlorence\n准备好了吗？\n哐当！！\nFlorence\n那就开始咯！！\nProfessor\n哎…？\nProfessor\n啊——"]},{"t":"第 2 话 剑术造诣","imgs":["img/comics/nc/jp/comic/02_1.jpg"],"texts":["Aki\n森罗万象！\nSol\n哦！！\nAki\n让你见识见识…！\n锵！！\n唰！！\nAki\n轮到你了。\nSol\n哦～\nAki\n只是花里胡哨而已嘛。\nSol\n我要上咯！！\nChelsea\n你们两个在干什么…\nChelsea\n…啊！！？\nChelsea\n安全第一！！小心火烛！！"]},{"t":"第 3 话 欢迎来到卡萝的直播间","imgs":["img/comics/nc/jp/comic/03_1.jpg"],"texts":["Persicaria\n敌人太多了！请求支援！\n诶～？卡萝不是在嘛～\n卡萝的…\nKuro\n啊哈\nPersicaria\n教、教授！其实从刚才起就看不到卡萝的身影了…\nProfessor\n又溜掉了吗！？\nPersicaria\n咦，难道说！！\nKuro\n呀吼～！大家过得还好吗～！？\nKuro\n切，被发现了。\nKuro\n记得点关注订阅哦～！！\nKuro\n教授在旁边吵死了，\nKuro\n待会见咯～"]},{"t":"第 4 话 没有硝烟的战争","imgs":["img/comics/nc/jp/comic/04_1.jpg"],"texts":["De Lacey\n教授，很高兴能见到您！要摸摸看我的尾巴吗？\nPersicaria\n德蕾丝小姐来了，教授也很开心呢。\nPersicaria\n嗯…不过…\nPersicaria\n稍微有点黏人…\nDe Lacey\n你吃醋了吗？\nPersicaria\n刚好我有空，一起吧！\nDe Lacey\n哎呀！！\nDe Lacey\n啊，对了！教授，我想起还有工作要处理！\nProfessor\n有德蕾丝在真是帮大忙了啊！\n这就是…没有硝烟的战争吗…？"]},{"t":"第 5 话 帕斯卡的尺寸","imgs":["img/comics/nc/jp/comic/05_1.jpg"],"texts":["Persica\n看吧！这就是以我为原型设计的帕斯卡人形哦！！\n锵锵！！\n好厉害！不愧是帕斯卡，这完全就是——\nPersica\n怎么样？是不是一模一样？\n咦，这是谁…？\nPersica\n看着我的眼睛说话啊！！\n和谁一样来着？我、我…"]},{"t":"第 6 话 迷糊的赫波","imgs":["img/comics/nc/jp/comic/06_1.jpg"],"texts":["将奖杯授予您！！请发表获奖感言！\n献给为天文学做出巨大贡献的我们的赫波教授！！\nHubble\n哇啊！\nHubble\n那个…夜空中的群星带着遥远昔日的约定等待着我们…天文学家们一直在寻找着它们。但我们总算没有违背约定。这份荣誉要献给帮助过我的大家，还有教授…\nHubble\n呼噜…\n咦？说什么！？\nHubble\nZzzz…\nHubble\nZzzzz…\nFresnel\n真是的～饶了我吧！开会要迟到了哦！你这个大懒虫！！\nFresnel\n快点起床啦！！\nHubble\n啊哈哈哈…"]},{"t":"第 7 话 欢迎光临，黛烟","imgs":["img/comics/nc/jp/comic/07_1.jpg"],"texts":["Kuro\n教授，今晚要不要来看七花和卡萝的演唱会？\nProfessor\n抱歉啊，今天我有安排了…\nProfessor\n拜拜！\n害羞…\nProfessor\n你们怎么会在这里…！？\nDaiyan\n是谁！？\nKuro\n突击！教授拒绝我们邀请的原因竟然是…\n哗啦！\nKuro\n为什么黛烟会在这里！？\nKuro\n多、多多…多么优雅的…美、美人！？\nNanaka\n太、太厉害了！！！\nDaiyan\n不胜荣幸！安可！！\nNanaka\n能和黛烟一起演奏，\nDaiyan\n这真是一次很棒的体验呢。\nProfessor\n真好啊…要是没有你们几个在就更好了…"]},{"t":"第 8 话 自由随性的菲涅尔","imgs":["img/comics/nc/jp/comic/08_1.jpg"],"texts":["悠哉～\nON / OFF\n认真模式\nPersicaria\n你在做什么呢？\nPersicaria\n菲涅尔～我回来啦～\n摇晃～\nPersicaria\n诶？什么？跳舞？\nFresnel\n好呀。\nFresnel\n欢迎回来！要不要一起跳舞？\n这就是…42Lab的日常吗…？\n那个，我就先告辞了…"]},{"t":"第 9 话 时代变了","imgs":["img/comics/nc/jp/comic/09_1.jpg"],"texts":["刀与剑，这是宿命的\n对决！\n光顾着摆造型了，战斗还没开始呢。／是吗？真期待啊。\n来决一胜负，看看谁更强吧！\n好无聊。\n啊！！\n就这？"]},{"t":"第 10 话 一起来做巧克力吧～","imgs":["img/comics/nc/jp/comic/10_1.jpg"],"texts":["Choco\n一起来做巧克力吧～\nBetty\n没想到做巧克力居然这么难…\nBetty\n败给它了…\nChoco\n喂！你又擅自使用厨房了吗！？\nChoco\n哎呀！谢谢你～！\nChoco\n握菜刀的姿势不对哦！要像小猫一样蜷起手指，不然很快就会伤到自己的！／原来如此！\nBetty\n有巧可在这里真是\nBetty\n太帮大忙了！呼…\nChoco\n说到小猫…\nChoco\n小猫可是不能吃巧克力的哦～是谁在偷吃呀～？\nBetty\n菜刀！！\nChoco\n快住手啊！！真的不会受伤呢！\nBetty\n主人！\n咔嚓！咔嚓！"]}]],["comic-intl-g1-trigger","gfl1","comic","少女前线1 · 官方四格 作者：Tobimura / @GirlsFrontline 国际版","img/comics/g1_trigger/jp/comic/01_1.jpg","少女前线1 · 35 话（非中文服务器版本）",[{"t":"第 1 话 连载开始","imgs":["img/comics/g1_trigger/jp/comic/01_1.jpg"],"texts":["S09地区基地\n这里工作着许多战术人形。\nKalina\n训练辛苦了！WA2000小姐！！\nWA2000\n这不是格琳娜吗，有什么事？\nKalina\n其实帕斯卡小姐有个委托想拜托您…\nWA2000\n什么事？\nKalina\n她希望能收集战术人形在非战斗状态下的日常数据。\nWA2000\n不要，我可是为了战斗而生的好吗？\nKalina\n难道连WA小姐这样的精英人形也觉得很难吗…\nWA2000\n怎么可能做不到！\nKalina\n那我就这样转告她咯！\nKalina\n真好糊弄…"]},{"t":"第 2 话","imgs":["img/comics/g1_trigger/jp/comic/02_1.jpg"],"texts":["WA2000\n话说回来，非战斗时的数据指挥官手里不就有吗？\nWA2000\n直接用那个不就好了。\nPersica\n指挥官的数据可不行哦。\nWA2000\n帕斯卡！\nPersica\n指挥官的数据仅限于指挥官能够观测到的范围。\nPersica\n我这次想要的是指挥官看不到的那一面。\nWA2000\n就算这样，为什么非得是我啊？\nPersica\n我们发现私底下的交流有助于提升人形的心智性能呢。\nPersica\n所以想要收集战术人形之间互相交流时的数据。\nPersica\n因为笨嘴拙舌的人形在交流时心智波动会更明显嘛。\nWA2000\n你说谁笨嘴拙舌啊！！"]},{"t":"第 3 话","imgs":["img/comics/g1_trigger/jp/comic/03_1.jpg"],"texts":["WA2000\n为什么我非得遭遇这种事…\n受命收集人形数据的WA2000。\nSpringfield\n呵呵，不用担心哦。\nSpringfield\n我也受托来协助WA小姐呢。\nWA2000\n是吗？看来她们还算有点眼力见。\nWA2000\n不过收集交流时的数据，具体要做什么才好呢？\nSpringfield\n让我想想…\nSpringfield\nWA小姐不如先从练习与人相处开始吧？\nWA2000\n我难道是那种水平吗？！"]},{"t":"第 4 话","imgs":["img/comics/g1_trigger/jp/comic/04_1.jpg"],"texts":["Springfield\n与人交往的基本就是从打招呼开始。\nSpringfield\n让我们看看WA小姐平时是怎么打招呼的吧。\nWA2000\n为什么还会有录像啊？！\nWA2000\n你好…\nSpringfield\n这样可不行呢。\nSpringfield\n这是之前手枪人形向您打招呼时的录像呢。\nHG Doll\nWA前辈你好！\nWA2000\n我是教学视频里的反面教材吗…？！\nSpringfield\n打招呼最重要的是笑容哦。\nSpringfield\n搭配一些肢体动作也很不错呢。\nSpringfield\n如果是心智年龄较小的孩子，出击归来时给个拥抱也许也不错。\nWA2000\n你是认真的吗？拥抱…？\nSpringfield\n…WA小姐只要能好好打招呼就已经很棒了哦。"]},{"t":"第 5 话","imgs":["img/comics/g1_trigger/jp/comic/05_1.jpg"],"texts":["Springfield\n今天的练习就到这里，辛苦了！\nWA2000\n真是遭了大罪了…\nSpringfield\n只要好好打招呼，一定能和大家打成一片的！\nWA2000\n话虽如此，交朋友本来也不是目的就是了…\nWA2000\n…谢谢你教了我这么多。\nWA2000\n我也会试着稍微努力去和人相处的…\nSpringfield\n突、突然变得这么坦率太犯规了啦…\nWA2000\n干、干嘛啦！我只是道个谢而已吧？！\n*闪亮*"]},{"t":"第 6 话","imgs":["img/comics/g1_trigger/jp/comic/06_1.jpg"],"texts":["WA与春田决定四处看看人形们平时都在做什么。\nWA2000\n这不是樱花吗，这么着急是去哪儿啊？\nSakura\nWA小姐！我正要去神社工作呢！\nWA2000\n神社？\nSakura\n我作为巫女在负责驱邪祈福之类的工作哦。\nWA2000\n哇，听起来好厉害啊。\nSpringfield\n听起来很辛苦呢…不嫌弃的话需要我们帮忙吗？\nSakura\n最近来参拜的人越来越多，人手实在不够用呢…\nSakura\n诶…\nSakura\nWA小姐…\n*眼泪汪汪*\nWA2000\n开、开玩笑的啦！肯定会去帮忙的嘛！！"]},{"t":"第 7 话","imgs":["img/comics/g1_trigger/jp/comic/07_1.jpg"],"texts":["Springfield\n我还是第一次穿巫女服呢。\nSakura\n两位穿起来都非常合身呢！！\nSakura\n很有架势呢！\nWA2000\n那我们要做什么才好呢？\nSakura\n我想请WA小姐帮忙敲太鼓…\nSakura\n找到了！请用这个吧！\nWA2000\n这、这是…？\nSakura\n鼓槌和扭绳头带！\nWA2000\n扭、扭绳…？\nWA2000\n真的非戴这个不可吗？\nSakura\n从神社的礼仪来说，还是不戴比较合适呢。\nWA2000\n那你干嘛拿出来啊…"]},{"t":"第 8 话","imgs":["img/comics/g1_trigger/jp/comic/08_1.jpg"],"texts":["WA2000\n还挺难的呢。\nSakura\n毕竟是第一次嘛，我来为您示范一下吧。\nWA2000\n哦哦！好厉害啊！！\nWA2000\n有什么诀窍吗？\nSakura\n我都是把它当成兵蚁来敲的。\nWA2000\n是、是吗…\nWA2000\n发泄压力…？"]},{"t":"第 9 话","imgs":["img/comics/g1_trigger/jp/comic/09_1.jpg"],"texts":["正在夜间露营的WA2000一行人。\nMLE Mk I\n星空真美啊，这样的夜晚真让人想吃仰望星空派呢。\nWA2000\n仰望星空派？\nSpringfield\n仰望星空的派？那是什么样的派呢？\nMLE Mk I\n这是我家乡的料理之一…我正好带来了，大家一起吃吧？\nMLE Mk I\n还有很多，请务必尝尝！\nMLE Mk I\n果然还是这个味道最棒了！\nWA2000\n这到底是什么味道啊…\nSpringfield\n噗——真、真美味呢…\nWA2000\n你发出了我从来没听过的声音呢…"]},{"t":"第 10 话","imgs":["img/comics/g1_trigger/jp/comic/10_1.jpg"],"texts":["Springfield\n今天我来教你们两位做料理！一起做出美味的蛋糕吧！！\nMLE Mk I\n干劲十足呢…\nWA2000\n一定是上次吃到的东西给她的冲击太大了吧。\nSpringfield\n首先把鸡蛋打进碗里搅拌起泡！\nWA2000\n李-恩菲尔德你不穿围裙吗？咖啡厅的可以借给你哦。\nWA2000 / MLE Mk I\n弄脏了可不管你哦。 / 不用在意。\nMLE Mk I\n只要小心一点肯定没问题的…\nMLE Mk I\n其实我没有围裙…借来穿也不太好意思。\nMLE Mk I\n你们弄脏了我的制服呢…！！\nSpringfield\n对、对不起…\nWA2000\n难道是我的错吗…"]},{"t":"第 11 话","imgs":["img/comics/g1_trigger/jp/comic/11_1.jpg"],"texts":["MLE Mk I\n不知道做好没有呢？\nWA2000\n能做的都做了，大概没问题吧…\nWA2000\n意外地挺简单的嘛。\nSpringfield\n趁它晾凉的时候，我们来想想怎么装饰吧。\nMLE Mk I\n那我正好带来了好东西哦！\nMLE Mk I\n这样就营养满满啦！\nWA2000 / Springfield\n李-恩菲尔德…作战报告书不是食物— / WA小姐，别再说下去了！！"]},{"t":"第 12 话","imgs":["img/comics/g1_trigger/jp/comic/12_1.jpg"],"texts":["Five-seveN\n这不是WA嘛，最近好像一直在到处找不同的人形呢。\nFive-seveN\n像你这样的傲娇能胜任这种任务吗～？\nWA2000\n少管闲事…FAL…Five-seveN…\nFive-seveN\n对了！不如让我来帮你吧？大家都说我可是很平易近人的哦？\nFAL\n不不，这种事还是像我这样品味绝佳的精英人形更适合吧？\nFive-seveN / FN-49\n真傲慢呢…多少学学FN49吧？ / 对不起…对不起…\nFAL\n你说什么？\nFive-seveN\n你才是永远都那么自信过头吧！\nFAL\n那身为队长的我就更优秀了，不是吗？\nWA2000\n说好的要帮我呢…？\nFAL\n因为优秀，所以理所当然嘛！\nFive-seveN\n整天把头衔挂在嘴边…你连想法都这么土气吗？"]},{"t":"第 13 话","imgs":["img/comics/g1_trigger/jp/comic/13_1.jpg"],"texts":["FAL\n这样吵下去也没个结果啊…\nFAL\n既然刚好有裁判在…干脆一决胜负看谁更优秀吧！\nWA2000\n裁判…\nFive-seveN\n正合我意！\nFAL\n谁的品味更胜一筹——用时尚穿搭来决胜负吧！\nFive-seveN\n口气倒是不小，看我把你那傲慢的鼻子给打扁！\nFAL / Five-seveN\n来吧，选哪边！\nWA2000\n两边服装的槽点都太强，完全分不出高下啊…\nWA2000\n平局吧。"]},{"t":"第 14 话","imgs":["img/comics/g1_trigger/jp/comic/14_1.jpg"],"texts":["有人知道FN小队的队长去哪了吗～？\nFNC还有FN49…那两位的话…\nFive-seveN\n虽然心里还是不太服气…不过既然是平局那也没办法…\nFive-seveN\n嘛…你的泳装也还算不错啦…\nFAL\n就算被同为女生的你夸奖我也不会开心的啦…\nFive-seveN\n什、什么啊真不坦率…就算都是女生也…\nFNC\n她们在那边打情骂俏呢。\nFNC\n快把她们领回去吧。\nFN-49\n真是给大家添麻烦了…"]},{"t":"第 15 话","imgs":["img/comics/g1_trigger/jp/comic/15_1.jpg"],"texts":["Type 97\n呀啊！\nSpringfield\n哎呀？\nSpringfield\n97式？你怎么在那种地方…\nType 97\n我怕被姐姐训话，所以躲起来了啊~\nSpringfield\n你没事吧？\nType 97\n姐姐没来这附近吧？\nSpringfield\n我倒是没看见95式…你闯什么祸了吗？\nType 97\n我在保养枪械的时候，不小心把姐姐的披风弄脏了啊…\nType 97\n还是洗不掉的那种污渍，明明是白衣服的说…\nSpringfield\n我觉得还是早点去道歉比较好哦？"]},{"t":"第 16 话","imgs":["img/comics/g1_trigger/jp/comic/16_1.jpg"],"texts":["Type95\n请问您看到97式了吗？\nSpringfield\n95式…？！\nSpringfield\n呃，这个嘛…\nSpringfield\n这附近我倒是没看见…\nType95\n这样啊，那可真是伤脑筋呢…\nType95\n看来得给她来点更严厉的惩罚才行呢…\nType 97\n对不起啦—！\nType 97\n姐姐我错了！！"]},{"t":"第 17 话","imgs":["img/comics/g1_trigger/jp/comic/17_1.jpg"],"texts":["Type 97\n把披风弄脏了真是对不起，姐姐…\nType95\n知道道歉就好了！下次要小心哦。\nSpringfield\n看来她们和好了呢…\nType 97\n作为赔礼…\nType95\n礼物？\nSpringfield\n真好呢！\nType 97\n对了，我有礼物要送给姐姐哦！\nType95\n97式…？这件衣服…是不是太露骨了点…\nType 97\n才不会呢！超级适合你的哦！\nType 97\n姐姐！\nWA2000\n摄影会开始了…\nSpringfield\n虽然看起来完全不像害羞的样子就是了…\nType95\n真是的…我也是会害羞的好吗？"]},{"t":"第 18 话","imgs":["img/comics/g1_trigger/jp/comic/18_1.jpg"],"texts":["在咖啡厅\nSpringfield\nAK-12小姐？您睡着了吗？\nAK-12\n我醒着哦。\nAK-12\n我可是很特别的！就算不睁开眼睛也能看清一切哦。\nSpringfield\n那我可以试探一下吗？\nSpringfield\n这是几根呢？\nSpringfield\n回答正确！那么请问背后的玻璃杯有几个？\nAK-12\n3根。\nAK-12\n19个。\nSpringfield\n不过这罐子里的咖啡豆数量总不能…\nAK-12\n当、当然也知道啦…？深度演算模式！\nSpringfield\n您这简直是在死盯着看呢…"]},{"t":"第 19 话","imgs":["img/comics/g1_trigger/jp/comic/19_1.jpg"],"texts":["叮铃铃\nAN-94\nAK-12！原来你在这里啊。\nAK-12\nAN-94也来了啊。这家咖啡厅还挺不错的呢。\nAK-12\n对你这种平时不知道怎么放松的人来说挺合适的吧？\nAN-94\n是这样吗？\nAK-12\n不过我也希望你一个人能多出来走走。\nAN-94\n如果AK-12会来的话，那样倒也不错。\nAN-94\nAK-12不在的话，我就会觉得不安，或者说静不下心来……\nSpringfield\n我早就料到会有这种情况，所以特意准备了这个！\n借自宿舍\nAK-12\n不是，为什么会有这种东西啊？！\nAN-94\n如果是这样的话……！！"]},{"t":"第 20 话","imgs":["img/comics/g1_trigger/jp/comic/20_1.jpg"],"texts":["AK-12\n唔……\nSpringfield\n哎呀？是不是喝得有点多啦？\nAN-94\n很少见到AK-12变成这样。\nAN-94\n她的兴趣转移得很快。\nAN-94\n平时的话，她应该马上就会去别的地方了。\nSpringfield\n她能玩得开心真是太好了。\nAN-94\n这里应该是个好地方。我下次还会再来的。\nSpringfield\n好的！随时欢迎光临♪\nAN-94\n最后还有一件事。\nAN-94\n那个AK-12的手办，在哪里能买到？\nSpringfield\n啊，您说这个的话……\nAN-94\n原来你醒着啊～"]},{"t":"第 21 话","imgs":["img/comics/g1_trigger/jp/comic/21_1.jpg"],"texts":["在医务室\n哎呀？S.A.T.8？\n你好呀～有什么事吗～？\nS.A.T.8\n我决定养一只宠物，所以过来找找看。\n真的吗！已经决定要养哪一只了吗？\nS.A.T.8\n还没有定下来……有什么推荐的孩子吗？\n大家都是好孩子呢……非要选一个的话……\n找到了！这孩子特别聪明乖巧哦～\nS.A.T.8\n它会做什么呢？\n抹除！\nS.A.T.8\n不是，这难道不是铁血吗……！？"]},{"t":"第 22 话","imgs":["img/comics/g1_trigger/jp/comic/22_1.jpg"],"texts":["沉甸甸……\n你的头发已经变成不得了的状态了呢……\nS.A.T.8\n它们好像非常喜欢这里呢～\nWA2000\n总觉得大家看起来都很惬意呢。\nS.A.T.8\n是这样吗？\nS.A.T.8\nWA小姐也要摸摸看吗？\nWA2000\n有点在意\nWA2000\n……那个。\nS.A.T.8\n不用客气的哦～\nS.A.T.8\n像太阳一样暖洋洋的，WA小姐也喜欢上了呢～\n下、下一个可以让我也试试吗……！！"]},{"t":"第 23 话","imgs":["img/comics/g1_trigger/jp/comic/23_1.jpg"],"texts":["对了！\n两位也来试试喂食吗？\nS.A.T.8\n喂食吗？\nWA2000\n这不会对身体不好吧……\n这是我的特制披萨！超受欢迎的哦！\nWA2000\n……给它们吃这个真的没问题吗？\nS.A.T.8\n原来如此……\nS.A.T.8\n真不敢相信这是给宠物吃的。\nWA2000\n为什么你自己吃起来了啊！\n没关系的！我就是按人也能吃的标准做的哦～\nS.A.T.8\n——我也要住在这里了……\nS.A.T.8\n如果每天都能吃到这个的话……\n每天吃还是有点……\nWA2000\n你到底在胡说些什么啊……"]},{"t":"第 24 话","imgs":["img/comics/g1_trigger/jp/comic/24_1.jpg"],"texts":["损坏的傀儡\nP90小姐？你在做什么呢？\nP90\n我觉得扔掉太可惜了，就想着把衣服拿走。\n衣服……\n连那种地方也要扒吗……\nP90\n这拿来做Cosplay道具可好用了！\nP90\n材料当然是越多越好啦～\n虽然还是帮你拿过来了……这样真的没问题吗？\nP90\n没问题啦！以前也从来没人说过什么哦？\nWA2000\n你们两个——！！\nWA2000\n我、我的傀儡被人扒光了啊！！\nP90\n那一定是铁血干的好事！！\nWA2000\n什……！？铁血……！？简直不可理喻！！\n撒起谎来脸不红心不跳的呢……"]},{"t":"第 25 话","imgs":["img/comics/g1_trigger/jp/comic/25_1.jpg"],"texts":["P90\n春田小姐快看快看！超厉害的对吧！\nSpringfield\n这是前几天捡到的东西吗？\nSpringfield\n真是太厉害了呢……\nP90\n嗯！我照着自己的尺码改好了！\nP90\n嘿嘿～现在还要对大家保密哦！\nSpringfield\n不打算给大家看看吗？\n沙沙作响\nP90\n那个呀！我有点想偷偷干的事情嘛——\nP90\n我想穿着这身假扮成WA！\nSpringfield\n出事了我可不管哦？"]},{"t":"第 26 话","imgs":["img/comics/g1_trigger/jp/comic/26_1.jpg"],"texts":["嗖——咻！\nWA2000\n最近总有人汇报一些我完全没印象的行动……\nWA2000\n这到底是怎么回事……\nWA2000\n……！？\nWA小姐好厉害！明明是步枪人形，身手居然这么矫健！\nP90\n我可是为了杀戮而生的哦？这种程度当然不在话下啦！\nWA2000\nP90，你有什么想解释的吗？\nP90\n对不起！真的对不起WA！\nWA2000\n不过做得简直跟真的一模一样，你到底是从哪弄来这身衣服的？\nP90\n呜……那、那个……\nWA2000\n果然就是你干的啊！\nP90\n啊啊！别撕破啊！！"]},{"t":"第 27 话","imgs":["img/comics/g1_trigger/jp/comic/27_1.jpg"],"texts":["在咖啡厅\nWA2000\nMDR？板着一张严肃的脸怎么啦？\nMDR\n哎呀，我发的帖子反响不太好嘛。\nWA2000\n哼，什么样的帖子？\nMDR\n就是那个叫“终于曝光！指挥官的誓约候选人竟是！？”的帖子……\nWA2000\n什——！\nMDR\n我说的是钓鱼贴啦。\nWA2000\n把、把刚才的事忘掉！！\nMDR\n哦呀哦呀～小WA～？很在意指挥官的事吗～？\nWA2000\n信不信我揍扁你啊！"]},{"t":"第 28 话","imgs":["img/comics/g1_trigger/jp/comic/28_1.jpg"],"texts":["发件人：MDR 收件人：WA2000 快看↓ http://tarekomich.com/\n战斗中的MDR与WA2000\nWA2000\nMDR，你那边不要紧吧？\nWA2000\n发了什么东西过来……\nMDR\n接下来就要把铁血通通扫平啦！！大家记得给我加油哦！\nWA2000\n这是什么啊！？这家伙在搞直播吗！？\nWA2000\n快给我停下！被骂了我可不管你哦！？\nMDR\n啊哈哈！刚收到小WA发来的训斥私信啦！\nMDR\n呀啊！小WA！？你刚才是不是瞄准我开枪了！？\nWA2000\n谁让你穿得黑漆漆的，我把你当成铁血了。"]},{"t":"第 29 话","imgs":["img/comics/g1_trigger/jp/comic/29_1.jpg"],"texts":["WA2000\n刚才那场战斗真是够呛呢……\nMDR\n呜哇——浑身破破烂烂的。\nMDR\n是啊——\nWA2000\n也得考虑一下撤退才行……\nMDR\n小WA！来拍照吧！\nWA2000\n等、等下，怎么突然要拍照？\nMDR\n和小WA的性感大破照……这波绝对要火！！\nWA2000\n哈啊啊？删掉！马上给我删掉！！"]},{"t":"第 30 话","imgs":["img/comics/g1_trigger/jp/comic/30_1.jpg"],"texts":["来到AA12宿舍做客的WA2000 / 开始啦！\nKalina\n大家晚上好！我是MC格琳娜！！\nWA2000\n这、这就是传说中的咨询室……\nAA-12\nMC格琳娜会倾听各种各样的烦恼呢。\nAA-12\n我也有投稿过好几个烦恼哦。\nWA2000\n原来如此。\nKalina\n第一封来信来自我们的老朋友“酮症”听众！！\nAA-12\n来啦——！！这是我，是我啊！！\nKalina\n这位听众居然每周都会寄来10封以上的来信！！\nAA-12\n这就是核心听众的热情……！！\nWA2000\n哦哦……"]},{"t":"第 31 话","imgs":["img/comics/g1_trigger/jp/comic/31_1.jpg"],"texts":["WA2000\n好猛……\nKalina\n以上就是电台昵称“蝎子”听众的来信！\nAA-12\n我懂……太美好了……实在是太戳我了……\nAA-12\n……WA你困了吗？现在才刚到精彩的地方呢。\nWA2000\n我、我刚才睡着了吗……？\nAA-12\n真拿你没办法呀～现在睡着了太可惜了……\nWA2000\n唔噗！？你、你在干什么……！？\nAA-12\n特制能量糖果！\nAA-12\n漫漫长夜才刚开始呢～\nWA2000\n感觉心悸得厉害！这东西真的没问题吗……！？\n瑟瑟发抖"]},{"t":"第 32 话","imgs":["img/comics/g1_trigger/jp/comic/32_1.jpg"],"texts":["AA-12\n走太慢啦～WA你不要紧吧？\nWA2000\n好困……\nAA12\nWA2000\n明明完全没睡，为什么还这么精神啊……\nAA-12\n嗯——？WA你也含一根这个吗？\nWA2000\n诶，糖果……？那、那就只吃一根……\nWA2000\n真是拿它没办法呢……\n最近小WA总是浑身发抖地念叨着“糖……糖……”，这是怎么回事呢……？\n戒断反应\nAA-12\n我、我只是给了她一颗糖而已啊！？"]},{"t":"第 33 话","imgs":["img/comics/g1_trigger/jp/comic/33_1.jpg"],"texts":["训练结束后的WA与索米\nWA2000\n今天的训练可真够呛呢……\nSuomi\n那我有个好地方推荐给WA小姐哦——\nWA2000\n哼——什么样的地方？\nSuomi\n那么第一站就是这里！\nSuomi\n我的故乡芬兰的特产！桑拿房！\nWA2000\n第一次蒸桑拿\nWA2000\n我最怕热了……真的没问题吗……\nWA2000\n是、是吗……？\nSuomi\n您一定会喜欢的！痛痛快快出汗把疲劳都赶走吧！\nSuomi\n而且这间桑拿还能蒸芬兰蒸汽浴哦！\nWA2000\n好、好烫烫烫烫好烫啊！！"]},{"t":"第 34 话","imgs":["img/comics/g1_trigger/jp/comic/34_1.jpg"],"texts":["WA2000\n嘛，不管怎么说确实神清气爽了不少……\n暖呼呼\nSuomi\n那就太好了！下一站是WA小姐也很熟悉的地方哦。\nSuomi\n出完汗就要补充水分！\nWA2000\n那我就喝点索米平时常点的东西吧。\nSpringfield\n久等了！\nSuomi\n说到这个果然还是基地咖啡厅最棒了！\nSpringfield\n那样的话就是这杯莫洛托夫鸡尾酒了吧。\nWA2000\n！？\nSuomi\n真是的！那是我用来请那群浑身洋葱馅饼味的野蛮家伙喝的啦～\n哈哈哈\nSpringfield\n哎呀，好像确实如此呢。\nWA2000\n这家店究竟是怎么开下去的啊……"]},{"t":"第 35 话","imgs":["img/comics/g1_trigger/jp/comic/35_1.jpg"],"texts":["Suomi\n终于只剩下最后一个项目了呢……\nSuomi\n桑拿配美酒之后，压轴的当然就是卡拉OK啦！\nWA2000\n我已经换好衣服了哦。\nWA2000\n是、是吗……？\nSuomi\n难得大家都在，今天一起唱歌吧！\nWA2000\n这家咖啡厅居然连卡拉OK都有啊……\nSpringfield\n有时候这里也会变成歌声咖啡厅哦。\nSuomi\n那就先从这首经典曲目开始吧！\nWA2000\n！？\nWA2000\n等、等一下，这到底是什么歌啊……！？\nSuomi\n什么歌……就是重金属摇滚呀……？\nSuomi\n这可是消除训练疲劳的良药哦？\nWA2000\n怎么可能有那种效果啊！！"]}]]],
  // 无封面书的兜底图（云图宿舍→人形立绘；其他→相近场景图）
  _FB: {"nc-dorm-yanny":"img/nc-portrait/yanny.webp","nc-dorm-mai":"img/nc-portrait/mai.webp","nc-dorm-max":"img/nc-portrait/max.webp","nc-dorm-persicaria":"img/nc-portrait/persicaria.webp","nc-dorm-anna":"img/nc-portrait/anna.webp","nc-dorm-sol":"img/nc-portrait/sol.webp","nc-dorm-fresnel":"img/nc-portrait/fresnel.webp","nc-dorm-camellia":"img/nc-portrait/camellia.webp","nc-dorm-fern":"img/nc-portrait/fern.webp","nc-dorm-hubble":"img/nc-portrait/hubble.webp","nc-dorm-hatsuchiri":"img/nc-portrait/hatsuchiri.webp","nc-dorm-sueyoi":"img/nc-portrait/sueyoi.webp","nc-dorm-hanna":"img/nc-portrait/hanna.webp","nc-dorm-turing":"img/nc-portrait/turing.webp","nc-dorm-persicaria_species":"img/nc-portrait/persicaria_species.webp","nc-dorm-simo":"img/nc-portrait/simo.webp","nc-dorm-chelsea":"img/nc-portrait/chelsea.webp","nc-dorm-zion":"img/nc-portrait/zion.webp","nc-dorm-abigail":"img/nc-portrait/abigail.webp","nc-dorm-earhart":"img/nc-portrait/earhart.webp","nc-dorm-octogen":"img/nc-portrait/octogen.webp","nc-dorm-sockdolager":"img/nc-portrait/sockdolager.webp","nc-dorm-uranus":"img/nc-portrait/uranus.webp","nc-dorm-croque":"img/nc-portrait/croque.webp","nc-dorm-evelyn":"img/nc-portrait/evelyn.webp","nc-dorm-delacey":"img/nc-portrait/delacey.webp","nc-dorm-python":"img/nc-portrait/python.webp","nc-dorm-magnhilda":"img/nc-portrait/magnhilda.webp","nc-dorm-hk416":"img/nc-portrait/hk416.webp","nc-dorm-cascadia":"img/nc-portrait/cascadia.webp","nc-dorm-xinghuan":"img/nc-portrait/xinghuan.webp","nc-dorm-yuwang":"img/nc-portrait/yuwang.webp","nc-dorm-penumbra":"img/nc-portrait/penumbra.webp","nc-dorm-shale":"img/nc-portrait/shale.webp","nc-dorm-bonee":"img/nc-portrait/bonee.webp","nc-dorm-imhotep":"img/nc-portrait/imhotep.webp","nc-dorm-panakeia":"img/nc-portrait/panakeia.webp","nc-dorm-rise":"img/nc-portrait/rise.webp","nc-dorm-florence":"img/nc-portrait/florence.webp","nc-dorm-vee":"img/nc-portrait/vee.webp","nc-dorm-helix":"img/nc-portrait/helix.webp","nc-dorm-lind":"img/nc-portrait/lind.webp","nc-dorm-sangoma":"img/nc-portrait/sangoma.webp","nc-dorm-belladonna":"img/nc-portrait/belladonna.webp","nc-dorm-salmon":"img/nc-portrait/salmon.webp","nc-dorm-choco":"img/nc-portrait/choco.webp","nc-dorm-jessie":"img/nc-portrait/jessie.webp","nc-dorm-lam":"img/nc-portrait/lam.webp","nc-dorm-betty":"img/nc-portrait/betty.webp","nc-dorm-angela":"img/nc-portrait/angela.webp","nc-dorm-ksenia":"img/nc-portrait/ksenia.webp","nc-dorm-sakuya":"img/nc-portrait/sakuya.webp","nc-dorm-dusevnyj":"img/nc-portrait/dusevnyj.webp","nc-dorm-horizon":"img/nc-portrait/horizon.webp","nc-dorm-centaureissi":"img/nc-portrait/centaureissi.webp","nc-dorm-aki":"img/nc-portrait/aki.webp","nc-dorm-gin":"img/nc-portrait/gin.webp","nc-dorm-erika":"img/nc-portrait/erika.webp","nc-dorm-clotho":"img/nc-portrait/clotho.webp","nc-dorm-dupin":"img/nc-portrait/dupin.webp","nc-dorm-taisch":"img/nc-portrait/taisch.webp","nc-dorm-luna":"img/nc-portrait/luna.webp","nc-dorm-kimie":"img/nc-portrait/kimie.webp","nc-dorm-centaureissisp":"img/nc-portrait/centaureissisp.webp","nc-dorm-tony":"img/nc-portrait/tony.webp","nc-dorm-lewis":"img/nc-portrait/lewis.webp","nc-dorm-groove":"img/nc-portrait/groove.webp","nc-dorm-banxsy":"img/nc-portrait/banxsy.webp","nc-dorm-twigs":"img/nc-portrait/twigs.webp","nc-dorm-nanaka":"img/nc-portrait/nanaka.webp","nc-dorm-willow":"img/nc-portrait/willow.webp","nc-dorm-kuro":"img/nc-portrait/kuro.webp","nc-dorm-haze":"img/nc-portrait/haze.webp","nc-dorm-nora":"img/nc-portrait/nora.webp","nc-dorm-nascita":"img/nc-portrait/nascita.webp","nc-dorm-puzzle":"img/nc-portrait/puzzle.webp","nc-dorm-crypter":"img/nc-portrait/crypter.webp","nc-dorm-gastronomie":"img/nc-portrait/gastronomie.webp","nc-dorm-undline":"img/nc-portrait/undline.webp","nc-dorm-jiangyu":"img/nc-portrait/jiangyu.webp","nc-dorm-yelena":"img/nc-portrait/yelena.webp","nc-dorm-bonneville":"img/nc-portrait/bonneville.webp","nc-dorm-eos":"img/nc-portrait/eos.webp","nc-dorm-angelus":"img/nc-portrait/angelus.webp","nc-dorm-hubble_darkstar":"img/nc-portrait/hubble_darkstar.webp","nc-dorm-solsp":"img/nc-portrait/solsp.webp","nc-dorm-rintaro":"img/nc-portrait/rintaro.webp","nc-dorm-mayuri":"img/nc-portrait/mayuri.webp","nc-dorm-kurisu":"img/nc-portrait/kurisu.webp","nc-dorm-havoc":"img/nc-portrait/havoc.webp","nc-dorm-inola":"img/nc-portrait/inola.webp","nc-dorm-eniac":"img/nc-portrait/eniac.webp","nc-dorm-olivia":"img/nc-portrait/olivia.webp","g1-ev--7-1-4-Point3498":"img/g2cg/cg-32-crossroads.webp"},
  // 内嵌书单（离线可用）：[id, 游戏, 分类, 排序, 段落数, 章节数, 中文标题, 英文标题, 封面路径]
  // 站点更新极慢，内嵌后分类列表不依赖网络，也不受代理配置影响。
  _CATALOG: [["g2-main-2","gfl2","main",1,686,13,"双摆推演","Double Pendulum Simulation","img/story/theme/g2-main-2.webp"],["g2-main-3","gfl2","main",2,743,15,"第二信号","Second Signal","img/story/theme/g2-main-3.webp"],["g2-main-4","gfl2","main",3,1008,13,"缺位拟合","Lacuna Rectification","img/story/theme/g2-main-4.webp"],["g2-main-5","gfl2","main",4,939,17,"逆序矩阵","Reverse Matrix","img/story/theme/g2-main-5.webp"],["g2-main-6","gfl2","main",5,1007,14,"异频共振","Heterodyne Resonance","img/story/theme/g2-main-6.webp"],["g2-main-7","gfl2","main",6,1057,15,"简谐周期","Harmonic Cycle","img/story/theme/g2-main-7.webp"],["g2-main-8","gfl2","main",7,1045,12,"放射衰变","Radiation Decay","img/story/theme/g2-main-8.webp"],["g2-main-9","gfl2","main",8,1154,10,"叠影效应","Aliasing Effect","img/story/theme/g2-main-9.webp"],["g2-main-10","gfl2","main",8.3,1607,16,"于灰败的羽翼中","Amidst Wings of Gray","img/story/theme/g2-main-10.webp"],["g2-main-11","gfl2","main",8.7,2843,17,"苦涩荆棘与矢车菊","Bitter Thorns and Daisies","img/story/theme/g2-main-11.webp"],["g2-main-12","gfl2","main",9,1206,21,"远日点·上篇","Aphelion - Part 1","img/story/theme/g2-main-12.webp"],["g2-main-13","gfl2","main",10,2319,24,"远日点·下篇","Aphelion - Part 2","img/story/theme/g2-main-13.webp"],["g2-main-14","gfl2","main",6.5,1483,19,"驻行者·上篇","Sojourners - Part I","img/story/theme/g2-main-14.webp"],["g2-main-15","gfl2","main",6.7,886,7,"驻行者·下篇","Sojourners - Part II","img/story/theme/g2-main-15.webp"],["g2-main-16","gfl2","main",11,2285,31,"错位锚定·上篇","Deep Oblivion - Part 1","img/story/theme/g2-main-16.webp"],["g2-main-17","gfl2","main",12,2351,28,"错位锚定·下篇","Deep Oblivion - Part 2","img/story/theme/g2-main-17.webp"],["g2-main-18","gfl2","main",12.5,1944,20,"交织突进","Intertwined Assault","img/story/theme/g2-main-18.webp"],["g2-main-19","gfl2","main",13,1817,14,"火花之罪·上篇","Corposant - Part 1","img/story/theme/g2-main-19.webp"],["g2-main-20","gfl2","main",14,3191,18,"火花之罪·中篇","Corposant - Part 1.5","img/story/theme/g2-main-20.webp"],["g2-main-21","gfl2","main",15,3377,39,"火花之罪·下篇","Corposant - Part 2","img/story/theme/g2-main-21.webp"],["g2-main-23","gfl2","main",16,3096,28,"歧路双轨·上篇","Antiparallel - Part 1","img/story/theme/g2-main-23.webp"],["g2-main-24","gfl2","main",17,1745,19,"歧路双轨·下篇","Antiparallel - Part 2","img/story/theme/g2-main-24.webp"],["g2-main-26","gfl2","main",18,2477,29,"铸碑者的黎明·上篇","Dawnforger: Part 1","img/story/theme/g2-main-26.webp"],["g2-main-27","gfl2","main",19,2653,26,"铸碑者的黎明·下篇","Dawnforger: Part 2","img/story/theme/g2-main-27.webp"],["g2-main-28","gfl2","main",19.5,3097,22,"信号波重度依赖","Needy Catgirl Overload","img/story/theme/g2-main-28.webp"],["g2-main-29","gfl2","main",20,5238,31,"镜像冗余·上篇","Chiral Redundancy - Part 1","img/story/theme/g2-main-29.webp"],["g2-main-30","gfl2","main",21,4643,32,"镜像冗余·下篇","Chiral Redundancy - Part 2","img/story/theme/g2-main-30.webp"],["g2-main-122","gfl2","main",22,5659,31,"伊利昂之围·上篇","Siege of Iliad - Part I","img/story/theme/g2-main-122.webp"],["g2-main-123","gfl2","main",23,3371,28,"伊利昂之围·中篇","Siege of Iliad - Part II","img/story/theme/g2-main-123.webp"],["g2-main-124","gfl2","main",24,3148,16,"伊利昂之围·下篇","Siege of Iliad - Part III","img/story/theme/g2-main-124.webp"],["g2-main-125","gfl2","main",25,3607,15,"静默突触·初篇","Silent Synapses - Part I","img/story/theme/g2-main-125.webp"],["g2-main-126","gfl2","main",26,2592,12,"静默突触·承篇","Silent Synapses - Part II","img/story/theme/g2-main-126.webp"],["g2-main-127","gfl2","main",27,2325,13,"静默突触·转篇","Silent Synapses - Part III","img/story/theme/g2-main-127.webp"],["g2-main-128","gfl2","main",28,3489,16,"静默突触·终篇","Silent Synapses - Part IV","img/story/theme/g2-main-128.webp"],["g2-event-1001","gfl2","event",2.49,1300,14,"狂想四重奏","Error Exchange","img/story/theme/g2-event-1001.webp"],["g2-event-1002","gfl2","event",8.49,1308,18,"拂晓的回响","Needless Notes","img/story/theme/g2-event-1002.webp"],["g2-event-1003","gfl2","event",10.5,1674,24,"密米尔的返演·上篇","Looming Steps","img/story/theme/g2-event-1003.webp"],["g2-event-1004","gfl2","event",10.6,2054,31,"密米尔的返演·下篇","Cloaked Dialogue","img/story/theme/g2-event-1004.webp"],["g2-event-1005","gfl2","event",7.49,594,10,"驻足之地","Revelation of Chaos","img/story/theme/g2-event-1005.webp"],["g2-event-1006","gfl2","event",18.49,1434,21,"匿影而生","Fading Existence","img/story/theme/g2-event-1006.webp"],["g2-event-1007","gfl2","event",9.49,1539,17,"逃离赛博格","Their Respective Positions","img/story/theme/g2-event-1007.webp"],["g2-event-1008","gfl2","event",1000,593,10,"纪念日礼赞","Belka - Recollection Node I","img/story/theme/g2-event-1008.webp"],["g2-event-1009","gfl2","event",1001,745,10,"共诉隐匿时","Andoris - Recollection Node I","img/story/theme/g2-event-1009.webp"],["g2-event-1010","gfl2","event",15.49,1843,24,"无人应答","No Response","img/story/theme/g2-event-1010.webp"],["g2-event-1011","gfl2","event",1002,1069,13,"素银匿信","Yoohee - Recollection Node I","img/story/theme/g2-event-1011.webp"],["g2-event-1012","gfl2","event",20.49,2673,24,"镜茧与囚蝶","Neural Undertow","img/story/theme/g2-event-1012.webp"],["g2-event-1013","gfl2","event",21.49,1531,22,"心跳游乐园","Welcome Ceremony","img/story/theme/g2-event-1013.webp"],["g2-event-1014","gfl2","event",22.49,1539,17,"沉没夜潮","Wounds That Will Not Heal","img/story/theme/g2-event-1014.webp"],["g2-event-1015","gfl2","event",24.49,1100,18,"前进吧，王牌配送员！","Orientation Training","img/story/theme/g2-event-1015.webp"],["g2-event-1016","gfl2","event",25.49,2221,22,"虚境新始","Intermittent Reactivation","img/story/theme/g2-event-1016.webp"],["g2-event-1017","gfl2","event",27.49,2492,23,"启程的密函","Dispatch Missive","img/story/theme/g2-event-1017.webp"],["g2-event-1018","gfl2","main",19.75,3064,24,"混沌","Chaos","img/story/theme/g2-event-1018.webp"],["g2-event-1020","gfl2","event",1003,2361,22,"琥珀月光","Battlefield Livestream","img/story/theme/g2-event-1020.webp"],["g2-event-2004","gfl2","event",4.49,454,8,"循迹追演","Performance Commission","img/story/theme/g2-event-2004.webp"],["g2-event-2029","gfl2","event",29.49,2856,23,"忒弥斯棋局","Neural Match","img/story/theme/g2-event-2029.webp"],["g2-event-2031","gfl2","event",31.49,4380,28,"梦中的永无岛","A Bouquet for the Future","img/story/theme/g2-event-2031.webp"],["g2-event-2032","gfl2","event",32.49,3133,21,"寂静的匹丝缇","The Silent Goddess","img/story/theme/g2-event-2032.webp"],["g2-event-2033","gfl2","event",33.49,4460,24,"金翅雀与橄榄枝","Long Dream's End","img/story/theme/g2-event-2033.webp"],["g2-event-2034","gfl2","event",1004,3178,24,"热寂悖论","","img/story/theme/g2-event-2034.webp"],["g2-event-2002","gfl2","other",1005,199,6,"同调演练 · 峡谷狂风","Coordination Drill · Canyon Gale","img/story/theme/g2-event-2002.webp"],["g2-event-2006","gfl2","other",1006,206,5,"同调演练 · 风格各异","Coordination Drill · Unique Style","img/story/theme/g2-event-2006.webp"],["g2-doll-Nagant","gfl2","doll",0,1062,33,"纳甘","Nagant","img/art/Nagant.webp"],["g2-doll-Harpsy","gfl2","doll",0,776,23,"哈卜茜","Harpsy","img/art/Harpsy.webp"],["g2-doll-Helen","gfl2","doll",0,1023,41,"海伦","Helen","img/art/Helen.webp"],["g2-doll-Balthilde","gfl2","doll",0,910,23,"巴希达","Balthilde","img/art/Balthilde.webp"],["g2-doll-Lotta","gfl2","doll",0,1314,32,"洛塔","Lotta","img/art/Lotta.webp"],["g2-doll-Qiuhua","gfl2","doll",0,848,35,"秋桦","Qiuhua","img/art/Qiuhua.webp"],["g2-doll-Welrod","gfl2","doll",0,855,23,"维尔德","Welrod","img/art/Welrod.webp"],["g2-doll-Colphne_Doppelgänger","gfl2","doll",0,410,7,"寇尔芙·镜刻","Colphne: Doppelgänger","img/art/Colphne: Doppelgänger.webp"],["g2-doll-Springfield","gfl2","doll",0,1113,40,"春田","Springfield","img/art/Springfield.webp"],["g2-doll-Jiangyu","gfl2","doll",0,1235,48,"绛雨","Jiangyu","img/art/Jiangyu.webp"],["g2-doll-Faelynn","gfl2","doll",0,756,26,"芙铃","Faelynn","img/art/Faelynn.webp"],["g2-doll-Qiongjiu","gfl2","doll",0,1289,38,"琼玖","Qiongjiu","img/art/Qiongjiu.webp"],["g2-doll-Colphne","gfl2","doll",0,1191,50,"寇尔芙","Colphne","img/art/Colphne.webp"],["g2-doll-Dushevnaya","gfl2","doll",0,1473,56,"杜莎妮","Dushevnaya","img/art/Dushevnaya.webp"],["g2-doll-Eagletta","gfl2","doll",0,591,7,"伊格蕾塔","Eagletta","img/art/Eagletta.webp"],["g2-doll-Vepley","gfl2","doll",0,953,41,"维普蕾","Vepley","img/art/Vepley.webp"],["g2-doll-Sabrina","gfl2","doll",0,1193,43,"塞布丽娜","Sabrina","img/art/Sabrina.webp"],["g2-doll-Agent","gfl2","doll",0,857,22,"代理人","Agent","img/art/Agent.webp"],["g2-doll-Lainie","gfl2","doll",0,644,19,"莱妮","Lainie","img/art/Lainie.webp"],["g2-doll-Cecilia","gfl2","doll",0,720,19,"希丽雅","Cecilia","img/art/Cecilia.webp"],["g2-doll-Ksenia","gfl2","doll",0,1278,36,"科谢尼娅","Ksenia","img/art/Ksenia.webp"],["g2-doll-Lewis","gfl2","doll",0,808,33,"刘易斯","Lewis","img/art/Lewis.webp"],["g2-doll-Daiyan","gfl2","doll",0,1355,44,"黛烟","Daiyan","img/art/Daiyan.webp"],["g2-doll-Andoris","gfl2","doll",0,569,28,"安朵丝","Andoris","img/art/Andoris.webp"],["g2-doll-Liushih","gfl2","doll",0,998,29,"刘莳","Liushih","img/art/Liushih.webp"],["g2-doll-Zhaohui","gfl2","doll",0,550,20,"朝晖","Zhaohui","img/art/Zhaohui.webp"],["g2-doll-Nemesis","gfl2","doll",0,1792,58,"纳美西丝","Nemesis","img/art/Nemesis.webp"],["g2-doll-Sextans","gfl2","doll",0,943,32,"六分仪","Sextans","img/art/Sextans.webp"],["g2-doll-Igla","gfl2","doll",0,918,21,"针","Igla","img/art/Igla.webp"],["g2-doll-Lind","gfl2","doll",0,679,31,"琳德","Lind","img/art/Lind.webp"],["g2-doll-Cheyanne","gfl2","doll",0,979,43,"夏安","Cheyanne","img/art/Cheyanne.webp"],["g2-doll-Littara","gfl2","doll",0,953,30,"莉塔拉","Littara","img/art/Littara.webp"],["g2-doll-Florence","gfl2","doll",0,946,38,"芙洛伦","Florence","img/art/Florence.webp"],["g2-doll-Destroyer","gfl2","doll",0,803,21,"破坏者","Destroyer","img/art/Destroyer.webp"],["g2-doll-Peritya","gfl2","doll",0,1088,32,"佩里缇亚","Peritya","img/art/Peritya.webp"],["g2-doll-Leva","gfl2","doll",0,725,29,"莱娅","Leva","img/art/Leva.webp"],["g2-doll-Mechty","gfl2","doll",0,757,32,"米什缇","Mechty","img/art/Mechty.webp"],["g2-doll-Suomi","gfl2","doll",0,1378,47,"索米","Suomi","img/art/Suomi.webp"],["g2-doll-Mityl","gfl2","doll",0,925,25,"米蒂尔","Mityl","img/art/Mityl.webp"],["g2-doll-Belka","gfl2","doll",0,627,25,"比悠卡","Belka","img/art/Belka.webp"],["g2-doll-Soppo","gfl2","doll",0,811,32,"索普","Soppo","img/art/Soppo.webp"],["g2-doll-Sharkry","gfl2","doll",0,1239,37,"夏克里","Sharkry","img/art/Sharkry.webp"],["g2-doll-Alva","gfl2","doll",0,748,27,"埃芙","Alva","img/art/Alva.webp"],["g2-doll-OTs_14","gfl2","doll",0,595,7,"OTs-14","OTs-14","img/art/OTs-14.webp"],["g2-doll-Lenna","gfl2","doll",0,1206,41,"莱娜","Lenna","img/art/Lenna.webp"],["g2-doll-Sakura","gfl2","doll",0,658,32,"樱花","Sakura","img/art/Sakura.webp"],["g2-doll-Mayling","gfl2","doll",0,1216,45,"美玲","Mayling","img/art/Mayling.webp"],["g2-doll-Ullrid","gfl2","doll",0,1526,34,"乌尔丽德","Ullrid","img/art/Ullrid.webp"],["g2-doll-Yoohee","gfl2","doll",0,609,25,"幼熙","Yoohee","img/art/Yoohee.webp"],["g2-doll-Koleda","gfl2","doll",0,950,23,"克莱妲","Koleda","img/art/Koleda.webp"],["g2-doll-Faye","gfl2","doll",0,849,22,"绯","Faye","img/art/Faye.webp"],["g2-doll-Phaetusa","gfl2","doll",0,750,30,"翡图萨","Phaetusa","img/art/Phaetusa.webp"],["g2-doll-Loreley","gfl2","doll",0,966,34,"罗蕾莱","Loreley","img/art/Loreley.webp"],["g2-doll-Cheeta","gfl2","doll",0,1246,35,"奇塔","Cheeta","img/art/Cheeta.webp"],["g2-doll-Basti","gfl2","doll",0,746,29,"贝丝蒂","Basti","img/art/Basti.webp"],["g2-doll-Krolik","gfl2","doll",0,959,52,"克罗丽科","Krolik","img/art/Krolik.webp"],["g2-doll-Klukai","gfl2","doll",0,919,33,"可露凯","Klukai","img/art/Klukai.webp"],["g2-doll-Groza","gfl2","doll",0,1486,64,"闪电","Groza","img/art/Groza.webp"],["g2-doll-Centaureissi","gfl2","doll",0,1288,43,"桑朵莱希","Centaureissi","img/art/Centaureissi.webp"],["g2-doll-Papasha","gfl2","doll",0,458,27,"波波沙","Papasha","img/art/Papasha.webp"],["g2-doll-Mosin_Nagant","gfl2","doll",0,1136,32,"莫辛纳甘","Mosin-Nagant","img/art/Mosin-Nagant.webp"],["g2-doll-Voymastina","gfl2","doll",0,1036,34,"威玛西娜","Voymastina","img/art/Voymastina.webp"],["g2-doll-Robella","gfl2","doll",0,953,40,"洛贝拉","Robella","img/art/Robella.webp"],["g2-doll-Nikketa","gfl2","doll",0,617,20,"妮基塔","Nikketa","img/art/Nikketa.webp"],["g2-doll-Vector","gfl2","doll",0,575,34,"维克托","Vector","img/art/Vector.webp"],["g2-doll-Asteria","gfl2","doll",0,780,23,"阿斯缇亚","Asteria","img/art/Asteria.webp"],["g2-doll-Nemesis_Gnosis","gfl2","doll",0,614,7,"纳美西丝·衍光","Nemesis: Gnosis","img/art/Nemesis: Gnosis.webp"],["g2-doll-Tololo","gfl2","doll",0,1155,37,"托洛洛","Tololo","img/art/Tololo.webp"],["g2-doll-Peri","gfl2","doll",0,662,25,"佩莉","Peri","img/art/Peri.webp"],["g2-doll-Makiatto","gfl2","doll",0,1331,40,"玛绮朵","Makiatto","img/art/Makiatto.webp"],["g2-other","gfl2","other",0,8087,243,"其他剧情","Other scenes","img/story/g2-other.webp"],["g2-other-bar","gfl2","side",1,2355,67,"水吧闲谈","Drink Bar Chats","img/bg/BG_Green_ZuccheroCafe_Bar_Day_01.webp"],["g2-other-letters","gfl2","side",2,1541,15,"信件与节日问候","Letters & Holiday Greetings","img/bg/BG_None_ElmoParty_Day_01.webp"],["g2-other-battle","gfl2","side",3,1184,4,"关卡内战斗对话","Stage Battle Chatter","img/bg/BG_Yellow_ElmoGoingon_Day_01.webp"],["g1-ep-PROLOGUE","gfl1","main",0,97,12,"序章剧情","Prologue","img/story/g1-ep-PROLOGUE.webp"],["g1-ep-0","gfl1","main",1,110,11,"EP 0 第零战役：种子","EP 0 The Seed","img/story/g1-ep-0.webp"],["g1-ep-1","gfl1","main",2,281,31,"EP 1 第一战役：苏醒","EP 1 Chapter 1","img/story/g1-ep-1.webp"],["g1-ep-2","gfl1","main",3,272,28,"EP 2 第二战役：回声","EP 2 Chapter 2","img/story/g1-ep-2.webp"],["g1-ep-3","gfl1","main",4,280,28,"EP 3 第三战役：沉默","EP 3 Chapter 3","img/story/g1-ep-3.webp"],["g1-ep-4","gfl1","main",5,487,28,"EP 4 第四战役：风声","EP 4 Chapter 4","img/story/g1-ep-4.webp"],["g1-ep-5","gfl1","main",6,493,28,"EP 5 第五战役：火种","EP 5 Chapter 5","img/story/g1-ep-5.webp"],["g1-ep-5.5","gfl1","main",7,319,11,"EP 5.5 魔方行动+","EP 5.5 Operation Cube+","img/story/g1-ep-5.5.webp"],["g1-ep-6","gfl1","main",8,636,28,"EP 6 第六战役：彗星","EP 6 Chapter 6","img/story/g1-ep-6.webp"],["g1-ep-7","gfl1","main",9,818,28,"EP 7 第七战役：同伴","EP 7 Chapter 7","img/story/g1-ep-7.webp"],["g1-ep-7.5","gfl1","main",10,781,36,"EP 7.5 失温症","EP 7.5 Arctic Warfare","img/story/g1-ep-7.5.webp"],["g1-ep-7.75","gfl1","main",11,363,20,"EP 7.75 盲拆法则","EP 7.75 Blindfold Theorem","img/story/g1-ep-7.75.webp"],["g1-ep-8","gfl1","main",12,1010,29,"EP 8 第八战役：火花","EP 8 Chapter 8","img/story/g1-ep-8.webp"],["g1-ep-8.5","gfl1","main",13,991,46,"EP 8.5 深层映射","EP 8.5 Deep Dive","img/story/g1-ep-8.5.webp"],["g1-ep-9","gfl1","main",14,1069,29,"EP 9 第九战役：迷失","EP 9 Chapter 9","img/story/g1-ep-9.webp"],["g1-ep-10","gfl1","main",15,1613,32,"EP 10 第十战役：炼狱","EP 10 Chapter 10","img/story/g1-ep-10.webp"],["g1-ep-10.5","gfl1","main",16,1790,64,"EP 10.5 塌缩点","EP 10.5 Singularity","img/story/g1-ep-10.5.webp"],["g1-ep-10.75","gfl1","main",17,3703,90,"EP 10.75 有序紊流","EP 10.75 Continuum Turbulence","img/story/g1-ep-10.75.webp"],["g1-ep-11","gfl1","main",18,823,25,"EP 11 第十一战役：狩猎","EP 11 Chapter 11","img/story/g1-ep-11.webp"],["g1-ep-11.5","gfl1","main",19,2738,59,"EP 11.5 异构体","EP 11.5 Isomer","img/story/g1-ep-11.5.webp"],["g1-ep-11.75","gfl1","main",20,2260,58,"EP 11.75 裂变链接","EP 11.75 Shattered Connexion","img/story/g1-ep-11.75.webp"],["g1-ep-12","gfl1","main",21,1119,25,"EP 12 第十二战役：喘息","EP 12 Chapter 12","img/story/g1-ep-12.webp"],["g1-ep-12.5","gfl1","main",22,2599,60,"EP 12.5 偏振光","EP 12.5 Polarized Light","img/story/g1-ep-12.5.webp"],["g1-ep-13","gfl1","main",23,1098,26,"EP 13 第十三战役：归墟","EP 13 Chapter 13","img/story/g1-ep-13.webp"],["g1-ep-13.25","gfl1","main",24,4289,64,"EP 13.25 双联乱数","EP 13.25 Dual Randomness","img/story/g1-ep-13.25.webp"],["g1-ep-13.5","gfl1","main",25,6477,127,"EP 13.5 镜像论","EP 13.5 Mirror Stage","img/story/g1-ep-13.5.webp"],["g1-ep-13.75","gfl1","main",26,5655,102,"EP 13.75 熵减焓增","EP 13.75 Poincaré Recurrence","img/story/g1-ep-13.75.webp"],["g1-ep-13.875","gfl1","main",27,3595,53,"EP 13.875 静风点","EP 13.875 Fixed Point","img/story/g1-ep-13.875.webp"],["g1-ep-13.9","gfl1","main",28,5580,92,"EP 13.9 纵向应变","EP 13.9 Longitudinal Strain","img/story/g1-ep-13.9.webp"],["g1-ep-13.95","gfl1","main",29,1798,31,"EP 13.95 沙罗蚀相","EP 13.95 Eclipses & Saros","img/story/g1-ep-13.95.webp"],["g1-ep-14","gfl1","main",30,5218,87,"EP 14 慢休克","EP 14 Slow Shock","img/story/g1-ep-14.webp"],["g1-ep-15.1","gfl1","main",31,1862,24,"EP 15.1 错构之泉","EP 15.1 The Summer Garden of Forking Paths","img/story/g1-ep-15.1.webp"],["g1-ep-15.2","gfl1","main",32,2256,18,"EP 15.2 22重困境","EP 15.2 Cartesian Theater","img/story/g1-ep-15.2.webp"],["g1-ep-15.3","gfl1","main",33,1915,17,"EP 15.3 零电荷","EP 15.3 Zero Charge","img/story/g1-ep-15.3.webp"],["g1-ep-15.4","gfl1","main",34,2091,20,"EP 15.4 银染显影","EP 15.4 Angular Gyrus","img/story/g1-ep-15.4.webp"],["g1-ep-15.5","gfl1","main",35,2099,19,"EP 15.5 孤立丛林","EP 15.5 Isolation Forest","img/story/g1-ep-15.5.webp"],["g1-ep-15.6","gfl1","main",36,2370,27,"EP 15.6 卷积核","EP 15.6 Convolutional Kernel","img/story/g1-ep-15.6.webp"],["g1-ep-15.7","gfl1","main",37,1266,17,"EP 15.7 溯源回归","EP 15.7 Roche Limit","img/story/g1-ep-15.7.webp"],["g1-ep-15.8","gfl1","main",38,1087,10,"EP 15.8 虚粒子对","EP 15.8 Virtual Pair","img/story/g1-ep-15.8.webp"],["g1-ep-15.9","gfl1","main",39,2316,28,"EP 15.9 零态潮汐","EP 15.9 Quantum Fluctuations","img/story/g1-ep-15.9.webp"],["g1-ev--34-1-1First","gfl1","event",0,307,5,"诡疫狂潮","Freaky Pandemic","img/story/g1-ev--34-1-1First.webp"],["g1-ev--35-1-1First","gfl1","event",1,358,8,"雪夜杀礼异想曲","A Snowy Night Capriccio","img/story/g1-ev--35-1-1First.webp"],["g1-ev--37-1-1","gfl1","event",2,531,23,"照相馆谜题","The Photo Studio Mystery","img/story/g1-ev--37-1-1.webp"],["g1-ev--40-1-1First","gfl1","event",3,456,8,"碧海秘闻","Far Side of the Sea","img/story/g1-ev--40-1-1First.webp"],["g1-ev--42-1-1First","gfl1","event",4,800,14,"茧中蝶影","Butterfly in a Cocoon","img/story/g1-ev--42-1-1First.webp"],["g1-ev--49-0-0","gfl1","event",5,1388,13,"一币之遥","One Coin Short","img/story/g1-ev--49-0-0.webp"],["g1-ev--47-1-1","gfl1","event",6,624,12,"捩浪人","Waves Wrangler","img/story/g1-ev--47-1-1.webp"],["g1-ev--50-1-1","gfl1","event",7,652,43,"焙炒爱意","Love Bakery","img/story/g1-ev--50-1-1.webp"],["g1-ev--52-0-1","gfl1","event",8,1601,30,"里坎禁猎区","Lycan Sanctuary","img/story/g1-ev--52-0-1.webp"],["g1-ev--61-1-1","gfl1","event",9,128,18,"思域迷航","Lost in Thoughts","img/story/g1-ev--61-1-1.webp"],["g1-ev--62-1","gfl1","event",10,475,13,"许可！二次加载","Permitted! Reloading...","img/story/g1-ev--62-1.webp"],["g1-ev--59-a-1-start","gfl1","event",11,564,46,"迷笼猜想","Maze Guess","img/story/g1-ev--59-a-1-start.webp"],["g1-ev--46-0-1","gfl1","event",145,2191,39,"小邪神前线","Jashin-chan Frontline ∞","img/story/g1-ev--46-0-1.webp"],["g1-ev--43-0-1","gfl1","event",152,3176,37,"暗金潮","Bounty Feast","img/story/g1-ev--43-0-1.webp"],["g1-ev--79-1-1","gfl1","event",153,46,3,"铁雨礼赞-序","Steel Rain Salute - Prelude","img/story/g1-ev--79-1-1.webp"],["g1-ev--77-1-1","gfl1","event",154,22,3,"静默沙盘","Silent Sandtable","img/story/g1-ev--77-1-1.webp"],["g1-ev-13_1","gfl1","side",155,632,39,"节日与战斗补充剧情","Festival & Lunasia Battle Extras","img/story/g1-ev-13_1.webp"],["g1-ev--38-0-1","gfl1","event",158,1654,28,"梦间剧","Il Teatrino","img/story/g1-ev--38-0-1.webp"],["g1-ev--14-1-1","gfl1","event",163,1221,20,"独法师","Solitaire","img/story/g1-ev--14-1-1.webp"],["g1-ev--8-2-1","gfl1","event",164,385,10,"猎兔行动","Operation Rabbit Hunt","img/story/g1-ev--8-2-1.webp"],["g1-ev--32-1-1","gfl1","event",166,2927,36,"VA-11 HALL-A 联动 · 瓦尔哈拉","VA-11 HALL-A Collaboration","img/story/g1-ev--32-1-1.webp"],["g1-ev--19-1-1","gfl1","event",172,1669,31,"荣耀日","Glory Day","img/story/g1-ev--19-1-1.webp"],["g1-ev--73-A-2","gfl1","event",176,2948,52,"蝴蝶星云","Butterfly Nebula","img/story/g1-ev--73-A-2.webp"],["g1-ev--64-1-0","gfl1","event",179,2301,22,"镜扉的永恒","Through the Looking-Glass","img/story/g1-ev--64-1-0.webp"],["g1-ev--57-0-1","gfl1","event",182,4156,144,"雪浪映花颜","The Glistening Bloom","img/story/g1-ev--57-0-1.webp"],["g1-ev--39-EX1-4-Point91502","gfl1","event",185,1,1,"马蜂窝+","Hornet's Nest+","img/story/g1-ep-10.5.webp"],["g1-ev--404-EXT-1-1","gfl1","side",186,1,1,"一维流形","One-Dimensional Manifold","img/story/g1-ev--404-EXT-1-1.webp"],["g1-ev--41-2-4-EX1Point91924","gfl1","event",187,16,16,"离席之时①","Departure Time ①","img/story/g1-ep-13.25.webp"],["g1-ev--54-ColtWalker_2_1","gfl1","event",188,3,3,"3-α2 风沙星辰","3-α2 Wind, Sand and Stars","img/story/g1-ep-13.9.webp"],["g1-ev--60-tips","gfl1","event",189,4,1,"谜境守卫+","Labyrinthine Defense+","img/story/g1-ep-12.5.webp"],["g1-ev--63-tips","gfl1","event",190,4,1,"秘密涡点+","Vortex of Secrets+","img/story/g1-ep-13.25.webp"],["g1-ev--65-tips","gfl1","event",191,4,2,"驱雾行动+","Operation Mistbuster+","img/story/g1-ep-13.5.webp"],["g1-ev--69-EXT-1","gfl1","event",192,1,1,"死亡骑士","The Knight of Death","img/story/g1-ep-15.2.webp"],["g1-ev--6-1-1","gfl1","event",193,319,11,"七阶谜题","Seven-Step Puzzle","img/story/g1-ev--6-1-1.webp"],["g1-ev--70-EXT-2-1","gfl1","event",194,2,2,"墨菲斯托向您致敬","Mephistopheles Salutes You","img/story/g1-ep-15.3.webp"],["g1-ev--71-15-EXT","gfl1","event",195,4,4,"1-潮土油","1 - Petrichor","img/story/g1-ep-15.4.webp"],["g1-ev--72-EXT-1-1","gfl1","event",196,1,1,"1-凋亡序曲","1 - An Overture for Apoptosis","img/story/g1-ep-15.5.webp"],["g1-ev--74-EXT-01","gfl1","event",197,17,5,"1-燃烧的苦海","1 - The Burning Sea of Suffering","img/story/g1-ep-15.6.webp"],["g1-ev--75-EXT-01","gfl1","event",198,3,3,"托卡列夫的回忆Ⅰ","Tokarev's Memory Ⅰ","img/story/g1-ev--75-EXT-01.webp"],["g1-ev--76-EXT-01","gfl1","event",199,6,6,"灰烬天堂","Ashen Heaven","img/story/g1-ev--76-EXT-01.webp"],["g1-ev--78-1-0","gfl1","event",200,2,2,"“天上的光芒全都是星星”","\"All The Lights in the Sky Are Stars\"","img/story/g1-ev--78-1-0.webp"],["g1-ev--7-1-4-Point3498","gfl1","event",201,18,4,"十字基底","Cross Base",""],["g1-side-memoir","gfl1","side",0,24667,328,"心智升级回忆","Neural Upgrade Memoirs","img/story/g1-side-memoir.webp"],["g1-side-skin","gfl1","side",1,16253,160,"装扮故事","Costume Stories","img/story/g1-side-skin.webp"],["g1-side-anniversary","gfl1","side",2,682,418,"周年故事","Anniversary Stories","img/story/g1-side-anniversary.webp"],["g1-side-fetter","gfl1","side",3,1657,41,"羁绊故事","Bond Stories","img/story/g1-side-fetter.webp"],["g1-side-letters","gfl1","side",4,407,398,"信件","Letters","img/story/g1-side-letters.webp"],["g1-side-theater","gfl1","side",5,18,1,"剧场","Theater","img/story/g1-side-theater.webp"],["g1-side-va11","gfl1","event",6,1141,8,"VA-11 HALL-A 联动","VA-11 HALL-A Collab","img/story/g1-ev--32-1-1.webp"],["g1-side-returnplayer","gfl1","side",7,43,5,"回归剧情","Returning Commander","img/story/g1-side-returnplayer.webp"],["g1-side-battleavg","gfl1","side",9,281,8,"战斗剧情","Battle Scenes","img/story/g1-side-battleavg.webp"],["nc-main-cpt00","nc","main",0,250,6,"绿洲防线","Oasis Defense","/ncmedia/folder/main_cpt00.webp"],["nc-main-cpt01","nc","main",1,1362,16,"莫比乌斯","Möbius","/ncmedia/folder/main_cpt01.webp"],["nc-main-cpt02","nc","main",2,1853,23,"裂痕","Fissure","/ncmedia/folder/main_cpt02.webp"],["nc-main-cpt03","nc","main",3,1376,16,"残骸","Remnants","/ncmedia/folder/main_cpt03.webp"],["nc-main-cpt04","nc","main",4,1383,16,"残像","Afterimage","/ncmedia/folder/main_cpt04.webp"],["nc-main-cpt05","nc","main",5,2233,21,"温床","Hotbed","/ncmedia/folder/main_cpt05.webp"],["nc-main-cpt06","nc","main",6,4070,41,"神导异论","Divine Heresy","/ncmedia/folder/main_cpt06.webp"],["nc-main-cpt_imr","nc","main",7,2742,41,"逆波共振","Inverted Mordent Resonance","/ncmedia/folder/main_cpt_imr.webp"],["nc-main-cpt_hb","nc","main",8,2362,34,"抑质链","Aberrance's Chain","/ncmedia/folder/main_cpt_hb.webp"],["nc-main-22summer","nc","main",9,2853,56,"临界爆震","Critical Cascade","/ncmedia/folder/main_22summer.webp"],["nc-main-23winter","nc","main",10,3334,46,"悬光升变","Perilous Advancement","/ncmedia/folder/main_23winter.webp"],["nc-main-23carnival","nc","main",11,4150,47,"无律背反","Entropic Dichotomy","/ncmedia/folder/main_23carnival.webp"],["nc-main-23summer","nc","main",12,3126,33,"致密静点","Singularity Immemorial","/ncmedia/folder/main_23summer.webp"],["nc-main-cpt_hubblesp","nc","main",13,1528,12,"沉梦迎光","Irradiant Awakening","/ncmedia/folder/main_cpt_hubblesp.webp"],["nc-main-24carnival","nc","main",14,3972,102,"半影迹印","Engrammatic Eclipse","/ncmedia/folder/main_24carnival.webp"],["nc-main-24summer","nc","main",15,2720,29,"致光态","Photoluminescence","/ncmedia/folder/main_24summer.webp"],["nc-main-24fe","nc","main",16,6570,77,"昔影归终","Gloaming Finale","/ncmedia/folder/main_24fe.webp"],["nc-event-22white","nc","event",17,3073,24,"满心可可屋","Heartfelt House of Cocoa","/ncmedia/folder/event_22white.webp"],["nc-event-22fool","nc","event",18,562,19,"愚者二象性","Fool's Duality","/ncmedia/folder/event_22fool.webp"],["nc-event-cpt_challenge","nc","event",19,211,4,"拟域作战","Pseudosphere Operations","/ncmedia/folder/event_cpt_challenge.webp"],["nc-event-22child","nc","event",20,969,9,"雪境奇缘","Snowy Encounters","/ncmedia/folder/event_22child.webp"],["nc-event-22tana","nc","event",21,2524,17,"星桥祈愿坊","Wishing Starbridge Workshop","/ncmedia/folder/event_22tana.webp"],["nc-event-22hallo","nc","event",22,1220,18,"诡海迷航","Strange Blue","/ncmedia/folder/event_22hallo.webp"],["nc-event-22christ","nc","event",23,1267,15,"寻星协奏曲","Starchasers' Concerto","/ncmedia/folder/event_22christ.webp"],["nc-event-23spring","nc","event",24,1609,34,"迎春闹园记","Chinese New Year","/ncmedia/folder/event_23spring.webp"],["nc-event-stella","nc","event",25,1125,10,"星耀盛典","Iridescent Musicale","/ncmedia/folder/event_stella.webp"],["nc-event-23april","nc","event",26,367,6,"长夜异谭","Magrasean Nights","/ncmedia/folder/event_23april.webp"],["nc-event-symphony","nc","event",27,74,13,"星海巡音","Melodious Macrocosm","/ncmedia/folder/event_symphony.webp"],["nc-event-24spring","nc","event",28,810,9,"喧禧辞岁记","Lunar Conviviality","/ncmedia/folder/event_24spring.webp"],["nc-event-24summer_cargo","nc","event",29,586,4,"热海飙运","Summertide Delivery","/ncmedia/folder/event_24summer_cargo.webp"],["nc-exclusive-kuro","nc","other",30,731,22,"直播进行中","Livestreaming","/ncmedia/folder/exclusive_kuro.webp"],["nc-exclusive-haze","nc","other",31,776,17,"云端岁朝","Magrasea's Lang Syne","/ncmedia/folder/exclusive_haze.webp"],["nc-exclusive-python","nc","other",32,810,24,"淬火行动","Quenching Operation","/ncmedia/folder/exclusive_python.webp"],["nc-exclusive-helix","nc","other",33,1302,18,"聚色纽结","Chromatic Spiral","/ncmedia/folder/exclusive_helix.webp"],["nc-exclusive-magnhilda","nc","other",34,1303,18,"愿拳战晓","Eager Fist, Dawning Fray","/ncmedia/folder/exclusive_magnhilda.webp"],["nc-exclusive-clukay","nc","other",35,1463,26,"殊途逐影","Divergent Shadows","/ncmedia/folder/exclusive_clukay.webp"],["nc-exclusive-gastronomie","nc","other",36,1233,17,"觅味纪行","Gastronomic Journey","/ncmedia/folder/exclusive_gastronomie.webp"],["nc-exclusive-nora","nc","other",37,1109,20,"夜阑异志","Midnight Machinations","/ncmedia/folder/exclusive_nora.webp"],["nc-exclusive-zangyin","nc","other",38,1184,17,"墟上歌","Ruintop Song","/ncmedia/folder/exclusive_zangyin.webp"],["nc-exclusive-jiangyu","nc","other",39,1405,32,"年夜归途","Joyful Reunion","/ncmedia/folder/exclusive_jiangyu.webp"],["nc-exclusive-clotho","nc","other",40,1118,20,"薄暮葬曲","Twilight Requiem","/ncmedia/folder/exclusive_clotho.webp"],["nc-exclusive-yelena","nc","other",41,899,12,"占迹询心","Divining The Heart","/ncmedia/folder/exclusive_yelena.webp"],["nc-exclusive-erika","nc","other",42,988,17,"涤尘绯弹","Cleansing Aria","/ncmedia/folder/exclusive_erika.webp"],["nc-exclusive-undline","nc","other",43,1342,19,"交响重奏","Symphonic Reprise","/ncmedia/folder/exclusive_undline.webp"],["nc-exclusive-taisch","nc","other",44,971,14,"寻梦奇旅","Oneiric Odyssey","/ncmedia/folder/exclusive_taisch.webp"],["nc-exclusive-luna","nc","other",45,1221,15,"觅月重辉","Moonseeking Resurgence","/ncmedia/folder/exclusive_luna.webp"],["nc-exclusive-cascadia","nc","other",46,958,13,"陨境驰救","Crisis Rescue","/ncmedia/folder/exclusive_cascadia.webp"],["nc-exclusive-kimie","nc","other",47,1177,14,"暮染君颜","Sunset Blush","/ncmedia/folder/exclusive_kimie.webp"],["nc-exclusive-dupin","nc","other",48,1031,19,"L.A.D.谜题","L.A.D. Riddle","/ncmedia/folder/exclusive_dupin.webp"],["nc-exclusive-bonneville","nc","other",49,824,11,"浮梦巡驰","Phantasmagoric Sojourn","/ncmedia/folder/exclusive_bonneville.webp"],["nc-exclusive-penumbra","nc","other",50,847,11,"冥刃沐辉","Netherblade Gleam","/ncmedia/folder/exclusive_penumbra.webp"],["nc-exclusive-shale","nc","other",51,373,2,"绿境探踪","Emerald Chase","/ncmedia/folder/exclusive_shale.webp"],["nc-exclusive-24winter","nc","other",52,1826,14,"弹痕、飞鸟、雏菊","Scars Among Pigeons & Daisies","/ncmedia/folder/exclusive_24winter.webp"],["nc-exclusive-lewis","nc","other",53,379,2,"救偶总动员","Toy Rescue","/ncmedia/folder/exclusive_lewis.webp"],["nc-exclusive-belladonna","nc","other",54,504,2,"荒屿遗株","Lost Thorn","/ncmedia/folder/exclusive_belladonna.webp"],["nc-collab-23sg_prologue","nc","event",55,154,2,"同行礼遇-相位偏移的预实验","Precious Company - Preview of Displacement","/ncmedia/folder/collab_23sg_prologue.webp"],["nc-collab-23sg","nc","event",56,6948,101,"境界干涉的延迟选择","Retrocausal Trie Interference","/ncmedia/folder/collab_23sg.webp"],["nc-companionship-2year","nc","event",57,408,4,"同行礼遇-盛夜将近","Precious Company - Imminent Gala","/ncmedia/folder/companionship_2year.webp"],["nc-companionship-24myth","nc","event",58,252,2,"同行礼遇-魔境异闻录","Precious Company - Strange Tale of the Demon Realm","/ncmedia/folder/companionship_24myth.webp"],["nc-special-1year","nc","other",59,412,2,"周年","Anniversary","/ncmedia/folder/special_1year.webp"],["nc-special-giftshowdown","nc","other",60,110,1,"启牌见礼 - 赫波","Beguiling Mystery - Hubble","/ncmedia/folder/special_giftshowdown.webp"],["nc-special-giftshowdown_florence","nc","other",61,170,1,"启牌见礼 - 芙洛伦","Beguiling Mystery - Florence","/ncmedia/folder/special_giftshowdown_florence.webp"],["nc-special-oath_bloom","nc","other",62,808,7,"誓约时装 · 眷风恋花","Oath Skin · Windborne Bouquet","/ncmedia/folder/special_oath_bloom.webp"],["nc-special-oath_serenade","nc","other",63,555,4,"誓约时装 · 恋慕情颂","Oath Skin · Enamouring Romance","/ncmedia/folder/special_oath_serenade.webp"],["nc-special-24idol","nc","other",64,73,1,"应援进行中","Support In Progress","/ncmedia/folder/special_24idol.webp"],["nc-special-returns","nc","other",65,246,3,"回归剧情","Returning Player Story","/ncmedia/folder/special_returns.webp"],["nc-special-persicaria_sp","nc","other",66,54,1,"帕斯卡·执锋","Persicaria S.E.","/ncmedia/folder/special_persicaria_sp.webp"],["nc-other-tutorial-00","nc","other",67,57,14,"绿洲防线 - 教程","Oasis Defense - Tutorial","/ncmedia/folder/tutorial.webp"],["nc-other-tutorial-oasisbuild","nc","other",68,5,2,"绿洲建设 - 教程","Oasis Construction - Tutorial","/ncmedia/folder/tutorial.webp"],["nc-other-tutorial-shop","nc","other",69,12,1,"商店拜访 - 教程","Shop Visit - Tutorial","/ncmedia/folder/tutorial.webp"],["nc-other-tutorial-rossumclear","nc","other",70,18,1,"罗萨姆扇区通关后 - 教程","After Clearing Rossum Sector - Tutorial","/ncmedia/folder/tutorial.webp"],["nc-other-tutorial-pending","nc","other",71,40,16,"待分类","Unsorted","/ncmedia/folder/tutorial.webp"],["nc-other-tutorial-01","nc","other",72,40,9,"莫比乌斯 - 教程","Möbius - Tutorial","/ncmedia/folder/tutorial.webp"],["nc-other-tutorial-06","nc","other",73,25,4,"神导异论 - 教程","Divine Heresy - Tutorial","/ncmedia/folder/tutorial.webp"],["nc-other-tutorial-etc","nc","other",74,59,2,"其他模式 - 教程","Other Modes - Tutorial","/ncmedia/folder/tutorial.webp"],["nc-other-review","nc","other",75,109,5,"待检查","Needs Review","/ncmedia/folder/other_review.webp"],["nc-dorm-yanny","nc","dorm",76,15,5,"扬尼 宿舍对话","Yanny Dorm Chats",""],["nc-dorm-mai","nc","dorm",77,12,5,"迈迈 宿舍对话","Mai Dorm Chats",""],["nc-dorm-max","nc","dorm",78,12,5,"麦克斯 宿舍对话","Max Dorm Chats",""],["nc-dorm-persicaria","nc","dorm",79,13,5,"帕斯卡 宿舍对话","Persicaria Dorm Chats",""],["nc-dorm-anna","nc","dorm",80,13,5,"安冬妮娜 宿舍对话","Antonina Dorm Chats",""],["nc-dorm-sol","nc","dorm",81,15,5,"苏尔 宿舍对话","Sol Dorm Chats",""],["nc-dorm-fresnel","nc","dorm",82,14,5,"菲涅尔 宿舍对话","Fresnel Dorm Chats",""],["nc-dorm-camellia","nc","dorm",83,16,5,"薮春 宿舍对话","Souchun Dorm Chats",""],["nc-dorm-fern","nc","dorm",84,14,5,"芬恩 宿舍对话","Fern Dorm Chats",""],["nc-dorm-hubble","nc","dorm",85,11,5,"赫波 宿舍对话","Hubble Dorm Chats",""],["nc-dorm-hatsuchiri","nc","dorm",86,11,5,"初尘 宿舍对话","Hatsuchiri Dorm Chats",""],["nc-dorm-sueyoi","nc","dorm",87,17,5,"末宵 宿舍对话","Sueyoi Dorm Chats",""],["nc-dorm-hanna","nc","dorm",88,20,5,"汉娜 宿舍对话","Hannah Dorm Chats",""],["nc-dorm-turing","nc","dorm",89,21,5,"图灵 宿舍对话","Turing Dorm Chats",""],["nc-dorm-persicaria_species","nc","dorm",90,25,5,"帕斯卡·执锋 宿舍对话","Persicaria S.E. Dorm Chats",""],["nc-dorm-simo","nc","dorm",91,15,5,"席摩 宿舍对话","Simo Dorm Chats",""],["nc-dorm-chelsea","nc","dorm",92,12,5,"炽 宿舍对话","Chelsea Dorm Chats",""],["nc-dorm-zion","nc","dorm",93,14,5,"希安 宿舍对话","Zion Dorm Chats",""],["nc-dorm-abigail","nc","dorm",94,14,5,"阿比盖尔 宿舍对话","Abigail Dorm Chats",""],["nc-dorm-earhart","nc","dorm",95,16,5,"埃尔赫 宿舍对话","Earhart Dorm Chats",""],["nc-dorm-octogen","nc","dorm",96,14,5,"奥托金 宿舍对话","Octogen Dorm Chats",""],["nc-dorm-sockdolager","nc","dorm",97,13,5,"莎克拉戈 宿舍对话","Sockdolager Dorm Chats",""],["nc-dorm-uranus","nc","dorm",98,18,5,"乌拉诺斯 宿舍对话","Uranus Dorm Chats",""],["nc-dorm-croque","nc","dorm",99,11,5,"克罗琦 宿舍对话","Croque Dorm Chats",""],["nc-dorm-evelyn","nc","dorm",100,13,5,"伊芙琳 宿舍对话","Evelyn Dorm Chats",""],["nc-dorm-delacey","nc","dorm",101,16,5,"德菈赛 宿舍对话","De Lacey Dorm Chats",""],["nc-dorm-python","nc","dorm",102,17,5,"派森 宿舍对话","Python Dorm Chats",""],["nc-dorm-magnhilda","nc","dorm",103,12,5,"玛吉西尔达 宿舍对话","Magnhilda Dorm Chats",""],["nc-dorm-hk416","nc","dorm",104,19,5,"可露凯 宿舍对话","Clukay Dorm Chats",""],["nc-dorm-cascadia","nc","dorm",105,22,5,"卡斯卡迪娅 宿舍对话","Cascadia Dorm Chats",""],["nc-dorm-xinghuan","nc","dorm",106,25,5,"星寰 宿舍对话","Xinghuan Dorm Chats",""],["nc-dorm-yuwang","nc","dorm",107,23,5,"宇望 宿舍对话","Yuwang Dorm Chats",""],["nc-dorm-penumbra","nc","dorm",108,19,5,"黯月 宿舍对话","Penumbra Dorm Chats",""],["nc-dorm-shale","nc","dorm",109,26,5,"谢拉 宿舍对话","Shale Dorm Chats",""],["nc-dorm-bonee","nc","dorm",110,12,5,"波妮 宿舍对话","Bonee Dorm Chats",""],["nc-dorm-imhotep","nc","dorm",111,15,5,"伊姆赫特 宿舍对话","Imhotep Dorm Chats",""],["nc-dorm-panakeia","nc","dorm",112,17,5,"帕那刻亚 宿舍对话","Panakeia Dorm Chats",""],["nc-dorm-rise","nc","dorm",113,17,5,"莉丝 宿舍对话","Rise Dorm Chats",""],["nc-dorm-florence","nc","dorm",114,12,5,"芙洛伦 宿舍对话","Florence Dorm Chats",""],["nc-dorm-vee","nc","dorm",115,16,5,"薇 宿舍对话","Vee Dorm Chats",""],["nc-dorm-helix","nc","dorm",116,11,5,"贺莉斯 宿舍对话","Helix Dorm Chats",""],["nc-dorm-lind","nc","dorm",117,18,5,"琳德 宿舍对话","Lind Dorm Chats",""],["nc-dorm-sangoma","nc","dorm",118,17,5,"桑格玛 宿舍对话","Sangoma Dorm Chats",""],["nc-dorm-belladonna","nc","dorm",119,17,5,"贝拉德娜 宿舍对话","Belladonna Dorm Chats",""],["nc-dorm-salmon","nc","dorm",120,20,5,"萨尔蒙 宿舍对话","Salmon Dorm Chats",""],["nc-dorm-choco","nc","dorm",121,14,5,"巧可 宿舍对话","Choco Dorm Chats",""],["nc-dorm-jessie","nc","dorm",122,14,5,"洁西 宿舍对话","Jessie Dorm Chats",""],["nc-dorm-lam","nc","dorm",123,15,5,"拉姆 宿舍对话","Lam Dorm Chats",""],["nc-dorm-betty","nc","dorm",124,13,5,"贝蒂 宿舍对话","Betty Dorm Chats",""],["nc-dorm-angela","nc","dorm",125,13,5,"安吉拉 宿舍对话","Angela Dorm Chats",""],["nc-dorm-ksenia","nc","dorm",126,13,5,"科谢尼娅 宿舍对话","Ksenia Dorm Chats",""],["nc-dorm-sakuya","nc","dorm",127,13,5,"咲耶 宿舍对话","Sakuya Dorm Chats",""],["nc-dorm-dusevnyj","nc","dorm",128,19,5,"杜莎妮 宿舍对话","Dushevnaya Dorm Chats",""],["nc-dorm-horizon","nc","dorm",129,17,5,"苍青 宿舍对话","Horizon Dorm Chats",""],["nc-dorm-centaureissi","nc","dorm",130,14,5,"桑朵莱希 宿舍对话","Centaureissi Dorm Chats",""],["nc-dorm-aki","nc","dorm",131,14,5,"秋 宿舍对话","Aki Dorm Chats",""],["nc-dorm-gin","nc","dorm",132,17,5,"琴 宿舍对话","Gin Dorm Chats",""],["nc-dorm-erika","nc","dorm",133,18,5,"爱莉卡 宿舍对话","Erika Dorm Chats",""],["nc-dorm-clotho","nc","dorm",134,14,5,"洛托 宿舍对话","Clotho Dorm Chats",""],["nc-dorm-dupin","nc","dorm",135,21,5,"渡宾 宿舍对话","Dupin Dorm Chats",""],["nc-dorm-taisch","nc","dorm",136,23,5,"弥灵 宿舍对话","Taisch Dorm Chats",""],["nc-dorm-luna","nc","dorm",137,20,5,"月光 宿舍对话","Luna Dorm Chats",""],["nc-dorm-kimie","nc","dorm",138,19,5,"君惠 宿舍对话","Kimie Dorm Chats",""],["nc-dorm-centaureissisp","nc","dorm",139,22,5,"桑朵莱希·淬翼 宿舍对话","Centaureissi U.W. Dorm Chats",""],["nc-dorm-tony","nc","dorm",140,15,5,"托尼 宿舍对话","Tony Dorm Chats",""],["nc-dorm-lewis","nc","dorm",141,13,5,"刘易斯 宿舍对话","Lewis Dorm Chats",""],["nc-dorm-groove","nc","dorm",142,13,5,"音流 宿舍对话","Groove Dorm Chats",""],["nc-dorm-banxsy","nc","dorm",143,14,5,"坂口希 宿舍对话","Banxsy Dorm Chats",""],["nc-dorm-twigs","nc","dorm",144,15,5,"缠枝 宿舍对话","Chanzhi Dorm Chats",""],["nc-dorm-nanaka","nc","dorm",145,16,5,"七花 宿舍对话","Nanaka Dorm Chats",""],["nc-dorm-willow","nc","dorm",146,14,5,"薇洛儿 宿舍对话","Willow Dorm Chats",""],["nc-dorm-kuro","nc","dorm",147,15,5,"卡萝 宿舍对话","Kuro Dorm Chats",""],["nc-dorm-haze","nc","dorm",148,15,5,"黛烟 宿舍对话","Daiyan Dorm Chats",""],["nc-dorm-nora","nc","dorm",149,18,5,"野良 宿舍对话","Nora Dorm Chats",""],["nc-dorm-nascita","nc","dorm",150,19,5,"娜希塔 宿舍对话","Nascita Dorm Chats",""],["nc-dorm-puzzle","nc","dorm",151,16,5,"幻谜 宿舍对话","Puzzle Dorm Chats",""],["nc-dorm-crypter","nc","dorm",152,18,5,"蔵音 宿舍对话","Zangyin Dorm Chats",""],["nc-dorm-gastronomie","nc","dorm",153,15,5,"米约尔 宿舍对话","Millau Dorm Chats",""],["nc-dorm-undline","nc","dorm",154,22,5,"温蒂妮 宿舍对话","Undine Dorm Chats",""],["nc-dorm-jiangyu","nc","dorm",155,21,5,"绛雨 宿舍对话","Jiangyu Dorm Chats",""],["nc-dorm-yelena","nc","dorm",156,18,5,"叶莲娜 宿舍对话","Yelena Dorm Chats",""],["nc-dorm-bonneville","nc","dorm",157,16,5,"邦尼薇娅 宿舍对话","Bonneville Dorm Chats",""],["nc-dorm-eos","nc","dorm",158,19,5,"晨曦 宿舍对话","Eos Dorm Chats",""],["nc-dorm-angelus","nc","dorm",159,17,5,"信使 宿舍对话","Angelus Dorm Chats",""],["nc-dorm-hubble_darkstar","nc","dorm",160,22,5,"陨星赫波 宿舍对话","Darkstar Hubble Dorm Chats",""],["nc-dorm-solsp","nc","dorm",161,15,5,"陨炎苏尔 宿舍对话","Inferno Sol Dorm Chats",""],["nc-dorm-rintaro","nc","dorm",162,16,5,"冈部伦太郎 宿舍对话","Rintaro Okabe Dorm Chats",""],["nc-dorm-mayuri","nc","dorm",163,14,5,"椎名真由理 宿舍对话","Mayuri Shiina Dorm Chats",""],["nc-dorm-kurisu","nc","dorm",164,12,4,"牧濑红莉栖 宿舍对话","Kurisu Makise Dorm Chats",""],["nc-dorm-havoc","nc","dorm",165,19,5,"赫瓦可 宿舍对话","Havoc Dorm Chats",""],["nc-exclusive-inola","nc","other",166,330,2,"晓光共览","Sharing the Dawnlight","/ncmedia/folder/exclusive_inola.webp"],["nc-dorm-inola","nc","dorm",167,19,5,"依诺拉 宿舍对话","Inola Dorm Chats",""],["nc-exclusive-eniac","nc","other",168,404,2,"归档：麦戈拉","Archive: Magrasea","/ncmedia/folder/exclusive_eniac.webp"],["nc-dorm-eniac","nc","dorm",169,14,5,"埃妮阿克 宿舍对话","ENIAC Dorm Chats",""],["nc-exclusive-olivia","nc","other",170,447,2,"钢冢与繁枝","Steel Graves and Thriving Branches","/ncmedia/folder/exclusive_olivia.webp"],["nc-dorm-olivia","nc","dorm",171,21,5,"莉维雅 宿舍对话","Olivia Dorm Chats",""],["rc-pro","rc","main",1,254,3,"序章·遇袭","Prologue — Ambush","/rc/img/cg/cg00_1.webp"],["rc-ch1","rc","main",2,831,6,"第一章·面包房行动","Chapter 1 — Code Name Bakery","/rc/img/cg/cg1000_1.webp"],["rc-ch2","rc","main",3,2362,9,"第二章·地狱花海","Chapter 2 — Hell's Paradise","/rc/img/cg/cg2010_2.webp"],["rc-ch3","rc","main",4,2753,9,"第三章·决战山巅","Chapter 3 — Battle of the Peak","/rc/img/cg/cg3000_1.webp"],["rc-ch4-a","rc","main",5,2574,19,"第四章（上）·歧点","Chapter 4 (Part I) — Divergence Point","/rc/img/cg/cg41091_1.webp"],["rc-ch4-b","rc","main",6,3428,19,"第四章（下）·终末之战","Chapter 4 (Part II) — Final Battle","/rc/img/cg/cg41181_1.webp"],["rc-ch5","rc","main",7,3290,4,"第五章·向死而生","Chapter 5 — Die Another Day","/rc/img/cg/cg50006_5.webp"],["rc-secret","rc","side",8,894,30,"机密文件档案（共29卷）","Classified Secret Files","/rc/img/cg/secretfile_area1.webp"],["rc-classic","rc","side",9,889,12,"经典路线·失去的记忆","Codename: Bakery Girl (Classic Route)","/rc/img/cg/cg_oldend3_1.webp"],["rc-extra","rc","other",10,1066,15,"模拟训练与战场通讯","Tactical Briefings, Simulations & Field Comms","/rc/img/cg/map_military_base.webp"]],
  // 网络失败时给用户的可操作提示
  _HINT: '⚠️ 无法访问 elmolibrary.com\n\n请检查「设置 → 引擎 → 引擎网络代理」：\n· 未使用代理软件：选「关闭」（本站在国内可直连）\n· 使用 Clash 等：选「手动代理」，填正确端口，如 http://127.0.0.1:7897\n· 若选「系统代理」，需确保系统代理端口真的在监听\n\n修改后返回重新打开本书即可。',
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

  // 书单直接来自内嵌的 _CATALOG，无需联网
  _loadLib: async function () {
    if (rule._lib && rule._lib.length) return rule._lib;
    var gameName = { gfl1: '少前1 少女前线1 gfl1', gfl2: '少前2 少女前线2 gfl2', nc: '云图 云图计划 少女前线云图计划 nc', rc: '逆向 逆向坍塌 面包房行动 rc' };
    var catName = { main: '主线 正篇 main', event: '活动 事件 event', side: '支线 side', doll: '人形 角色 doll', dorm: '宿舍 dorm', other: '其他 other' };
    var out = [];
    for (var i = 0; i < rule._CATALOG.length; i++) {
      var r = rule._CATALOG[i];
      var zh = String(r[6] || '');
      var en = String(r[7] || '');
      // 检索用的合并文本：中英文标题 + ID + 游戏名 + 分类名
      var hay = (zh + ' ' + en + ' ' + r[0] + ' ' + (gameName[r[1]] || '') + ' ' + (catName[r[2]] || '')).toLowerCase();
      out.push({
        id: r[0], g: r[1], c: r[2], o: r[3], n: r[4],
        chCount: r[5] || 0,
        pic: r[8] || rule._FB[r[0]] || '',
        t: [en, zh, '', ''],
        hay: hay,
        zh: zh.toLowerCase(),
        en: en.toLowerCase()
      });
    }
    rule._lib = out;
    return out;
  },

  // 封面相对路径补全为完整 URL
  _pic: function (p) {
    if (!p) return '';
    var s = String(p);
    if (/^https?:/i.test(s)) return s;
    if (s.charAt(0) === '/') return rule.host + s;
    return rule.host + '/' + s;
  },

  // 带重试的请求；失败时抛出，由调用方决定降级文案
  _req: async function (url) {
    var lastErr = null;
    for (var i = 0; i < 3; i++) {
      try {
        var s = String(await request(url, { headers: rule.headers }) || '');
        if (s.length > 0) return s;
        lastErr = new Error('empty response');
      } catch (e) { lastErr = e; }
      if (i < 2 && typeof setTimeout === 'function') {
        await new Promise(function (done) { setTimeout(done, 400 * (i + 1)); });
      }
    }
    throw lastErr || new Error('request failed');
  },

  // 统一的正文错误输出
  _novelErr: function (title, text) {
    return { parse: 0, url: 'novel://' + JSON.stringify({ title: title || '提示', content: text || rule._HINT }) };
  },

  _loadBook: async function (bookId) {
    var text = await rule._req(rule.host + '/data/b/' + bookId + '.js');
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
        body = await rule._req(rule.host + p);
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

  // 云图计划：书序是「云图书在书单中的相对次序」，可由内嵌书单直接算出
  _ncBookIndex: null,
  _ncIndex: async function () {
    if (rule._ncBookIndex) return rule._ncBookIndex;
    var books = await rule._loadLib();
    var idx = {};
    var n = 0;
    for (var i = 0; i < books.length; i++) {
      if (books[i].g === 'nc') idx[books[i].id] = n++;
    }
    rule._ncBookIndex = idx;
    return idx;
  },

  // 云图章节节点表：/data/nc/nodes.js → window.NC_NODES[bookId]
  _ncNodes: null,
  _loadNcNodes: async function () {
    if (rule._ncNodes) return rule._ncNodes;
    var text = await rule._req(rule.host + '/data/nc/nodes.js');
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
    // 官方漫画（国际版）
    if (String(tid) === 'comic-intl') {
      var out = [];
      for (var i = 0; i < (rule._COMIC || []).length; i++) {
        var cm = rule._COMIC[i];
        out.push({
          vod_id: 'comic_' + i,
          vod_name: String(cm[3]),
          vod_pic: rule._pic(cm[4]),
          vod_remarks: cm[6].length + ' 话'
        });
      }
      return out;
    }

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
        vod_pic: rule._pic(b.pic),
        vod_remarks: (b.chCount || 0) + '章 · ' + (b.n || 0) + '段'
      });
    }
    return out;
  },

  // 本地检索：在内嵌书单上按「标题 / ID / 游戏名 / 分类名」匹配，无需联网
  // 引擎的搜索签名为 (wd, quick, pg)，分页以注入的 this.MY_PAGE 为准
  搜索: async function (wd, quick, pg) {
    var kw = String(wd || this.KEY || '').trim().toLowerCase();
    if (!kw) return [];
    var books = await rule._loadLib();
    var hits = [];
    for (var i = 0; i < books.length; i++) {
      if (books[i].hay.indexOf(kw) >= 0) hits.push(books[i]);
    }
    // 标题完全匹配优先，其次标题包含，最后是靠游戏/分类名命中的
    hits.sort(function (a, b) {
      var rank = function (x) {
        if (x.zh === kw) return 0;
        if (x.zh.indexOf(kw) >= 0) return 1;
        if (x.en === kw) return 2;
        if (x.en.indexOf(kw) >= 0) return 3;
        return 4;
      };
      var d = rank(a) - rank(b);
      return d !== 0 ? d : (a.o || 0) - (b.o || 0);
    });

    var page = parseInt(this.MY_PAGE || pg) || 1;
    if (page < 1) page = 1;
    var start = (page - 1) * 20;
    var slice = hits.slice(start, start + 20);
    var out = [];
    for (var j = 0; j < slice.length; j++) {
      var s = slice[j];
      out.push({
        vod_id: s.id,
        vod_name: rule._pick(s.t, rule._lang),
        vod_pic: rule._pic(s.pic),
        vod_remarks: (s.chCount || 0) + '章 · ' + (s.n || 0) + '段'
      });
    }
    return out;
  },

  二级: async function (ids) {
    // 官方漫画（国际版）
    var mcm = String(ids && ids[0] || this.input || '').match(/^comic_(\d+)$/);
    if (mcm) {
      var ci = parseInt(mcm[1], 10);
      var cmv = (rule._COMIC || [])[ci];
      if (!cmv) return { vod_id: 'comic_' + ci, vod_name: '未知', vod_pic: '', vod_remarks: '', vod_content: '', vod_play_from: '漫画', vod_play_url: '' };
      var eps = [];
      for (var v = 0; v < cmv[6].length; v++) {
        var vol = cmv[6][v];
        eps.push((vol.t || vol[0] || ('第' + (v + 1) + '话')) + '$comic_' + ci + '@@' + v);
      }
      return {
        vod_id: 'comic_' + ci,
        vod_name: String(cmv[3]),
        vod_pic: rule._pic(cmv[4]),
        vod_remarks: cmv[6].length + ' 话',
        vod_content: String(cmv[5] || ''),
        vod_play_from: '漫画',
        vod_play_url: eps.join('#')
      };
    }

    var raw = this.vid || this.orId || (Array.isArray(ids) ? ids[0] : ids) || '';
    var bookId = String(raw).replace(/^book_/, '');
    var book = null;
    try { book = await rule._loadBook(bookId); } catch (e) { book = null; }
    if (!book) {
      return {
        vod_id: bookId,
        vod_name: '打开失败',
        vod_pic: '',
        vod_remarks: '网络不可达',
        vod_content: rule._HINT,
        vod_play_from: '提示',
        vod_play_url: '查看原因$__hint@@0'
      };
    }
    var title = rule._pick(book.t, rule._lang);
    var lib = await rule._loadLib();
    var cover = '';
    for (var ci = 0; ci < lib.length; ci++) {
      if (lib[ci].id === bookId) { cover = lib[ci].pic; break; }
    }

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
      vod_pic: rule._pic(cover),
      vod_remarks: chapters.length + '章',
      vod_content: '艾莫图书馆 · 全系列剧情档案（共 ' + chapters.length + ' 章）',
      vod_play_from: '剧情',
      vod_play_url: urls.join('#')
    };
  },

  lazy: async function (flag, id) {
    // 官方漫画：comic_<idx>@@<话>
    var mcm = String(id).match(/^comic_(\d+)@@(\d+)$/);
    if (mcm) {
      var ci = parseInt(mcm[1], 10);
      var vi = parseInt(mcm[2], 10);
      var cmv = (rule._COMIC || [])[ci];
      if (!cmv) return { parse: 0, url: 'novel://' + JSON.stringify({ title: '提示', content: '漫画不存在' }) };
      var vol = (cmv[6] || [])[vi];
      if (!vol) return { parse: 0, url: 'novel://' + JSON.stringify({ title: '提示', content: '话不存在' }) };
      var imgs = vol.imgs || vol[1] || [];
      var texts = vol.texts || vol[2] || [];
      var title = vol.t || vol[0] || ('第' + (vi + 1) + '话');
      var content = '';
      for (var pi = 0; pi < imgs.length; pi++) {
        content += '@@IMG:0x0@@' + rule._pic(imgs[pi]) + '@@\n';
        if (texts[pi]) content += texts[pi] + '\n\n';
      }
      return { parse: 0, url: 'novel://' + JSON.stringify({ title: title, content: content }) };
    }

    var m = String(id).match(/^(.+)@@(\d+)$/);
    if (!m) return { parse: 0, url: 'novel://' + JSON.stringify({ title: '提示', content: '章节地址无效' }) };
    var bookId = m[1];
    var idx = parseInt(m[2], 10);
    if (bookId === '__hint') return rule._novelErr('提示', rule._HINT);
    try {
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
    } catch (err) {
      return rule._novelErr('网络不可达', rule._HINT);
    }
  }
};
