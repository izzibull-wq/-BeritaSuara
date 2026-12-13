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

type Rubrik = "国内热门新闻" | "国际热门新闻" | "广告";
type Berita = {
  id: number;
  judul: string;
  rubrik: Rubrik;
  waktu: string;
  ringkasan: string;
  isi: string[];
  sumber: string;
};

const DAFTAR_BERITA: Berita[] = [
  {
    id: 1,
    judul: "交通部预测圣诞新年假期1.2778亿人出行，准备工作已做好",
    rubrik: "国内热门新闻",
    waktu: "2026年12月13日",
    ringkasan: "交通部预测2027年圣诞和新年假期有1.2778亿人出行，政府准备交通、安全和服务",
    isi: [
      "雅加达 - 交通部预测，在2027年圣诞和新年假期期间，将有1.2778亿人出行。这个数字很大，包括返乡、旅游、探亲和回家过年的人。每年年底，印尼人出行都很多，车站、机场和港口都很忙，路上堵车也多。",
      "政府已经准备交通工具、道路和安全检查。交通部要求所有工作人员注意安全，检查车辆，安排更多班次，不让乘客等太久。热门路线是雅加达-爪哇中部-东爪哇，还有旅游城市日惹、万隆和巴厘岛。这些地方的酒店和景点也会很忙，房间和门票都要提前订。",
      "政府也提醒司机出发前检查车况，检查刹车、轮胎和灯，不要疲劳驾驶，不要超速，不要喝酒开车。长途开车要休息，累了就停下来。乘客要提前买票，带好证件，看好时间，早点到车站，不要迟到。",
      "天气方面，气象局预测雅加达星期日早上小雨，全天天气变化多。政府说，如果天气不好，要听从工作人员安排，不要着急。雨天路滑，坐船和坐飞机的人也要听安全提醒。",
      "政府希望今年圣诞新年假期出行安全、顺畅、舒服，让大家开心过节。交通部说会每天公布路况和班次信息，大家可以随时看。大家也要互相帮助，老人和孩子要有人照顾。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 2,
    judul: "副总统安兰很快去巴布亚，重点发展农业，帮助农民",
    rubrik: "国内热门新闻",
    waktu: "2026年12月13日",
    ringkasan: "新副总统安兰·苏莱曼很快去巴布亚，重点发展农业，帮助当地农民增加收入，让生活更稳定",
    isi: [
      "雅加达 - 新任副总统安兰·苏莱曼很快去巴布亚，重点发展农业。安兰以前是农业部长，对农业很了解，知道农民需要什么。他说，巴布亚有很多土地可以种粮食、蔬菜和水果，气候也合适，雨水多。",
      "政府会帮助农民提供种子、肥料和技术，还会教农民怎么种得更好。还会修路、修灌溉、修仓库，让农产品容易运出去卖，不会烂在地里。农民种得好，收得多，收入就高。",
      "巴布亚最近发生骚乱，11111人逃难，62人死亡，69人受伤。政府除了给食物、帐篷和医疗援助，还想通过农业让当地人有工作、有收入，生活更稳定。有工作，年轻人就不用到处跑，家里也更安心。",
      "安兰也要求政府不歧视，公平帮助所有逃难民众，不管来自哪里。人权部长皮盖也说，要公平对待所有逃难民众。地方代表菲利普·瓦马夫马也要求政府优先处理巴布亚的公正问题，不只是填补职位，要真正解决问题。",
      "政府希望通过农业、教育和对话，让巴布亚更和平、更发展。安兰说会多听当地人的意见，一起想办法。大家一起努力，巴布亚会慢慢变好。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 3,
    judul: "普拉博沃准备把燃油补贴和教育补贴放进数字社会援助",
    rubrik: "国内热门新闻",
    waktu: "2026年12月13日",
    ringkasan: "普拉博沃总统说，数字社会保护系统不只给家庭希望计划和食品援助，还要包括燃油补贴、教育补贴等，让援助更公平",
    isi: [
      "雅加达 - 普拉博沃总统说，政府会扩大数字社会保护系统，让社会援助不只停留在家庭希望计划和食品援助。在2026年12月10日星期四，社会部在雅加达推出数字社会保护系统，很多人参加，现场很热闹。",
      "普拉博沃说，很多种援助要放在一个系统里，包括燃油补贴、教育补贴、健康援助等。这样，政府可以知道谁真正需要帮助，钱不会给错人，也不会重复给。以前有人拿两次，有人一次都没有，现在要改掉。",
      "系统用数字数据，名字、地址和收入都清楚，公开透明。如果有人已经很有钱，就不再给援助。如果有人很穷，就优先帮助，特别是有老人、小孩和残疾人的家庭，让他们先拿到。",
      "政府还保证年底大米供应有450万吨，让大家不担心食物价格上涨。食品通胀现在还很高，达到5.81%，整体通胀3.23%。大米是主食，价格稳，百姓就安心。",
      "政府希望通过这个系统，让援助更公平、更透明、更快到达真正需要的人，减少腐败。总统说会一直检查系统，有问题就改。大家也要配合登记，让信息准确。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 4,
    judul: "阿尔维·法汉进入世界巡回赛总决赛决赛，对战丹麦安东森",
    rubrik: "国内热门新闻",
    waktu: "2026年12月13日",
    ringkasan: "印尼羽毛球选手阿尔维·法汉进入2026年世界巡回赛总决赛决赛，准备对战丹麦选手安德斯·安东森",
    isi: [
      "雅加达 - 印尼羽毛球选手阿尔维·法汉进入2026年世界巡回赛总决赛决赛。他在半决赛赢了，表现很好，速度快，打法勇敢，不怕对手。决赛他要对战丹麦选手安德斯·安东森，很多人都在等这场比赛。",
      "安东森是世界顶级选手，经验丰富，防守很好，进攻也很强，排名很高。法汉说，他不害怕，他会努力打好每一分，享受比赛。年轻人有冲劲，敢拼，教练很放心。",
      "教练说，法汉最近训练很努力，体力和心理都准备好了，每天训练很长时间。训练很苦，早上跑步，下午练球，晚上看对手录像。法汉说，家人支持他，他想拿冠军回报大家。",
      "很多印尼球迷支持法汉，希望他拿冠军，在社交媒体上给他加油。大家在网上留言，说加油法汉，印尼加油。如果法汉赢了，这会是印尼羽毛球的大好消息，也会让年轻人更喜欢羽毛球，多运动。",
      "比赛可以在电视和手机上看，很多人会一起看，学校和咖啡馆也会放。法汉也希望通过比赛，让世界看到印尼羽毛球的实力。无论输赢，他都会继续努力，争取下次更好。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 5,
    judul: "佩尔西贾3比0胜巴厘联，抢到联赛第一名，球迷很开心",
    rubrik: "国内热门新闻",
    waktu: "2026年12月13日",
    ringkasan: "佩尔西贾以3比0战胜巴厘联，抢到联赛第一名。比赛很精彩，球迷很开心",
    isi: [
      "雅加达 - 佩尔西贾以3比0战胜巴厘联，抢到联赛第一名。比赛一开始，佩尔西贾就打得很积极，进攻很多，传球很快。第一个进球很快到来，球迷大声欢呼，跳起来庆祝，气氛很热。",
      "巴厘联也努力反击，想进球，但佩尔西贾防守很好，门将表现也很好，没有给机会。巴厘联的球员跑得很多，但最后还是没进。佩尔西贾的后卫很稳，抢球很准。",
      "下半场，佩尔西贾又进两个球，锁定胜局，比赛变得更轻松。教练说，球员表现很好，遵守战术，互相帮助，团队合作很好。大家一起跑，一起防，一起攻，这就是赢球的原因。",
      "球迷在球场和家里都很开心，很多人穿红色衣服支持球队。有人唱歌，有人打鼓，声音很大。另一场比赛，曼城在主场被切尔西3比3逼平，6个进球很精彩，联赛冠军竞争更激烈。",
      "佩尔西贾现在是第一名，但后面比赛还很多，要继续努力，不能骄傲，要一场一场打。教练说，下一场也要认真，不能轻敌。球迷说会一直支持球队，一起走到最后。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 6,
    judul: "印尼股市大跌2.22%到5194点，外国资金撤走2.4万亿盾",
    rubrik: "国内热门新闻",
    waktu: "2026年12月13日",
    ringkasan: "印尼股市在12月11日星期五大跌117.87点，跌2.22%到5194.49点。外国投资者卖出股票，撤走2.4万亿盾",
    isi: [
      "雅加达 - 印尼股市在2026年12月11日星期五大跌117.87点，跌2.22%到5194.49点。前一天收在5312.36点。当天所有11个行业和34个非行业指数都下跌，没有一个上涨。",
      "能源行业跌2.66%，商品指数跌3.14%。外国投资者卖出股票，撤走2.4万亿盾，说明外国投资者比较担心。钱撤走，股市就跌。很多公司股价都低了。",
      "市场压力来自全球因素。美国央行提高利率，市场担心人工智能投资有问题，全球股市下跌。美国利率高，钱都去买美元，印尼就受影响。印尼股市一周跌约4%，跌得不少。",
      "交易额上升到6.62万亿盾，说明很多人买卖，换手很快。政府10年期债券收益率超过8%，说明借钱成本变高。公司借钱贵了，就少 expansion，工人也担心。",
      "分析师说，下周12月14日到18日，股市还面临外国卖出、盾币贬值和利率不确定的压力。投资者要小心，看央行决定，不要盲目跟风。政府希望市场慢慢稳定，经济增长预计2026年达到5.45%。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 7,
    judul: "盾币贬值到18408盾，食品价格还很高，老百姓感觉贵",
    rubrik: "国内热门新闻",
    waktu: "2026年12月13日",
    ringkasan: "盾币贬值到18408盾兑1美元，央行中间价18423盾。食品通胀高达5.81%，整体通胀3.23%",
    isi: [
      "雅加达 - 盾币在2026年12月11日星期五贬值19点，跌0.10%到18408盾兑1美元。央行记录中间价是18423盾兑1美元。今年以来，盾币已贬值9.54%，到18195盾。盾币越来越不值钱，买东西更贵。",
      "美元走强是重要原因。美国提高利率，很多人买美元，盾币压力变大。盾币贬值已经超过国家预算假设，政府要重新算账。进口东西都要多花钱。",
      "进口商品会变贵，包括食物、燃料和电子产品。央行行长说，消费者价格指数通胀每年3.23%。但是，食品通胀还高很多，达到5.81%。食品价格上涨让很多家庭感觉生活更贵，特别是大米、辣椒、鸡蛋和食用油。",
      "政府保证年底大米供应有450万吨，希望价格稳定。政府也通过数字社会援助帮助穷人，让他们能买到吃的。市场也要多检查，不要有人囤货抬价。",
      "普通民众要合理花钱，多吃本地食物，减少浪费，不要恐慌换美元。恐慌换美元，盾币会更跌。大家一起稳住，日子会慢慢好起来。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 8,
    judul: "小米18 Pro系列在印尼上市，促销价1850万盾今天结束",
    rubrik: "国内热门新闻",
    waktu: "2026年12月13日",
    ringkasan: "小米18 Pro系列正式在印尼上市，有两个200MP徕卡相机和多功能背面屏幕，促销价1850万盾今天结束",
    isi: [
      "雅加达 - 小米18 Pro系列正式在印尼上市，促销价从1850万盾开始，今天结束。手机有两个200MP徕卡相机，拍照很清楚，白天晚上都好。拍人、拍景都好看，年轻人很喜欢。",
      "还有多功能背面屏幕，可以看时间、通知和信息，很特别。不用翻手机，就能看。很多年轻人喜欢这个手机，觉得设计好看，功能多，拿出去很酷。",
      "小米在印尼有很多粉丝，每次新手机上市都有很多人排队。促销期间，买手机可以得到礼物和折扣。商店也提供分期付款，让大家容易买，不用一次付太多钱。",
      "专家说，印尼手机市场竞争很激烈，小米、OPPO、vivo和三星都在努力。大家都降价、送礼物，想让更多人买。消费者选择多，是好事。",
      "消费者要比较价格、相机、电池和售后服务，再决定买哪一个。不要只看便宜，要看耐用。买之前问清楚保修，坏了能修。来源：声音新闻。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 9,
    judul: "气象局预测雅加达星期日早上小雨，全天天气多变",
    rubrik: "国内热门新闻",
    waktu: "2026年12月13日",
    ringkasan: "气象局预测雅加达星期日早上小雨，全天天气多变，提醒民众带伞，注意安全",
    isi: [
      "雅加达 - 气象局预测雅加达星期日早上小雨，全天天气多变。早上可能小雨，中午可能多云，下午可能有雨。天气说变就变，要随时准备。",
      "温度不会太高，但空气比较湿，衣服不容易干。民众出门要带伞，穿舒服的鞋子，开车要慢一点，注意路滑。骑摩托的人也要小心，雨天容易滑。",
      "如果去户外，要看天气预报，不要去容易淹水的地方。公园和河边雨天危险，不要去。孩子也不要在外面乱跑，家长要看好。",
      "政府也提醒，年底雨季要来了，要准备雨具，检查屋顶和排水。屋顶漏水要早修，下水道堵了要通。家里在低洼地区，要准备沙袋和重要文件，文件放高处。",
      "家长要提醒孩子不要在雨中玩水。大家一起注意安全，健康过周末。雨天可以休息、看书、和家人聊天，也是很好的时光。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 10,
    judul: "朝觐费用第一阶段缴纳达71.97%，第二阶段到12月31日",
    rubrik: "国内热门新闻",
    waktu: "2026年12月13日",
    ringkasan: "朝觐费用第一阶段缴纳达到71.97%，第二阶段到12月31日，政府提醒尽快缴纳",
    isi: [
      "雅加达 - 朝觐费用第一阶段缴纳达到71.97%，第二阶段到12月31日。政府说，第一阶段很多人已经缴纳，说明大家准备去朝觐很积极。老人也想早点去，圆心愿。",
      "第二阶段还在进行，要去朝觐的人要尽快缴纳，不要等到最后一天。如果错过时间，可能不能去，要等下一年。银行和手机缴费都可以，政府说会方便大家。",
      "政府也准备朝觐服务，包括机票、酒店、食物和医疗。每年印尼有很多人去沙特朝觐，是世界上最大的朝觐团。大家住一起、吃一起，要互相帮助。",
      "政府要求旅行社诚实服务，不要骗人。骗人是违法的，政府会查。准备去朝觐的人要提前体检，多锻炼身体，学习朝觐知识。身体好，走路才不累。",
      "政府希望今年朝觐顺利、安全、舒服。老人要有人照顾，药要带够。大家一起祈祷，平安回来。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 11,
    judul: "霍尔木兹海峡第二艘超级油轮触雷，200多万桶原油起火",
    rubrik: "国际热门新闻",
    waktu: "2026年12月13日",
    ringkasan: "伊朗革命卫队说，第二艘超级油轮在霍尔木兹海峡触雷，装有200多万桶原油，起火燃烧",
    isi: [
      "霍尔木兹海峡 - 伊朗伊斯兰革命卫队说，第二艘超级油轮在霍尔木兹海峡触雷，装有200多万桶原油，起火燃烧。油轮在南部没有批准的路线航行，触雷后起火，火很大，烟也大。",
      "英国海上贸易行动中心说，星期五有一艘油轮在霍尔木兹海峡被击中。还有报告说，一艘油轮在离开海峡时左舷被不明物体击中，船员安全，没有受伤。船员很勇敢，马上求救。",
      "伊朗还说，从1月1日起，去过以色列港口的船只通过海峡会受限制。伊朗还限制海峡船只交通，要求船只遵守规定。海峡是世界石油运输主要通道，现在流量比战前低约八成。",
      "美国能源部长说，需要更多油轮通过海峡，因为航运威胁还在。油轮不敢走，油就运不出去，价格就涨。很多国家都担心没油用。",
      "国际社会希望海峡保持安全，油价不要大涨，不要影响全球经济。大家都想和平做生意，不要打仗。海峡安全，世界才安心。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 12,
    judul: "伊朗说击落美国无人机，美国众议院通过决议要求撤军",
    rubrik: "国际热门新闻",
    waktu: "2026年12月13日",
    ringkasan: "伊朗军方说，在格什姆岛上空击落一架美国MQM-170无人机。美国众议院通过决议，要求结束与伊朗战争",
    isi: [
      "德黑兰 - 伊朗军方说，在格什姆岛上空击落一架美国MQM-170无人机。这个说法在2026年12月10日星期四晚上军方声明中出现。伊朗说，无人机进入伊朗领空，所以被击落。",
      "美国方面还没有完整回应。格什姆岛在霍尔木兹海峡附近，是很重要的地方。最近，伊朗和美国在海峡附近多次发生事件，关系很紧张。",
      "12月4日，一架美国F-16战斗机在霍尔木兹海峡附近坠落，飞行员在阿曼附近被救起，原因不清楚。现在，美国众议院通过决议，要求结束与伊朗战争，撤回军队。",
      "决议名叫H. Con. Res. 126，以213票支持，208票反对通过。决议由共和党议员托马斯·马西提出。他认为特朗普政府已经超过1973年战争权力法规定的时间。但是决议只是象征性，没有法律效力。",
      "海峡局势还没有缓和的迹象。大家都希望和平，不要再打仗。外交谈判比打仗好，百姓才安全。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 13,
    judul: "胡塞武装袭击沙特东西输油管，每天少230万桶石油",
    rubrik: "国际热门新闻",
    waktu: "2026年12月13日",
    ringkasan: "美国官员确认，沙特东西输油管被胡塞武装袭击损坏。国际能源署记录每天损失230万桶",
    isi: [
      "利雅得 - 美国官员确认，沙特东西输油管被胡塞武装袭击损坏。这条输油管是绕过霍尔木兹海峡的主要替代路线，很重要。海峡不安全，就靠这条管子运油。",
      "胡塞武装还命令吉达和利雅得撤离，让很多人害怕。大家收拾东西，离开家，不知道什么时候能回来。警察和士兵在街上维持秩序。",
      "国际能源署记录每天损失230万桶，数量很大。霍尔木兹海峡流量在11月保持每天1180万桶，而替代路线运输每天减少88万桶，到600万桶。油少了，价格就涨。",
      "袭击让中东能源供应更紧张，油价可能上涨。沙特正在抢修输油管，保护其他重要设施，派出更多士兵保护。工人日夜修，修好才能运油。",
      "国际社会担心，如果袭击继续，油价会上涨，全球经济会受影响，普通人生活更贵。联合国呼吁各方停火，通过对话解决问题，不要再打仗。大家都想过平静日子。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 14,
    judul: "内塔尼亚胡下台，10月7日悲剧调查成为以色列新挑战",
    rubrik: "国际热门新闻",
    waktu: "2026年12月13日",
    ringkasan: "内塔尼亚胡下台后，10月7日悲剧调查成为以色列新总理的新挑战，社会希望知道真相",
    isi: [
      "耶路撒冷 - 内塔尼亚胡下台后，10月7日悲剧调查成为以色列新挑战。新总理加迪·艾森科特上台，他是前军队总司令，经验丰富。很多人都看着他，看他怎么做。",
      "很多人问，10月7日悲剧为什么会发生，谁要负责，为什么情报没有提前发现。调查会看军队、情报和政府当时做了什么，有没有失误。大家想知道真相，不想被骗。",
      "以色列社会希望知道真相，防止悲剧再发生，让家人安心。艾森科特说，他会认真处理调查，让国家更团结，不隐瞒。说错了就改，错了就认。",
      "同时，以色列和巴勒斯坦问题还在继续，加沙人道情况很困难，很多人没有食物、水和药。孩子没饭吃，老人没药治，看着很心疼。",
      "国际社会希望以色列和巴勒斯坦通过和平方式解决问题，让中东和平。打仗没有赢家，谈判才有未来。大家都想安全过日子。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 15,
    judul: "曼城3比3战平切尔西，6个进球很精彩，冠军竞争更激烈",
    rubrik: "国际热门新闻",
    waktu: "2026年12月13日",
    ringkasan: "曼城在主场被切尔西3比3逼平，6个进球很精彩，英超冠军竞争更激烈",
    isi: [
      "伦敦 - 曼城在主场被切尔西3比3逼平，6个进球很精彩。比赛一开始，两队都打得很快，进攻很多。曼城先进球，切尔西马上追平，球迷大声欢呼。",
      "上下半场，进球一个接一个，球迷大声欢呼。切尔西教练恩佐·马雷斯卡说，他不想谈离开切尔西的事，只想专注比赛。曼城教练也说，球队表现很好，但防守要更好。",
      "6个进球让比赛成为本赛季最精彩的比赛之一。两队你来我往，没有人放弃。球迷说，这样的比赛才好看，值回票价。",
      "英超冠军竞争更激烈，曼城、切尔西、阿森纳和利物浦都有机会。每一场都很重要，输一场就可能掉名次。后面比赛会更拼。",
      "球迷希望后面比赛更精彩。大家一起看球，一起喊，一起开心。足球让大家连在一起。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 16,
    judul: "超过10万人在法国游行抗议生活费太高，加沙暴雨淹没帐篷",
    rubrik: "国际热门新闻",
    waktu: "2026年12月13日",
    ringkasan: "超过10万人在法国各地游行，抗议生活费用太高。在加沙，大雨淹没数万顶逃难帐篷",
    isi: [
      "巴黎 - 根据内政部消息，星期六超过10万人在法国各地游行，在最新抗议生活费用太高的行动中。民众要求食物价格更便宜，工资更好，政策更偏向普通百姓。",
      "游行在多个大城市和平举行，包括巴黎、里昂和马赛。警察维持游行秩序，没有大冲突。大家举牌子，唱歌，喊口号，声音很大。",
      "抗议是法国和欧洲多国近几个月类似行动的继续。食物、能源和房租价格上涨让很多家庭难以满足日常需要，很多人要兼职工作。打两份工还是不够花。",
      "在另一边，大雨已淹没加沙数万顶帐篷，根据联合国和援助机构消息。住在帐篷里的逃难民众要面对积水、泥泞和寒冷，没有干衣服和被子。孩子冷得发抖，老人咳嗽。",
      "援助机构提醒，这个情况会让健康危机更严重，特别是儿童和老人，容易生病。加沙情况和法国抗议显示，年底很多世界民众仍感受到经济和人道压力。大家都想生活好一点。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 17,
    judul: "美国麻疹死亡17例，疾控中心终于记录全部病例",
    rubrik: "国际热门新闻",
    waktu: "2026年12月13日",
    ringkasan: "美国疾控中心终于记录所有麻疹死亡病例，2026年总共17例，提醒家长带孩子打疫苗",
    isi: [
      "华盛顿 - 美国疾控中心终于记录所有麻疹死亡病例，2026年总共17例。麻疹是一种传染性很强的病，小孩容易感染，会发烧、出疹子、咳嗽，严重会死亡。",
      "以前，有些病例没有记录，现在全部记录了。专家说，麻疹可以通过疫苗预防，打疫苗很安全，很有效。疫苗用了很多年，效果很好。",
      "家长要带孩子去打疫苗，不要等到孩子生病。如果孩子出现发烧和疹子，要马上看医生，不要去学校，不要传染给别人。在家休息，多喝水。",
      "政府也加强宣传，让更多人知道疫苗的重要性。学校和医院都会提醒，电视和网上也有广告。大家一起打疫苗，病就少了。",
      "希望明年麻疹病例减少，没有孩子因为麻疹死亡。每个孩子都健康，家长才放心。打疫苗是爱孩子。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 18,
    judul: "比利时总理德韦弗辞职，因为预算问题一年多没解决",
    rubrik: "国际热门新闻",
    waktu: "2026年12月13日",
    ringkasan: "比利时总理德韦弗辞职，因为预算问题一年多没解决，政府内部有分歧",
    isi: [
      "布鲁塞尔 - 比利时总理德韦弗辞职，因为预算问题一年多没解决。比利时政府内部对预算有分歧，有的政党想要多花钱，有的想要少花钱，谈了很久没有结果。",
      "德韦弗说，他努力了，但不能继续。国王要找新总理，或者提前选举。大家都等着看谁来接这个担子。",
      "比利时是欧洲重要国家，首都布鲁塞尔有欧盟总部。很多欧洲大事都在这里谈。比利时乱，欧洲也受影响。",
      "预算问题影响公共服务、教育和医疗。钱不够，医院就缺人，学校就缺书。民众希望新政府快点成立，解决问题。",
      "欧洲其他国家也在看比利时，希望政治稳定。大家都想政府好好干活，百姓过好日子。",
    ],
    sumber: "声音新闻",
  },
  {
    id: 19,
    judul: "12.12大促销: 最高95%折扣，免邮100000盾",
    rubrik: "广告",
    waktu: "2026年12月13日",
    ringkasan: "12.12促销有最高95%折扣和100000盾免邮优惠，教你怎么用好优惠",
    isi: [
      "12.12促销有最高95%折扣和100000盾免邮优惠。顾客可以提前看优惠券、比较折扣前价格、选择可信店铺、利用免邮来省钱。先看好再买，不会吃亏。",
      "不要忘记看使用条件、优惠券有效期和预计送货时间，让货物准时到达。过期了就不能用了，要注意时间。",
      "促销包括多个类别，从服装、电子产品、家居用品到美容产品。衣服便宜，手机降价，家里用的也有。大家都想买。",
      "买之前要列清单，只买需要的东西，不要冲动。有好的计划，12.12购物可以更省钱，不浪费。冲动买，回家后悔。",
      "也可以和家人朋友一起买，凑免邮更划算。这是来自广告商的付费内容，不是编辑报道。广告内容由广告商负责。",
    ],
    sumber: "广告",
  },
  {
    id: 20,
    judul: "年底促销: 中小企业推广套餐只要150000盾",
    rubrik: "广告",
    waktu: "2026年12月13日",
    ringkasan: "给想让产品更出名的商家特别促销，在广告栏目展示7天，价格实惠",
    isi: [
      "这个套餐包括在广告栏目展示7天。广告商可以发送产品照片、介绍和联系电话。声音新闻团队会帮助写推广文字，让读者容易理解，吸引买家。",
      "这个套餐适合中小企业、食品卖家、服装、手工和本地服务，想让声音新闻读者认识。小店也能让很多人知道。",
      "价格实惠，产品可以让更多人知道，不用做复杂的广告。花150000盾，7天展示，很多人看，划算。",
      "年底是买东西的好时间，很多人找礼物和新产品。商家要准备好照片、价格和联系方式，让顾客容易联系。照片拍得好，卖得快。",
      "想了解更多，广告商可以通过本页联系方式联系声音新闻团队。这是来自广告商的付费内容，不是编辑报道。欢迎大家来问。",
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

function rubrikIcon(rubrik: Rubrik) {
  if (rubrik === "国内热门新闻") return "国";
  if (rubrik === "国际热门新闻") return "际";
  return "广";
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
        <div aria-hidden="true" className={`flex h-16 w-16 shrink-0 items-center justify-center text-[26px] font-black ${berita.rubrik === "广告" || berita.rubrik === "国内热门新闻" ? "bg-[var(--accent)] text-white" : "border-2 border-[var(--accent)] bg-black text-[var(--accent)]"}`}>
          {rubrikIcon(berita.rubrik)}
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
  const [tab, setTab] = useState<"全部" | Rubrik>("全部");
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

  const judulH1 = selected ? selected.judul : tab;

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
              <p className="truncate text-[11px] text-[var(--muted)]">今天热门新闻 - 2026年12月13日, 星期日</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="hidden rounded-sm bg-[var(--accent)] px-2 py-1 text-[11px] font-black tracking-wide sm:block">● 实时热门</span>
              <span className="text-[12px] text-[var(--muted)]">2026年12月13日, 星期日</span>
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
          {([["全部", "全部"], ["国内热门新闻", "国内热门新闻"], ["国际热门新闻", "国际热门新闻"], ["广告", "广告"]] as const).map(([nilai, label]) => (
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
            <div aria-hidden="true" className={`mt-3 flex h-24 items-center justify-center text-[56px] font-black ${selected.rubrik === "广告" || selected.rubrik === "国内热门新闻" ? "bg-[var(--accent)] text-white" : "border-4 border-[var(--accent)] bg-black text-[var(--accent)]"}`}>{rubrikIcon(selected.rubrik)}</div>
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
          <p className="text-[12px] text-[var(--muted)]">今天热门新闻 - 2026年12月13日, 星期日</p>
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
   