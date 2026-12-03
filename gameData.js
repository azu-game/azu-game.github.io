// gameData.js - 裸辞模拟器核心数据（按月制 v6.0 - 平衡调整版）

// ========== 属性定义 ==========
export const ATTR_CONFIG = {
    savings: { name: '存款', icon: '💰', color: 'savings', unit: '元', isNegative: false, initValue: 40000, isMoney: true },
    health: { name: '健康度', icon: '❤️', color: 'health', unit: '', isNegative: false, initValue: 45 },
    control: { name: '生活掌控力', icon: '🎯', color: 'control', unit: '', isNegative: false, initValue: 30 },
    toughness: { name: '情绪钝感力', icon: '🛡️', color: 'toughness', unit: '', isNegative: false, initValue: 30 },
    anxiety: { name: '精神内耗度', icon: '🌀', color: 'anxiety', unit: '', isNegative: true, initValue: 45 },
    workHabit: { name: '班味儿残留度', icon: '👔', color: 'work-habit', unit: '', isNegative: true, initValue: 45 }
};

// ========== 裸辞姿势（开场初始属性选择 - 按月制v6.0平衡版） ==========
export const RESIGN_STYLES = [
    {
        id: 'hardcore',
        name: '量子波动式硬刚',
        dialog: '不是怕坐牢，早攮死你了',
        attrs: { savings: 40000, health: 45, control: 35, toughness: 30, anxiety: 45, workHabit: 45 }
    },
    {
        id: 'polite',
        name: '薛定谔的体面裸辞',
        dialog: '领导，不好意思，家里有点产业需要我回去继承，这边就先不耽误公司了，感谢栽培🙏',
        attrs: { savings: 40000, health: 45, control: 40, toughness: 28, anxiety: 50, workHabit: 55 }
    },
    {
        id: 'sneak',
        name: '班味儿脱敏式摆烂',
        dialog: '[辞职表情包]',
        dialogImage: 'assets/images/resign_meme.jpg',
        dialogType: '表情包',
        attrs: { savings: 40000, health: 45, control: 37, toughness: 25, anxiety: 42, workHabit: 50 }
    },
    {
        id: 'crazy',
        name: '抽象发疯式裸辞',
        dialog: '家人们，我悟了！打工是不可能打工的，我要去寻找人生的意义，江湖再见，勿念！',
        attrs: { savings: 40000, health: 45, control: 35, toughness: 25, anxiety: 43, workHabit: 30 }
    }
];

// ========== 阶段定义（取消考核，纯生存模式） ==========
export const STAGES = [
    {
        id: 1, name: '裸辞蜜月期', subtitle: '裸辞1-30天',
        months: [1], description: '享受刚辞职的自由快感，戒掉班味儿，稳住情绪和健康'
    },
    {
        id: 2, name: '摇摆内耗期', subtitle: '裸辞1-3个月',
        months: [2, 3], description: '找到不上班的生活节奏，开始探索赚钱方式'
    },
    {
        id: 3, name: '破局抉择期', subtitle: '裸辞3-6个月',
        months: [4, 5, 6], description: '确定方向，开源节流，为长期生存做准备'
    },
    {
        id: 4, name: '终局通关期', subtitle: '裸辞6个月以上',
        months: [7, 8, 9, 10, 11, 12], description: '达成所选路线的胜利条件，完成裸辞通关'
    }
];

// ========== 固定行动库（按月制v6.0 - 每月仅1次行动，效果增强） ==========
export const FIXED_ACTIONS = [
    {
        id: 'rest', name: '😴 休息养生', effects: { health: 10, anxiety: -8, control: -2 },
        actionTitle: '💤 休息养生',
        flavorText: '关掉闹钟，拉上窗帘，今天的KPI就是躺平充电——身体是革命的本钱，先把血条回满再说',
        sceneImg: 'assets/optimized/action_rest_m.webp'
    },
    {
        id: 'freelance', name: '💻 搞钱副业', effects: { savings: 1500, control: 5, anxiety: 3, health: -3 },
        actionTitle: '💸 搞钱副业',
        flavorText: '打开电脑接单干活，虽然自由但deadline不等人——存款在涨，发际线也在涨',
        sceneImg: 'assets/images/action_freelance_m.jpg'
    },
    {
        id: 'exercise', name: '🏃 运动健身', effects: { health: 8, toughness: 5, anxiety: -6, workHabit: -2, savings: -300 },
        actionTitle: '🏃 运动健身',
        flavorText: '换上跑鞋出门跑圈，汗水蒸发的不只是卡路里还有焦虑——跑到第三公里时觉得世界都变好了',
        sceneImg: 'assets/images/action_exercise_m.jpg'
    },
    {
        id: 'study', name: '📚 学习充电', effects: { control: 8, toughness: 3, anxiety: 2, workHabit: 3, savings: -600 },
        actionTitle: '📖 学习充电',
        flavorText: '泡一杯咖啡翻开书本，给大脑装弹药——虽然焦虑又多了一点，但掌控感也在悄悄回来',
        sceneImg: 'assets/images/action_study_m.jpg'
    },
    {
        id: 'chill', name: '🌳 放空摸鱼', effects: { toughness: 6, anxiety: -8, workHabit: -5, control: -2 },
        actionTitle: '🌸 放空摸鱼',
        flavorText: '什么都不做，坐在窗边发呆看云——虽然效率为零但灵魂得到了自由，偶尔摆烂也是一种修行',
        sceneImg: 'assets/images/action_chill_m.jpg'
    },
    {
        id: 'social', name: '🤝 社交联谊', effects: { toughness: 5, control: 4, anxiety: -2, workHabit: -3, savings: -500 },
        actionTitle: '💕 社交联谊',
        flavorText: '约上三五好友聚餐聊天，钱包瘦了但心里暖了——人脉和情绪价值，都是隐形资产',
        sceneImg: 'assets/optimized/action_social_m.webp'
    }
];

// ========== 常规月度生活费，首月减半 ==========
export const MONTHLY_EXPENSE = 5000;

// ========== 原固定周期事件（已转为随机事件，加入随机事件池） ==========
// [v36.0] 保留FIXED_EVENTS别名用于兼容旧测试页面
export const CONVERTED_FIXED_EVENTS = [
    {
        id: 'f001', stage: 1, maxMonth: 1,
        eventTitle: '📱 通知清零仪式',
        flavorText: '红点恐惧症最后一次发作——128条未读像前任的消息，不删心痒删了心慌',
        background: '裸辞第一天，钉钉/飞书/企微通知红点叠满屏幕',
        dialog: { speaker: '手机通知', content: '128条未读、23个待办、5个审批等你处理...' },
        choices: [
            { text: '办公App一个不留，工作群全退，世界瞬间清净', effects: { workHabit: -12, anxiety: -8, toughness: 3, control: -4 } },
            { text: '退大部分群，留几个有人脉的——江湖路远，别断后路', effects: { workHabit: -3, control: 5, anxiety: 3, toughness: -2 } }
        ]
    },
    {
        id: 'f013', stage: 1, maxMonth: 1,
        eventTitle: '📞 妈妈的视频来电',
        flavorText: '手机屏幕亮起"妈妈"两个字，心跳加速比面试还紧张——裸辞这件事，瞒得了同事瞒不了亲妈',
        sceneImg: 'assets/optimized/phone-event.webp',
        background: '裸辞一周，妈妈例行视频来电，你还没跟家里坦白',
        dialog: { speaker: '妈妈', content: '{playerName}，最近忙不忙？别老加班，身体要紧' },
        choices: [
            { text: '深呼吸——妈，我辞职了，想歇歇，兜里有数', effects: { anxiety: -4, toughness: 5, workHabit: -3, control: -3 } },
            { text: '一切都好！（谎话说多了自己都信了.jpg）', effects: { anxiety: 8, toughness: -4, workHabit: 4, health: 2 } }
        ]
    },
    {
        id: 'f014', stage: 1, maxMonth: 1,
        eventTitle: '🛋️ 第一个"无差别周末"',
        flavorText: '周六还是周二？不知道也不重要——日历上的格子从此失去了意义',
        sceneImg: 'assets/optimized/livingroom_day.webp',
        background: '裸辞后第一个周末，发现和工作日毫无区别',
        dialog: { speaker: '内心OS', content: '以前盼周末盼疯了，现在天天周末反而不知道干嘛' },
        choices: [
            { text: '发朋友圈官宣裸辞，配图窗边咖啡——"世界终于安静了"', effects: { toughness: 6, workHabit: -6, anxiety: 5, control: -3 } },
            { text: '谁也不说，独享这份无人打扰的自由', effects: { anxiety: -3, toughness: -3, control: 4, workHabit: 3 } }
        ]
    },
    {
        id: 'f003', stage: 2, minMonth: 2,
        eventTitle: '💸 银行App弹了条余额变动',
        flavorText: '打开银行App的瞬间心凉半截——数字每天都在变小，像沙漏里的沙子拦不住',
        sceneImg: 'assets/optimized/finance_day.webp',
        background: '月度复盘，花的比赚的多，存款肉眼可见在蒸发',
        dialog: { speaker: '内心OS', content: '再这么花下去，钱要见底了' },
        choices: [
            { text: '打开Excel列省钱表，外卖奶茶先砍，会员退几个', effects: { control: 6, anxiety: 3, health: -3 }, special: '月度生存消耗永久降低5%' },
            { text: '钱嘛花了再赚，人生苦短何必亏待自己', effects: { anxiety: 10, control: -5, savings: -800, toughness: 3 } }
        ]
    },
    {
        id: 'f004', stage: 1,
        eventTitle: '🌙 朋友圈出现了一条动态',
        flavorText: '凌晨两点的手机屏光照亮了天花板，也照亮了心底那一点点不安',
        background: '刷到前同事朋友圈，凌晨2点还在公司群汇报',
        dialog: { speaker: '前同事朋友圈', content: '又通宵改方案，打工人太难了' },
        choices: [
            { text: '嘴角上扬——跑得快真好，这日子一天不想过', effects: { anxiety: -3, toughness: 3, workHabit: -3, control: -3 } },
            { text: '笑着笑着突然慌了——大环境这样，还回得去吗', effects: { anxiety: 8, toughness: -4, workHabit: 5, control: 3 } }
        ]
    },
    {
        id: 'f009', stage: 2,
        eventTitle: '📊 刷到一条熟悉的名字',
        flavorText: '朋友圈就像一面镜子，照出别人的精彩和自己的迷茫——但镜子只能照到表面',
        sceneImg: 'assets/optimized/phone-event.webp',
        background: '朋友圈全是同龄人升职买房结婚，自己无业游民',
        dialog: { speaker: '内心OS', content: '大家都在往前走，就我停在原地' },
        choices: [
            { text: '手动屏蔽，我的人生时间线我说了算', effects: { toughness: 4, anxiety: -2, workHabit: -2, control: -3 } },
            { text: '越看越酸，忍不住打开尘封的招聘App', effects: { anxiety: 10, toughness: -4, workHabit: 6, control: 3 } }
        ]
    },
    {
        id: 'f002', stage: 2, minMonth: 3,
        eventTitle: '📞 妈妈又来电话了',
        flavorText: '来电显示"妈妈"三个字的杀伤力，比任何KPI都大——接还是不接，这是个问题',
        sceneImg: 'assets/optimized/phone-event.webp',
        background: '妈妈又来电话催了，问工作找得怎么样',
        dialog: { speaker: '妈妈', content: '{playerName}，裸辞这么久了，啥时候找工作？能不能稳重点？' },
        choices: [
            { text: '妈我有规划的！（把PPT般的人生计划甩给她看）', effects: { toughness: 4, anxiety: 5, workHabit: -2, control: -2 } },
            { text: '放心，在面了！（先稳住，念叨debuff太可怕）', effects: { anxiety: 8, toughness: -3, workHabit: 5, health: 3 } }
        ]
    },
    {
        id: 'f007', stage: 2, minMonth: 2,
        eventTitle: '🍽️ 亲戚饭桌聊天局',
        flavorText: '饭桌上的硝烟比职场还浓——每一双筷子都指向你，每一个问题都是暴击',
        sceneImg: 'assets/optimized/restaurant_day.webp',
        background: '亲戚聚会，全员围攻式灵魂拷问',
        dialog: { speaker: '亲戚', content: '怎么在家不上班？是不是找不到工作？你看人家孩子大厂好几万' },
        choices: [
            { text: '微笑反击——在探索人生无限可能呢，比上班有意思多了', effects: { toughness: 6, anxiety: 5, workHabit: -4, health: -2 } },
            { text: '笑着点头全程已读，找借口提前润（回家越想越气）', effects: { anxiety: 10, toughness: -6, workHabit: 3, control: 2 } }
        ]
    },
    {
        id: 'f008', stage: 2, minMonth: 2,
        eventTitle: '💼 旧客户的橄榄枝',
        flavorText: '消息弹窗亮了——熟悉的名字，熟悉的"有个活"，自由和收入的天平开始摇摆',
        background: '之前合作过的客户找你接私活，价格公道',
        dialog: { speaker: '客户', content: '{playerName}，有个项目想找你，价格好商量' },
        choices: [
            { text: '谈好价开干——靠手艺吃饭不丢人', effects: { savings: 4000, control: 5, anxiety: 5, health: -3 } },
            { text: '婉拒了，现在只想彻底放空，一接活又变打工', effects: { anxiety: 6, control: -4, toughness: -3, workHabit: -3 } }
        ]
    },
    {
        id: 'f006', stage: 2, minMonth: 3,
        eventTitle: '🏥 手机收到一条医院短信',
        flavorText: '体检单上的小箭头↑↓比年终评级还刺眼——原来身体一直在默默记账',
        sceneImg: 'assets/optimized/hospital_day.webp',
        background: '体检报告出来，好几项异常，医生说是熬夜+焦虑的锅',
        dialog: { speaker: '医生', content: '必须调整作息规律饮食，不然要出大问题' },
        choices: [
            { text: '吓到了，当天列了养生作息表贴墙上', effects: { health: 8, control: 3, anxiety: 3, savings: -500 } },
            { text: '年轻人哪那么脆弱，体检报告先折叠压箱底', effects: { health: -10, anxiety: 5, control: -4, toughness: 3 } }
        ]
    },
    {
        id: 'f005', stage: 3, minMonth: 4,
        eventTitle: '🔴 一条你可能忽略的通知',
        flavorText: '一条冰冷的系统消息，把"自由"两个字打了一个大大的问号',
        sceneImg: 'assets/optimized/finance_day.webp',
        background: '社保断缴提醒来了，医保买房养老全受影响',
        dialog: { speaker: '社保提醒', content: '已连续断缴3个月，医保待遇暂停' },
        choices: [
            { text: '花钱找代缴续上，社保断了真的肉疼', effects: { savings: -2000, control: 4, anxiety: -3, health: -2 } },
            { text: '暂时不买房不看病，断了就断了以后再说', effects: { anxiety: 6, control: -3, health: -3, toughness: 3 } }
        ]
    },
    {
        id: 'f010', stage: 3, minMonth: 4,
        eventTitle: '🔍 猎头来电',
        flavorText: '久违的"工作机会"四个字像一块石头投进平静的湖面——心动还是坚持？',
        background: '猎头主动联系，岗位匹配但要大小周+常加班',
        dialog: { speaker: '猎头', content: '您背景很匹配，想聊聊，方便吗？' },
        choices: [
            { text: '大小周+加班？跑出来不是为了跳进同一个坑', effects: { workHabit: -6, anxiety: 4, toughness: 3, control: 3 } },
            { text: '先聊聊了解行情，给自己多留条路', effects: { workHabit: 8, anxiety: 5, control: 3, toughness: -4 } }
        ]
    },
    {
        id: 'f011', stage: 3, minMonth: 5,
        eventTitle: '💰 第一笔稳定收入',
        flavorText: '到账提示音响起的那一刻，比任何offer通知都让人热泪盈眶——这是完全属于自己的钱',
        background: '副业终于有起色，赚到第一笔稳定收入，刚好够房租',
        dialog: { speaker: '后台提醒', content: '您的账户已到账2500元' },
        choices: [
            { text: '全力All in——不给老板打工，给自己打工', effects: { control: 8, anxiety: 3, savings: 2500, health: -3 } },
            { text: '先当副业，同时看其他机会，鸡蛋别放一个篮子', effects: { savings: 2500, anxiety: 3, workHabit: 5, toughness: -2 } }
        ]
    },
    {
        id: 'f012', stage: 4, minMonth: 8,
        eventTitle: '📝 翻到半年前写的一段话',
        flavorText: '翻开裸辞第一天写的笔记，字迹有些模糊——当初的勇气和迷茫，现在看来都是故事的一部分',
        sceneImg: 'assets/optimized/cafe_day.webp',
        background: '裸辞半年+，给自己做了个阶段复盘',
        dialog: { speaker: '内心OS', content: '裸辞这么久，到底得到了什么失去了什么？' },
        choices: [
            { text: '好坏都是自己选的，干了这杯人生经验，继续走', effects: { toughness: 8, anxiety: -5, control: 3, health: -2 } },
            { text: '越想越觉得浪费了快一年，当初是不是太冲动了', effects: { anxiety: 12, toughness: -8, workHabit: 5, control: 3 } }
        ]
    }
];

// [v36.0] 兼容别名：供旧的测试/模拟页面使用
export const FIXED_EVENTS = CONVERTED_FIXED_EVENTS;

// ========== 第一阶段：脱岗脱敏期 ==========
export const STAGE1_EVENTS = [
    {
        id: 'e013', stage: 1,
        eventTitle: '⏰ 身体背叛了灵魂',
        flavorText: '闹钟已删，灵魂未删——你的身体依然忠诚地执行着早八协议，生物钟比前领导还准时',
        background: '闹钟没响，身体准时早八自动醒了',
        dialog: { speaker: '内心OS', content: '都裸辞了怎么还这个点醒？打工DNA动了？' },
        choices: [
            { text: '删掉所有闹钟翻身继续睡——天塌了也等睡醒再说', effects: { workHabit: -8, anxiety: -3, health: 3, control: -4 } },
            { text: '反正醒了，起来做早餐收拾屋子，培养新节奏', effects: { control: 8, workHabit: 5, toughness: 3, anxiety: 4 } }
        ]
    },
    {
        id: 'e015', stage: 1,
        eventTitle: '🛒 购物车里的召唤兽',
        flavorText: '购物车躺了317天的宝贝终于等到主人有空了——钱包在瑟瑟发抖，手指却在加速滑动',
        background: '购物车里躺了很久的东西在呼唤你',
        dialog: { speaker: '导购', content: '{playerName}，现在有活动很划算，要不要拿下？' },
        choices: [
            { text: '购物车一键清空！再来奶茶火锅，主打报复性消费', effects: { savings: -1500, anxiety: -8, workHabit: -4, health: -3 } },
            { text: '挑一件最心动的下单，剩下留着——花在刀刃上', effects: { savings: -300, control: 8, toughness: 3, anxiety: 4 } }
        ]
    },
    {
        id: 'e016', stage: 1,
        eventTitle: '✈️ 说走就走的冲动',
        flavorText: '别人的vlog里海风温柔阳光正好——而你的护照在抽屉里积灰，心却已经飞到了三万英尺',
        background: '刷到别人裸辞旅行vlog，海边日出看得心痒',
        dialog: { speaker: '内心OS', content: '以前没时间，现在老子有的是时间！' },
        choices: [
            { text: '打开携程订明天机票——说走就走不犹豫', effects: { savings: -2500, anxiety: -10, toughness: 8, control: -5 }, tags: { wanderer: 2 } },
            { text: '先收藏攻略，等淡季人少价低再出发', effects: { control: 10, anxiety: 3, toughness: -3, workHabit: 3 } }
        ]
    },
    {
        id: 'e017', stage: 1,
        eventTitle: '💬 前同事深夜吐槽局',
        flavorText: '消息提示音响了——前同事在崩溃边缘向你求救，你成了他们眼中的"逃跑成功者"',
        background: '前同事私聊：你走后你的活全分给他们了，天天加班到凌晨',
        dialog: { speaker: '前同事', content: '{playerName}你真勇，我们天天替你擦屁股快死了' },
        choices: [
            { text: '打字如飞一起骂领导，顺手安利裸辞心得', effects: { workHabit: -4, anxiety: -3, toughness: 3, control: -3 } },
            { text: '回了个表情没多说——江湖再见，言多必失', effects: { workHabit: 4, control: 3, toughness: -4, anxiety: 4 } }
        ]
    },
    {
        id: 'e018', stage: 1,
        eventTitle: '🛏️ 合法摆烂宣言',
        flavorText: '外卖盒子堆成小山，手机电量比你的精神状态还高——这大概就是传说中的"自由的味道"',
        background: '连床都没下，靠外卖和电子榨菜续命，躺到浑身发软',
        dialog: { speaker: '内心OS', content: '不开会不写周报不改需求的日子，真的存在啊' },
        choices: [
            { text: '继续躺！无聊也是自由的一部分，合法摆烂', effects: { control: -3, workHabit: -8, anxiety: -4, health: -5 } },
            { text: '躺到傍晚有点内疚，爬起来遛弯收拾屋子', effects: { health: 8, control: 4, workHabit: 4, anxiety: 3 } }
        ]
    },
    {
        id: 'e019', stage: 1,
        eventTitle: '👔 衣柜里的时间胶囊',
        flavorText: '衣柜深处翻出的不只是西装，还有那些开不完的会、改不完的方案、和笑不出来的团建',
        background: '翻出上班穿的正装高跟鞋，瞬间想起被支配的恐惧',
        dialog: { speaker: '内心OS', content: '我以前居然天天穿这玩意儿，太窒息了' },
        choices: [
            { text: '统统打包丢掉！换上拖鞋短裤，和前任工作彻底分手', effects: { workHabit: -15, anxiety: -5, toughness: 3, control: -5 }, tags: { minimalist: 1, wanderer: 1 } },
            { text: '洗干净收起来，万一以后要穿总不能再买', effects: { workHabit: 8, control: 4, anxiety: 4, toughness: -3 } }
        ]
    },
    {
        id: 'e020', stage: 1,
        eventTitle: '🍳 中华小当家觉醒',
        flavorText: '锅铲拿在手里居然有种握权杖的感觉——火候、调料、摆盘，人生第一次完全由自己掌控一顿饭',
        background: '外卖吃腻了，看着厨房的锅，突然想开火',
        dialog: { speaker: '内心OS', content: '终于有时间给自己做顿饭了' },
        choices: [
            { text: '照着菜谱整了一桌，卖相一般但成就感拉满', effects: { control: 10, health: 5, anxiety: 3, toughness: -2 }, special: '月度生存消耗永久降低5%' },
            { text: '……还是点轻食外卖吧，健康饮食不一定要自己动手', effects: { savings: -80, health: 3, control: -4, anxiety: 2 } }
        ]
    },
    {
        id: 'e021', stage: 1,
        eventTitle: '💇 造型自由解锁',
        flavorText: '打工时的发色叫"安全色"，裸辞后的发色叫"本色"——托尼老师的剪刀是你通往新世界的钥匙',
        background: '不用上班了，没人管发色和美甲了，想彻底放飞',
        dialog: { speaker: '托尼老师', content: '这颜色很亮哦，之前上班不让染吧？' },
        choices: [
            { text: '冲！染最骚的色做最炫的甲，第一次为自己审美买单', effects: { workHabit: -10, anxiety: -6, savings: -600, control: -3 } },
            { text: '剪个利落新发型就行，低调但焕然一新', effects: { health: 3, toughness: 3, savings: -150, anxiety: 3 } }
        ]
    },
    {
        id: 'e022', stage: 1,
        eventTitle: '🌙 追剧到天亮的自由',
        flavorText: '凌晨两点的屏幕光映着你的笑脸——没有明天的早八，没有已读未回的消息，只有无限续杯的快乐',
        background: '追剧追到凌晨2点，毫无睡意也毫无负罪感',
        dialog: { speaker: '内心OS', content: '熬夜也能快乐，不用怕明天起不来上班' },
        choices: [
            { text: '一口气追完大结局！通宵的快乐只有自由人才懂', effects: { anxiety: -4, workHabit: -4, health: -10, toughness: 3 } },
            { text: '关手机定闹钟——自由不代表可以作死', effects: { health: 8, control: 4, workHabit: 5, anxiety: 4 } }
        ]
    },
    {
        id: 'e024', stage: 1,
        eventTitle: '🛒 提前退休体验卡',
        flavorText: '工作日上午十点的超市，只有你和大爷大妈——恍惚间觉得自己穿越到了六十岁，但菜价是真的便宜',
        background: '工作日逛超市，全是大爷大妈，有种提前退休的感觉',
        dialog: { speaker: '内心OS', content: '不赶晚高峰不抢菜的日子，太舒服了' },
        choices: [
            { text: '跟大妈学薅特价菜，解锁退休模式——省到就是赚到', effects: { control: 8, anxiety: -3, toughness: -3, workHabit: 3 }, special: '月度生存消耗永久降低3%' },
            { text: '拿了点零食饮料就走，做饭的事以后再说', effects: { savings: -120, control: -4, health: -2, anxiety: -2 } }
        ]
    },
    {
        id: 'e025', stage: 1,
        eventTitle: '📋 身体里住了个项目经理',
        flavorText: '被广场舞吵醒第一反应竟是打开文档——打工的条件反射已刻进DNA',
        background: '被广场舞吵醒，下意识打开文档想写噪音整改方案',
        dialog: { speaker: '内心OS', content: '都裸辞了还改不了写方案的臭毛病！' },
        choices: [
            { text: '啪地关掉文档打自己一巴掌，下楼买奶茶压惊', effects: { workHabit: -8, anxiety: 5, toughness: -4, savings: -30 } },
            { text: '写都写了……顺手做了PPT想发给物业', effects: { workHabit: 15, control: 4, anxiety: -3, toughness: -3 } }
        ]
    },
    {
        id: 'e026', stage: 1,
        eventTitle: '📱 你的手机震了一下',
        flavorText: '别人裸辞在逆袭，你裸辞在躺平——这差距，扎心了',
        background: '刷到别人裸辞自律vlog：考公、健身、学英语',
        dialog: { speaker: '内心OS', content: '别人裸辞在逆袭，我天天躺平，是不是太废了？' },
        choices: [
            { text: '划走！谁规定裸辞一定要"逆袭"', effects: { anxiety: -5, toughness: 6, workHabit: -4, control: -5 } },
            { text: '被激励了，掏出手机列自律打卡表', effects: { control: 8, anxiety: 6, workHabit: 8, toughness: -3 } }
        ]
    },
    {
        id: 'e027', stage: 1,
        eventTitle: '🎨 工作日の特权时间',
        flavorText: '朋友小心翼翼问"能请假吗"，你已经是全年无休自由人——裸辞最爽瞬间',
        background: '朋友约你工作日逛展看电影，以前只能请假现在随时有空',
        dialog: { speaker: '朋友', content: '周三有新展，一起去？你能请假不？' },
        choices: [
            { text: '秒回！顺便告诉ta裸辞了——随叫随到', effects: { anxiety: -6, toughness: 4, health: 3, savings: -300, control: -3 } },
            { text: '说自己在家办公时间灵活，先不提裸辞', effects: { anxiety: 5, toughness: -4, workHabit: 4, control: 3 } }
        ]
    },
    {
        id: 'e029', stage: 1,
        eventTitle: '🏠 出租屋爆改计划',
        flavorText: '出租屋从充电站变城堡——投影仪一开，全世界都是你的私人影院',
        background: '天天在家，开始疯狂改造出租屋，怎么舒服怎么来',
        dialog: { speaker: '内心OS', content: '以前出租屋就是个睡觉的地方，现在终于能好好收拾了' },
        choices: [
            { text: '投影仪+懒人沙发+香薰灯，快乐窝启动！', effects: { savings: -1000, anxiety: -10, health: 3, control: -4 } },
            { text: '添几件必需品就好，房子是租的但日子是自己的', effects: { savings: -200, control: 8, toughness: 3, anxiety: 3 } }
        ]
    },
    {
        id: 'e031', stage: 1,
        eventTitle: '☕ 工作日的隐形人',
        flavorText: '下午两点的商场空荡如私人包场——端着咖啡，突然懂了"岁月静好"',
        background: '工作日下午两点，商场里只有带娃阿姨和退休大爷',
        dialog: { speaker: '内心OS', content: '工作日的城市是这样的，安静、空旷、属于不上班的人' },
        choices: [
            { text: '买杯咖啡坐街边发呆一下午，享受"无事可做"的奢侈', effects: { anxiety: -8, toughness: 6, health: 3, savings: -40, control: -3 } },
            { text: '逛着逛着有点心虚，像在逃课，溜回家假装很忙', effects: { anxiety: 6, workHabit: 5, toughness: -4, control: 3 } }
        ]
    },
    {
        id: 'e034', stage: 1,
        eventTitle: '🍻 脱离苦海庆功宴',
        flavorText: '朋友举杯那刻你差点哭——不是因为酒，是终于有人说"你做得对"',
        background: '朋友组局给你庆祝"脱离苦海"',
        dialog: { speaker: '朋友', content: '恭喜{playerName}脱离苦海！今天不醉不归！' },
        choices: [
            { text: '放飞！疯玩一晚，上班的委屈全吼出来', effects: { anxiety: -12, toughness: 4, health: -6, savings: -500 } },
            { text: '小酌聊天就好，早点回去睡美容觉', effects: { anxiety: -5, health: 3, toughness: 5, savings: -200 } }
        ]
    },
    {
        id: 'e037', stage: 1,
        eventTitle: '📦 前公司寄来一个快递',
        flavorText: '水杯证书摆件涌出来——每一件都是过去的自己，留还是扔都是告别',
        background: '前同事把你的个人物品寄回来了，水杯、摆件、获奖证书',
        dialog: { speaker: '内心OS', content: '这些东西居然陪了我这么多年' },
        choices: [
            { text: '留有用的其余全扔——跟过去干脆利落告别', effects: { workHabit: -15, anxiety: -5, toughness: 4, control: -4 } },
            { text: '全部收好，好歹是自己努力过的痕迹', effects: { workHabit: 8, anxiety: 5, control: 3, toughness: -3 } }
        ]
    }
];

// ========== 季度复盘目标（v6.0 - 按月制平衡调整，门槛适当降低） ==========
export const MONTHLY_REVIEW = [
    {
        month: 3,
        title: '📋 第一季度复盘',
        subtitle: '裸辞3个月——最危险的分水岭',
        description: '裸辞三个月是最容易放弃的节点。存款蒸发、内耗加剧，你需要证明自己能管好这段自由。',
        targets: [
            { attr: 'health', op: '>=', value: 25, label: '健康度 ≥ 25' },
            { attr: 'control', op: '>=', value: 20, label: '生活掌控力 ≥ 20' },
            { attr: 'toughness', op: '>=', value: 15, label: '情绪钝感力 ≥ 15' },
            { attr: 'anxiety', op: '<=', value: 80, label: '精神内耗 ≤ 80' },
            { attr: 'savings', op: '>=', value: 10000, label: '存款 ≥ ¥10,000' }
        ],
        reward: { savings: 1500 },
        rewardText: '🎁 季度生存奖 +¥1,500',
        failText: '三个月的裸辞生活把你压垮了，你不得不灰溜溜地打开招聘App……'
    },
    {
        month: 6,
        title: '📋 第二季度复盘',
        subtitle: '半年了，裸辞的你到底变了多少？',
        description: '裸辞半年，社会对你的容忍度已经到极限了。你必须证明不上班也能活得很好。',
        targets: [
            { attr: 'health', op: '>=', value: 25, label: '健康度 ≥ 25' },
            { attr: 'control', op: '>=', value: 25, label: '生活掌控力 ≥ 25' },
            { attr: 'toughness', op: '>=', value: 20, label: '情绪钝感力 ≥ 20' },
            { attr: 'anxiety', op: '<=', value: 80, label: '精神内耗 ≤ 80' },
            { attr: 'workHabit', op: '<=', value: 60, label: '班味残留 ≤ 60' },
            { attr: 'savings', op: '>=', value: 2000, label: '存款 ≥ ¥2,000' }
        ],
        reward: { savings: 2500 },
        rewardText: '🎁 半年生存认证奖 +¥2,500',
        failText: '半年的自由换来了一身疲惫和满分内耗，你开始给猎头回消息了……'
    },
    {
        month: 9,
        title: '📋 第三季度复盘',
        subtitle: '结局判定在即，你准备好了吗？',
        description: '第9个月开始自动判定结局。你必须是六边形战士才能走到最后。',
        targets: [
            { attr: 'health', op: '>=', value: 35, label: '健康度 ≥ 35' },
            { attr: 'control', op: '>=', value: 38, label: '生活掌控力 ≥ 38' },
            { attr: 'toughness', op: '>=', value: 33, label: '情绪钝感力 ≥ 33' },
            { attr: 'anxiety', op: '<=', value: 68, label: '精神内耗 ≤ 68' },
            { attr: 'workHabit', op: '<=', value: 50, label: '班味残留 ≤ 50' },
            { attr: 'savings', op: '>=', value: 2000, label: '存款 ≥ ¥2,000' }
        ],
        reward: { savings: 8000 },
        rewardText: '🎁 终局入场券 +¥8,000',
        failText: '九个月的消耗终于让你撑不住了，裸辞之路到此为止……'
    }
];

// [v44.0] FIRST_DAY_EVENTS 已删除，开局事件改为从已有随机事件池中抽取与结局无关的事件