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
  version: '1.6.0',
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
  // 内嵌书单（离线可用）：[id, 游戏, 分类, 排序, 段落数, 中文标题, 英文标题]
  // 站点更新极慢，内嵌后分类列表不依赖网络，也不受代理配置影响。
  _CATALOG: [["g2-main-2","gfl2","main",1,686,"双摆推演","Double Pendulum Simulation"],["g2-main-3","gfl2","main",2,743,"第二信号","Second Signal"],["g2-main-4","gfl2","main",3,1008,"缺位拟合","Lacuna Rectification"],["g2-main-5","gfl2","main",4,939,"逆序矩阵","Reverse Matrix"],["g2-main-6","gfl2","main",5,1007,"异频共振","Heterodyne Resonance"],["g2-main-7","gfl2","main",6,1057,"简谐周期","Harmonic Cycle"],["g2-main-8","gfl2","main",7,1045,"放射衰变","Radiation Decay"],["g2-main-9","gfl2","main",8,1154,"叠影效应","Aliasing Effect"],["g2-main-10","gfl2","main",8.3,1607,"于灰败的羽翼中","Amidst Wings of Gray"],["g2-main-11","gfl2","main",8.7,2843,"苦涩荆棘与矢车菊","Bitter Thorns and Daisies"],["g2-main-12","gfl2","main",9,1206,"远日点·上篇","Aphelion - Part 1"],["g2-main-13","gfl2","main",10,2319,"远日点·下篇","Aphelion - Part 2"],["g2-main-14","gfl2","main",6.5,1483,"驻行者·上篇","Sojourners - Part I"],["g2-main-15","gfl2","main",6.7,886,"驻行者·下篇","Sojourners - Part II"],["g2-main-16","gfl2","main",11,2285,"错位锚定·上篇","Deep Oblivion - Part 1"],["g2-main-17","gfl2","main",12,2351,"错位锚定·下篇","Deep Oblivion - Part 2"],["g2-main-18","gfl2","main",12.5,1944,"交织突进","Intertwined Assault"],["g2-main-19","gfl2","main",13,1817,"火花之罪·上篇","Corposant - Part 1"],["g2-main-20","gfl2","main",14,3191,"火花之罪·中篇","Corposant - Part 1.5"],["g2-main-21","gfl2","main",15,3377,"火花之罪·下篇","Corposant - Part 2"],["g2-main-23","gfl2","main",16,3096,"歧路双轨·上篇","Antiparallel - Part 1"],["g2-main-24","gfl2","main",17,1745,"歧路双轨·下篇","Antiparallel - Part 2"],["g2-main-26","gfl2","main",18,2477,"铸碑者的黎明·上篇","Dawnforger: Part 1"],["g2-main-27","gfl2","main",19,2653,"铸碑者的黎明·下篇","Dawnforger: Part 2"],["g2-main-28","gfl2","main",19.5,3097,"信号波重度依赖","Needy Catgirl Overload"],["g2-main-29","gfl2","main",20,5238,"镜像冗余·上篇","Chiral Redundancy - Part 1"],["g2-main-30","gfl2","main",21,4643,"镜像冗余·下篇","Chiral Redundancy - Part 2"],["g2-main-122","gfl2","main",22,5659,"伊利昂之围·上篇","Siege of Iliad - Part I"],["g2-main-123","gfl2","main",23,3371,"伊利昂之围·中篇","Siege of Iliad - Part II"],["g2-main-124","gfl2","main",24,3148,"伊利昂之围·下篇","Siege of Iliad - Part III"],["g2-main-125","gfl2","main",25,3607,"静默突触·初篇","Silent Synapses - Part I"],["g2-main-126","gfl2","main",26,2592,"静默突触·承篇","Silent Synapses - Part II"],["g2-main-127","gfl2","main",27,2325,"静默突触·转篇","Silent Synapses - Part III"],["g2-main-128","gfl2","main",28,3489,"静默突触·终篇","Silent Synapses - Part IV"],["g2-event-1001","gfl2","event",2.49,1300,"狂想四重奏","Error Exchange"],["g2-event-1002","gfl2","event",8.49,1308,"拂晓的回响","Needless Notes"],["g2-event-1003","gfl2","event",10.5,1674,"密米尔的返演·上篇","Looming Steps"],["g2-event-1004","gfl2","event",10.6,2054,"密米尔的返演·下篇","Cloaked Dialogue"],["g2-event-1005","gfl2","event",7.49,594,"驻足之地","Revelation of Chaos"],["g2-event-1006","gfl2","event",18.49,1434,"匿影而生","Fading Existence"],["g2-event-1007","gfl2","event",9.49,1539,"逃离赛博格","Their Respective Positions"],["g2-event-1008","gfl2","event",1000,593,"纪念日礼赞","Belka - Recollection Node I"],["g2-event-1009","gfl2","event",1001,745,"共诉隐匿时","Andoris - Recollection Node I"],["g2-event-1010","gfl2","event",15.49,1843,"无人应答","No Response"],["g2-event-1011","gfl2","event",1002,1069,"素银匿信","Yoohee - Recollection Node I"],["g2-event-1012","gfl2","event",20.49,2673,"镜茧与囚蝶","Neural Undertow"],["g2-event-1013","gfl2","event",21.49,1531,"心跳游乐园","Welcome Ceremony"],["g2-event-1014","gfl2","event",22.49,1539,"沉没夜潮","Wounds That Will Not Heal"],["g2-event-1015","gfl2","event",24.49,1100,"前进吧，王牌配送员！","Orientation Training"],["g2-event-1016","gfl2","event",25.49,2221,"虚境新始","Intermittent Reactivation"],["g2-event-1017","gfl2","event",27.49,2492,"启程的密函","Dispatch Missive"],["g2-event-1018","gfl2","main",19.75,3064,"混沌","Chaos"],["g2-event-1020","gfl2","event",1003,2361,"琥珀月光","Battlefield Livestream"],["g2-event-2004","gfl2","event",4.49,454,"循迹追演","Performance Commission"],["g2-event-2029","gfl2","event",29.49,2856,"忒弥斯棋局","Neural Match"],["g2-event-2031","gfl2","event",31.49,4380,"梦中的永无岛","A Bouquet for the Future"],["g2-event-2032","gfl2","event",32.49,3133,"寂静的匹丝缇","The Silent Goddess"],["g2-event-2033","gfl2","event",33.49,4460,"金翅雀与橄榄枝","Long Dream's End"],["g2-event-2034","gfl2","event",1004,3178,"热寂悖论",""],["g2-event-2002","gfl2","other",1005,199,"同调演练 · 峡谷狂风","Coordination Drill · Canyon Gale"],["g2-event-2006","gfl2","other",1006,206,"同调演练 · 风格各异","Coordination Drill · Unique Style"],["g2-doll-Nagant","gfl2","doll",0,1062,"纳甘","Nagant"],["g2-doll-Harpsy","gfl2","doll",0,776,"哈卜茜","Harpsy"],["g2-doll-Helen","gfl2","doll",0,1023,"海伦","Helen"],["g2-doll-Balthilde","gfl2","doll",0,910,"巴希达","Balthilde"],["g2-doll-Lotta","gfl2","doll",0,1314,"洛塔","Lotta"],["g2-doll-Qiuhua","gfl2","doll",0,848,"秋桦","Qiuhua"],["g2-doll-Welrod","gfl2","doll",0,855,"维尔德","Welrod"],["g2-doll-Colphne_Doppelgänger","gfl2","doll",0,410,"寇尔芙·镜刻","Colphne: Doppelgänger"],["g2-doll-Springfield","gfl2","doll",0,1113,"春田","Springfield"],["g2-doll-Jiangyu","gfl2","doll",0,1235,"绛雨","Jiangyu"],["g2-doll-Faelynn","gfl2","doll",0,756,"芙铃","Faelynn"],["g2-doll-Qiongjiu","gfl2","doll",0,1289,"琼玖","Qiongjiu"],["g2-doll-Colphne","gfl2","doll",0,1191,"寇尔芙","Colphne"],["g2-doll-Dushevnaya","gfl2","doll",0,1473,"杜莎妮","Dushevnaya"],["g2-doll-Eagletta","gfl2","doll",0,591,"伊格蕾塔","Eagletta"],["g2-doll-Vepley","gfl2","doll",0,953,"维普蕾","Vepley"],["g2-doll-Sabrina","gfl2","doll",0,1193,"塞布丽娜","Sabrina"],["g2-doll-Agent","gfl2","doll",0,857,"代理人","Agent"],["g2-doll-Lainie","gfl2","doll",0,644,"莱妮","Lainie"],["g2-doll-Cecilia","gfl2","doll",0,720,"希丽雅","Cecilia"],["g2-doll-Ksenia","gfl2","doll",0,1278,"科谢尼娅","Ksenia"],["g2-doll-Lewis","gfl2","doll",0,808,"刘易斯","Lewis"],["g2-doll-Daiyan","gfl2","doll",0,1355,"黛烟","Daiyan"],["g2-doll-Andoris","gfl2","doll",0,569,"安朵丝","Andoris"],["g2-doll-Liushih","gfl2","doll",0,998,"刘莳","Liushih"],["g2-doll-Zhaohui","gfl2","doll",0,550,"朝晖","Zhaohui"],["g2-doll-Nemesis","gfl2","doll",0,1792,"纳美西丝","Nemesis"],["g2-doll-Sextans","gfl2","doll",0,943,"六分仪","Sextans"],["g2-doll-Igla","gfl2","doll",0,918,"针","Igla"],["g2-doll-Lind","gfl2","doll",0,679,"琳德","Lind"],["g2-doll-Cheyanne","gfl2","doll",0,979,"夏安","Cheyanne"],["g2-doll-Littara","gfl2","doll",0,953,"莉塔拉","Littara"],["g2-doll-Florence","gfl2","doll",0,946,"芙洛伦","Florence"],["g2-doll-Destroyer","gfl2","doll",0,803,"破坏者","Destroyer"],["g2-doll-Peritya","gfl2","doll",0,1088,"佩里缇亚","Peritya"],["g2-doll-Leva","gfl2","doll",0,725,"莱娅","Leva"],["g2-doll-Mechty","gfl2","doll",0,757,"米什缇","Mechty"],["g2-doll-Suomi","gfl2","doll",0,1378,"索米","Suomi"],["g2-doll-Mityl","gfl2","doll",0,925,"米蒂尔","Mityl"],["g2-doll-Belka","gfl2","doll",0,627,"比悠卡","Belka"],["g2-doll-Soppo","gfl2","doll",0,811,"索普","Soppo"],["g2-doll-Sharkry","gfl2","doll",0,1239,"夏克里","Sharkry"],["g2-doll-Alva","gfl2","doll",0,748,"埃芙","Alva"],["g2-doll-OTs_14","gfl2","doll",0,595,"OTs-14","OTs-14"],["g2-doll-Lenna","gfl2","doll",0,1206,"莱娜","Lenna"],["g2-doll-Sakura","gfl2","doll",0,658,"樱花","Sakura"],["g2-doll-Mayling","gfl2","doll",0,1216,"美玲","Mayling"],["g2-doll-Ullrid","gfl2","doll",0,1526,"乌尔丽德","Ullrid"],["g2-doll-Yoohee","gfl2","doll",0,609,"幼熙","Yoohee"],["g2-doll-Koleda","gfl2","doll",0,950,"克莱妲","Koleda"],["g2-doll-Faye","gfl2","doll",0,849,"绯","Faye"],["g2-doll-Phaetusa","gfl2","doll",0,750,"翡图萨","Phaetusa"],["g2-doll-Loreley","gfl2","doll",0,966,"罗蕾莱","Loreley"],["g2-doll-Cheeta","gfl2","doll",0,1246,"奇塔","Cheeta"],["g2-doll-Basti","gfl2","doll",0,746,"贝丝蒂","Basti"],["g2-doll-Krolik","gfl2","doll",0,959,"克罗丽科","Krolik"],["g2-doll-Klukai","gfl2","doll",0,919,"可露凯","Klukai"],["g2-doll-Groza","gfl2","doll",0,1486,"闪电","Groza"],["g2-doll-Centaureissi","gfl2","doll",0,1288,"桑朵莱希","Centaureissi"],["g2-doll-Papasha","gfl2","doll",0,458,"波波沙","Papasha"],["g2-doll-Mosin_Nagant","gfl2","doll",0,1136,"莫辛纳甘","Mosin-Nagant"],["g2-doll-Voymastina","gfl2","doll",0,1036,"威玛西娜","Voymastina"],["g2-doll-Robella","gfl2","doll",0,953,"洛贝拉","Robella"],["g2-doll-Nikketa","gfl2","doll",0,617,"妮基塔","Nikketa"],["g2-doll-Vector","gfl2","doll",0,575,"维克托","Vector"],["g2-doll-Asteria","gfl2","doll",0,780,"阿斯缇亚","Asteria"],["g2-doll-Nemesis_Gnosis","gfl2","doll",0,614,"纳美西丝·衍光","Nemesis: Gnosis"],["g2-doll-Tololo","gfl2","doll",0,1155,"托洛洛","Tololo"],["g2-doll-Peri","gfl2","doll",0,662,"佩莉","Peri"],["g2-doll-Makiatto","gfl2","doll",0,1331,"玛绮朵","Makiatto"],["g2-other","gfl2","other",0,8087,"其他剧情","Other scenes"],["g2-other-bar","gfl2","side",1,2355,"水吧闲谈","Drink Bar Chats"],["g2-other-letters","gfl2","side",2,1541,"信件与节日问候","Letters & Holiday Greetings"],["g2-other-battle","gfl2","side",3,1184,"关卡内战斗对话","Stage Battle Chatter"],["g1-ep-PROLOGUE","gfl1","main",0,97,"序章剧情","Prologue"],["g1-ep-0","gfl1","main",1,110,"EP 0 第零战役：种子","EP 0 The Seed"],["g1-ep-1","gfl1","main",2,281,"EP 1 第一战役：苏醒","EP 1 Chapter 1"],["g1-ep-2","gfl1","main",3,272,"EP 2 第二战役：回声","EP 2 Chapter 2"],["g1-ep-3","gfl1","main",4,280,"EP 3 第三战役：沉默","EP 3 Chapter 3"],["g1-ep-4","gfl1","main",5,487,"EP 4 第四战役：风声","EP 4 Chapter 4"],["g1-ep-5","gfl1","main",6,493,"EP 5 第五战役：火种","EP 5 Chapter 5"],["g1-ep-5.5","gfl1","main",7,319,"EP 5.5 魔方行动+","EP 5.5 Operation Cube+"],["g1-ep-6","gfl1","main",8,636,"EP 6 第六战役：彗星","EP 6 Chapter 6"],["g1-ep-7","gfl1","main",9,818,"EP 7 第七战役：同伴","EP 7 Chapter 7"],["g1-ep-7.5","gfl1","main",10,781,"EP 7.5 失温症","EP 7.5 Arctic Warfare"],["g1-ep-7.75","gfl1","main",11,363,"EP 7.75 盲拆法则","EP 7.75 Blindfold Theorem"],["g1-ep-8","gfl1","main",12,1010,"EP 8 第八战役：火花","EP 8 Chapter 8"],["g1-ep-8.5","gfl1","main",13,991,"EP 8.5 深层映射","EP 8.5 Deep Dive"],["g1-ep-9","gfl1","main",14,1069,"EP 9 第九战役：迷失","EP 9 Chapter 9"],["g1-ep-10","gfl1","main",15,1613,"EP 10 第十战役：炼狱","EP 10 Chapter 10"],["g1-ep-10.5","gfl1","main",16,1790,"EP 10.5 塌缩点","EP 10.5 Singularity"],["g1-ep-10.75","gfl1","main",17,3703,"EP 10.75 有序紊流","EP 10.75 Continuum Turbulence"],["g1-ep-11","gfl1","main",18,823,"EP 11 第十一战役：狩猎","EP 11 Chapter 11"],["g1-ep-11.5","gfl1","main",19,2738,"EP 11.5 异构体","EP 11.5 Isomer"],["g1-ep-11.75","gfl1","main",20,2260,"EP 11.75 裂变链接","EP 11.75 Shattered Connexion"],["g1-ep-12","gfl1","main",21,1119,"EP 12 第十二战役：喘息","EP 12 Chapter 12"],["g1-ep-12.5","gfl1","main",22,2599,"EP 12.5 偏振光","EP 12.5 Polarized Light"],["g1-ep-13","gfl1","main",23,1098,"EP 13 第十三战役：归墟","EP 13 Chapter 13"],["g1-ep-13.25","gfl1","main",24,4289,"EP 13.25 双联乱数","EP 13.25 Dual Randomness"],["g1-ep-13.5","gfl1","main",25,6477,"EP 13.5 镜像论","EP 13.5 Mirror Stage"],["g1-ep-13.75","gfl1","main",26,5655,"EP 13.75 熵减焓增","EP 13.75 Poincaré Recurrence"],["g1-ep-13.875","gfl1","main",27,3595,"EP 13.875 静风点","EP 13.875 Fixed Point"],["g1-ep-13.9","gfl1","main",28,5580,"EP 13.9 纵向应变","EP 13.9 Longitudinal Strain"],["g1-ep-13.95","gfl1","main",29,1798,"EP 13.95 沙罗蚀相","EP 13.95 Eclipses & Saros"],["g1-ep-14","gfl1","main",30,5218,"EP 14 慢休克","EP 14 Slow Shock"],["g1-ep-15.1","gfl1","main",31,1862,"EP 15.1 错构之泉","EP 15.1 The Summer Garden of Forking Paths"],["g1-ep-15.2","gfl1","main",32,2256,"EP 15.2 22重困境","EP 15.2 Cartesian Theater"],["g1-ep-15.3","gfl1","main",33,1915,"EP 15.3 零电荷","EP 15.3 Zero Charge"],["g1-ep-15.4","gfl1","main",34,2091,"EP 15.4 银染显影","EP 15.4 Angular Gyrus"],["g1-ep-15.5","gfl1","main",35,2099,"EP 15.5 孤立丛林","EP 15.5 Isolation Forest"],["g1-ep-15.6","gfl1","main",36,2370,"EP 15.6 卷积核","EP 15.6 Convolutional Kernel"],["g1-ep-15.7","gfl1","main",37,1266,"EP 15.7 溯源回归","EP 15.7 Roche Limit"],["g1-ep-15.8","gfl1","main",38,1087,"EP 15.8 虚粒子对","EP 15.8 Virtual Pair"],["g1-ep-15.9","gfl1","main",39,2316,"EP 15.9 零态潮汐","EP 15.9 Quantum Fluctuations"],["g1-ev--34-1-1First","gfl1","event",0,307,"诡疫狂潮","Freaky Pandemic"],["g1-ev--35-1-1First","gfl1","event",1,358,"雪夜杀礼异想曲","A Snowy Night Capriccio"],["g1-ev--37-1-1","gfl1","event",2,531,"照相馆谜题","The Photo Studio Mystery"],["g1-ev--40-1-1First","gfl1","event",3,456,"碧海秘闻","Far Side of the Sea"],["g1-ev--42-1-1First","gfl1","event",4,800,"茧中蝶影","Butterfly in a Cocoon"],["g1-ev--49-0-0","gfl1","event",5,1388,"一币之遥","One Coin Short"],["g1-ev--47-1-1","gfl1","event",6,624,"捩浪人","Waves Wrangler"],["g1-ev--50-1-1","gfl1","event",7,652,"焙炒爱意","Love Bakery"],["g1-ev--52-0-1","gfl1","event",8,1601,"里坎禁猎区","Lycan Sanctuary"],["g1-ev--61-1-1","gfl1","event",9,128,"思域迷航","Lost in Thoughts"],["g1-ev--62-1","gfl1","event",10,475,"许可！二次加载","Permitted! Reloading..."],["g1-ev--59-a-1-start","gfl1","event",11,564,"迷笼猜想","Maze Guess"],["g1-ev--46-0-1","gfl1","event",145,2191,"小邪神前线","Jashin-chan Frontline ∞"],["g1-ev--43-0-1","gfl1","event",152,3176,"暗金潮","Bounty Feast"],["g1-ev--79-1-1","gfl1","event",153,46,"铁雨礼赞-序","Steel Rain Salute - Prelude"],["g1-ev--77-1-1","gfl1","event",154,22,"静默沙盘","Silent Sandtable"],["g1-ev-13_1","gfl1","side",155,632,"节日与战斗补充剧情","Festival & Lunasia Battle Extras"],["g1-ev--38-0-1","gfl1","event",158,1654,"梦间剧","Il Teatrino"],["g1-ev--14-1-1","gfl1","event",163,1221,"独法师","Solitaire"],["g1-ev--8-2-1","gfl1","event",164,385,"猎兔行动","Operation Rabbit Hunt"],["g1-ev--32-1-1","gfl1","event",166,2927,"VA-11 HALL-A 联动 · 瓦尔哈拉","VA-11 HALL-A Collaboration"],["g1-ev--19-1-1","gfl1","event",172,1669,"荣耀日","Glory Day"],["g1-ev--73-A-2","gfl1","event",176,2948,"蝴蝶星云","Butterfly Nebula"],["g1-ev--64-1-0","gfl1","event",179,2301,"镜扉的永恒","Through the Looking-Glass"],["g1-ev--57-0-1","gfl1","event",182,4156,"雪浪映花颜","The Glistening Bloom"],["g1-ev--39-EX1-4-Point91502","gfl1","event",185,1,"马蜂窝+","Hornet's Nest+"],["g1-ev--404-EXT-1-1","gfl1","side",186,1,"一维流形","One-Dimensional Manifold"],["g1-ev--41-2-4-EX1Point91924","gfl1","event",187,16,"离席之时①","Departure Time ①"],["g1-ev--54-ColtWalker_2_1","gfl1","event",188,3,"3-α2 风沙星辰","3-α2 Wind, Sand and Stars"],["g1-ev--60-tips","gfl1","event",189,4,"谜境守卫+","Labyrinthine Defense+"],["g1-ev--63-tips","gfl1","event",190,4,"秘密涡点+","Vortex of Secrets+"],["g1-ev--65-tips","gfl1","event",191,4,"驱雾行动+","Operation Mistbuster+"],["g1-ev--69-EXT-1","gfl1","event",192,1,"死亡骑士","The Knight of Death"],["g1-ev--6-1-1","gfl1","event",193,319,"七阶谜题","Seven-Step Puzzle"],["g1-ev--70-EXT-2-1","gfl1","event",194,2,"墨菲斯托向您致敬","Mephistopheles Salutes You"],["g1-ev--71-15-EXT","gfl1","event",195,4,"1-潮土油","1 - Petrichor"],["g1-ev--72-EXT-1-1","gfl1","event",196,1,"1-凋亡序曲","1 - An Overture for Apoptosis"],["g1-ev--74-EXT-01","gfl1","event",197,17,"1-燃烧的苦海","1 - The Burning Sea of Suffering"],["g1-ev--75-EXT-01","gfl1","event",198,3,"托卡列夫的回忆Ⅰ","Tokarev's Memory Ⅰ"],["g1-ev--76-EXT-01","gfl1","event",199,6,"灰烬天堂","Ashen Heaven"],["g1-ev--78-1-0","gfl1","event",200,2,"“天上的光芒全都是星星”","\"All The Lights in the Sky Are Stars\""],["g1-ev--7-1-4-Point3498","gfl1","event",201,18,"十字基底","Cross Base"],["g1-side-memoir","gfl1","side",0,24667,"心智升级回忆","Neural Upgrade Memoirs"],["g1-side-skin","gfl1","side",1,16253,"装扮故事","Costume Stories"],["g1-side-anniversary","gfl1","side",2,682,"周年故事","Anniversary Stories"],["g1-side-fetter","gfl1","side",3,1657,"羁绊故事","Bond Stories"],["g1-side-letters","gfl1","side",4,407,"信件","Letters"],["g1-side-theater","gfl1","side",5,18,"剧场","Theater"],["g1-side-va11","gfl1","event",6,1141,"VA-11 HALL-A 联动","VA-11 HALL-A Collab"],["g1-side-returnplayer","gfl1","side",7,43,"回归剧情","Returning Commander"],["g1-side-battleavg","gfl1","side",9,281,"战斗剧情","Battle Scenes"],["nc-main-cpt00","nc","main",0,250,"绿洲防线","Oasis Defense"],["nc-main-cpt01","nc","main",1,1362,"莫比乌斯","Möbius"],["nc-main-cpt02","nc","main",2,1853,"裂痕","Fissure"],["nc-main-cpt03","nc","main",3,1376,"残骸","Remnants"],["nc-main-cpt04","nc","main",4,1383,"残像","Afterimage"],["nc-main-cpt05","nc","main",5,2233,"温床","Hotbed"],["nc-main-cpt06","nc","main",6,4070,"神导异论","Divine Heresy"],["nc-main-cpt_imr","nc","main",7,2742,"逆波共振","Inverted Mordent Resonance"],["nc-main-cpt_hb","nc","main",8,2362,"抑质链","Aberrance's Chain"],["nc-main-22summer","nc","main",9,2853,"临界爆震","Critical Cascade"],["nc-main-23winter","nc","main",10,3334,"悬光升变","Perilous Advancement"],["nc-main-23carnival","nc","main",11,4150,"无律背反","Entropic Dichotomy"],["nc-main-23summer","nc","main",12,3126,"致密静点","Singularity Immemorial"],["nc-main-cpt_hubblesp","nc","main",13,1528,"沉梦迎光","Irradiant Awakening"],["nc-main-24carnival","nc","main",14,3972,"半影迹印","Engrammatic Eclipse"],["nc-main-24summer","nc","main",15,2720,"致光态","Photoluminescence"],["nc-main-24fe","nc","main",16,6570,"昔影归终","Gloaming Finale"],["nc-event-22white","nc","event",17,3073,"满心可可屋","Heartfelt House of Cocoa"],["nc-event-22fool","nc","event",18,562,"愚者二象性","Fool's Duality"],["nc-event-cpt_challenge","nc","event",19,211,"拟域作战","Pseudosphere Operations"],["nc-event-22child","nc","event",20,969,"雪境奇缘","Snowy Encounters"],["nc-event-22tana","nc","event",21,2524,"星桥祈愿坊","Wishing Starbridge Workshop"],["nc-event-22hallo","nc","event",22,1220,"诡海迷航","Strange Blue"],["nc-event-22christ","nc","event",23,1267,"寻星协奏曲","Starchasers' Concerto"],["nc-event-23spring","nc","event",24,1609,"迎春闹园记","Chinese New Year"],["nc-event-stella","nc","event",25,1125,"星耀盛典","Iridescent Musicale"],["nc-event-23april","nc","event",26,367,"长夜异谭","Magrasean Nights"],["nc-event-symphony","nc","event",27,74,"星海巡音","Melodious Macrocosm"],["nc-event-24spring","nc","event",28,810,"喧禧辞岁记","Lunar Conviviality"],["nc-event-24summer_cargo","nc","event",29,586,"热海飙运","Summertide Delivery"],["nc-exclusive-kuro","nc","other",30,731,"直播进行中","Livestreaming"],["nc-exclusive-haze","nc","other",31,776,"云端岁朝","Magrasea's Lang Syne"],["nc-exclusive-python","nc","other",32,810,"淬火行动","Quenching Operation"],["nc-exclusive-helix","nc","other",33,1302,"聚色纽结","Chromatic Spiral"],["nc-exclusive-magnhilda","nc","other",34,1303,"愿拳战晓","Eager Fist, Dawning Fray"],["nc-exclusive-clukay","nc","other",35,1463,"殊途逐影","Divergent Shadows"],["nc-exclusive-gastronomie","nc","other",36,1233,"觅味纪行","Gastronomic Journey"],["nc-exclusive-nora","nc","other",37,1109,"夜阑异志","Midnight Machinations"],["nc-exclusive-zangyin","nc","other",38,1184,"墟上歌","Ruintop Song"],["nc-exclusive-jiangyu","nc","other",39,1405,"年夜归途","Joyful Reunion"],["nc-exclusive-clotho","nc","other",40,1118,"薄暮葬曲","Twilight Requiem"],["nc-exclusive-yelena","nc","other",41,899,"占迹询心","Divining The Heart"],["nc-exclusive-erika","nc","other",42,988,"涤尘绯弹","Cleansing Aria"],["nc-exclusive-undline","nc","other",43,1342,"交响重奏","Symphonic Reprise"],["nc-exclusive-taisch","nc","other",44,971,"寻梦奇旅","Oneiric Odyssey"],["nc-exclusive-luna","nc","other",45,1221,"觅月重辉","Moonseeking Resurgence"],["nc-exclusive-cascadia","nc","other",46,958,"陨境驰救","Crisis Rescue"],["nc-exclusive-kimie","nc","other",47,1177,"暮染君颜","Sunset Blush"],["nc-exclusive-dupin","nc","other",48,1031,"L.A.D.谜题","L.A.D. Riddle"],["nc-exclusive-bonneville","nc","other",49,824,"浮梦巡驰","Phantasmagoric Sojourn"],["nc-exclusive-penumbra","nc","other",50,847,"冥刃沐辉","Netherblade Gleam"],["nc-exclusive-shale","nc","other",51,373,"绿境探踪","Emerald Chase"],["nc-exclusive-24winter","nc","other",52,1826,"弹痕、飞鸟、雏菊","Scars Among Pigeons & Daisies"],["nc-exclusive-lewis","nc","other",53,379,"救偶总动员","Toy Rescue"],["nc-exclusive-belladonna","nc","other",54,504,"荒屿遗株","Lost Thorn"],["nc-collab-23sg_prologue","nc","event",55,154,"同行礼遇-相位偏移的预实验","Precious Company - Preview of Displacement"],["nc-collab-23sg","nc","event",56,6948,"境界干涉的延迟选择","Retrocausal Trie Interference"],["nc-companionship-2year","nc","event",57,408,"同行礼遇-盛夜将近","Precious Company - Imminent Gala"],["nc-companionship-24myth","nc","event",58,252,"同行礼遇-魔境异闻录","Precious Company - Strange Tale of the Demon Realm"],["nc-special-1year","nc","other",59,412,"周年","Anniversary"],["nc-special-giftshowdown","nc","other",60,110,"启牌见礼 - 赫波","Beguiling Mystery - Hubble"],["nc-special-giftshowdown_florence","nc","other",61,170,"启牌见礼 - 芙洛伦","Beguiling Mystery - Florence"],["nc-special-oath_bloom","nc","other",62,808,"誓约时装 · 眷风恋花","Oath Skin · Windborne Bouquet"],["nc-special-oath_serenade","nc","other",63,555,"誓约时装 · 恋慕情颂","Oath Skin · Enamouring Romance"],["nc-special-24idol","nc","other",64,73,"应援进行中","Support In Progress"],["nc-special-returns","nc","other",65,246,"回归剧情","Returning Player Story"],["nc-special-persicaria_sp","nc","other",66,54,"帕斯卡·执锋","Persicaria S.E."],["nc-other-tutorial-00","nc","other",67,57,"绿洲防线 - 教程","Oasis Defense - Tutorial"],["nc-other-tutorial-oasisbuild","nc","other",68,5,"绿洲建设 - 教程","Oasis Construction - Tutorial"],["nc-other-tutorial-shop","nc","other",69,12,"商店拜访 - 教程","Shop Visit - Tutorial"],["nc-other-tutorial-rossumclear","nc","other",70,18,"罗萨姆扇区通关后 - 教程","After Clearing Rossum Sector - Tutorial"],["nc-other-tutorial-pending","nc","other",71,40,"待分类","Unsorted"],["nc-other-tutorial-01","nc","other",72,40,"莫比乌斯 - 教程","Möbius - Tutorial"],["nc-other-tutorial-06","nc","other",73,25,"神导异论 - 教程","Divine Heresy - Tutorial"],["nc-other-tutorial-etc","nc","other",74,59,"其他模式 - 教程","Other Modes - Tutorial"],["nc-other-review","nc","other",75,109,"待检查","Needs Review"],["nc-dorm-yanny","nc","dorm",76,15,"扬尼 宿舍对话","Yanny Dorm Chats"],["nc-dorm-mai","nc","dorm",77,12,"迈迈 宿舍对话","Mai Dorm Chats"],["nc-dorm-max","nc","dorm",78,12,"麦克斯 宿舍对话","Max Dorm Chats"],["nc-dorm-persicaria","nc","dorm",79,13,"帕斯卡 宿舍对话","Persicaria Dorm Chats"],["nc-dorm-anna","nc","dorm",80,13,"安冬妮娜 宿舍对话","Antonina Dorm Chats"],["nc-dorm-sol","nc","dorm",81,15,"苏尔 宿舍对话","Sol Dorm Chats"],["nc-dorm-fresnel","nc","dorm",82,14,"菲涅尔 宿舍对话","Fresnel Dorm Chats"],["nc-dorm-camellia","nc","dorm",83,16,"薮春 宿舍对话","Souchun Dorm Chats"],["nc-dorm-fern","nc","dorm",84,14,"芬恩 宿舍对话","Fern Dorm Chats"],["nc-dorm-hubble","nc","dorm",85,11,"赫波 宿舍对话","Hubble Dorm Chats"],["nc-dorm-hatsuchiri","nc","dorm",86,11,"初尘 宿舍对话","Hatsuchiri Dorm Chats"],["nc-dorm-sueyoi","nc","dorm",87,17,"末宵 宿舍对话","Sueyoi Dorm Chats"],["nc-dorm-hanna","nc","dorm",88,20,"汉娜 宿舍对话","Hannah Dorm Chats"],["nc-dorm-turing","nc","dorm",89,21,"图灵 宿舍对话","Turing Dorm Chats"],["nc-dorm-persicaria_species","nc","dorm",90,25,"帕斯卡·执锋 宿舍对话","Persicaria S.E. Dorm Chats"],["nc-dorm-simo","nc","dorm",91,15,"席摩 宿舍对话","Simo Dorm Chats"],["nc-dorm-chelsea","nc","dorm",92,12,"炽 宿舍对话","Chelsea Dorm Chats"],["nc-dorm-zion","nc","dorm",93,14,"希安 宿舍对话","Zion Dorm Chats"],["nc-dorm-abigail","nc","dorm",94,14,"阿比盖尔 宿舍对话","Abigail Dorm Chats"],["nc-dorm-earhart","nc","dorm",95,16,"埃尔赫 宿舍对话","Earhart Dorm Chats"],["nc-dorm-octogen","nc","dorm",96,14,"奥托金 宿舍对话","Octogen Dorm Chats"],["nc-dorm-sockdolager","nc","dorm",97,13,"莎克拉戈 宿舍对话","Sockdolager Dorm Chats"],["nc-dorm-uranus","nc","dorm",98,18,"乌拉诺斯 宿舍对话","Uranus Dorm Chats"],["nc-dorm-croque","nc","dorm",99,11,"克罗琦 宿舍对话","Croque Dorm Chats"],["nc-dorm-evelyn","nc","dorm",100,13,"伊芙琳 宿舍对话","Evelyn Dorm Chats"],["nc-dorm-delacey","nc","dorm",101,16,"德菈赛 宿舍对话","De Lacey Dorm Chats"],["nc-dorm-python","nc","dorm",102,17,"派森 宿舍对话","Python Dorm Chats"],["nc-dorm-magnhilda","nc","dorm",103,12,"玛吉西尔达 宿舍对话","Magnhilda Dorm Chats"],["nc-dorm-hk416","nc","dorm",104,19,"可露凯 宿舍对话","Clukay Dorm Chats"],["nc-dorm-cascadia","nc","dorm",105,22,"卡斯卡迪娅 宿舍对话","Cascadia Dorm Chats"],["nc-dorm-xinghuan","nc","dorm",106,25,"星寰 宿舍对话","Xinghuan Dorm Chats"],["nc-dorm-yuwang","nc","dorm",107,23,"宇望 宿舍对话","Yuwang Dorm Chats"],["nc-dorm-penumbra","nc","dorm",108,19,"黯月 宿舍对话","Penumbra Dorm Chats"],["nc-dorm-shale","nc","dorm",109,26,"谢拉 宿舍对话","Shale Dorm Chats"],["nc-dorm-bonee","nc","dorm",110,12,"波妮 宿舍对话","Bonee Dorm Chats"],["nc-dorm-imhotep","nc","dorm",111,15,"伊姆赫特 宿舍对话","Imhotep Dorm Chats"],["nc-dorm-panakeia","nc","dorm",112,17,"帕那刻亚 宿舍对话","Panakeia Dorm Chats"],["nc-dorm-rise","nc","dorm",113,17,"莉丝 宿舍对话","Rise Dorm Chats"],["nc-dorm-florence","nc","dorm",114,12,"芙洛伦 宿舍对话","Florence Dorm Chats"],["nc-dorm-vee","nc","dorm",115,16,"薇 宿舍对话","Vee Dorm Chats"],["nc-dorm-helix","nc","dorm",116,11,"贺莉斯 宿舍对话","Helix Dorm Chats"],["nc-dorm-lind","nc","dorm",117,18,"琳德 宿舍对话","Lind Dorm Chats"],["nc-dorm-sangoma","nc","dorm",118,17,"桑格玛 宿舍对话","Sangoma Dorm Chats"],["nc-dorm-belladonna","nc","dorm",119,17,"贝拉德娜 宿舍对话","Belladonna Dorm Chats"],["nc-dorm-salmon","nc","dorm",120,20,"萨尔蒙 宿舍对话","Salmon Dorm Chats"],["nc-dorm-choco","nc","dorm",121,14,"巧可 宿舍对话","Choco Dorm Chats"],["nc-dorm-jessie","nc","dorm",122,14,"洁西 宿舍对话","Jessie Dorm Chats"],["nc-dorm-lam","nc","dorm",123,15,"拉姆 宿舍对话","Lam Dorm Chats"],["nc-dorm-betty","nc","dorm",124,13,"贝蒂 宿舍对话","Betty Dorm Chats"],["nc-dorm-angela","nc","dorm",125,13,"安吉拉 宿舍对话","Angela Dorm Chats"],["nc-dorm-ksenia","nc","dorm",126,13,"科谢尼娅 宿舍对话","Ksenia Dorm Chats"],["nc-dorm-sakuya","nc","dorm",127,13,"咲耶 宿舍对话","Sakuya Dorm Chats"],["nc-dorm-dusevnyj","nc","dorm",128,19,"杜莎妮 宿舍对话","Dushevnaya Dorm Chats"],["nc-dorm-horizon","nc","dorm",129,17,"苍青 宿舍对话","Horizon Dorm Chats"],["nc-dorm-centaureissi","nc","dorm",130,14,"桑朵莱希 宿舍对话","Centaureissi Dorm Chats"],["nc-dorm-aki","nc","dorm",131,14,"秋 宿舍对话","Aki Dorm Chats"],["nc-dorm-gin","nc","dorm",132,17,"琴 宿舍对话","Gin Dorm Chats"],["nc-dorm-erika","nc","dorm",133,18,"爱莉卡 宿舍对话","Erika Dorm Chats"],["nc-dorm-clotho","nc","dorm",134,14,"洛托 宿舍对话","Clotho Dorm Chats"],["nc-dorm-dupin","nc","dorm",135,21,"渡宾 宿舍对话","Dupin Dorm Chats"],["nc-dorm-taisch","nc","dorm",136,23,"弥灵 宿舍对话","Taisch Dorm Chats"],["nc-dorm-luna","nc","dorm",137,20,"月光 宿舍对话","Luna Dorm Chats"],["nc-dorm-kimie","nc","dorm",138,19,"君惠 宿舍对话","Kimie Dorm Chats"],["nc-dorm-centaureissisp","nc","dorm",139,22,"桑朵莱希·淬翼 宿舍对话","Centaureissi U.W. Dorm Chats"],["nc-dorm-tony","nc","dorm",140,15,"托尼 宿舍对话","Tony Dorm Chats"],["nc-dorm-lewis","nc","dorm",141,13,"刘易斯 宿舍对话","Lewis Dorm Chats"],["nc-dorm-groove","nc","dorm",142,13,"音流 宿舍对话","Groove Dorm Chats"],["nc-dorm-banxsy","nc","dorm",143,14,"坂口希 宿舍对话","Banxsy Dorm Chats"],["nc-dorm-twigs","nc","dorm",144,15,"缠枝 宿舍对话","Chanzhi Dorm Chats"],["nc-dorm-nanaka","nc","dorm",145,16,"七花 宿舍对话","Nanaka Dorm Chats"],["nc-dorm-willow","nc","dorm",146,14,"薇洛儿 宿舍对话","Willow Dorm Chats"],["nc-dorm-kuro","nc","dorm",147,15,"卡萝 宿舍对话","Kuro Dorm Chats"],["nc-dorm-haze","nc","dorm",148,15,"黛烟 宿舍对话","Daiyan Dorm Chats"],["nc-dorm-nora","nc","dorm",149,18,"野良 宿舍对话","Nora Dorm Chats"],["nc-dorm-nascita","nc","dorm",150,19,"娜希塔 宿舍对话","Nascita Dorm Chats"],["nc-dorm-puzzle","nc","dorm",151,16,"幻谜 宿舍对话","Puzzle Dorm Chats"],["nc-dorm-crypter","nc","dorm",152,18,"蔵音 宿舍对话","Zangyin Dorm Chats"],["nc-dorm-gastronomie","nc","dorm",153,15,"米约尔 宿舍对话","Millau Dorm Chats"],["nc-dorm-undline","nc","dorm",154,22,"温蒂妮 宿舍对话","Undine Dorm Chats"],["nc-dorm-jiangyu","nc","dorm",155,21,"绛雨 宿舍对话","Jiangyu Dorm Chats"],["nc-dorm-yelena","nc","dorm",156,18,"叶莲娜 宿舍对话","Yelena Dorm Chats"],["nc-dorm-bonneville","nc","dorm",157,16,"邦尼薇娅 宿舍对话","Bonneville Dorm Chats"],["nc-dorm-eos","nc","dorm",158,19,"晨曦 宿舍对话","Eos Dorm Chats"],["nc-dorm-angelus","nc","dorm",159,17,"信使 宿舍对话","Angelus Dorm Chats"],["nc-dorm-hubble_darkstar","nc","dorm",160,22,"陨星赫波 宿舍对话","Darkstar Hubble Dorm Chats"],["nc-dorm-solsp","nc","dorm",161,15,"陨炎苏尔 宿舍对话","Inferno Sol Dorm Chats"],["nc-dorm-rintaro","nc","dorm",162,16,"冈部伦太郎 宿舍对话","Rintaro Okabe Dorm Chats"],["nc-dorm-mayuri","nc","dorm",163,14,"椎名真由理 宿舍对话","Mayuri Shiina Dorm Chats"],["nc-dorm-kurisu","nc","dorm",164,12,"牧濑红莉栖 宿舍对话","Kurisu Makise Dorm Chats"],["nc-dorm-havoc","nc","dorm",165,19,"赫瓦可 宿舍对话","Havoc Dorm Chats"],["nc-exclusive-inola","nc","other",166,330,"晓光共览","Sharing the Dawnlight"],["nc-dorm-inola","nc","dorm",167,19,"依诺拉 宿舍对话","Inola Dorm Chats"],["nc-exclusive-eniac","nc","other",168,404,"归档：麦戈拉","Archive: Magrasea"],["nc-dorm-eniac","nc","dorm",169,14,"埃妮阿克 宿舍对话","ENIAC Dorm Chats"],["nc-exclusive-olivia","nc","other",170,447,"钢冢与繁枝","Steel Graves and Thriving Branches"],["nc-dorm-olivia","nc","dorm",171,21,"莉维雅 宿舍对话","Olivia Dorm Chats"],["rc-pro","rc","main",1,254,"序章·遇袭","Prologue — Ambush"],["rc-ch1","rc","main",2,831,"第一章·面包房行动","Chapter 1 — Code Name Bakery"],["rc-ch2","rc","main",3,2362,"第二章·地狱花海","Chapter 2 — Hell's Paradise"],["rc-ch3","rc","main",4,2753,"第三章·决战山巅","Chapter 3 — Battle of the Peak"],["rc-ch4-a","rc","main",5,2574,"第四章（上）·歧点","Chapter 4 (Part I) — Divergence Point"],["rc-ch4-b","rc","main",6,3428,"第四章（下）·终末之战","Chapter 4 (Part II) — Final Battle"],["rc-ch5","rc","main",7,3290,"第五章·向死而生","Chapter 5 — Die Another Day"],["rc-secret","rc","side",8,894,"机密文件档案（共29卷）","Classified Secret Files"],["rc-classic","rc","side",9,889,"经典路线·失去的记忆","Codename: Bakery Girl (Classic Route)"],["rc-extra","rc","other",10,1066,"模拟训练与战场通讯","Tactical Briefings, Simulations & Field Comms"]],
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
    var out = [];
    for (var i = 0; i < rule._CATALOG.length; i++) {
      var r = rule._CATALOG[i];
      out.push({
        id: r[0], g: r[1], c: r[2], o: r[3], n: r[4],
        t: [String(r[6] || ''), String(r[5] || ''), '', '']
      });
    }
    rule._lib = out;
    return out;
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
      vod_content: '艾莫图书馆 · 全系列剧情档案（共 ' + chapters.length + ' 章）',
      vod_play_from: '剧情',
      vod_play_url: urls.join('#')
    };
  },

  lazy: async function (flag, id) {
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
