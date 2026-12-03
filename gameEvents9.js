// gameEvents9.js - 消费类事件（旅游、兴趣班、健身、购物、生活方式等小红书热门消费）

export const SPENDING_EVENTS = [
    // ===== 第一阶段 消费事件 =====
    {
        id: 'sp001', stage: 1,
        eventTitle: '✈️ 刷到一个免签攻略',
        background: '刷到"裸辞后去塞尔维亚免签穷游"帖子，5天人均才3000',
        dialog: { speaker: '小红书帖子', content: '塞尔维亚免签！红酒10块烤肉15管够🇷🇸 欧洲体验白菜价' },
        choices: [
            { text: '直接买机票飞贝尔格莱德🇷🇸', effects: { savings: -4500, anxiety: -12, toughness: 8, control: -5, health: 3 },
              conditionPenalty: { attr: 'health', op: '<', value: 30, extraEffects: { health: -10, savings: -1500, anxiety: 8 }, message: '🤒 第二天水土不服发烧语言不通折腾三天' } },
            { text: '攻略存收藏夹吃灰，说不定哪天就去了', effects: { control: 8, anxiety: 3, toughness: -3, savings: 0 } }
        ]
    },
    {
        id: 'sp002', stage: 1,
        eventTitle: '🧘 普拉提9.9体验课',
        background: '路过"9.9体验课"的普拉提工作室ins风装修',
        dialog: { speaker: '普拉提教练', content: '体验课9.9！裸辞正好有时间照顾身体🧘' },
        choices: [
            { text: '体验完当场冲50节年卡🔥', effects: { savings: -5800, anxiety: -5, health: 8, control: -3, toughness: 3 },
              specialMessage: '🧘 体态变好了但每月几千健身费让你纠结值不值' },
            { text: '微笑告别回家B站搜帕梅拉', effects: { control: 10, health: 3, anxiety: 3, toughness: -2 },
              specialMessage: '💰 免费教程在家铺瑜伽垫练省下5800够吃两月' }
        ]
    },
    {
        id: 'sp003', stage: 1,
        eventTitle: '🐱 路过宠物店没忍住',
        background: '宠物店暹罗猫蓝宝石眼盯着你，旁边西高地摇尾巴',
        dialog: { speaker: '宠物店店员', content: '暹罗猫粘人🐱西高地性格好🐶 都适合一个人在家的主人！' },
        choices: [
            { text: '爱上暹罗猫！2500买下+1500置办装备', effects: { savings: -4000, anxiety: -12, toughness: 5, control: -5, health: 3 },
              specialMessage: '🐱 暹罗猫赖腿上咕噜叫话特别多像小话痨。朋友说"找了个不花钱室友还暖床"' },
            { text: '被西高地萌到！3000买下+2000买装备', effects: { savings: -5000, anxiety: -12, toughness: 6, control: -5, health: 5 },
              specialMessage: '🐶 西高地满屋跑像会动棉花糖。每天早晚遛终于有规律作息' },
            { text: '先不养了，裸辞期养自己都费劲还是别祸害小动物了🙅', effects: { control: 5, anxiety: 3, toughness: 3 },
              skipPet: true,
              specialMessage: '🤔 理性告诉你现在养不起，但暹罗猫那双蓝眼睛回家还在脑海里转……等稳定了再说' }
        ]
    },
    {
        id: 'sp004', stage: 1,
        eventTitle: '🏺 景德镇陶艺班',
        background: '小红书推"裸辞去景德镇学陶艺"亲手做杯子',
        dialog: { speaker: '小红书博主', content: '景德镇7天陶艺🏺 亲手做套茶具比上班有意义！' },
        choices: [
            { text: '直奔景德镇7天陶艺班走起！', effects: { savings: -3500, anxiety: -8, toughness: 6, control: 3 },
              specialMessage: '🏺 做了十几个杯子没几个能用，但沾满泥土创作比写PPT爽万倍' },
            { text: '本地陶艺馆先体验198试水', effects: { savings: -198, anxiety: -3, control: 5, toughness: 2 } }
        ]
    },
    {
        id: 'sp005', stage: 1,
        eventTitle: '☕ 手冲咖啡入坑',
        background: '被种草手冲咖啡全套装备2000多',
        dialog: { speaker: '内心OS', content: '以前天天速溶瑞幸，现在要做真正懂咖啡的人☕' },
        choices: [
            { text: '全套手冲拿下再报拉花课自己当咖啡师', effects: { savings: -2500, anxiety: -6, control: 3, toughness: 3 },
              specialMessage: '☕ 每天磨豆手冲配阳光音乐，裸辞正确打开方式。花销比瑞幸9.9贵但仪式感无价' },
            { text: '瑞幸9.9缘分没断继续薅羊毛☕', effects: { control: 8, anxiety: 3, savings: 0, toughness: -2 } }
        ]
    },
    // ===== 第二阶段 消费事件 =====
    {
        id: 'sp006', stage: 2, minMonth: 3,
        eventTitle: '💳 手机弹了条消息',
        background: '手机突然弹出一条消费提醒，回头一看这个月好像买了不少东西',
        dialog: { speaker: '花呗提醒', content: '本月消费3847元超预算线请注意合理消费' },
        choices: [
            { text: '关花呗信用卡进入"现金生存模式"💳', effects: { control: 12, anxiety: 5, toughness: 5, savings: 0 },
              specialMessage: '💳 前两周手痒难受。一月后消费降40%——花呗才是最大陷阱' },
            { text: '偶尔放纵怎么了快乐第一生产力', effects: { savings: -2000, anxiety: -3, control: -8, toughness: -3 } }
        ]
    },
    {
        id: 'sp007', stage: 2,
        eventTitle: '🌶️ 长沙美食暴走',
        background: '朋友约去长沙三天，茶颜悦色橘子洲头文和友',
        dialog: { speaker: '朋友', content: '来长沙！茶颜费大厨炊烟……三天花不了多少！🌶️' },
        choices: [
            { text: '冲！说走就走长沙美食暴走🌶️', effects: { savings: -2500, anxiety: -10, toughness: 6, health: -3, control: -3 },
              specialMessage: '🌶️ 三天十几家店辣到胃疼快乐加倍。橘子洲头看夕阳，这自由上班花多少钱买不到' },
            { text: '先不去在家研究攻略馋着也快乐', effects: { anxiety: 5, control: 8, toughness: -4, savings: 0 } }
        ]
    },
    {
        id: 'sp008', stage: 2,
        eventTitle: '🥊 拳击体验课',
        background: '刷到"裸辞后学拳击打完沙袋整个人通畅"',
        dialog: { speaker: '拳击馆教练', content: '体验课99！比心理咨询管用🥊' },
        choices: [
            { text: '冲了！把对前公司怨气全打出来🥊', effects: { savings: -99, anxiety: -8, health: 5, toughness: 5 },
              specialMessage: '🥊 打完出汗前所未有爽！与其内耗不如打出来' },
            { text: '在家对枕头挥几拳效果差不多（并没有）', effects: { health: 3, control: 5, anxiety: 3, toughness: -2 } }
        ]
    },
    {
        id: 'sp009', stage: 2,
        eventTitle: '🎮 闲鱼刷到一个好价',
        background: '闲鱼二手Switch才1200裸辞正好玩塞尔达动森',
        dialog: { speaker: '内心OS', content: '上班想买没时间玩现在裸辞了……买！' },
        choices: [
            { text: '拿下！海拉鲁我来了🎮', effects: { savings: -1500, anxiety: -8, control: -5, health: -3, workHabit: -5 },
              specialMessage: '🎮 海拉鲁自由探索像裸辞的你——无拘无束偶尔迷茫。动森小岛比出租屋温馨' },
            { text: '加心愿单再看说不定过阵子不想了', effects: { control: 8, anxiety: 5, toughness: 3, savings: 0 } }
        ]
    },
    {
        id: 'sp010', stage: 2,
        eventTitle: '🌸 花艺体验课',
        background: '小红书推"裸辞后学花艺"别人插的花美得冒泡',
        dialog: { speaker: '花艺工作室', content: '零基础花艺🌸 168含花材花瓶教学带走花束！' },
        choices: [
            { text: '报名！插花发朋友圈收割点赞🌸', effects: { savings: -168, anxiety: -6, toughness: 4, control: 2 },
              specialMessage: '🌸 过程治愈修剪花像整理人生。评论"你裸辞后怎么变文艺了"' },
            { text: '花店29.9鲜花自己摆弄氛围感靠自己', effects: { savings: -30, anxiety: -3, control: 5, toughness: 2 } }
        ]
    },
    // ===== 第三阶段 消费事件 =====
    {
        id: 'sp011', stage: 3,
        eventTitle: '🏄 巴厘岛学冲浪',
        background: '决定去巴厘岛库塔学冲浪"裸辞后冲浪人生必做清单"',
        dialog: { speaker: '冲浪教练', content: '5天+民宿2500🏄 库塔浪适合新手很多裸辞学员爱上这里' },
        choices: [
            { text: '机票已订！印度洋浪里摔个痛快🏄', effects: { savings: -5500, anxiety: -15, toughness: 12, health: 5, control: -5, workHabit: -5 },
              conditionPenalty: { attr: 'health', op: '<', value: 30, extraEffects: { health: -12, savings: -2000, anxiety: 10 }, message: '🤕 体力不支被浪打翻呛海水扭伤腰诊所躺四天' },
              specialMessage: '🏄 站上浪板海风灌耳世界安静了。傍晚海边看日落理解"浪来了就冲"的裸辞哲学' },
            { text: '收藏夹里冲浪等身体钱包准备好', effects: { anxiety: 5, control: 8, toughness: -4, savings: 0 } }
        ]
    },
    {
        id: 'sp012', stage: 3,
        eventTitle: '🍰 烘焙入门课',
        background: '被种草烘焙入门课288学蛋糕面包',
        dialog: { speaker: '烘焙工作室', content: '零基础288🍰 3小时学戚风+曲奇材料全包！' },
        choices: [
            { text: '报了课又入烤箱全套家里弥漫黄油香🍰', effects: { savings: -1500, anxiety: -5, control: 5, health: -3, toughness: 3 },
              specialMessage: '🍰 戚风越做越好送人都夸。有人问能不能收费做生日蛋糕"兴趣变副业"可行' },
            { text: '想吃蛋糕直接买不用自己造轮子', effects: { control: 5, anxiety: 3, toughness: -2, savings: 0 } }
        ]
    },
    {
        id: 'sp013', stage: 3,
        eventTitle: '🇹🇭 清迈数字游民体验',
        background: '去清迈住一月体验数字游民月租+生活费3500',
        dialog: { speaker: '数字游民社群', content: '清迈全球TOP3！月租带泳池1500 pad thai 8块🇹🇭' },
        choices: [
            { text: '出发当一月数字游民🇹🇭', effects: { savings: -5000, anxiety: -12, toughness: 10, health: 3, control: -3, workHabit: -3 },
              conditionPenalty: { attr: 'health', op: '<', value: 30, extraEffects: { health: -10, savings: -2000, anxiety: 8 }, message: '🤮 夜市吃不干净的摊急性肠胃炎吊三天水' },
              specialMessage: '🇹🇭 自然醒咖啡馆看书逛夜市听live——不上班的生活方式真的存在' },
            { text: '放待办清单目前节奏也挺好', effects: { control: 8, anxiety: 5, toughness: -3, workHabit: 3 } }
        ]
    },
    {
        id: 'sp014', stage: 3,
        eventTitle: '🤿 涛岛考潜水证',
        background: '好多人裸辞后考潜水证"水下30分钟最接近自由"',
        dialog: { speaker: '潜水学校', content: 'PADI OW🤿 涛岛3天2800含教材装备4次潜水！' },
        choices: [
            { text: '飞涛岛考OW跟海龟同游✓🤿', effects: { savings: -6000, anxiety: -15, toughness: 12, health: 3, control: -4, workHabit: -5 },
              conditionPenalty: { attr: 'health', op: '<', value: 35, extraEffects: { health: -15, savings: -3000, anxiety: 12 }, message: '😰 耳压平衡失败耳膜穿孔送曼谷大医院大笔医疗费' },
              specialMessage: '🤿 海底看到珊瑚礁小丑鱼，听到呼吸声突然哭了——不是难过是太美了' },
            { text: '潜水证先欠着找搭子一起去更有意思', effects: { control: 8, anxiety: 5, toughness: -5, savings: 0 } }
        ]
    },
    {
        id: 'sp015', stage: 3,
        eventTitle: '🧗 攀岩体验',
        background: '朋友拉你攀岩"往上爬像在找新出路"',
        dialog: { speaker: '朋友', content: '攀岩体验88爬上去超有成就感🧗' },
        choices: [
            { text: '去了！手抖脚抖爬到顶全场我的BGM🧗', effects: { savings: -88, anxiety: -8, toughness: 8, health: 5, control: 3 },
              specialMessage: '🧗 登顶大喊全场鼓掌。教练说"第一次V3很有天赋"期待下次挑战' },
            { text: '我跟地心引力关系不错不想破坏', effects: { health: 3, anxiety: 3, control: 3, toughness: -2 } }
        ]
    },
    // ===== 第四阶段 消费事件 =====
    {
        id: 'sp016', stage: 4,
        eventTitle: '💡 花钱少了反而更快乐？',
        background: '消费观彻底变了——不追贵追需要适合才是最好',
        dialog: { speaker: '内心OS', content: '以前不看价格，现在精打细算，奇怪的是幸福感反而更高了' },
        choices: [
            { text: '写"裸辞后消费降级幸福升级"发小红书📝', effects: { savings: 1000, anxiety: -8, control: 10, toughness: 8, workHabit: -3 },
              specialMessage: '📝 2万赞！有品牌找你做"理性消费"种草合作' },
            { text: '默默享受"少即是多"的松弛感', effects: { anxiety: -5, toughness: 5, control: 5, health: 3 } }
        ]
    },
    {
        id: 'sp017', stage: 4,
        eventTitle: '⛷️ 北海道滑粉雪',
        background: '被种草北海道滑雪二世谷粉雪号称全球最好',
        dialog: { speaker: '小红书推荐', content: '二世谷粉雪绝了⛷️ 5天4晚6800含雪票装备温泉！' },
        choices: [
            { text: '冲了！飞北海道滑粉雪摔100次也学S弯⛷️', effects: { savings: -8000, anxiety: -12, toughness: 10, health: 5, control: -3, workHabit: -5 },
              conditionPenalty: { attr: 'health', op: '<', value: 30, extraEffects: { health: -15, savings: -3500, anxiety: 12 }, message: '🏥 第二天体力不支摔伤膝盖韧带花5000后三天只能看别人滑' },
              specialMessage: '⛷️ 粉雪轻如棉花摔不疼。露天温泉看漫天飞雪"活着真好"。居酒屋跟大叔聊人生' },
            { text: '看纪录片先过瘾身体钱包说了算', effects: { control: 8, anxiety: 5, toughness: -3, health: 2 } }
        ]
    },
    {
        id: 'sp018', stage: 4,
        eventTitle: '🗾 带爸妈日本看樱花',
        background: '爸妈一直想去日本看樱花上班总没时间带',
        dialog: { speaker: '内心OS', content: '爸妈想看富士山樱花，以前总说没时间，裸辞了再不去真来不及了' },
        choices: [
            { text: '订三人日本7日游爸妈樱花梦今年圆了🗾', effects: { savings: -15000, anxiety: -15, toughness: 12, health: 5, control: -5 },
              conditionPenalty: { attr: 'health', op: '<', value: 25, extraEffects: { health: -10, savings: -2000, anxiety: 10 }, message: '😓 京都暴走一天晕倒花见小路本来带爸妈玩反被他们照顾' },
              specialMessage: '🗾 妈妈浅草寺笑得像小姑娘，爸爸富士山前红了眼说"这辈子值了"。人生最值的消费' },
            { text: '跟爸妈约好先记着攒够钱就出发', effects: { anxiety: 8, toughness: -5, control: 5, health: -2 } }
        ]
    },
    {
        id: 'sp019', stage: 4,
        eventTitle: '⛺ 轻户外露营',
        background: '新趋势"轻户外露营"帐篷炉子草地周末逃离城市',
        dialog: { speaker: '露营装备店', content: '新手全套899帐篷+防潮垫+炉头+锅具够用两年⛺' },
        choices: [
            { text: '全套拿下周末约朋友山里见⛺', effects: { savings: -1200, anxiety: -10, toughness: 8, health: 5, control: 3 },
              specialMessage: '⛺ 星空下烤棉花糖朋友问"裸辞后悔吗"你说"不后悔至少学会山里烤肉"笑成一团' },
            { text: '公园铺野餐垫也很chill没必要装备党', effects: { savings: -50, anxiety: -3, control: 5, health: 3, toughness: 2 } }
        ]
    },
    {
        id: 'sp020', stage: 4,
        eventTitle: '📊 这一年的钱都花哪了？',
        background: '裸辞快一年回顾消费清单每一笔都是"活过"的证明',
        dialog: { speaker: '内心OS', content: '上班赚多花无感裸辞赚少花明白。消费意义不在金额在值不值' },
        choices: [
            { text: '做"裸辞消费复盘"看哪些值哪些冤📊', effects: { control: 12, toughness: 10, anxiety: -10, savings: 0, health: 3 },
              specialMessage: '📊 最值：带爸妈旅游+冲浪+养猫。最不值：焦虑冲动购物。学会"只为心动买单"' },
            { text: '花都花了人生用来体验不是算账😌', effects: { toughness: 8, anxiety: -5, control: -3, savings: -500 },
              specialMessage: '😌 人生不是账本。旅途日落浪板颤抖猫咪打呼——上班花再多钱买不到' }
        ]
    },
    // ===== 网球消费事件 =====
    {
        id: 'sp021', stage: 1,
        eventTitle: '🎾 网球体验课',
        background: '小红书全是"郑钦文同款网球体验"9.9刷屏终于能试"中产运动"',
        dialog: { speaker: '网球馆教练', content: '9.9体验课🎾 郑钦文拿冠军后来学的人暴增趁还有名额！' },
        choices: [
            { text: '体验完冲20节私教郑钦文看了都说好🎾', effects: { savings: -4000, anxiety: -8, health: 8, toughness: 5, control: -5 },
              specialMessage: '🎾 正手稳了反手能打直线教练说有天赋，心里已在幻想自己是郑钦文了' },
            { text: '闲鱼淘二手球拍找面墙"野生训练"', effects: { savings: -200, health: 5, control: 8, anxiety: 3, toughness: 3 },
              specialMessage: '💰 公园免费练习墙，每天打一小时，还认识几个裸辞"野球友"' }
        ]
    },
    // ===== 旅游类消费事件 =====
    {
        id: 'et001', stage: 2,
        eventTitle: '🌴 巴厘岛说走就走',
        background: '闷得慌刷到巴厘岛特价机票想说走就走',
        dialog: { speaker: '内心OS', content: '蓝梦岛乌布梯田海神庙……上班根本没时间去' },
        choices: [
            { text: '买票！巴厘岛说走就走才叫旅行', effects: { savings: -4000, anxiety: -12, toughness: 8, control: -3 },
              conditionPenalty: { attr: 'health', op: '<', value: 30, extraEffects: { health: -12, savings: -2000, anxiety: 10 }, message: '🤮 第二天上吐下泻确诊"巴厘肚"住院一周' } },
            { text: '放愿望清单先在家"精神度假"', effects: { control: 8, anxiety: 5, toughness: -3, health: 3 } }
        ]
    },
    {
        id: 'et002', stage: 3,
        eventTitle: '🇹🇭 东南亚穷游',
        background: '朋友约东南亚穷游人均3000玩一周',
        dialog: { speaker: '朋友', content: '清迈超便宜吃住行3000花不完！' },
        choices: [
            { text: '走！3000买不了吃亏买不了上当', effects: { savings: -3000, anxiety: -10, toughness: 10, control: -4 },
              conditionPenalty: { attr: 'health', op: '<', value: 30, extraEffects: { health: -10, savings: -3500, anxiety: 8, control: -5 }, message: '🏥 第三天急性肠胃炎送医打三天点滴旅行泡汤' } },
            { text: '先不凑热闹一个人在家也挺自在', effects: { anxiety: 5, control: 5, health: 5, toughness: -4 } }
        ]
    },
    {
        id: 'et003', stage: 2,
        eventTitle: '🏔️ 川西自驾318',
        background: '看到川西自驾攻略稻城亚丁色达理塘心痒痒',
        dialog: { speaker: '内心OS', content: '丁真故乡理塘318国道一生必去一次' },
        choices: [
            { text: '租车出发！318+稻城亚丁热血公路片主角是我', effects: { savings: -3500, anxiety: -10, toughness: 8, workHabit: -5 },
              conditionPenalty: { attr: 'health', op: '<', value: 35, extraEffects: { health: -15, savings: -3000, anxiety: 12 }, message: '😵 高原反应晕倒被藏民送医输氧三天差点交代在4000米' } },
            { text: '高原等身体好再去先看纪录片解馋', effects: { control: 8, health: 5, anxiety: 3, toughness: -3 } }
        ]
    },
    {
        id: 'et004', stage: 3,
        eventTitle: '🏔️ 尼泊尔灵魂放飞',
        background: '刷到"裸辞去尼泊尔住一月3000"博卡拉雪山瑜伽滑翔伞',
        dialog: { speaker: '小红书博主', content: '尼泊尔物价超低！青旅30/晚滑翔伞400裸辞天堂🏔️' },
        choices: [
            { text: '飞加德满都！雪山瑜伽+滑翔伞灵魂放飞🏔️', effects: { savings: -4500, anxiety: -15, toughness: 12, workHabit: -8 },
              conditionPenalty: { attr: 'health', op: '<', value: 35, extraEffects: { health: -12, savings: -2000, anxiety: 12 }, message: '🤢 水土不服严重腹泻当地条件有限折腾一周' } },
            { text: '附近找冥想课不一定飞那么远', effects: { anxiety: -5, toughness: 5, control: 5, health: 3 } }
        ]
    },
    {
        id: 'et005', stage: 4,
        eventTitle: '🇬🇪 格鲁吉亚旅居',
        background: '刷到"格鲁吉亚旅居一月4000"红酒5块饺子3块雪山教堂',
        dialog: { speaker: '旅居博主', content: '格鲁吉亚免签！红酒5块饺子3块🇬🇪 裸辞来赚到' },
        choices: [
            { text: '飞第比利斯！5块红酒和雪山教堂等我🇬🇪', effects: { savings: -6000, anxiety: -15, toughness: 10, health: 3 },
              conditionPenalty: { attr: 'health', op: '<', value: 25, extraEffects: { health: -10, savings: -3500, anxiety: 10 }, message: '🤒 自然酒喝多加长途跋涉高烧不退语言不通住院三天' } },
            { text: '先买瓶格鲁吉亚红酒在家"云旅居"', effects: { control: 8, anxiety: 5, health: 5, toughness: -5 } }
        ]
    },
    {
        id: 'et006', stage: 1,
        eventTitle: '🏜️ 摩洛哥沙漠公主',
        background: '小红书全是"裸辞后去摩洛哥当沙漠公主"免签直飞',
        dialog: { speaker: '小红书帖子', content: '摩洛哥免签！撒哈拉看银河骑骆驼住帐篷沙漠公主7天4000！' },
        choices: [
            { text: '飞卡萨布兰卡！撒哈拉星空骆驼等我沙漠公主！', effects: { savings: -5000, anxiety: -12, toughness: 10, control: -4, health: 2 },
              conditionPenalty: { attr: 'health', op: '<', value: 30, extraEffects: { health: -10, savings: -1800, anxiety: 10 }, message: '🥵 撒哈拉50度中暑昏倒骆驼背上送诊所躺两天' },
              specialMessage: '🏜️ 关手机看到此生最震撼星空银河肉眼可见。篝火旁柏柏尔人打鼓理解了"生活在别处"' },
            { text: '摩洛哥先收藏国内也有沙漠可体验', effects: { control: 6, anxiety: 3, toughness: -2, savings: 0 } }
        ]
    },
    {
        id: 'et007', stage: 2,
        eventTitle: '🇵🇹 里斯本蛋挞之旅',
        background: '刷到"裸辞去里斯本住一月"物价西欧最低蛋挞5毛',
        dialog: { speaker: '数字游民博主', content: '里斯本月租3000 espresso 3块蛋挞5毛🇵🇹 听fado哭了三次' },
        choices: [
            { text: '飞里斯本！28路电车+蛋挞+法朵欧洲穷游天花板🇵🇹', effects: { savings: -7000, anxiety: -15, toughness: 10, health: 3, control: -3, workHabit: -5 },
              conditionPenalty: { attr: 'health', op: '<', value: 30, extraEffects: { health: -10, savings: -2500, anxiety: 9 }, message: '🤒 暴走三天膝盖发炎老城全是坡酒店躺一周' },
              specialMessage: '🇵🇹 老城酒馆老太太唱法朵虽听不懂泪莫名落下。贝伦塔旁吃蛋挞"什么都不做也幸福"' },
            { text: '在家听法朵配蛋挞零成本精神旅行', effects: { control: 7, anxiety: 4, toughness: -3, savings: 0 } }
        ]
    },
    {
        id: 'et008', stage: 3,
        eventTitle: '🇲🇽 坎昆加勒比海',
        background: '朋友推荐墨西哥坎昆加勒比海+玛雅金字塔+天坑游泳',
        dialog: { speaker: '朋友', content: '坎昆绝了！海水蓝到假天坑太震撼🇲🇽 特价3000往返！' },
        choices: [
            { text: '抢特价！加勒比海+玛雅+天坑这辈子值了🇲🇽', effects: { savings: -7000, anxiety: -15, toughness: 12, health: 3, control: -4, workHabit: -5 },
              conditionPenalty: { attr: 'health', op: '<', value: 32, extraEffects: { health: -12, savings: -3000, anxiety: 11 }, message: '🤢 路边taco严重食物中毒医疗费贵到离谱' },
              specialMessage: '🌊 跳进天坑阳光射入碧绿水面，水下千年钟乳石像秘密花园。玛雅金字塔前觉得裸辞焦虑个啥' },
            { text: '墨西哥先放放等找到搭子一起去', effects: { control: 7, anxiety: 5, toughness: -3, savings: 0 } }
        ]
    },
    {
        id: 'et009', stage: 2,
        eventTitle: '🎈 土耳其热气球',
        background: '刷到"裸辞去土耳其坐热气球"卡帕多奇亚+蓝色清真寺免签',
        dialog: { speaker: '小红书帖子', content: '土耳其免签！热气球800🎈 烤肉卷10块10天6000！' },
        choices: [
            { text: '飞伊斯坦布尔！热气球+清真寺+棉花堡🎈', effects: { savings: -6500, anxiety: -15, toughness: 10, health: 2, control: -3, workHabit: -5 },
              conditionPenalty: { attr: 'health', op: '<', value: 32, extraEffects: { health: -10, savings: -2000, anxiety: 10 }, message: '🤮 大巴扎不干净小吃严重腹泻酒店躺四天' },
              specialMessage: '🎈 凌晨4点几百热气球同时升空阳光照亮山谷泪夺眶出。大巴扎砍价大叔请喝三杯红茶' },
            { text: '先看vlog过瘾免签不会过期', effects: { control: 7, anxiety: 5, toughness: -3, savings: 0 } }
        ]
    },
    {
        id: 'et010', stage: 4,
        eventTitle: '🇳🇿 新西兰南岛自驾',
        background: '一直想去新西兰自驾南岛冰川星空蹦极"地球最像天堂"',
        dialog: { speaker: '旅行社', content: '南岛15天自驾🇳🇿 机票+房车+营地12000！冰川银河蹦极！' },
        choices: [
            { text: '订了！房车自驾南岛🇳🇿', effects: { savings: -9000, anxiety: -15, toughness: 12, health: 5, control: -3 },
              conditionPenalty: { attr: 'health', op: '<', value: 28, extraEffects: { health: -12, savings: -3500, anxiety: 11 }, message: '🏔️ 冰川徒步半路放弃疲劳驾驶差点出事小镇休整一周' },
              specialMessage: '🇳🇿 特卡波湖银河倒映湖面。皇后镇蹦极大喊"我不后悔裸辞！"回荡峡谷。最贵也最值' },
            { text: '放人生清单慢慢来先看《魔戒》取景地', effects: { control: 8, anxiety: 5, toughness: -4, savings: 0 } }
        ]
    },
    {
        id: 'et011', stage: 3,
        eventTitle: '❄️ 冰岛看极光',
        background: '小红书"裸辞去冰岛看极光"蓝湖黑沙滩冰川泻湖"地球尽头"',
        dialog: { speaker: '小红书帖子', content: '冰岛一辈子去一次❄️ 蓝湖泡着看极光黑沙滩像外星球！7天15000' },
        choices: [
            { text: '冲了！蓝湖+极光+黑沙滩去地球尽头❄️', effects: { savings: -10000, anxiety: -18, toughness: 12, health: 3, control: -5, workHabit: -5 },
              conditionPenalty: { attr: 'health', op: '<', value: 30, extraEffects: { health: -12, savings: -3500, anxiety: 12 }, message: '🥶 冰岛太冷感冒转肺炎医院五天医疗费贵到怀疑人生' },
              specialMessage: '🇮🇸 千年蓝冰漂浮时间静止。极光绿色光带天空舞动激动大叫。黑沙滩面朝大西洋：人生至少一次' },
            { text: '放终极梦想清单攒够钱和勇气一起去', effects: { control: 10, anxiety: 5, toughness: -5, savings: 0 } }
        ]
    },
    // ===== 衣食住行消费事件 =====
    {
        id: 'sp025', stage: 1,
        eventTitle: '👕 衣柜大换血',
        background: '整理衣柜全是黑白灰通勤装一件喜欢的都没',
        dialog: { speaker: '内心OS', content: '以前穿得像NPC现在终于可以穿喜欢的了！' },
        choices: [
            { text: '疯狂下单！彩色卫衣工装裤衣柜大换血👕', effects: { savings: -2500, anxiety: -8, workHabit: -8, toughness: 3, control: -3 },
              specialMessage: '👕 穿花花绿绿出门邻居没认出。朋友说"以前你看着像机器人"' },
            { text: '不上班穿睡衣就是正装需要再买', effects: { control: 8, anxiety: 3, workHabit: -3, toughness: -2 } }
        ]
    },
    {
        id: 'sp027', stage: 3,
        eventTitle: '👔 裤子突然不合身了',
        background: '换季体重变了之前衣服穿不了得买新的',
        dialog: { speaker: '内心OS', content: '裤子太紧太松不能天天穿睡衣出门吧' },
        choices: [
            { text: '优衣库基础款简单百搭质量能打👔', effects: { savings: -800, control: 5, anxiety: -3, health: 2, toughness: 2 },
              specialMessage: '👔 优衣库裸辞人好朋友——基础亲民能打。理解了"消费降级品质不降级"' },
            { text: '闲鱼淘九成新好货加起来才150', effects: { savings: -150, control: 10, anxiety: 3, toughness: 3 } }
        ]
    },
    {
        id: 'sp028', stage: 1,
        eventTitle: '🍣 Omakase犒劳自己',
        background: '被种草人均400 Omakase"吃一次回不去"',
        dialog: { speaker: '小红书帖子', content: '裸辞犒劳自己Omakase🍣 金枪鱼大腩入口即化人生圆满！' },
        choices: [
            { text: '预约！一人吧台看师傅现握仪式感拉满🍣', effects: { savings: -400, anxiety: -8, toughness: 5, control: -3, health: 2 },
              specialMessage: '🍣 师傅问做啥你笑说"自由职业"。400够一周外卖但偶尔犒劳也必要' },
            { text: '自己买食材在家研究B站都有教程', effects: { control: 8, anxiety: 3, toughness: -2, savings: -30 } }
        ]
    },
    {
        id: 'sp029', stage: 2, minMonth: 3,
        eventTitle: '🥬 菜市场烟火气',
        background: '精打细算发现菜市场比超市便宜太多还能砍价',
        dialog: { speaker: '菜市场大妈', content: '又来啦？茄子刚到给你便宜两毛！' },
        choices: [
            { text: '每天逛菜市场跟大妈学砍价感受烟火气🥬', effects: { control: 8, health: 5, anxiety: -5, toughness: 3, workHabit: 3 },
              specialMessage: '🥬 烟火气比写字楼好闻万倍。卖鱼大叔说"别卷了开心最重要"——被大叔治愈' },
            { text: '早起太难继续预制菜凑合', effects: { savings: -300, health: -3, anxiety: 3, control: -3 } }
        ]
    },
    {
        id: 'sp030', stage: 3,
        eventTitle: '🍳 私房菜接单',
        background: '厨艺越来越好朋友说比餐厅好吃有人问能不能接单',
        dialog: { speaker: '朋友', content: '你水平可以开私房菜馆了！酸菜鱼我现在还回味！' },
        choices: [
            { text: '小红书发做菜过程朋友圈接几单私房菜🍳', effects: { savings: 2000, control: 8, anxiety: -5, health: -3, toughness: 5 },
              specialMessage: '🍳 口碑传开了"你裸辞后厨艺比上班时人精多了"——裸辞也能开新技能树' },
            { text: '做饭是仪式感保持纯粹快乐', effects: { anxiety: -3, toughness: 3, control: 3, health: 2 } }
        ]
    },
    {
        id: 'sp031', stage: 4,
        eventTitle: '🎬 裸辞厨房账号',
        background: '从只会煮泡面变朋友圈"美食博主"考虑做成事业',
        dialog: { speaker: '内心OS', content: '做饭从生存技能变最大爱好能不能靠这吃饭？' },
        choices: [
            { text: '开美食账号"裸辞厨房"系列更起来🎬', effects: { savings: 3000, control: 10, anxiety: -8, toughness: 8, health: -3 },
              specialMessage: '🎬 "打工人外卖吃不起裸辞人在家做米其林"引发共鸣。广告+接单快赶上以前工资' },
            { text: '做饭就是爱好变KPI就没意思了', effects: { anxiety: -5, toughness: 5, control: 3, health: 3 } }
        ]
    },
    {
        id: 'sp032', stage: 2, minMonth: 3,
        eventTitle: '🏠 阳光照进出租屋的可能',
        background: '出租屋越来越压抑采光差隔音差楼上天天吵',
        dialog: { speaker: '内心OS', content: '上班回来就睡无所谓，天天在家住的环境太重要了' },
        choices: [
            { text: '找了采光好大阳台新房月租贵800但心情值🏠', effects: { savings: -3000, anxiety: -10, health: 5, control: 3, toughness: 3 },
              specialMessage: '🏠 朝南大阳台阳光泡茶发呆这才是裸辞该有的。居住品质不能妥协' },
            { text: '能住就行把钱花体验上比房租有意思', effects: { control: 8, anxiety: 5, health: -3, toughness: -3 } }
        ]
    },
    {
        id: 'sp033', stage: 3,
        eventTitle: '🏘️ 裸辞搭子合租',
        background: '一个人租房太贵朋友也裸辞了要不合租',
        dialog: { speaker: '朋友', content: '我也裸辞了合租一人一间加大客厅便宜一半！' },
        choices: [
            { text: '两居室合租客厅变共享工作区裸辞搭子🏘️', effects: { savings: 2000, anxiety: -8, toughness: 5, control: 3, health: 3 },
              specialMessage: '🏘️ 一起做饭运动吐槽焦虑，白板写满规划和打气的话，"裸辞搭子"的意义' },
            { text: '好不容易独居自由享受一个人空间', effects: { control: 5, anxiety: 3, toughness: -3, health: -2 } }
        ]
    },
    {
        id: 'sp034', stage: 1,
        eventTitle: '🚲 闲鱼淘二手自行车',
        background: '不用挤地铁了但出门还得花钱闲鱼有二手自行车',
        dialog: { speaker: '闲鱼卖家', content: '捷安特骑了三次500卖！裸辞骑车又健身又省钱🚲' },
        choices: [
            { text: '买了！出门全靠蹬城市风驰电掣🚲', effects: { savings: -500, health: 8, anxiety: -5, control: 5, toughness: 3 },
              specialMessage: '🚲 骑车发现好多风景——胡同猫公园早操大爷桥上日落' },
            { text: '共享单车1.5随骑随停更灵活', effects: { control: 5, savings: 0, anxiety: 2, toughness: -2 } }
        ]
    },
    {
        id: 'sp036', stage: 4,
        eventTitle: '🛵 小电驴自由',
        background: '刷到"裸辞买小电驴通勤范围扩10倍"新国标2000',
        dialog: { speaker: '电动车店老板', content: '续航60公里上牌合法！比打车省太多🛵' },
        choices: [
            { text: '买辆小电驴活动半径3扩到15公里🛵', effects: { savings: -2000, health: 3, anxiety: -5, control: 5, toughness: 5 },
              specialMessage: '🛵 骑着穿梭城市太爽风吹头发想去哪去哪。甚至骑到30公里外山脚看日落' },
            { text: '继续骑自行车走路低碳出行也是态度', effects: { control: 5, anxiety: 3, toughness: -2, health: 3 } }
        ]
    },
    // ===== 宠物消费事件 =====
    {
        id: 'pet001', stage: 1,
        eventTitle: '🐾 养宠第一周混乱',
        background: '养宠第一周：暹罗猫凌晨3点嚎叫，西高地把拖鞋咬碎',
        dialog: { speaker: '宠物群群友', content: '暹罗话痨半夜叫正常🐱 西高地幼犬拆家能手🐶 买喂食器磨牙棒！' },
        choices: [
            { text: '全套装备——喂食器玩具磨牙棒摄像头🎮', effects: { savings: -1200, anxiety: -5, toughness: 3, control: 3, health: 2 },
              specialMessage: '🎮 喂食器后半夜不叫了，磨牙棒后不咬了。摄像头看白天：暹罗猫霸键盘，西高地对门等你，心化了' },
            { text: '纸箱旧袜子自制玩具省钱也是创造力🧶', effects: { savings: -50, control: 8, anxiety: 3, toughness: 5, health: 2 },
              specialMessage: '🧶 旧T恤编绳纸箱挖洞玩得比买的开心——宠物快乐阈值很低跟裸辞的你一样' }
        ]
    },
    {
        id: 'pet002', stage: 1,
        eventTitle: '💉 宠物第一次体检',
        background: '第一次体检疫苗，宠物医院价格让你倒吸凉气',
        dialog: { speaker: '宠物医生', content: '幼宠三针疫苗才能出门！体检+疫苗+驱虫800-1200🏥' },
        choices: [
            { text: '乖乖做全套毛孩子健康不能赌💉', effects: { savings: -1000, anxiety: -3, health: 3, control: 3, toughness: 3 },
              specialMessage: '💉 医生说很健康松口气。出医院暹罗猫嗷嗷叫西高地缩成团"打完针请你们吃罐头"' },
            { text: '网上买疫苗自己打省钱需要勇气', effects: { savings: -200, control: 5, anxiety: 5, health: -2, toughness: 3 },
              specialMessage: '💊 省几百但过程惊心——暹罗猫一针嗷了差点挠脸，西高地吓尿了。下次还是去医院……' }
        ]
    },
    {
        id: 'pet003', stage: 2,
        eventTitle: '💸 毛孩子比你吃得好？',
        background: '养宠两月算账，猫粮狗粮猫砂零食驱虫，月至少800',
        dialog: { speaker: '内心OS', content: '月光宠物800比我吃饭还贵……但看它们开心舍不得省' },
        choices: [
            { text: '研究平替+自制零食月花砍到400💡', effects: { savings: -400, control: 10, anxiety: -5, toughness: 5, health: 2 },
              specialMessage: '💡 发了"裸辞养宠省钱攻略"获赞3000+评论"求生欲好强"' },
            { text: '它们是家人该花不省继续品牌粮伺候', effects: { savings: -800, anxiety: 5, control: -5, toughness: 3, health: 3 },
              specialMessage: '🛒 宠物吃得比你好，朋友说"你裸辞了但猫/狗没裸辞啊"' }
        ]
    },
    {
        id: 'pet004', stage: 2,
        eventTitle: '🚨 半夜两点毛孩子不对劲',
        background: '半夜两点宠物不对劲——暹罗猫一直呕吐，西高地拉血便发抖',
        dialog: { speaker: '急诊宠物医生', content: '别慌先做血常规B超排除误食和细小🚨' },
        choices: [
            { text: '抱着冲24小时急诊花多少都行只要没事🏥', effects: { savings: -2500, anxiety: 8, toughness: 5, control: -5, health: -3 },
              specialMessage: '🏥 查出暹罗猫吞橡皮筋/西高地吃巧克力中毒。住院时可怜眼神让你红了眼——2500不算啥平安就好' },
            { text: '先冷静观察一晚喂益生菌明天再说', effects: { savings: 0, anxiety: 12, health: -5, toughness: -3, control: 3 },
              specialMessage: '😰 一晚没睡，每半小时就看。好在第二天好转，但后怕——开始考虑宠物医疗险' }
        ]
    },
    {
        id: 'pet005', stage: 3,
        eventTitle: '🌅 毛孩子治愈生活',
        background: '养宠四五月，完全融入生活。暹罗猫6点踩脸，西高地催遛弯，作息变规律了',
        dialog: { speaker: '朋友', content: '你气色好好是不是找到工作了？' },
        choices: [
            { text: '感谢毛孩子！每天遛狗陪猫是最重要的事🌅', effects: { health: 8, anxiety: -8, toughness: 5, control: 5, workHabit: 3 },
              specialMessage: '🌅 每天被踩醒或舔醒然后遛狗逗猫"裸辞后反而比上班更健康"都是宠物功劳' },
            { text: '规律是好但有时被拴住了出远门走不开', effects: { anxiety: 5, toughness: -3, control: 3, health: 3 },
              specialMessage: '🔗 朋友约旅行犹豫——寄养100/天，找朋友怕麻烦。"甜蜜负担"深刻体会' }
        ]
    },
    {
        id: 'pet006', stage: 3,
        eventTitle: '📱 宠物视频意外走红',
        background: '发条宠物日常视频一夜播放10万+',
        dialog: { speaker: '小红书粉丝', content: '暹罗猫蓝眼睛绝了🐱 / 西高地笑脸治愈🐶 多更新每天想看！' },
        choices: [
            { text: '认真运营宠物账号每天更新让它们"养家"📱', effects: { savings: 1500, anxiety: -10, toughness: 8, control: 5, workHabit: -3 },
              specialMessage: '📱 "裸辞铲屎官"有品牌找测评一条500-1000。对它们说"终于开始养家了"' },
            { text: '偶尔发就好不为流量打扰它们生活🤗', effects: { anxiety: -5, toughness: 5, control: 5, health: 3 },
              specialMessage: '🤗 只在自然可爱时拍，不为流量摆拍。养它们为陪伴不为赚钱，初心要守' }
        ]
    },
    {
        id: 'pet007', stage: 4,
        eventTitle: '💻 毛孩子的分离焦虑测试',
        background: '快重新工作了，但上班没时间陪它们——暹罗分离焦虑，西高地要遛',
        dialog: { speaker: '内心OS', content: '上班后暹罗猫天天叫？西高地没人遛拆家？不想让它们不开心' },
        choices: [
            { text: '找工作加条件能远程或弹性工作毛孩子都要💻', effects: { control: 8, anxiety: -5, toughness: 5, workHabit: 5, health: 3 },
              specialMessage: '💻 面试坦诚说原因面试官"我也养猫完全理解"——拿到每周去两天的offer' },
            { text: '提前买摄像头喂食器拜托邻居帮忙📹', effects: { savings: -500, control: 5, anxiety: 5, toughness: 3, workHabit: 8 },
              specialMessage: '📹 上班每小时看摄像头，下班它们扑过来再累也值' }
        ]
    },
    {
        id: 'pet008', stage: 4,
        eventTitle: '🐾 毛孩子是最好搭档',
        background: '裸辞快一年，它们是最重要陪伴。焦虑时抱着哭，开心时带它们撒欢',
        dialog: { speaker: '内心OS', content: '没它们这一年会不会特别孤独？它们不只是宠物，是裸辞路上最好搭档' },
        choices: [
            { text: '写"裸辞这一年是毛孩子救了我"发小红书📝', effects: { anxiety: -12, toughness: 12, health: 5, control: 5 },
              specialMessage: '📝 3万赞评论哭成片"裸辞最孤独时只有猫狗不问你什么时候找工作"' },
            { text: '什么都不说我和它的默契只有我们知道🐾', effects: { anxiety: -8, toughness: 8, health: 3, control: 3 },
              specialMessage: '🐾 暹罗猫趴肚子打呼西高地头搁腿上打盹。窗外灯光屋里呼吸声——裸辞最对的决定' }
        ]
    },
    // ===== 脱口秀入口事件 =====
    {
        id: 'sp037', stage: 1,
        eventTitle: '🎤 脱口秀拼盘',
        background: '脱口秀拼盘59.9"笑到肚子疼比心理咨询便宜"',
        dialog: { speaker: '脱口秀主持人', content: '接下来这位以前大厂裸辞后讲脱口秀——给掌声🎤' },
        choices: [
            { text: '去了！第一排笑两小时散场加了微信🎤', effects: { savings: -200, anxiety: -10, toughness: 8, control: -3, health: 3 },
              specialMessage: '🎤 领导奇葩操作加班崩溃跟妈妈解释"自由职业"全场笑翻。他说"来试试开放麦周三30块"' },
            { text: '59.9也是钱B站免费看到饱', effects: { control: 8, anxiety: -3, toughness: 3, savings: 0 },
              specialMessage: '📱 弹幕说"社畜看脱口秀最便宜心理咨询"不过隔屏幕差点意思' }
        ]
    },
    // ===== 小红书1个赞裸辞事件（普通随机事件） =====
    {
        id: 'sp039', stage: 1,
        eventTitle: '👍 1个赞就裸辞',
        background: '深夜刷小红书，看到一条帖子：「收到1个赞，我裸辞了」——那个赞还是自己点的',
        dialog: { speaker: '小红书热评', content: '笑死😂 1个赞就裸辞？姐妹你的行动力让收藏200条攻略没动的我羞愧！' },
        choices: [
            { text: '笑死转发前同事：看人家的勇气！', effects: { anxiety: -8, toughness: 6, workHabit: -4, control: -2 },
              specialMessage: '📱 前同事回："她1个赞就辞了我年终奖到手才敢"。热评："攒100赞再裸辞——预计2万年"' },
            { text: '等等这不就是我？我裸辞前也没多少赞……', effects: { anxiety: 8, toughness: -3, control: 3, workHabit: 3 },
              specialMessage: '😭 翻了自己裸辞那条笔记——3个赞，2个是妈和闺蜜点的。但有条留言"加油姐妹"，莫名被暖到' },
            { text: '评论区分享自己的裸辞故事：\"我比你多2个赞，但一样勇敢\"', effects: { toughness: 8, anxiety: -5, control: 5, workHabit: -3 },
              specialMessage: '✍️ 评论被顶到热评！博主回复："咱俩加一起3个赞但拥有全世界的自由❤️" 涨了50粉暖暖的' }
        ]
    }
];