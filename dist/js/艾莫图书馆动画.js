/*
@header({
  类型: '影视',
  title: '艾莫图书馆动画',
  version: '1.3.1',
  lang: 'ds',
  searchable: 1,
  filterable: 0,
  quickSearch: 1
})
*/

var rule = {
  类型: '影视',
  title: '艾莫图书馆动画',
  version: '1.3.1',
  host: 'https://elmolibrary.com',
  url: '/api',
  searchable: 1,
  quickSearch: 1,
  filterable: 0,
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120',
    'Referer': 'https://elmolibrary.com/'
  },
  timeout: 30000,
  class_name: '剧情过场&抽卡入队&休息室主题',
  class_url: 'story&gacha&lounge',
  play_parse: true,
  play_json: [],

  // 数据：[id, 封面, 视频, 时长, 标题, (bid, seq)]
  _STORY: [["g2-main-2","双摆推演",[["TIME_Chapter_00_01","img/cutscene/TIME_Chapter_00_01.webp","video/g2/TIME_Chapter_00_01.mp4",71.1,"序章","g2-main-2","01"],["TIME_Chapter_01_01","img/cutscene/TIME_Chapter_01_01_Female.webp","video/g2/TIME_Chapter_01_01_Female.mp4",21.6,"双摆推演","g2-main-2","01"],["TIME_Chapter_00_02","img/cutscene/TIME_Chapter_00_02.webp","video/g2/TIME_Chapter_00_02.mp4",10,"序章","g2-main-2","02"],["TIME_Chapter_01_02","img/cutscene/TIME_Chapter_01_02_Female.webp","video/g2/TIME_Chapter_01_02_Female.mp4",44.6,"双摆推演","g2-main-2","02"],["TIME_Chapter_00_03","img/cutscene/TIME_Chapter_00_03.webp","video/g2/TIME_Chapter_00_03.mp4",6.7,"序章","g2-main-2","03"],["TIME_Chapter_01_03","img/cutscene/TIME_Chapter_01_03_Female.webp","video/g2/TIME_Chapter_01_03_Female.mp4",63.7,"双摆推演","g2-main-2","03"],["TIME_Chapter_00_04","img/cutscene/TIME_Chapter_00_04.webp","video/g2/TIME_Chapter_00_04.mp4",47.1,"序章","g2-main-2","04"],["TIME_Chapter_01_04","img/cutscene/TIME_Chapter_01_04_Female.webp","video/g2/TIME_Chapter_01_04_Female.mp4",26.9,"双摆推演","g2-main-2","04"],["TIME_Chapter_00_05","img/cutscene/TIME_Chapter_00_05.webp","video/g2/TIME_Chapter_00_05.mp4",138.3,"序章","g2-main-2","05"],["TIME_Chapter_01_05","img/cutscene/TIME_Chapter_01_05_Female.webp","video/g2/TIME_Chapter_01_05_Female.mp4",160.1,"双摆推演","g2-main-2","05"]]],["g2-main-3","第二信号",[["TIME_Chapter_02_01","img/cutscene/TIME_Chapter_02_01.webp","video/g2/TIME_Chapter_02_01.mp4",241.2,"第二信号","g2-main-3","01"],["TIME_Chapter_02_01_FM","img/cutscene/TIME_Chapter_02_01_Female.webp","video/g2/TIME_Chapter_02_01_Female.mp4",36,"第二信号","g2-main-3","01 (2)"],["TIME_Chapter_02_02","img/cutscene/TIME_Chapter_02_02.webp","video/g2/TIME_Chapter_02_02.mp4",220.5,"第二信号","g2-main-3","02"]]],["g2-main-4","缺位拟合",[["TIME_Chapter_03_01","img/cutscene/TIME_Chapter_03_01_Female.webp","video/g2/TIME_Chapter_03_01_Female.mp4",48.7,"缺位拟合","g2-main-4","01"],["TIME_Chapter_03_02","img/cutscene/TIME_Chapter_03_02.webp","video/g2/TIME_Chapter_03_02.mp4",21.1,"缺位拟合","g2-main-4","02"],["TIME_Chapter_03_03","img/cutscene/TIME_Chapter_03_03_Female.webp","video/g2/TIME_Chapter_03_03_Female.mp4",157.1,"缺位拟合","g2-main-4","03"],["TIME_Chapter_03_04","img/cutscene/TIME_Chapter_03_04_Female.webp","video/g2/TIME_Chapter_03_04_Female.mp4",90.2,"缺位拟合","g2-main-4","04"]]],["g2-main-5","逆序矩阵",[["TIME_Chapter_04_01","img/cutscene/TIME_Chapter_04_01_Female.webp","video/g2/TIME_Chapter_04_01_Female.mp4",103.5,"逆序矩阵","g2-main-5","01"],["TIME_Chapter_04_02","img/cutscene/TIME_Chapter_04_02_Female.webp","video/g2/TIME_Chapter_04_02_Female.mp4",183.3,"逆序矩阵","g2-main-5","02"],["TIME_Chapter_04_03","img/cutscene/TIME_Chapter_04_03.webp","video/g2/TIME_Chapter_04_03.mp4",28.4,"逆序矩阵","g2-main-5","03"],["TIME_Chapter_04_04","img/cutscene/TIME_Chapter_04_04_Female.webp","video/g2/TIME_Chapter_04_04_Female.mp4",62.7,"逆序矩阵","g2-main-5","04"],["TIME_Chapter_04_05","img/cutscene/TIME_Chapter_04_05.webp","video/g2/TIME_Chapter_04_05.mp4",55.2,"逆序矩阵","g2-main-5","05"],["TIME_Chapter_04_06","img/cutscene/TIME_Chapter_04_06.webp","video/g2/TIME_Chapter_04_06.mp4",64.3,"逆序矩阵","g2-main-5","06"],["TIME_Chapter_04_08","img/cutscene/TIME_Chapter_04_08.webp","video/g2/TIME_Chapter_04_08.mp4",68.3,"逆序矩阵","g2-main-5","08"],["TIME_Chapter_04_09","img/cutscene/TIME_Chapter_04_09.webp","video/g2/TIME_Chapter_04_09.mp4",138.3,"逆序矩阵","g2-main-5","09"],["TIME_Chapter_04_10","img/cutscene/TIME_Chapter_04_10.webp","video/g2/TIME_Chapter_04_10.mp4",46.1,"逆序矩阵","g2-main-5","10"],["TIME_Chapter_04_11","img/cutscene/TIME_Chapter_04_11.webp","video/g2/TIME_Chapter_04_11.mp4",119.8,"逆序矩阵","g2-main-5","11"]]],["g2-main-6","异频共振",[["TIME_Chapter_05_01","img/cutscene/TIME_Chapter_05_01.webp","video/g2/TIME_Chapter_05_01.mp4",153.9,"异频共振","g2-main-6","01"],["TIME_Chapter_05_02","img/cutscene/TIME_Chapter_05_02.webp","video/g2/TIME_Chapter_05_02.mp4",105.9,"异频共振","g2-main-6","02"]]],["g2-main-7","简谐周期",[["TIME_Chapter_06_01","img/cutscene/TIME_Chapter_06_01_Female.webp","video/g2/TIME_Chapter_06_01_Female.mp4",62.4,"简谐周期","g2-main-7","01"]]],["g2-main-9","叠影效应",[["TIME_Chapter_08_01","img/cutscene/TIME_Chapter_08_01_Female.webp","video/g2/TIME_Chapter_08_01_Female.mp4",55.3,"叠影效应","g2-main-9","01"],["TIME_Chapter_08_02","img/cutscene/TIME_Chapter_08_02.webp","video/g2/TIME_Chapter_08_02.mp4",72,"叠影效应","g2-main-9","02"],["TIME_Chapter_08_03","img/cutscene/TIME_Chapter_08_03.webp","video/g2/TIME_Chapter_08_03.mp4",79.8,"叠影效应","g2-main-9","03"]]],["g2-main-12","远日点·上篇",[["TIME_Chapter_09_01","img/cutscene/TIME_Chapter_09_01.webp","video/g2/TIME_Chapter_09_01.mp4",78.7,"远日点","g2-main-12","01"],["TIME_Chapter_09_02","img/cutscene/TIME_Chapter_09_02.webp","video/g2/TIME_Chapter_09_02.mp4",204.4,"远日点","g2-main-12","02"]]],["g2-main-13","远日点·下篇",[["TIME_Chapter_10_01_1","img/cutscene/TIME_Chapter_10_01_1.webp","video/g2/TIME_Chapter_10_01_1.mp4",119.6,"远日点","g2-main-13","01_1"],["TIME_Chapter_10_01_2","img/cutscene/TIME_Chapter_10_01_2.webp","video/g2/TIME_Chapter_10_01_2.mp4",229.4,"远日点","g2-main-13","01_2"],["TIME_Chapter_10_02","img/cutscene/TIME_Chapter_10_02.webp","video/g2/TIME_Chapter_10_02.mp4",147.8,"远日点","g2-main-13","02"]]],["g2-main-14","驻行者·上篇",[["TIME_ChapterActivity_03_Bolidao_01","img/cutscene/TIME_ChapterActivity_03_Bolidao_01.webp","video/g2/TIME_ChapterActivity_03_Bolidao_01.mp4",179.8,"驻行者","g2-main-14","01"]]],["g2-main-15","驻行者·下篇",[["TIME_ChapterActivity_03_Bolidao_02","img/cutscene/TIME_ChapterActivity_03_Bolidao_02.webp","video/g2/TIME_ChapterActivity_03_Bolidao_02.mp4",197.7,"驻行者","g2-main-15","02"]]],["g2-main-19","火花之罪·上篇",[["TIME_Chapter_13_01","img/cutscene/TIME_Chapter_13_01.webp","video/g2/TIME_Chapter_13_01.mp4",53.5,"火花之罪","g2-main-19","01"],["TIME_Chapter_13_02","img/cutscene/TIME_Chapter_13_02.webp","video/g2/TIME_Chapter_13_02.mp4",76.4,"火花之罪","g2-main-19","02"]]],["g2-main-21","火花之罪·下篇",[["TIME_Chapter_15_01","img/cutscene/TIME_Chapter_15_01_Female.webp","video/g2/TIME_Chapter_15_01_Female.mp4",87.8,"火花之罪","g2-main-21","01"],["TIME_Chapter_15_02","img/cutscene/TIME_Chapter_15_02.webp","video/g2/TIME_Chapter_15_02.mp4",23.9,"火花之罪","g2-main-21","02"],["TIME_Chapter_15_03","img/cutscene/TIME_Chapter_15_03.webp","video/g2/TIME_Chapter_15_03.mp4",49.9,"火花之罪","g2-main-21","03"],["TIME_Chapter_15_04","img/cutscene/TIME_Chapter_15_04.webp","video/g2/TIME_Chapter_15_04.mp4",124.8,"火花之罪","g2-main-21","04"]]],["g2-main-26","铸碑者的黎明·上篇",[["TIME_Chapter_18_01","img/cutscene/TIME_Chapter_18_01_Female.webp","video/g2/TIME_Chapter_18_01_Female.mp4",103.5,"铸碑者的黎明","g2-main-26","01"]]],["g2-main-27","铸碑者的黎明·下篇",[["TIME_Chapter_19_01","img/cutscene/TIME_Chapter_19_01_Female.webp","video/g2/TIME_Chapter_19_01_Female.mp4",79.7,"铸碑者的黎明","g2-main-27","01"]]],["g2-main-29","镜像冗余·上篇",[["TIME_Chapter_20_01","img/cutscene/TIME_Chapter_20_01_Female.webp","video/g2/TIME_Chapter_20_01_Female.mp4",64.4,"镜像冗余","g2-main-29","01"],["TIME_Chapter_20_02","img/cutscene/TIME_Chapter_20_02.webp","video/g2/TIME_Chapter_20_02.mp4",101.6,"镜像冗余","g2-main-29","02"]]],["g2-main-122","伊利昂之围·上篇",[["TIME_Chapter_22_01","img/cutscene/TIME_Chapter_22_01.webp","video/g2/TIME_Chapter_22_01.mp4",97.2,"保持潜伏","g2-main-122","01"],["TIME_Chapter_22_02","img/cutscene/TIME_Chapter_22_02.webp","video/g2/TIME_Chapter_22_02.mp4",8.3,"保持潜伏","g2-main-122","02"]]],["g2-main-123","伊利昂之围·中篇",[["TIME_Chapter_23_01","img/cutscene/TIME_Chapter_23_01.webp","video/g2/TIME_Chapter_23_01.mp4",49.7,"僵持","g2-main-123","01"]]],["g2-main-124","伊利昂之围·下篇",[["TIME_Chapter_24_01","img/cutscene/TIME_Chapter_24_01.webp","video/g2/TIME_Chapter_24_01.mp4",34.7,"幻境锚点","g2-main-124","01"]]],["g2-main-128","静默突触·终篇",[["TIME_Chapter_28_01","img/cutscene/TIME_Chapter_28_01_Female.webp","video/g2/TIME_Chapter_28_01_Female.mp4",55.8,"静默突触·终篇","g2-main-128","01"]]]],
  _GACHA: [["gacha_KuroSSR01_GunGetShow","img/cutscene/gacha_KuroSSR01_GunGetShow.webp","video/g2/gacha/KuroSSR01_GunGetShow.mp4",9.3,"卡萝"],["gacha_DestroyerSSR01_GunGetShow","img/cutscene/gacha_DestroyerSSR01_GunGetShow.webp","video/g2/gacha/DestroyerSSR01_GunGetShow.mp4",9.8,"破坏者"],["gacha_IglaSSR01_GunGetShow","img/cutscene/gacha_IglaSSR01_GunGetShow.webp","video/g2/gacha/IglaSSR01_GunGetShow.mp4",9.3,"针"],["gacha_AgentSSR01_GunGetShow","img/cutscene/gacha_AgentSSR01_GunGetShow.webp","video/g2/gacha/AgentSSR01_GunGetShow.mp4",12.3,"代理人"],["gacha_CeciliaSSR01_GunGetShow","img/cutscene/gacha_CeciliaSSR01_GunGetShow.webp","video/g2/gacha/CeciliaSSR01_GunGetShow.mp4",11.6,"希丽雅"],["gacha_EaglettaSSR01_GunGetShow","img/cutscene/gacha_EaglettaSSR01_GunGetShow.webp","video/g2/gacha/EaglettaSSR01_GunGetShow.mp4",10,"伊格蕾塔"],["gacha_AsteriaSSR01_GunGetShow","img/cutscene/gacha_AsteriaSSR01_GunGetShow.webp","video/g2/gacha/AsteriaSSR01_GunGetShow.mp4",13.7,"阿斯缇亚"],["gacha_KoledaSSR01_GunGetShow","img/cutscene/gacha_KoledaSSR01_GunGetShow.webp","video/g2/gacha/KoledaSSR01_GunGetShow.mp4",13.2,"克莱妲"],["gacha_FaelynnSSR01_GunGetShow","img/cutscene/gacha_FaelynnSSR01_GunGetShow.webp","video/g2/gacha/FaelynnSSR01_GunGetShow.mp4",10.7,"芙铃"],["gacha_MitylSSR01_GunGetShow","img/cutscene/gacha_MitylSSR01_GunGetShow.webp","video/g2/gacha/MitylSSR01_GunGetShow.mp4",11.2,"米蒂尔"],["gacha_SoppoSSR01_GunGetShow","img/cutscene/gacha_SoppoSSR01_GunGetShow.webp","video/g2/gacha/SoppoSSR01_GunGetShow.mp4",9.3,"索普"],["gacha_OTs14SSR01_GunGetShow","img/cutscene/gacha_OTs14SSR01_GunGetShow.webp","video/g2/gacha/OTs14SSR01_GunGetShow.mp4",9.3,"OTs-14"],["gacha_SextansSSR01_GunGetShow","img/cutscene/gacha_SextansSSR01_GunGetShow.webp","video/g2/gacha/SextansSSR01_GunGetShow.mp4",10,"六分仪"],["gacha_LiushihSSR01_GunGetShow","img/cutscene/gacha_LiushihSSR01_GunGetShow.webp","video/g2/gacha/LiushihSSR01_GunGetShow.mp4",9.6,"刘莳"],["gacha_BastiSSR01_GunGetShow","img/cutscene/gacha_BastiSSR01_GunGetShow.webp","video/g2/gacha/BastiSSR01_GunGetShow.mp4",10.4,"贝丝蒂"],["gacha_CheyanneSSR01_GunGetShow","img/cutscene/gacha_CheyanneSSR01_GunGetShow.webp","video/g2/gacha/CheyanneSSR01_GunGetShow.mp4",10.3,"夏安"],["gacha_LoreleySSR01_GunGetShow","img/cutscene/gacha_LoreleySSR01_GunGetShow.webp","video/g2/gacha/LoreleySSR01_GunGetShow.mp4",12.1,"罗蕾莱"],["gacha_SakuraSSR01_GunGetShow","img/cutscene/gacha_SakuraSSR01_GunGetShow.webp","video/g2/gacha/SakuraSSR01_GunGetShow.mp4",8.6,"樱花"],["gacha_HelenSSR01_GunGetShow","img/cutscene/gacha_HelenSSR01_GunGetShow.webp","video/g2/gacha/HelenSSR01_GunGetShow.mp4",8.7,"海伦"],["gacha_VoymastinaSSR01_GunGetShow","img/cutscene/gacha_VoymastinaSSR01_GunGetShow.webp","video/g2/gacha/VoymastinaSSR01_GunGetShow.mp4",8.8,"威玛西娜"],["gacha_AlvaSSR01_GunGetShow","img/cutscene/gacha_AlvaSSR01_GunGetShow.webp","video/g2/gacha/AlvaSSR01_GunGetShow.mp4",7.4,"埃芙"],["gacha_FlorenceSSR01_GunGetShow","img/cutscene/gacha_FlorenceSSR01_GunGetShow.webp","video/g2/gacha/FlorenceSSR01_GunGetShow.mp4",7.5,"芙洛伦"],["gacha_WelrodSSR01_GunGetShow","img/cutscene/gacha_WelrodSSR01_GunGetShow.webp","video/g2/gacha/WelrodSSR01_GunGetShow.mp4",8.6,"维尔德"],["gacha_LewisSSR01_GunGetShow","img/cutscene/gacha_LewisSSR01_GunGetShow.webp","video/g2/gacha/LewisSSR01_GunGetShow.mp4",8,"刘易斯"],["gacha_BalthildeSSR01_GunGetShow","img/cutscene/gacha_BalthildeSSR01_GunGetShow.webp","video/g2/gacha/BalthildeSSR01_GunGetShow.mp4",7.5,"巴希达"],["gacha_PhaetusaSSR01_GunGetShow","img/cutscene/gacha_PhaetusaSSR01_GunGetShow.webp","video/g2/gacha/PhaetusaSSR01_GunGetShow.mp4",7.8,"翡图萨"],["gacha_LindSSR01_GunGetShow","img/cutscene/gacha_LindSSR01_GunGetShow.webp","video/g2/gacha/LindSSR01_GunGetShow.mp4",6.4,"琳德"],["gacha_LeneSSR01_GunGetShow","img/cutscene/gacha_LeneSSR01_GunGetShow.webp","video/g2/gacha/LeneSSR01_GunGetShow.mp4",8.3,"莱妮"],["gacha_RobellaSSR01_GunGetShow","img/cutscene/gacha_RobellaSSR01_GunGetShow.webp","video/g2/gacha/RobellaSSR01_GunGetShow.mp4",9.3,"洛贝拉"],["gacha_LevaSSR01_GunGetShow","img/cutscene/gacha_LevaSSR01_GunGetShow.webp","video/g2/gacha/LevaSSR01_GunGetShow.mp4",8.5,"莱娅"],["gacha_NikketaSSR01_GunGetShow","img/cutscene/gacha_NikketaSSR01_GunGetShow.webp","video/g2/gacha/NikketaSSR01_GunGetShow.mp4",8.7,"妮基塔"],["gacha_YooHeeSSR01_GunGetShow","img/cutscene/gacha_YooHeeSSR01_GunGetShow.webp","video/g2/gacha/YooHeeSSR01_GunGetShow.mp4",12.5,"幼熙"],["gacha_PeriSSR01_GunGetShow","img/cutscene/gacha_PeriSSR01_GunGetShow.webp","video/g2/gacha/PeriSSR01_GunGetShow.mp4",10.3,"佩莉"],["gacha_ClukaySSR01_GunGetShow","img/cutscene/gacha_ClukaySSR01_GunGetShow.webp","video/g2/gacha/ClukaySSR01_GunGetShow.mp4",17.3,"可露凯"],["gacha_MishtySSR01_GunGetShow","img/cutscene/gacha_MishtySSR01_GunGetShow.webp","video/g2/gacha/MishtySSR01_GunGetShow.mp4",11.9,"米什缇"],["gacha_ZhaohuiSSR01_GunGetShow","img/cutscene/gacha_ZhaohuiSSR01_GunGetShow.webp","video/g2/gacha/ZhaohuiSSR01_GunGetShow.mp4",13.4,"朝晖"],["gacha_HarpsySSR01_GunGetShow","img/cutscene/gacha_HarpsySSR01_GunGetShow.webp","video/g2/gacha/HarpsySSR01_GunGetShow.mp4",8,"哈卜茜"],["gacha_QiuhuaSSR01_GunGetShow","img/cutscene/gacha_QiuhuaSSR01_GunGetShow.webp","video/g2/gacha/QiuhuaSSR01_GunGetShow.mp4",8.5,"秋桦"],["gacha_SpringfieldSSR01_GunGetShow","img/cutscene/gacha_SpringfieldSSR01_GunGetShow.webp","video/g2/gacha/SpringfieldSSR01_GunGetShow.mp4",12.1,"春田"],["gacha_BiyocaSSR01_GunGetShow","img/cutscene/gacha_BiyocaSSR01_GunGetShow.webp","video/g2/gacha/BiyocaSSR01_GunGetShow.mp4",10.5,"比悠卡"],["gacha_VectorSSR01_GunGetShow","img/cutscene/gacha_VectorSSR01_GunGetShow.webp","video/g2/gacha/VectorSSR01_GunGetShow.mp4",8.7,"维克托"],["gacha_FayeSSR01_GunGetShow","img/cutscene/gacha_FayeSSR01_GunGetShow.webp","video/g2/gacha/FayeSSR01_GunGetShow.mp4",8,"绯"],["gacha_AndorisSSR01_GunGetShow","img/cutscene/gacha_AndorisSSR01_GunGetShow.webp","video/g2/gacha/AndorisSSR01_GunGetShow.mp4",12.2,"安朵丝"],["gacha_LottaSR01_GunGetShow","img/cutscene/gacha_LottaSR01_GunGetShow.webp","video/g2/gacha/LottaSR01_GunGetShow.mp4",12.2,"洛塔"],["gacha_PapashaSSR01_GunGetShow","img/cutscene/gacha_PapashaSSR01_GunGetShow.webp","video/g2/gacha/PapashaSSR01_GunGetShow.mp4",6.9,"波波沙"],["gacha_SuomiSSR01_GunGetShow","img/cutscene/gacha_SuomiSSR01_GunGetShow.webp","video/g2/gacha/SuomiSSR01_GunGetShow.mp4",10,"索米"],["gacha_LittaraSR01_GunGetShow","img/cutscene/gacha_LittaraSR01_GunGetShow.webp","video/g2/gacha/LittaraSR01_GunGetShow.mp4",9.7,"莉塔拉"],["gacha_UllridSSR01_GunGetShow","img/cutscene/gacha_UllridSSR01_GunGetShow.webp","video/g2/gacha/UllridSSR01_GunGetShow.mp4",17.3,"乌尔丽德"],["gacha_KseniaSR01_GunGetShow","img/cutscene/gacha_KseniaSR01_GunGetShow.webp","video/g2/gacha/KseniaSR01_GunGetShow.mp4",7.2,"科谢尼娅"],["gacha_JiangyuSSR01_GunGetShow","img/cutscene/gacha_JiangyuSSR01_GunGetShow.webp","video/g2/gacha/JiangyuSSR01_GunGetShow.mp4",16.2,"绛雨"],["gacha_MacqiatoSSR01_GunGetShow","img/cutscene/gacha_MacqiatoSSR01_GunGetShow.webp","video/g2/gacha/MacqiatoSSR01_GunGetShow.mp4",16.5,"玛绮朵"],["gacha_MosinnagantSSR01_GunGetShow","img/cutscene/gacha_MosinnagantSSR01_GunGetShow.webp","video/g2/gacha/MosinnagantSSR01_GunGetShow.mp4",7.3,"莫辛纳甘"],["gacha_DaiyanSSR01_GunGetShow","img/cutscene/gacha_DaiyanSSR01_GunGetShow.webp","video/g2/gacha/DaiyanSSR01_GunGetShow.mp4",12.7,"黛烟"],["gacha_SabrinaSSR01_GunGetShow","img/cutscene/gacha_SabrinaSSR01_GunGetShow.webp","video/g2/gacha/SabrinaSSR01_GunGetShow.mp4",12.6,"塞布丽娜"],["gacha_CentaureissiSSR01_GunGetShow","img/cutscene/gacha_CentaureissiSSR01_GunGetShow.webp","video/g2/gacha/CentaureissiSSR01_GunGetShow.mp4",14.3,"桑朵莱希"],["gacha_QiongjiuSSR01_GunGetShow","img/cutscene/gacha_QiongjiuSSR01_GunGetShow.webp","video/g2/gacha/QiongjiuSSR01_GunGetShow.mp4",10.8,"琼玖"],["gacha_NagantSR01_GunGetShow","img/cutscene/gacha_NagantSR01_GunGetShow.webp","video/g2/gacha/NagantSR01_GunGetShow.mp4",7.2,"纳甘"],["gacha_TololoSSR01_GunGetShow","img/cutscene/gacha_TololoSSR01_GunGetShow.webp","video/g2/gacha/TololoSSR01_GunGetShow.mp4",9.8,"托洛洛"],["gacha_CheetaSR01_GunGetShow","img/cutscene/gacha_CheetaSR01_GunGetShow.webp","video/g2/gacha/CheetaSR01_GunGetShow.mp4",9.9,"奇塔"],["gacha_DusevnyjSSR01_GunGetShow","img/cutscene/gacha_DusevnyjSSR01_GunGetShow.webp","video/g2/gacha/DusevnyjSSR01_GunGetShow.mp4",19.9,"杜莎妮"],["gacha_SharkrySR01_GunGetShow","img/cutscene/gacha_SharkrySR01_GunGetShow.webp","video/g2/gacha/SharkrySR01_GunGetShow.mp4",11.7,"夏克里"],["gacha_PerityaSSR01_GunGetShow","img/cutscene/gacha_PerityaSSR01_GunGetShow.webp","video/g2/gacha/PerityaSSR01_GunGetShow.mp4",12,"佩里缇亚"],["gacha_GrozaSR01_GunGetShow","img/cutscene/gacha_GrozaSR01_GunGetShow.webp","video/g2/gacha/GrozaSR01_GunGetShow.mp4",8.9,"闪电"],["gacha_VepleySSR01_GunGetShow","img/cutscene/gacha_VepleySSR01_GunGetShow.webp","video/g2/gacha/VepleySSR01_GunGetShow.mp4",10,"维普蕾"],["gacha_LennaSSR01_GunGetShow","img/cutscene/gacha_LennaSSR01_GunGetShow.webp","video/g2/gacha/LennaSSR01_GunGetShow.mp4",14,"莱娜"],["gacha_ColphneSR01_GunGetShow","img/cutscene/gacha_ColphneSR01_GunGetShow.webp","video/g2/gacha/ColphneSR01_GunGetShow.mp4",6.8,"寇尔芙"],["gacha_NemesisSR01_GunGetShow","img/cutscene/gacha_NemesisSR01_GunGetShow.webp","video/g2/gacha/NemesisSR01_GunGetShow.mp4",14.5,"纳美西丝"],["gacha_CharolicSR01_GunGetShow","img/cutscene/gacha_CharolicSR01_GunGetShow.webp","video/g2/gacha/CharolicSR01_GunGetShow.mp4",7.4,"克罗丽科"]],
  _LOUNGE: [["lounge_LobbyPublicWooden","img/cutscene/lounge_LobbyPublicWooden.webp","video/g2/lounge/LobbyPublicWooden.mp4",13.2,"大厅主题·岁华木语"],["lounge_LobbyPlayroomWooden","img/cutscene/lounge_LobbyPlayroomWooden.webp","video/g2/lounge/LobbyPlayroomWooden.mp4",12.3,"娱乐室主题·岁华木语"],["lounge_LobbyPoolWooden","img/cutscene/lounge_LobbyPoolWooden.webp","video/g2/lounge/LobbyPoolWooden.mp4",8.8,"光影露台主题·岁华木语"],["lounge_LobbyPlayroomIndustry","img/cutscene/lounge_LobbyPlayroomIndustry.webp","video/g2/lounge/LobbyPlayroomIndustry.mp4",7.7,"娱乐室主题·轻度工业"],["lounge_LobbyPoolSummer","img/cutscene/lounge_LobbyPoolSummer.webp","video/g2/lounge/LobbyPoolSummer.mp4",13,"光影露台主题·屿光漫游"],["lounge_LobbyBathroomRain","img/cutscene/lounge_LobbyBathroomRain.webp","video/g2/lounge/LobbyBathroomRain.mp4",9.2,"洗浴间主题·雨林隐踪"],["lounge_LobbyBedroomP1","img/cutscene/lounge_LobbyBedroomP1.webp","video/g2/lounge/LobbyBedroomP1.mp4",13.7,"中央卧室主题 (P1)"],["lounge_LobbyBedroomCoast1","img/cutscene/lounge_LobbyBedroomCoast1.webp","video/g2/lounge/LobbyBedroomCoast1.mp4",11.6,"中央卧室主题·情热岛屿"],["lounge_LobbyBedroomCoast2","img/cutscene/lounge_LobbyBedroomCoast2.webp","video/g2/lounge/LobbyBedroomCoast2.mp4",9.8,"中央卧室主题·红粉沙滩"],["lounge_LobbyBedroomCoast3","img/cutscene/lounge_LobbyBedroomCoast3.webp","video/g2/lounge/LobbyBedroomCoast3.mp4",10,"中央卧室主题·琴风海岸"],["lounge_LobbyFurnitureCheyanne","img/cutscene/lounge_LobbyFurnitureCheyanne.webp","video/g2/lounge/LobbyFurnitureCheyanne.mp4",14.5,"夏安专属互动家具"],["lounge_LobbyFurnitureOTs14","img/cutscene/lounge_LobbyFurnitureOTs14.webp","video/g2/lounge/LobbyFurnitureOTs14.mp4",15.1,"OTs-14 专属互动家具"]],

  // 图片地址
  _img: function (p) {
    var s = String(p || '').trim();
    if (!s) return '';
    if (/^https?:\/\//i.test(s)) return s;
    if (s.charAt(0) === '/') return rule.host + s;
    return rule.host + '/' + s;
  },

  // 外挂字幕地址：站点把字幕放在 video/g2/sub/<同名>.<lang>.vtt
  // 从站点 boot-*.js 的 csSubBase() 反推得到：
  //   String(e).replace(/^video\/g2\/(.+)\.mp4$/, "video/g2/sub/$1")
  //
  // 实测覆盖率（135 个视频抽样）：
  //   剧情 TIME_Chapter_*  5/6 有字幕（约 83%）
  //   抽卡 gacha/*         0/6  ← 站点没给这些视频配字幕
  //   休息室 lounge/*      0/6  ← 同上
  // 所以必须真实探测，不能无条件塞 subt，否则播放器拿到 404 会报错。
  _subUrls: async function (videoUrl) {
    var u = String(videoUrl || "").trim();
    if (!u) return [];
    // 只有 g2 目录有配套字幕
    var m = u.match(/^(https?:\/\/[^\/]+)?\/?(video\/g2\/(.+)\.mp4)(\?.*)?$/i);
    if (!m) return [];
    // 抽卡/休息室类视频站点不提供字幕，直接跳过，省请求
    if (/\/gacha\/|\/lounge\//i.test(m[2])) return [];
    var origin = m[1] || rule.host;
    var base = origin + "/video/g2/sub/" + m[3];

    // 站点字幕语言：实测 zh / ja / en / ko 均 200，cn 是 404。
    // 中文轨用的是 zh（不是 cn），放第一位，中文用户优先拿到中文。
    var LANGS = [
      { code: "zh", name: "中文" },
      { code: "ja", name: "日文" },
      { code: "en", name: "英文" },
      { code: "ko", name: "韩文" }
    ];
    var out = [];
    for (var i = 0; i < LANGS.length; i++) {
      var url = base + "." + LANGS[i].code + ".vtt";
      try {
        var probe = await request(url, {
          method: "HEAD",
          headers: { "User-Agent": rule.headers["User-Agent"] },
          timeout: 8000
        });
        var ok = false;
        if (typeof probe === "string") ok = true;
        else if (probe && typeof probe === "object") {
          ok = !probe.status || Number(probe.status) === 200;
        }
        if (ok) {
          out.push({ name: LANGS[i].name, lang: LANGS[i].code, url: url });
        }
      } catch (e2) {
        // 该语言没有，跳过
      }
    }
    return out;
  },

  // 剧集标题：从视频编码里还原章号
  //   TIME_Chapter_00_01        -> 序章 #01
  //   TIME_Chapter_01_01_Female -> 第1章 双摆推演 #01
  //   TIME_Chapter_10_01_2      -> 第10章 远日点 #01_2
  //   TIME_ChapterActivity_03_Bolidao_01 -> 第3章 驻行者 #01
  // 把 _STORY 按章号拆成独立章节条目。
  // 视频编码规则：TIME_Chapter_<章号>_<段号>[_变体]
  //   双摆推演组 = ch00（序章，5 段）+ ch01（第1章 双摆推演，5 段）
  //   第二信号组 = ch02 一个章
  // 章号 0 显示为「序章」，其余显示为「第N章 章节名」。
  _storyChapters: function () {
    if (rule._chCache) return rule._chCache;
    var result = [];
    for (var i = 0; i < rule._STORY.length; i++) {
      var g = rule._STORY[i];
      var gid = String(g[0]);
      var gname = String(g[1]);
      var vols = g[2] || [];
      if (!vols.length) continue;

      // 按章号分组，保持原始出现顺序
      var order = [];
      var map = {};
      for (var v = 0; v < vols.length; v++) {
        var item = vols[v];
        var chNo = rule._chOf(item[0]);
        var key = (chNo === null) ? ("_x" + v) : String(chNo);
        if (!map[key]) {
          map[key] = { gid: gid, gname: gname, chNo: chNo, eps: [] };
          order.push(key);
        }
        map[key].eps.push(item);
      }

      for (var k = 0; k < order.length; k++) {
        var ch = map[order[k]];
        var chapName = String(ch.eps[0][4] || gname);
        var key = ch.chNo;
        if (key === 0) {
          // 主线第 0 章统一叫「序章」
          ch.title = "序章";
        } else if (typeof key === "string") {
          // 活动关卡：编号对主线没有意义，直接用章节名 + 上下篇
          // gname 里已带「·上篇 / ·下篇」，用它区分同名的两篇
          ch.title = gname || chapName;
        } else if (key !== null) {
          ch.title = "第" + key + "章 " + chapName;
        } else {
          ch.title = chapName;
        }
        result.push(ch);
      }
    }
    rule._chCache = result;
    return result;
  },

  // 从视频编码取章键。
  //   TIME_Chapter_00_01              -> 0        （主线第 0 章）
  //   TIME_Chapter_01_01_Female       -> 1        （主线第 1 章）
  //   TIME_ChapterActivity_03_Bolidao_01 -> "act03-Bolidao"（活动关卡）
  // 活动关卡若只用数字 3，会和主线「第3章」以及其它活动关卡撞车
  // （驻行者上/下篇都是 Activity_03，只靠数字无法区分），所以带上关卡标识。
  _chOf: function (code) {
    var s = String(code || "");
    var mAct = s.match(/^TIME_ChapterActivity_(\d+)_([A-Za-z]+)_/);
    if (mAct) return "act" + mAct[1] + "-" + mAct[2];
    var m = s.match(/^TIME_Chapter_(\d+)_/);
    if (m) return parseInt(m[1], 10);
    return null;
  },

  // 剧集标题：恢复简洁格式（章号信息已移到列表条目上）
  //   序章 第1段 -> ·01 (1:11)
  // 剧集项用 标题$地址、多项用 # 分隔，标题里不能出现 # 和 $。
  _epTitle: function (v) {
    var seq = String(v[6] || "");
    var dur = rule._dur(v[3]);
    var out = seq ? ("·" + seq) : String(v[4] || "");
    if (dur) out += " (" + dur + ")";
    out = out.replace(/[#$]/g, "");
    return out;
  },

  // 时长格式化
  _dur: function (sec) {
    var n = Number(sec) || 0;
    if (n <= 0) return "";
    var m = Math.floor(n / 60);
    var s = Math.round(n - m * 60);
    // 四舍五入后可能到 60（如 179.8 -> 2 分 60 秒），进位成 3:00
    if (s >= 60) { s -= 60; m += 1; }
    return m + ":" + (s < 10 ? "0" + s : s);
  },

  // 一级
  一级: async function (tid, pg, filter, extend) {
    var t = String(tid || 'story');
    var out = [];

    if (t === 'story') {
      // 按「章」拆成独立条目：站点把多章混在同一组里
      // （双摆推演组 = 序章 5 段 + 第1章 双摆推演 5 段），
      // 直接按组出条目会变成「双摆推演 10 段」，看不出里面是两章。
      var chapters = rule._storyChapters();
      for (var i = 0; i < chapters.length; i++) {
        var ch = chapters[i];
        var total = 0;
        for (var v = 0; v < ch.eps.length; v++) total += Number(ch.eps[v][3]) || 0;
        out.push({
          vod_id: 'sc_' + ch.gid + '_' + ch.chNo,
          vod_name: ch.title,
          vod_pic: rule._img(ch.eps[0][1]),
          vod_remarks: ch.eps.length + ' 段 · ' + rule._dur(total)
        });
      }
      return out;
    }
    if (t === 'gacha') {
      for (var j = 0; j < rule._GACHA.length; j++) {
        var a = rule._GACHA[j];
        out.push({
          vod_id: 'ga_' + j,
          vod_name: String(a[4] || a[0]),
          vod_pic: rule._img(a[1]),
          vod_remarks: rule._dur(a[3])
        });
      }
      return out;
    }

    if (t === 'lounge') {
      for (var k = 0; k < rule._LOUNGE.length; k++) {
        var b = rule._LOUNGE[k];
        out.push({
          vod_id: 'lo_' + k,
          vod_name: String(b[4] || b[0]),
          vod_pic: rule._img(b[1]),
          vod_remarks: rule._dur(b[3])
        });
      }
      return out;
    }

    return out;
  },

  // 搜索
  搜索: async function (wd, quick, pg) {
    var kw = String(wd || this.KEY || '').trim().toLowerCase();
    if (!kw) return [];
    var out = [];

    for (var i = 0; i < rule._STORY.length; i++) {
      var g = rule._STORY[i];
      var hay = (String(g[1]) + ' ' + String(g[0]) + ' 剧情过场').toLowerCase();
      if (hay.indexOf(kw) < 0) continue;
      var vols = g[2] || [];
      var total = 0;
      for (var v = 0; v < vols.length; v++) total += Number(vols[v][3]) || 0;
      out.push({
        vod_id: 'st_' + i,
        vod_name: String(g[1]),
        vod_pic: rule._img(vols[0][1]),
        vod_remarks: vols.length + ' 段 · ' + rule._dur(total)
      });
    }

    for (var j = 0; j < rule._GACHA.length; j++) {
      var a = rule._GACHA[j];
      if ((String(a[4]) + ' ' + String(a[0]) + ' 抽卡入队').toLowerCase().indexOf(kw) < 0) continue;
      out.push({
        vod_id: 'ga_' + j,
        vod_name: String(a[4] || a[0]),
        vod_pic: rule._img(a[1]),
        vod_remarks: '抽卡入队 · ' + rule._dur(a[3])
      });
    }

    for (var k = 0; k < rule._LOUNGE.length; k++) {
      var b = rule._LOUNGE[k];
      if ((String(b[4]) + ' ' + String(b[0]) + ' 休息室主题').toLowerCase().indexOf(kw) < 0) continue;
      out.push({
        vod_id: 'lo_' + k,
        vod_name: String(b[4] || b[0]),
        vod_pic: rule._img(b[1]),
        vod_remarks: '休息室 · ' + rule._dur(b[3])
      });
    }

    var page = parseInt(this.MY_PAGE || pg) || 1;
    if (page < 1) page = 1;
    return out.slice((page - 1) * 20, page * 20);
  },

  // 播放：直接返回视频直链
  lazy: async function (flag, id) {
    var u = String(id || '').trim();
    if (!u) return { parse: 0, url: '' };
    // 补全协议
    if (!/^https?:\/\//i.test(u)) u = rule._img(u);
    var out = {
      parse: 0,
      url: u,
      header: {
        'User-Agent': rule.headers['User-Agent'],
        'Referer': 'https://elmolibrary.com/'
      }
    };
    // 外挂字幕：站点把字幕放在 video/g2/sub/<同名>.<lang>.vtt
    // 实测只有剧情类有（约 83%），抽卡/休息室没有，所以 _subUrl 会先探测再返回。
    var subs = await rule._subUrls(u);
    if (subs.length) {
      // 0.1.61 起播放器支持「挂上源提供的全部字幕，可在字幕轨里切换」，
      // 因此这里给出数组而不是单值。每项含 name/lang/url，便于字幕轨显示语言名。
      out.subt = subs;
    }
    return out;
  },

  // 二级
  二级: async function (ids) {
    var raw = this.input || (Array.isArray(ids) ? ids[0] : ids) || '';
    var id = String(raw);
    var EMPTY = { vod_id: id, vod_name: '未知', vod_pic: '', vod_remarks: '', vod_content: '', vod_play_from: '动画', vod_play_url: '' };

    // 剧情过场
    // 剧情过场（按章拆分的条目：sc_<gid>_<chNo>）
    var ms = id.match(/^sc_(g2-main-\d+)_(\d+)$/);
    if (ms) {
      var gid = ms[1];
      var chNo = parseInt(ms[2], 10);
      var all = rule._storyChapters();
      var ch = null;
      for (var ci = 0; ci < all.length; ci++) {
        if (all[ci].gid === gid && all[ci].chNo === chNo) { ch = all[ci]; break; }
      }
      if (!ch) return EMPTY;
      var eps = [];
      for (var i = 0; i < ch.eps.length; i++) {
        var v = ch.eps[i];
        eps.push(rule._epTitle(v) + "$" + v[2]);
      }
      var total = 0;
      for (var x = 0; x < ch.eps.length; x++) total += Number(ch.eps[x][3]) || 0;
      return {
        vod_id: id,
        vod_name: ch.title,
        vod_pic: rule._img(ch.eps[0][1]),
        vod_remarks: ch.eps.length + " 段 · " + rule._dur(total),
        vod_content: gid + "\n" + ch.title + "\n共 " + ch.eps.length + " 段过场动画，总时长 " + rule._dur(total),
        vod_play_from: "动画",
        vod_play_url: eps.join("#")
      };
    }
    // 抽卡入队
    var mg = id.match(/^ga_(\d+)$/);
    if (mg) {
      var a = rule._GACHA[parseInt(mg[1], 10)];
      if (!a) return EMPTY;
      return {
        vod_id: id,
        vod_name: String(a[4] || a[0]),
        vod_pic: rule._img(a[1]),
        vod_remarks: '抽卡入队 · ' + rule._dur(a[3]),
        vod_content: '人形获取演出\n时长 ' + rule._dur(a[3]),
        vod_play_from: '动画',
        vod_play_url: (a[4] || '播放') + '$' + a[2]
      };
    }

    // 休息室
    var ml = id.match(/^lo_(\d+)$/);
    if (ml) {
      var b = rule._LOUNGE[parseInt(ml[1], 10)];
      if (!b) return EMPTY;
      return {
        vod_id: id,
        vod_name: String(b[4] || b[0]),
        vod_pic: rule._img(b[1]),
        vod_remarks: '休息室主题 · ' + rule._dur(b[3]),
        vod_content: '休息室主题演出\n时长 ' + rule._dur(b[3]),
        vod_play_from: '动画',
        vod_play_url: (b[4] || '播放') + '$' + b[2]
      };
    }

    return EMPTY;
  }
};