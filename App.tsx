import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Pause,
  Play,
  Search,
  Share2,
  Square,
  Volume2,
  X,
} from "lucide-react";

type Berita = {
  id: number;
  judul: string;
  rubrik: "国内" | "国际" | "广告";
  waktu: string;
  ringkasan: string;
  isi: string[];
  sumber: string;
};

const DAFTAR_BERITA: Berita[] = [
  {
    id: 1,
    judul: "安兰·苏莱曼正式就任副总统，吉布兰到场鼓掌",
    rubrik: "国内",
    waktu: "2026年12月12日",
    ringkasan:
      "安迪·安兰·苏莱曼正式就任印度尼西亚第15任副总统，任期到2029年。吉布兰到场观看，受到大家鼓掌欢迎。",
    isi: [
      "雅加达——安迪·安兰·苏莱曼正式就任印度尼西亚第15任副总统，任期到2029年。就任仪式在雅加达史纳延国会大厦举行，由人民协商会议主席艾哈迈德·穆扎尼带领宣誓。安兰在议员面前宣读誓词，并签署就任文件，正式开始担任普拉博沃总统的副手。",
      "普拉博沃总统在下午3点23分到达国会，观看宣誓仪式。会议有715名人民协商会议成员参加。之前，人民协商会议通过协商一致的方式选出安兰。安兰是1号候选人，苏吉奥诺是2号候选人。结果公布后，安兰和苏吉奥诺站起来，紧紧拥抱，大家热烈鼓掌。",
      "最受关注的是吉布兰·拉卡布明·拉卡的到来。第14任副总统吉布兰在下午3点55分到达。他穿深蓝色西装，坐一辆白色丰田Zenix汽车，不是以前的国家公务车。他走进会场时，国会议员和客人一起鼓掌欢迎。",
      "他笑着双手合十回答，然后和几位议员握手。吉布兰坐在第10任和第12任副总统优素福·卡拉旁边。仪式结束后，吉布兰和普拉博沃敬礼握手，也和安兰握手。吉布兰称赞安兰是一个合适的人，可以承担这个重要任务。",
      "当天，安兰被选定后，印尼股市IHSG一度上涨，最后收在5201点。安兰以前是农业部长，现在陪同普拉博沃总统工作到任期结束。大家都在等安兰的第一步，特别是在粮食安全、稳定物价和加快政府重点工作方面。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 2,
    judul: "普拉博沃对出口造假很生气，损失达到15400万亿盾",
    rubrik: "国内",
    waktu: "2026年12月12日",
    ringkasan:
      "普拉博沃总统对出口报告造假很生气。一家纸浆公司报告出口10万吨，但对方国家记录收到60万吨，相差超过400%。",
    isi: [
      "雅加达——普拉博沃总统在总统府全体内阁会议上说，他反对市场操纵和假报告。这是他和新副总统安兰一起开的第一次内阁会议。普拉博沃说，他有证据。一家纸浆公司报告出口10万吨，但是，收到货物的国家记录收到60万吨。",
      "两者相差50万吨，超过400%。他说：“有一家公司，它报告送出10万吨纸浆。但收到货物的国家说，它收到60万吨。”在场部长都认真听他的讲话。普拉博沃说，转移定价和低开票价都是假报告。转移定价就是假报告，低开票价就是假报告。",
      "他还举了煤炭的例子。印尼报告出口5万吨，但对方国家记录收到10万吨。还有一次，印尼送出1万吨煤炭，只报告5000吨。这些例子说明，出口数据和真实情况差了很多。",
      "有人说他反对市场，普拉博沃回答：“我要公平的市场。”他说，政府不是反对市场机制，而是要公平竞争，打击卡特尔和寡头垄断。他说：“不要耍小聪明，不要骗2.8亿人民。”他要求各部门不要给损害国家的做法留空间。",
      "在2026年5月20日国会全体会议上，普拉博沃说，出口造假从1991年到2024年给国家造成约15400万亿盾损失，约9080亿美元。这个数据来自联合国官方记录，显示出口国和进口国报告不一样。普拉博沃要求各部门加强港口检查，改进出口记录，让国家不再继续受损。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 3,
    judul: "政府处理巴布亚骚乱，11111人逃难，瓦梅纳最严重",
    rubrik: "国内",
    waktu: "2026年12月12日",
    ringkasan:
      "政府正在处理巴布亚骚乱，优先保护受害者。警方数据：62人死亡，69人受伤，11111人逃难，其中瓦梅纳8722人。",
    isi: [
      "雅加达——政府正在处理巴布亚骚乱，优先保护和帮助受害者。根据警方到2026年12月4日的数据，巴布亚多地骚乱造成62人死亡，69人受伤，11111人被迫逃难。逃难人数最多在瓦梅纳8722人，纳比雷1170人，群山之星县奥克西比尔771人，克尼亚姆448人。",
      "骚乱还损坏277栋建筑，95辆摩托车，23辆汽车。这些数字说明，骚乱对很多人的生活、房子、生意和安全感影响很大。很多家庭离开家园，到更安全的地方避难。",
      "普拉博沃总统在2026年12月2日命令政治安全统筹部长给所有受影响民众提供人道保护，防止暴力变成更大的部族冲突。政府通讯机构专家穆罕默德·希达亚特说，政府保证逃难民众的基本需要得到满足，包括食物、医疗和免费空中撤离。",
      "空军从12月5日以来已从瓦梅纳撤出5119人。社会部在12月5日保证受影响民众的基本需要。警方派出约1900名人员，包括增加300名机动旅人员到巴布亚，还派出32名医护人员和16个心理辅导小组。援助包括帐篷、睡觉用品和食物。索龙市政府从12月4日起设立7天紧急状态，处理515名受火灾影响的民众。",
      "人权部长纳塔利乌斯·皮盖要求对逃难民众不歧视。皮盖说，最近事件造成超过11000人逃难，而巴布亚长期逃难民众约125000人。另一方面，地方代表理事会第三委员会主席菲利普·瓦马夫马在人民协商会议全体会议上要求政府优先处理巴布亚的公正和冲突解决，不只是填补副总统职位。警方和军方及地方政府也帮助把遇难者遗体送回原籍，和家属协调处理。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 4,
    judul: "圣诞新年假期前，移民局加强检查外国人",
    rubrik: "国内",
    waktu: "2026年12月12日",
    ringkasan:
      "移民总局在2026年圣诞和2027年新年假期前，加强对外国人的检查。",
    isi: [
      "雅加达——移民总局在2026年圣诞和2027年新年假期前，加强对外国人的检查。检查加强在机场、港口和预计在年底假期很热闹的旅游地点。工作人员会更仔细检查旅行证件、居留许可和来访目的。",
      "这个做法是为了保证进入和住在印尼的外国人遵守规定，不滥用许可。移民局希望每一次入境都记录清楚，每一个许可都按用途使用，每一个人在印尼的活动都不违反移民规定。",
      "移民局也提醒已经在印尼的外国人，不要超过居留许可时间。如果发现违规，工作人员会按规定处理，从警告、罚款到驱逐出境。检查不只在入境口，也会在外国游客常去的地方巡查。",
      "民众也被呼吁报告可疑或无证工作的外国人。民众的报告是工作人员了解违规情况的重要来源。移民局说，报告会按程序处理，报告人的身份会保密。",
      "这个检查是政府迎接年底游客增加和返乡人流准备的一部分。检查更严格，希望年底假期更安全、有秩序、舒服，对游客和当地居民都好。政府也希望旅游企业遵守规定，帮助保持旅游区秩序。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 5,
    judul: "政府招聘150名数字人才，加强政府科技和公共服务",
    rubrik: "国内",
    waktu: "2026年12月12日",
    ringkasan:
      "政府计划招聘约150名数字人才，加强政府科技发展，让数字服务更快、更透明、更容易使用。",
    isi: [
      "雅加达——政府计划招聘约150名数字人才，加强政府科技发展。招聘希望让政府数字服务更快、更透明、更容易让民众使用。数字服务做得好，民众不用跑很多次，也不用排很长的队。",
      "招聘的数字人才会放在不同部门，建设公共服务系统、管理数据、加强网络安全。他们会和现有工作人员一起工作。这样，系统建设不只靠外部公司，也有了解民众需要的内部团队。",
      "政府认为数字人才需要越来越急，因为几乎所有公共服务现在都转到数字方式，从人口管理、社会援助、许可证，到医疗和教育服务。如果没有好的团队，数字服务可能很慢，不连通，民众很难使用。",
      "有了合适的人才，政府希望服务窗口的长队减少，民众可以用手机办证件。这个计划也配合数字社会保护系统推出，目标让社会援助更准确。数据更整齐，援助发放可以更快，也更容易核对。",
      "政府会公开选拔，寻找会编程、数据分析、产品设计和网络安全的年轻人。除了技术能力，政府也希望找到了解公共服务、愿意为民众解决真实问题的人才，而不只是做一个应用。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 6,
    judul: "日惹-巴文高速公路2个路段圣诞新年免费开放",
    rubrik: "国内",
    waktu: "2026年12月12日",
    ringkasan:
      "日惹-巴文高速公路2个路段在圣诞和新年假期免费开放，疏解交通，让返乡和旅游更顺畅。",
    isi: [
      "日惹——日惹-巴文高速公路2个路段在圣诞和新年假期免费开放。开放是为了疏解日惹和中爪哇主要道路的交通拥挤，让返乡和旅游人流更顺畅。政府希望这条新路可以成为另一条选择，司机不只靠国道出行。",
      "司机通过时仍要遵守交通标志和速度限制，即使高速免费。工作人员会在收费站、休息区和容易堵车地点帮助指挥交通。工作人员的帮助希望让车流更有秩序，特别是在返乡高峰和返程高峰。",
      "政府也提醒司机出发前检查车况，保证电子钱包余额足够，休息足够再开长途车。简单检查一下刹车、轮胎、车灯和油量，可以避免车在路上抛锚，造成长时间堵车。",
      "如果遇到堵车，司机要听从工作人员指挥，不要随便占用应急车道。应急车道要留给救护车和紧急车辆。司机也要保持安全距离，不要突然换车道。",
      "免费开放后，希望从日惹到巴文的时间更短，年底假期车流更顺畅。政府也希望交通顺畅可以帮助游客流动，带动日惹、马格朗和三宝垄的经济。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 7,
    judul: "霍尔木兹海峡两艘油轮爆炸，伊朗革命卫队发声",
    rubrik: "国际",
    waktu: "2026年12月12日",
    ringkasan:
      "两艘油轮在2026年12月11日在霍尔木兹海峡爆炸。伊朗伊斯兰革命卫队发声，要求附近船只提高警惕。",
    isi: [
      "霍尔木兹海峡——伊斯兰革命卫队说，两艘油轮在2026年12月11日在霍尔木兹海峡爆炸。这个事件在伊朗战争直播报道中出现，让世界最繁忙的能源航道紧张加剧。",
      "霍尔木兹海峡是世界石油运输主要通道，这里的任何问题都会直接影响能源价格和全球市场。经过这里的船只把原油和液化天然气从海湾国家送到亚洲、欧洲和美国市场。所以，这条航道的安全受到很多国家关注。",
      "到现在，爆炸原因还在调查，还没有完整说明伤亡和船只损坏情况。有关部门要求附近船只提高警惕，遵守航行指示。航运公司也被要求加强安全程序，包括检查航线、速度和与港口的联系。",
      "最近中东紧张局势上升，和伊朗和美国冲突有关。这个情况让保险公司、船运公司和能源进口商密切关注，因为改航线或推迟送货会影响供应和价格。",
      "国际社会希望局势不扩大，航道保持安全。有关国家被要求保持克制，打开外交渠道，保证船员安全和世界能源运输顺畅。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 8,
    judul: "美国众议院通过决议，要求结束与伊朗战争，撤回军队",
    rubrik: "国际",
    waktu: "2026年12月12日",
    ringkasan:
      "美国众议院通过H. Con. Res. 126号决议，213票支持，208票反对。决议要求特朗普总统从伊朗战争撤回军队，除非国会特别批准。",
    isi: [
      "华盛顿——美国众议院在当地时间2026年12月10日星期四通过决议，要求结束与伊朗的战争。名叫H. Con. Res. 126的决议以微弱差距通过，213票支持，208票反对。全部209名民主党议员支持，加上4名共和党议员支持。",
      "这个决议由肯塔基州共和党议员托马斯·马西提出。他认为特朗普政府已经超过1973年战争权力法规定的时间，该法律要求获得国会批准。马西认为，战争决定不能只由总统一个人做，要有人民代表的监督。",
      "决议要求特朗普总统把美军从和伊朗的敌对行动中撤回，除非国会特别批准。民主党也提出限制军事行动资金，五角大楼报告战争费用达到466亿美元。这个数字说明冲突给预算带来很大的负担。",
      "虽然通过，这个决议是共同决议，象征性，没有结束军事行动的法律效力。但是这个行动显示对特朗普政府的政治压力越来越大。跨党派的支持虽然不多，但说明国会想重新拿回战争决定的作用。",
      "下一步等待参议院程序和政府态度。美国民众也在继续关注，因为战争决定影响士兵安全、国家预算、能源价格和中东稳定。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 9,
    judul: "普京：只有俄罗斯控制整个顿巴斯，乌克兰战争才会结束",
    rubrik: "国际",
    waktu: "2026年12月12日",
    ringkasan:
      "俄罗斯总统普京说，只有俄罗斯控制整个顿巴斯，乌克兰战争才会结束。乌克兰和盟友拒绝这个条件。",
    isi: [
      "莫斯科——俄罗斯总统弗拉基米尔·普京说，只有俄罗斯控制整个顿巴斯，乌克兰战争才会结束。这个说法在外交努力和多地战斗仍在继续时提出。",
      "顿巴斯是乌克兰东部地区，从冲突开始就是战斗中心。俄罗斯声称拥有该地区，而乌克兰坚持维护主权。双方态度差很多，让停火之路越来越难。",
      "乌克兰和盟友拒绝这个条件，说不能接受。乌克兰总统泽连斯基要求美国向俄罗斯施压，要求更多军事支持。英国说从1月起将送风暴阴影导弹。",
      "同时，俄罗斯和乌克兰无人机袭击仍在多个城市发生。在基辅，俄罗斯无人机袭击造成数十人死亡，损坏德国大使馆。另一方面，乌克兰无人机在俄罗斯塔甘罗格袭击造成14人死亡。袭击让两国民众更加痛苦。",
      "国际社会希望有外交办法停止战争，战争已造成数千人死亡，数百万人逃难。如果没有公平的协议，战争可能继续，对欧洲安全和世界经济影响更大。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 10,
    judul: "超过10万人在法国游行抗议生活费太高，加沙暴雨淹没帐篷",
    rubrik: "国际",
    waktu: "2026年12月12日",
    ringkasan:
      "超过10万人在法国各地游行，抗议生活费用太高。在加沙，大雨淹没数万顶逃难帐篷，联合国和援助机构报告。",
    isi: [
      "巴黎——根据内政部消息，星期六超过10万人在法国各地游行，在最新抗议生活费用太高的行动中。民众要求食物价格更便宜，工资更好，政策更偏向普通百姓。",
      "游行在多个大城市和平举行，包括巴黎、里昂和马赛。警察维持游行秩序。参加者举着标语，喊着要求，沿着城市主要道路走，向政府表达想法。",
      "这次抗议是法国和欧洲多国近几个月类似行动的继续。食物、能源和房租价格上涨让很多家庭难以满足日常需要。很多民众觉得工资上涨跟不上物价上涨。",
      "在另一边，大雨已淹没加沙数万顶帐篷，根据联合国和援助机构消息。住在帐篷里的逃难民众要面对积水、泥泞和寒冷。援助机构提醒，这个情况会让健康危机更严重，特别是儿童和老人。",
      "加沙情况和法国抗议显示，年底很多世界民众仍感受到经济和人道压力。一边是要求过上更好生活，一边是在雨水、食物不足和医疗有限中努力活下去。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 11,
    judul: "12.12大促销：最高95%折扣，免邮100000盾",
    rubrik: "广告",
    waktu: "2026年12月12日",
    ringkasan:
      "12.12促销有最高95%折扣和100000盾免邮优惠。看怎么用好优惠。",
    isi: [
      "12.12促销有最高95%折扣和100000盾免邮优惠。顾客可以提前看优惠券、比较折扣前价格、选择可信店铺、利用免邮来省钱。",
      "不要忘记看使用条件、优惠券有效期和预计送货时间，让货物准时到达。看起来很大的优惠券不一定划算，如果最低消费太高，或者不适合自己需要的商品。",
      "促销包括多个类别，从服装、电子产品、家居用品到美容产品。顾客可以先列购物清单，避免冲动买不需要的东西。",
      "顾客也要在几个店铺比较价格，再决定买什么。看起来便宜的价格，可能在促销前已经涨价了。以前买家的评价可以帮助判断商品质量和店铺发货速度。",
      "有好的计划，12.12购物可以更省钱，不冲动。这是来自广告商的付费内容，不是编辑报道。",
    ],
    sumber: "广告",
  },
  {
    id: 12,
    judul: "年底促销：中小企业推广套餐只要150000盾",
    rubrik: "广告",
    waktu: "2026年12月12日",
    ringkasan:
      "给想让产品更出名的商家特别促销，在广告栏目展示7天。",
    isi: [
      "这个套餐包括在广告栏目展示7天。广告商可以发送产品照片、介绍和联系电话。声音新闻团队会帮助写推广文字，让读者容易理解，吸引买家。",
      "这个套餐适合中小企业、食品卖家、服装、手工和本地服务，想让声音新闻读者认识。在广告栏目出现的推广可以帮助小生意让更多人知道，不用做复杂的广告。",
      "价格实惠，产品可以让更多人知道，不用做复杂的广告。商家只要准备基本信息，团队会帮助整理推广内容，让内容符合读者特点。",
      "广告商也可以展示产品优点、价格、店铺位置和订购方式。信息完整，买家更容易做决定，也更容易联系卖家。",
      "想了解更多，广告商可以通过本页联系方式联系声音新闻团队。这是来自广告商的付费内容，不是编辑报道。",
    ],
    sumber: "广告",
  },
];

type Komentar = { beritaId: number; nama: string; isi: string; waktu: string };
const KATA_KASAR = [
  "傻逼", "混蛋", "白痴", "蠢货", "去死", "他妈", "操你", "滚蛋", "垃圾", "狗东西", "王八蛋", "神经病", "贱人",
];
const POLA_LINK = /(https?:\/\/|www\.|\.com|\.net|\.org|\.id\b|bit\.ly|t\.me)/i;
const KECEPATAN = [0.8, 1, 1.25, 1.5] as const;

async function apiCall(action: string, args: Record<string, unknown>) {
  const res = await fetch("actions", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action, args }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) throw new Error(json.error || `HTTP ${res.status}`);
  return json.data;
}

const KartuBerita = memo(function KartuBerita({
  berita, sedangDiputar, onBuka, onPutar, onBagikan,
}: {
  berita: Berita;
  sedangDiputar: boolean;
  onBuka: (id: number) => void;
  onPutar: (b: Berita) => void;
  onBagikan: (b: Berita) => void;
}) {
  return (
    <article onClick={() => onBuka(berita.id)} className={`cursor-pointer bg-[var(--surface-2)] p-2 ${berita.rubrik === "广告" ? "border-2 border-[var(--accent)]" : "border border-[#2a2a2a]"}`}>
      {berita.rubrik === "广告" && (
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="bg-[var(--accent)] px-2 py-1 text-[10px] font-black tracking-wide text-white">广告 / 赞助内容</span>
          <span className="text-[10px] font-bold text-[var(--muted)]">赞助内容</span>
        </div>
      )}
      <div className="flex gap-2">
        <div aria-hidden="true" className={`flex h-16 w-16 shrink-0 items-center justify-center text-[26px] font-black ${berita.rubrik === "国内" ? "bg-[var(--accent)] text-white" : berita.rubrik === "广告" ? "bg-[var(--accent)] text-white" : "border-2 border-[var(--accent)] bg-black text-[var(--accent)]"}`}>
          {berita.rubrik === "国内" ? "国" : berita.rubrik === "广告" ? "广" : "际"}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--accent)]">
            {berita.rubrik} <span className="font-normal normal-case text-zinc-500">• {berita.waktu}</span>
          </p>
          <h2 className="mt-0.5 block text-[15px] font-bold leading-snug [overflow-wrap:anywhere]">{berita.judul}</h2>
        </div>
      </div>
      <p className="mt-2 block text-[12px] leading-relaxed text-[var(--muted)] [overflow-wrap:anywhere]">{berita.ringkasan}</p>
      <div className="relative z-10 mt-2 flex gap-2">
        <button type="button" onClick={(e) => { e.stopPropagation(); onPutar(berita); }} className={`flex flex-1 items-center justify-center gap-1 rounded-sm px-2 py-2 text-[12px] font-bold ${sedangDiputar ? "bg-white text-black" : "bg-[var(--accent)] text-white"}`}>
          {sedangDiputar ? <Square className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          {sedangDiputar ? "停止" : "听新闻"}
        </button>
        <button type="button" onClick={(e) => { e.stopPropagation(); onBuka(berita.id); }} className="flex flex-1 items-center justify-center gap-1 rounded-sm border border-[#3a3a3a] px-2 py-2 text-[12px] font-bold">
          阅读全文
        </button>
        <button type="button" onClick={(e) => { e.stopPropagation(); onBagikan(berita); }} className="flex flex-1 items-center justify-center gap-1 rounded-sm border border-[#3a3a3a] px-2 py-2 text-[12px] font-bold">
          <Share2 className="h-3.5 w-3.5" /> 分享
        </button>
      </div>
    </article>
  );
});

export default function App() {
  const [tab, setTab] = useState<"全部" | "国内" | "国际" | "广告">("全部");
  const [query, setQuery] = useState("");
  const [jumlahTampil, setJumlahTampil] = useState(12);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [rate, setRate] = useState<number>(1);
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [playAll, setPlayAll] = useState(false);
  const [ttsTidakTersedia, setTtsTidakTersedia] = useState(false);

  const [komentarList, setKomentarList] = useState<Komentar[]>([]);
  const [namaSamaran, setNamaSamaran] = useState("");
  const [isiKomentar, setIsiKomentar] = useState("");
  const [errorKomentar, setErrorKomentar] = useState<string | null>(null);
  const [savingKomentar, setSavingKomentar] = useState(false);

  const rateRef = useRef(1);
  const queueRef = useRef<number[]>([]);
  const generationRef = useRef(0);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => { rateRef.current = rate; }, [rate]);

  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const reloadKomentar = useCallback(async () => {
    const data = await apiCall("records.list", { collection: "komentar", limit: 100 });
    const records = (data?.records ?? []) as Array<{ value: Komentar }>;
    setKomentarList(records.map((r) => r.value).filter(Boolean));
  }, []);

  useEffect(() => { reloadKomentar().catch(() => {}); }, [reloadKomentar]);

  const tampilkanToast = (pesan: string) => {
    setToast(pesan);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  };

  const filtered = useMemo(() => DAFTAR_BERITA.filter((b) => {
    if (tab !== "全部" && b.rubrik !== tab) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (b.judul + " " + b.ringkasan + " " + b.isi.join(" ")).toLowerCase().includes(q);
  }), [tab, query]);

  useEffect(() => { setJumlahTampil(12); }, [tab, query]);

  const beritaTampil = useMemo(() => filtered.slice(0, jumlahTampil), [filtered, jumlahTampil]);
  const masihAda = filtered.length > jumlahTampil;

  const selected = useMemo(() => DAFTAR_BERITA.find((b) => b.id === selectedId) ?? null, [selectedId]);
  const komentarBerita = useMemo(() => selected ? komentarList.filter((k) => k.beritaId === selected.id) : [], [komentarList, selected]);

  const judulH1 = selected ? selected.judul : tab === "全部" ? "全部新闻" : tab === "国内" ? "国内热门新闻" : tab === "国际" ? "国际热门新闻" : "广告";

  const pilihSuaraMandarin = () => {
    const voices = window.speechSynthesis.getVoices();
    return voices.find((v) => v.lang.toLowerCase() === "zh-cn") || voices.find((v) => v.lang.toLowerCase().startsWith("zh")) || voices.find((v) => v.lang.toLowerCase().startsWith("cmn")) || voices.find((v) => v.name.toLowerCase().includes("mandarin")) || voices.find((v) => v.name.toLowerCase().includes("chinese")) || null;
  };

  const hentikanSemua = useCallback(() => {
    generationRef.current += 1;
    queueRef.current = [];
    setPlayAll(false);
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setPlayingId(null);
    setIsPaused(false);
  }, []);

  const putarDenganAntrean = (berita: Berita, antrean: number[], gen: number) => {
    if (!("speechSynthesis" in window)) { setTtsTidakTersedia(true); return; }
    window.speechSynthesis.cancel();
    const teks = `${berita.judul}。${berita.ringkasan}。${berita.isi.join(" ")}`;
    const ucapan = new SpeechSynthesisUtterance(teks);
    ucapan.lang = "zh-CN";
    ucapan.rate = rateRef.current;
    const suara = pilihSuaraMandarin();
    if (suara) ucapan.voice = suara;
    ucapan.onend = () => {
      if (generationRef.current !== gen) return;
      const berikutnya = antrean[antrean.indexOf(berita.id) + 1];
      if (berikutnya) {
        const next = DAFTAR_BERITA.find((b) => b.id === berikutnya);
        if (next) { putarDenganAntrean(next, antrean, gen); return; }
      }
      setPlayingId(null); setIsPaused(false); setPlayAll(false);
    };
    ucapan.onerror = () => { if (generationRef.current !== gen) return; setPlayingId(null); setIsPaused(false); setPlayAll(false); };
    setPlayingId(berita.id); setIsPaused(false);
    try { window.speechSynthesis.speak(ucapan); } catch { setTtsTidakTersedia(true); }
  };

  const putarSatu = useCallback((berita: Berita) => {
    if (!("speechSynthesis" in window)) { setTtsTidakTersedia(true); return; }
    if (playingId === berita.id) { hentikanSemua(); return; }
    generationRef.current += 1;
    const gen = generationRef.current;
    queueRef.current = [];
    setPlayAll(false);
    putarDenganAntrean(berita, [berita.id], gen);
    tampilkanToast("正在播放新闻。");
  }, [playingId, hentikanSemua]);

  const putarSemua = () => {
    if (!("speechSynthesis" in window)) { setTtsTidakTersedia(true); return; }
    if (beritaTampil.length === 0) return;
    generationRef.current += 1;
    const gen = generationRef.current;
    const antrean = beritaTampil.map((b) => b.id);
    queueRef.current = antrean;
    setPlayAll(true);
    const pertama = beritaTampil[0];
    if (pertama) putarDenganAntrean(pertama, antrean, gen);
  };

  const jedaAtauLanjut = () => {
    if (!("speechSynthesis" in window) || playingId === null) return;
    if (isPaused) { window.speechSynthesis.resume(); setIsPaused(false); }
    else { window.speechSynthesis.pause(); setIsPaused(true); }
  };

  const gantiKecepatan = (nilai: number) => {
    setRate(nilai); rateRef.current = nilai;
    if (playingId !== null) {
      const berita = DAFTAR_BERITA.find((b) => b.id === playingId);
      if (berita) {
        generationRef.current += 1;
        const gen = generationRef.current;
        putarDenganAntrean(berita, playAll ? queueRef.current : [berita.id], gen);
      }
    }
  };

  const bagikan = async (berita: Berita) => {
    const teks = `${berita.judul}\n\n${berita.ringkasan}\n\n— 声音新闻`;
    if (typeof navigator !== "undefined" && "share" in navigator) {
      try { await navigator.share({ title: berita.judul, text: teks }); tampilkanToast("已分享。"); return; } catch {}
    }
    const area = document.createElement("textarea");
    area.value = teks; area.style.position = "fixed"; area.style.opacity = "0";
    document.body.appendChild(area); area.select();
    try { document.execCommand("copy"); tampilkanToast("已复制，可以粘贴到微信。"); }
    catch { tampilkanToast("复制失败，请手动复制文本。"); }
    document.body.removeChild(area);
  };

  const bukaBerita = useCallback((id: number) => { setSelectedId(id); setErrorKomentar(null); window.scrollTo({ top: 0 }); }, []);

  const kirimKomentar = async () => {
    if (!selected || savingKomentar) return;
    const nama = namaSamaran.trim();
    const isi = isiKomentar.trim();
    if (!nama || !isi) { setErrorKomentar("请先填写昵称和评论内容。"); return; }
    if (nama.length > 30 || isi.length > 500) { setErrorKomentar("昵称最多30字，评论最多500字。"); return; }
    const gabung = `${nama} ${isi}`.toLowerCase();
    if (KATA_KASAR.some((k) => gabung.includes(k))) { setErrorKomentar("评论被拒绝：含有不文明用语。"); return; }
    if (POLA_LINK.test(isi) || POLA_LINK.test(nama)) { setErrorKomentar("评论被拒绝：不能包含链接。"); return; }
    const value: Komentar = { beritaId: selected.id, nama, isi, waktu: "刚刚" };
    setSavingKomentar(true);
    setErrorKomentar(null);
    try {
      await apiCall("records.create", { collection: "komentar", value, idempotency_key: `k-${Date.now()}-${Math.random().toString(36).slice(2, 8)}` });
      await reloadKomentar();
      setNamaSamaran(""); setIsiKomentar("");
      tampilkanToast("评论已保存。");
    } catch (e) {
      setErrorKomentar(e instanceof Error ? e.message : "保存评论失败。");
    } finally { setSavingKomentar(false); }
  };

  const beritaSedangDibacakan = DAFTAR_BERITA.find((b) => b.id === playingId);

  return (
    <div data-safe-area-inset-root className="min-h-[100dvh] bg-[var(--surface)] text-white" style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}>
      <header data-safe-area-sticky-top className="sticky z-30 border-b-2 border-[var(--accent)] bg-black" style={{ top: "var(--safe-area-inset-top)" }}>
        <div className="mx-auto w-full max-w-5xl px-3">
          <div className="flex h-14 items-center gap-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[var(--accent)] text-lg font-black leading-none">声</div>
            <div className="min-w-0 flex-1">
              <p className="text-[17px] font-black leading-tight">声音新闻</p>
              <p className="truncate text-[11px] text-[var(--muted)]">今天热门新闻 - 2026年12月12日，星期六</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="hidden rounded-sm bg-[var(--accent)] px-2 py-1 text-[11px] font-black tracking-wide sm:block">● 实时热门</span>
              <span className="text-[12px] text-[var(--muted)]">2026年12月12日，星期六</span>
            </div>
          </div>
          <label className="flex h-11 items-center gap-2 rounded-md border border-[#333] bg-[#151515] px-3">
            <Search className="h-4 w-4 shrink-0 text-[var(--muted)]" />
            <span className="sr-only">搜索新闻</span>
            <input value={query} onChange={(e) => { setQuery(e.target.value); if (selectedId !== null) setSelectedId(null); }} placeholder="搜索新闻..." className="w-full bg-transparent text-[14px] text-white outline-none placeholder:text-zinc-500" />
            {query && <button type="button" aria-label="清除搜索" onClick={() => setQuery("")} className="shrink-0 text-zinc-400"><X className="h-4 w-4" /></button>}
          </label>
        </div>
        <nav aria-label="栏目" className="no-scrollbar mx-auto flex h-12 w-full max-w-5xl items-center gap-2 overflow-x-auto px-3">
          {([["全部", "全部"], ["国内", "国内热门新闻"], ["国际", "国际热门新闻"], ["广告", "广告"]] as const).map(([nilai, label]) => (
            <button key={nilai} type="button" onClick={() => { setTab(nilai); setSelectedId(null); }} className={`shrink-0 rounded-full px-3.5 py-2 text-[12px] font-bold ${tab === nilai ? "bg-[var(--accent)] text-white" : "border border-[#333] bg-[#171717] text-[var(--muted)]"}`}>
              {label}
            </button>
          ))}
        </nav>
      </header>

      <main className={`mx-auto w-full max-w-5xl px-3 ${playingId !== null ? "pb-36" : "pb-6"}`}>
        {selected === null ? (
          <>
            <div className="flex items-end justify-between gap-2 pt-3">
              <h1 className="text-[clamp(1.25rem,5vw,1.75rem)] font-black leading-tight [overflow-wrap:anywhere]">{judulH1}</h1>
              <span className="shrink-0 text-[11px] text-[var(--muted-2)]">{filtered.length} 条新闻</span>
            </div>
            <p className="mt-1 text-[12px] text-[var(--muted)]">点新闻卡片可以看全文和听新闻。</p>
            {ttsTidakTersedia && <p className="mt-3 rounded-md border border-[#444] bg-[#1a1a1a] px-3 py-2 text-[12px]">这个浏览器不支持语音朗读，请用支持语音的浏览器打开。</p>}
            <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {beritaTampil.map((berita) => (
                <KartuBerita key={berita.id} berita={berita} sedangDiputar={playingId === berita.id} onBuka={bukaBerita} onPutar={putarSatu} onBagikan={bagikan} />
              ))}
            </div>
            {masihAda && (
              <button type="button" onClick={() => setJumlahTampil((n) => n + 12)} className="mt-4 w-full rounded-sm bg-[var(--accent)] px-3 py-3 text-[13px] font-black tracking-wide text-white">
                加载更多
              </button>
            )}
            {!masihAda && filtered.length > 12 && (
              <p className="mt-4 text-center text-[11px] text-[var(--muted-2)]">全部新闻都已显示。</p>
            )}
            {filtered.length === 0 && <p className="mt-8 border border-dashed border-[#333] px-3 py-6 text-center text-[13px] text-[var(--muted)]">没有符合的新闻。</p>}
            <div className="mt-4 rounded-md border border-[#2a2a2a] bg-[#121212] p-3">
              <p className="flex items-center gap-2 text-[13px] font-bold"><BookOpen className="h-4 w-4 text-[var(--accent)]" /> 使用方法</p>
              <p className="mt-1 text-[12px] leading-relaxed text-[var(--muted)]">选择栏目，在搜索框输入内容，点新闻卡片看全文，然后按“听新闻”，用中文听新闻。</p>
            </div>
          </>
        ) : (
          <section className="mx-auto max-w-2xl">
            <button type="button" onClick={() => setSelectedId(null)} className="mt-3 flex items-center gap-2 rounded-sm bg-[var(--accent)] px-3 py-2.5 text-[13px] font-bold"><ArrowLeft className="h-4 w-4" /> 返回</button>
            <h1 className="mt-3 text-[clamp(1.45rem,7vw,2.15rem)] font-black leading-tight [overflow-wrap:anywhere]">{selected.judul}</h1>
            <p className="mt-2 text-[12px] text-[var(--muted)]"><span className="font-bold text-[var(--accent)]">{selected.rubrik}</span> • {selected.waktu}</p>
            {selected.rubrik === "广告" && (
              <>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="bg-[var(--accent)] px-2 py-1 text-[11px] font-black tracking-wide text-white">广告 / 赞助内容</span>
                  <span className="text-[11px] font-bold text-[var(--muted)]">赞助内容</span>
                </div>
                <p className="mt-2 rounded-sm border border-[var(--accent)] bg-[#1a1a1a] px-3 py-2.5 text-[12px] leading-relaxed text-[var(--muted)]">付费内容，不是编辑报道。内容和推广说法由广告商负责。</p>
              </>
            )}
            <div aria-hidden="true" className={`mt-3 flex h-24 items-center justify-center text-[56px] font-black ${selected.rubrik === "国内" ? "bg-[var(--accent)] text-white" : selected.rubrik === "广告" ? "bg-[var(--accent)] text-white" : "border-4 border-[var(--accent)] bg-black text-[var(--accent)]"}`}>{selected.rubrik === "国内" ? "国" : selected.rubrik === "广告" ? "广" : "际"}</div>
            <div className="mt-3 border border-[#333] bg-[var(--surface-2)] p-3">
              <p className="flex items-center gap-2 text-[13px] font-bold"><Volume2 className="h-4 w-4 text-[var(--accent)]" /> 听这条新闻</p>
              <p className="mt-1 text-[11px] text-[var(--muted)]">语言：中文（普通话） • 浏览器语音 • 不用语音服务器。</p>
              <div className="mt-3 flex gap-2">
                <button type="button" onClick={() => (playingId === selected.id ? jedaAtauLanjut() : putarSatu(selected))} className="flex flex-1 items-center justify-center gap-1 rounded-sm bg-[var(--accent)] px-2 py-3 text-[13px] font-bold">
                  {playingId === selected.id && !isPaused ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}{playingId === selected.id ? (isPaused ? "继续" : "暂停") : "播放"}
                </button>
                <button type="button" onClick={() => (playingId === selected.id ? jedaAtauLanjut() : putarSatu(selected))} className="flex-1 rounded-sm border border-[#3a3a3a] px-2 py-3 text-[13px] font-bold">{playingId === selected.id && isPaused ? "继续" : "暂停"}</button>
                <button type="button" onClick={hentikanSemua} className="flex flex-1 items-center justify-center gap-1 rounded-sm border border-[#3a3a3a] px-2 py-3 text-[13px] font-bold"><Square className="h-4 w-4" /> 停止</button>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-[11px] text-[var(--muted)]">速度：</span>
                {KECEPATAN.map((k) => <button key={k} type="button" onClick={() => gantiKecepatan(k)} className={`rounded-full px-3 py-1.5 text-[12px] font-bold ${rate === k ? "bg-[var(--accent)] text-white" : "border border-[#3a3a3a] text-[var(--muted)]"}`}>{k}x</button>)}
              </div>
              {playingId === selected.id && <p className="mt-2 text-[12px] text-[var(--muted)]">{isPaused ? "已暂停：" : "正在朗读："}{selected.judul}</p>}
            </div>
            <p className="mt-4 text-[15px] font-bold leading-relaxed [overflow-wrap:anywhere]">{selected.ringkasan}</p>
            <div className="mt-3 space-y-3">{selected.isi.map((paragraf, i) => <p key={i} className="text-[15px] leading-relaxed text-[#ececec] [overflow-wrap:anywhere]">{paragraf}</p>)}</div>
            <div className="mt-4 border-l-4 border-[var(--accent)] bg-[#171717] px-3 py-2.5"><p className="text-[11px] uppercase tracking-wide text-zinc-500">来源</p><p className="text-[13px] font-bold [overflow-wrap:anywhere]">来源：{selected.sumber}</p></div>
            <button type="button" onClick={() => bagikan(selected)} className="mt-3 flex w-full items-center justify-center gap-2 rounded-sm bg-[var(--accent)] px-3 py-3 text-[13px] font-bold"><Share2 className="h-4 w-4" /> 分享</button>
            <p className="mt-2 text-center text-[11px] text-[var(--muted-2)]">分享使用设备的分享功能。如果没有，文本会自动复制。</p>

            <div className="mt-6 border-t border-[#2a2a2a] pt-4">
              <h2 className="text-[17px] font-black">评论</h2>
              <label className="mt-3 block text-[12px] font-bold" htmlFor="nama-samaran">昵称</label>
              <input id="nama-samaran" value={namaSamaran} onChange={(e) => setNamaSamaran(e.target.value)} placeholder="例如：北京读者" className="mt-1 w-full rounded-sm border border-[#333] bg-[#151515] px-3 py-3 text-[14px] outline-none" />
              <label className="mt-3 block text-[12px] font-bold" htmlFor="isi-komentar">评论内容</label>
              <textarea id="isi-komentar" value={isiKomentar} onChange={(e) => setIsiKomentar(e.target.value)} placeholder="请文明发表看法。" rows={4} className="mt-1 w-full rounded-sm border border-[#333] bg-[#151515] px-3 py-3 text-[14px] outline-none" />
              {errorKomentar && <p role="alert" className="mt-2 rounded-sm bg-[#3a1212] px-3 py-2 text-[12px] font-bold">{errorKomentar}</p>}
              <button type="button" onClick={kirimKomentar} disabled={savingKomentar} className="mt-3 w-full rounded-sm bg-[var(--accent)] px-3 py-3 text-[13px] font-bold disabled:opacity-60">{savingKomentar ? "正在保存..." : "发表评论"}</button>
              <p className="mt-2 text-[11px] text-[var(--muted-2)]">不用登录，不用保存邮箱。含有不文明用语或链接的评论会被拒绝。</p>
              <div className="mt-4 space-y-2">
                {komentarBerita.length === 0 ? <p className="text-[12px] text-[var(--muted)]">还没有评论。</p> : komentarBerita.map((k, i) => (
                  <div key={i} className="border border-[#2a2a2a] bg-[var(--surface-2)] p-3">
                    <p className="text-[12px] font-bold [overflow-wrap:anywhere]">{k.nama} <span className="font-normal text-zinc-500">• {k.waktu}</span></p>
                    <p className="mt-1 text-[13px] leading-relaxed [overflow-wrap:anywhere]">{k.isi}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <footer className="mt-8 border-t border-[#2a2a2a] pt-4">
          <p className="text-[14px] font-black">声音新闻</p>
          <p className="text-[12px] text-[var(--muted)]">今天热门新闻 - 2026年12月12日，星期六</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div><p className="text-[12px] font-bold">使用方法</p><p className="mt-1 text-[12px] leading-relaxed text-[var(--muted)]">选择栏目，搜索新闻，点新闻卡片看全文，然后按“听新闻”。用下面的播放器可以播放全部新闻。</p></div>
            <div><p className="text-[12px] font-bold">安全和隐私</p><p className="mt-1 text-[12px] leading-relaxed text-[var(--muted)]">不用登录。评论会保存，所有访客都可以看到。</p></div>
          </div>
          <p className="mt-4 pb-2 text-[11px] text-[var(--muted-2)]">© 2026 声音新闻 - 免费阅读</p>
        </footer>
      </main>

      {playingId !== null && beritaSedangDibacakan && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-[var(--accent)] bg-[#111] px-3 py-2.5">
          <div className="mx-auto flex w-full max-w-5xl items-center gap-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[var(--accent)]"><Volume2 className="h-4 w-4" /></div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold text-[var(--accent)]">{isPaused ? "已暂停" : "正在朗读"} {playAll ? "• 播放全部新闻" : ""} • {rate}x</p>
              <p className="truncate text-[12px] font-bold [overflow-wrap:anywhere]">{beritaSedangDibacakan.judul}</p>
            </div>
            <button type="button" onClick={putarSemua} className="hidden shrink-0 rounded-sm border border-[#3a3a3a] px-2 py-2 text-[11px] font-bold sm:block">播放全部新闻</button>
            <button type="button" onClick={jedaAtauLanjut} aria-label={isPaused ? "继续" : "暂停"} className="shrink-0 rounded-sm bg-[var(--accent)] p-2.5">{isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}</button>
            <button type="button" onClick={hentikanSemua} aria-label="停止" className="shrink-0 rounded-sm border border-[#3a3a3a] p-2.5"><Square className="h-4 w-4" /></button>
          </div>
          <button type="button" onClick={putarSemua} className="mt-2 w-full rounded-sm border border-[#3a3a3a] py-2 text-[11px] font-bold sm:hidden">播放全部新闻</button>
        </div>
      )}

      {toast && <div className="fixed bottom-24 left-1/2 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-md bg-white px-4 py-3 text-center text-[13px] font-bold text-black">{toast}</div>}
    </div>
  );
}
