// gameEvents4.js - 第四阶段：终局通关期（25个事件 - 正负混合 v4.0）+ 结局定义 + 灵魂拷问
export const STAGE4_EVENTS = [
    {
        id: 'e088', stage: 4,
        eventTitle: '💰 自由职业翻倍',
        background: '自由职业收入翻倍，经济自由了',
        dialog: { speaker: '内心OS', content: '裸辞，真的改变了人生' },
        choices: [
            { text: '搞钱永不眠，自由职业卷成上市公司（bushi）🚀', effects: { savings: 15000, control: 15, anxiety: -5, health: -3 }, tags: { hustler: 3 } },
            { text: '钱够了，背包已收好，世界那么大🌍', effects: { anxiety: -15, toughness: 12, health: 8, savings: -5000 }, tags: { wanderer: 3 } }
        ]
    },
    {
        id: 'e090', stage: 4,
        eventTitle: '🍵 老家小店转让',
        background: '老家有间黄金位置小店在转让，租金便宜到离谱',
        dialog: { speaker: '朋友', content: '这位置人流量大，回来开店肯定火' },
        choices: [
            { text: '盘了！小城一间店，岁月一壶茶🍵', effects: { savings: -8000, anxiety: -12, health: 8, toughness: -5 }, tags: { smalltown: 3 }, triggerVictory: 'victory_small_city' },
            { text: '一家店哪够，跑通模式搞连锁💰', effects: { control: 15, anxiety: 8, savings: -5000, health: -5 }, tags: { hustler: 3 }, triggerPre: 'victory_money' }
        ]
    },
    {
        id: 'e091', stage: 4,
        eventTitle: '🏛️ 考公正式上岸',
        background: '笔试面试双通过，考公正式上岸！',
        dialog: { speaker: '内心OS', content: '从格子间到体制内，终于上岸了' },
        choices: [
            { text: '上岸了！告别35岁焦虑，铁饭碗端稳🏛️', effects: { anxiety: -18, toughness: 12, workHabit: 8, control: -5 }, triggerVictory: 'victory_civil' },
            { text: '等等……上了岸又想下海？创业心蠢蠢欲动🌊', effects: { control: 12, anxiety: 8, workHabit: -8, savings: -2000 } }
        ]
    },
    {
        id: 'e092', stage: 4,
        eventTitle: '🧘 极简生活一周年',
        background: '极简生活快一年，月花1500，存款不降反升',
        dialog: { speaker: '内心OS', content: '欲望越少越自由，躺平也能躺赢' },
        choices: [
            { text: '月花1500精神富翁本富，躺平也能赢🧘', effects: { savings: 8000, control: 12, anxiety: -15, health: -5 }, tags: { minimalist: 3 }, triggerVictory: 'victory_minimalism' },
            { text: '省了这么久该花花了！世界那么大✈️', effects: { anxiety: -12, toughness: 12, health: 8, savings: -5000 }, tags: { wanderer: 3 } }
        ]
    },
    {
        id: 'e093', stage: 4,
        eventTitle: '🛡️ 意想不到的神仙岗位',
        background: '找了小区保安，包吃包住月薪4000，朝九晚五双休',
        dialog: { speaker: '内心OS', content: '年少不知保安香，错把大厂当梦想' },
        choices: [
            { text: '保安室喝茶看报，大厂工牌换门禁卡🛡️', effects: { savings: 4000, anxiety: -12, health: 5, toughness: -5 }, triggerVictory: 'hidden_guard' },
            { text: '不甘心，内心小火苗又烧起来了🔥', effects: { control: 10, anxiety: 8, workHabit: -4, health: -3 } }
        ]
    },
    {
        id: 'e094', stage: 4,
        eventTitle: '☸️ 寺庙的召唤',
        background: '彻底悟透了，去寺庙出家，打坐念经种菜',
        dialog: { speaker: '内心OS', content: '人生终极解脱，阿弥陀佛' },
        choices: [
            { text: '贫僧选择留下，善哉善哉☸️', effects: { anxiety: -20, toughness: 18, workHabit: -20, savings: -2000 }, triggerVictory: 'hidden_monk' },
            { text: '佛祖我悟了但还想回去浪一浪，后会有期🙏', effects: { anxiety: -12, toughness: 15, control: 8, workHabit: 5 } }
        ]
    },
    {
        id: 'e095', stage: 4,
        eventTitle: '🚀 创业拿到融资',
        background: '合伙创业盈利了，还拿到天使轮融资',
        dialog: { speaker: '内心OS', content: '打工十年一场空，创业终于看到曙光' },
        choices: [
            { text: '融资到手油门踩死，纳斯达克见💎', effects: { savings: 20000, control: 18, anxiety: 8, health: -8 }, tags: { hustler: 3 }, triggerPre: 'victory_money' },
            { text: '见好就收套现走人，提前退休不香吗🏖️', effects: { savings: 30000, anxiety: -15, health: 10, control: -5 }, tags: { wanderer: 2, minimalist: 1 } }
        ]
    },
    {
        id: 'e096', stage: 4,
        eventTitle: '🏠 接爸妈来团聚',
        background: '自由职业稳定了，把爸妈接来一起住',
        dialog: { speaker: '妈妈', content: '能天天跟{playerName}在一起，太幸福了' },
        choices: [
            { text: '有妈妈的饭吃还能搞钱，人生巅峰🏠', effects: { anxiety: -15, health: 12, toughness: 10, control: -5 } },
            { text: '带爸妈环游中国！他们值得更大的世界🚗', effects: { anxiety: -18, health: 8, control: 10, savings: -8000 } }
        ]
    },
    {
        id: 'e097', stage: 4,
        eventTitle: '📈 存款翻倍时刻',
        background: '副业+理财，存款从最低谷翻了好几倍',
        dialog: { speaker: '理财App', content: '本月总资产突破15万，较上月增长12%' },
        choices: [
            { text: '钱生钱太爽了，复利大法继续滚📈', effects: { savings: 15000, anxiety: -15, control: 15, health: -3 } },
            { text: '存款回血了，拿一部分犒劳辛苦的自己🎁', effects: { savings: 5000, anxiety: -10, toughness: 10, health: 5 } }
        ]
    },
    {
        id: 'e098', stage: 4,
        eventTitle: '😌 亲戚来巴结了',
        background: '经济自由了，之前阴阳你的亲戚都来巴结',
        dialog: { speaker: '亲戚', content: '你太厉害了，能不能带带我们？' },
        choices: [
            { text: '谢谢关心，我的成功不可复制，您各位随意😌', effects: { toughness: 15, anxiety: -5, control: 5, health: -3 } },
            { text: '一人富不算富，拉全村共同富裕🤝', effects: { control: 12, anxiety: 8, toughness: -5, savings: -3000 } }
        ]
    },
    {
        id: 'e099', stage: 4,
        eventTitle: '🎤 前公司年会嘉宾',
        background: '前公司邀你当年会嘉宾分享创业经历',
        dialog: { speaker: '内心OS', content: '当初爱答不理，现在高攀不起' },
        choices: [
            { text: '优雅登台用实力说话，格局打开🎤', effects: { toughness: 15, anxiety: -10, control: 10, workHabit: 5 } },
            { text: '当年的PUA今天十倍奉还，爽就一个字💥', effects: { workHabit: -20, anxiety: 5, toughness: 8, health: -5 } }
        ]
    },
    {
        id: 'e100', stage: 4,
        eventTitle: '🏥 身体发来一封加急信',
        background: '连续高强度生活，身体突然发出警报',
        dialog: { speaker: '医生', content: '长期不规律生活导致的，必须调整' },
        choices: [
            { text: '医院躺三天悟了，命只一条，养生🏥', effects: { health: 12, anxiety: -8, workHabit: 8, savings: -5000 } },
            { text: '出院就好了伤疤忘了疼，继续熬🦇', effects: { health: -25, anxiety: 15, control: -15, toughness: -5 }, triggerFail: 'fail_health' }
        ]
    },
    {
        id: 'e101', stage: 4,
        eventTitle: '📱 手机疯狂震动中',
        background: '手机突然响不停，全是账单和催收提醒',
        dialog: { speaker: '催收人员', content: '逾期3个月了，再不还走法律程序' },
        choices: [
            { text: '跟家里摊牌边打工边还，先活下去😮‍💨', effects: { anxiety: 20, workHabit: 25, toughness: -10, control: -5 } },
            { text: '手机一关箱子一拖，Citywalk启动🛒', effects: { anxiety: 30, toughness: -15, control: -20, health: -10 }, triggerFail: 'fail_homeless' }
        ]
    },
    {
        id: 'e102', stage: 4,
        eventTitle: '📋 求职马拉松的转折点',
        background: '求职马拉松模式，简历投了一轮又一轮',
        dialog: { speaker: '内心OS', content: '是不是再也找不到工作了？' },
        choices: [
            { text: '要求清零，有坑就跳，先上车再说🚌', effects: { anxiety: 20, workHabit: 30, toughness: -15, control: -5 }, triggerFail: 'fail_workhabit' },
            { text: '不找了，手机一关被子一蒙，彻底摆烂🫠', effects: { anxiety: 15, control: -20, workHabit: 15, health: -5 } }
        ]
    },
    {
        id: 'e104', stage: 4,
        eventTitle: '💼 邮箱弹出一封新邮件',
        background: '兜兜转转收到offer，薪资不理想但好歹是机会',
        dialog: { speaker: '内心OS', content: '兜兜转转回到原点，甚至不如之前' },
        choices: [
            { text: '算了，班味儿回归吧，至少有工资发💼', effects: { workHabit: 30, anxiety: 20, toughness: -15, control: -5 }, triggerFail: 'fail_workhabit' },
            { text: '到公司楼下突然不想进去了……转身走人🚶', effects: { workHabit: -20, anxiety: 8, control: 6, savings: -1000 } }
        ]
    },
    {
        id: 'e113', stage: 4,
        eventTitle: '🏠 房东突然找你聊聊',
        background: '房东突然发消息，打开一看心里咯噔一下',
        dialog: { speaker: '房东', content: '不是不通融，周五交不上就搬走吧' },
        choices: [
            {
                text: '打电话给爸妈借钱续命，虽然丢人但有地方住……',
                effects: { anxiety: 20, toughness: -12, savings: 5000, control: -5 },
                specialMessage: '📞 妈妈沉默很久说"钱转了，回来吧"。你蹲在地上哭了半小时'
            },
            {
                text: '不借了。拖着箱子走——Citywalk启动🛒',
                effects: { savings: -500, anxiety: 30, control: -25, health: -15, toughness: -10 },
                triggerFail: 'fail_homeless'
            }
        ]
    },
    {
        id: 'e105', stage: 4,
        eventTitle: '🍚 厨房飘来一阵熟悉的香味',
        background: '一线漂了多年，突然开始想老家的饭菜',
        dialog: { speaker: '内心OS', content: '最终还是成了一线城市的逃兵' },
        choices: [
            { text: '回老家找份班上，至少爸妈做的饭管饱🍚', effects: { anxiety: -5, health: 5, workHabit: 8, toughness: -4 }, tags: { smalltown: 3, careerist: 1 }, triggerVictory: 'victory_small_city' },
            { text: '不想动了，在家葛优躺，暂时当全职儿女🛋️', effects: { control: -20, anxiety: 15, toughness: -8, health: -5 } }
        ]
    },
    {
        id: 'e106', stage: 4,
        eventTitle: '🌏 背包环游20城',
        background: '裸辞快一年，背包走了20多个城市',
        dialog: { speaker: '内心OS', content: '人生不只有打工一条路' },
        choices: [
            { text: '中国走遍了，下一站地球另一边🌏', effects: { anxiety: -18, toughness: 18, workHabit: -20, savings: -5000 }, tags: { wanderer: 5 } },
            { text: '流浪够了，找个小城窝着开家店🏡', effects: { anxiety: -15, health: 12, control: 12, savings: -3000 }, tags: { smalltown: 3 }, triggerVictory: 'victory_small_city' }
        ]
    },
    {
        id: 'e107', stage: 4,
        eventTitle: '✍️ 裸辞经历出书了',
        background: '把裸辞经历写成书，没想到大卖',
        dialog: { speaker: '出版社编辑', content: '您的书太真实了，一定会大卖' },
        choices: [
            { text: '打工人到畅销书作家，剧本谁写的✍️', effects: { savings: 15000, anxiety: -15, control: 12, health: -5 } },
            { text: '写书赚稿费继续搞自由职业，多线操作🎰', effects: { savings: 15000, control: 15, anxiety: 5, toughness: -3 } }
        ]
    },
    {
        id: 'e108', stage: 4,
        eventTitle: '🎙️ 播客意外爆火',
        background: '和朋友做的播客聊裸辞，意外火成平台头部',
        dialog: { speaker: '粉丝', content: '听了你们播客我终于敢裸辞了' },
        choices: [
            { text: '用嘴皮子养活自己，全职播客主持🎙️', effects: { anxiety: -15, toughness: 15, control: 12, health: -5 } },
            { text: '播客当副业就好，主业继续搞自己的事📻', effects: { savings: 8000, control: 12, anxiety: 5, workHabit: 3 } }
        ]
    },
    {
        id: 'e109', stage: 4,
        eventTitle: '🧧 除夕年夜饭',
        background: '除夕年夜饭，爸妈骄傲地跟亲戚说你当老板了',
        dialog: { speaker: '爸爸', content: '我们家{playerName}就是有本事！' },
        choices: [
            { text: '爸妈的骄傲就是最强动力，继续冲💪', effects: { savings: 8000, anxiety: 5, control: 15, health: -5 } },
            { text: '钱以后再赚，先带爸妈出去浪一圈❤️', effects: { anxiety: -15, health: 8, toughness: 12, savings: -10000 } }
        ]
    },
    {
        id: 'e111', stage: 4,
        eventTitle: '📢 裸辞精神领袖',
        background: '把裸辞经历分享到网上，影响了很多人',
        dialog: { speaker: '粉丝私信', content: '看了你的经历我终于敢裸辞了' },
        choices: [
            { text: '当裸辞界精神领袖，继续普渡众"社畜"📢', effects: { toughness: 15, anxiety: -10, control: 12, health: -3 } },
            { text: '故事讲完了退出江湖，回归低调小日子🌿', effects: { anxiety: -8, health: 5, workHabit: -5, toughness: -3 } }
        ]
    },
    // [v47.0] 游戏博主结局触发事件：阶段4普通事件中可直接触发结局
    {
        id: 'e115', stage: 4, minMonth: 9,
        eventTitle: '🎮 游戏博主终极形态',
        background: '一年裸辞路，从工位摸鱼玩家成长为圈内认可的游戏内容创作者。粉丝破50万、品牌方排队邀约、直播打赏月入稳定……你把"打游戏"变成了正经事业',
        dialog: { speaker: '粉丝私信', content: '博主，跟着你学裸辞，我也开始做游戏内容了！谢谢你证明热爱可以当饭吃' },
        choices: [
            { 
                text: '继续深耕，签约直播平台做头部游戏主播🎮', 
                effects: { savings: 50000, control: 15, toughness: 15, anxiety: -10, health: -5 },
                triggerVictory: 'victory_gaming_blogger',
                specialMessage: '🎮 你在直播间说"一年前我还在工位上偷偷打游戏，现在打游戏就是我的工作"——弹幕刷满了"谢谢你的勇气"'
            },
            { 
                text: '转型做游戏制作人，把爱好做成事业帝国💎', 
                effects: { savings: 30000, control: 18, anxiety: 5, health: -3, workHabit: 8 },
                tags: { hustler: 3 },
                triggerPre: 'victory_money',
                specialMessage: '💎 从UP主到制作人，你创建了第一支独立游戏团队。裸辞的终点不是躺平，是另一种奋斗'
            }
        ]
    }
];

// ========== 全部结局定义（26个） ==========
// rarity 稀有度: SSR(极稀有) / SR(稀有) / R(普通)
export const ENDINGS = {
    victory_money: {
        id: 'victory_money', type: 'victory', emoji: '💎', rarity: 'SR',
        title: '创业逆袭结局', subtitle: '职场叛逃创业家',
        text: '受够打工索性自己当老板，再累也心甘情愿，从螺丝钉变成掌舵人。',
        share: '打工十年一场空，创业一年成富翁，裸辞是最对的决定'
    },
    victory_offer: {
        id: 'victory_offer', type: 'victory', emoji: '✨', rarity: 'SR',
        title: '神仙offer逆袭结局', subtitle: '班味儿回魂但赢麻了',
        text: '找到梦中神仙工作：朝九晚五双休不PUA。裸辞不是结束，是更好的开始。',
        share: '辞掉垃圾工作，终于找到正常人该上的班'
    },
    victory_civil: {
        id: 'victory_civil', type: 'victory', emoji: '🏛️', rarity: 'SR',
        title: '考公上岸铁饭碗结局', subtitle: '从996到955的华丽转身',
        text: '裸辞考公，大半年完成赛道切换。双高分上岸，从此再没有"方案再改改"。',
        share: '裸辞考公上岸！从996到955，下班后的夕阳真美🌅'
    },
    victory_small_city: {
        id: 'victory_small_city', type: 'victory', emoji: '🏡', rarity: 'R',
        title: '小城躺平结局', subtitle: '一线逃兵，小城生活家',
        text: '告别一线内卷回了老家，出门5分钟到公司，下班吃妈妈做的饭，幸福感翻倍。',
        share: '逃离北上广，我在小城活成了神仙'
    },
    victory_nomad: {
        id: 'victory_nomad', type: 'victory', emoji: '🌍', rarity: 'R',
        title: '数字游民流浪结局', subtitle: 'gap year野生玩家',
        text: '转租房子背包环游，边旅行边远程，赚够花就行，主打活在当下。',
        share: '别人裸辞找工作，我裸辞环游中国，不想活在格子间'
    },
    victory_minimalism: {
        id: 'victory_minimalism', type: 'victory', emoji: '🧘', rarity: 'R',
        title: '极简生存终极躺平结局', subtitle: '躺平区满级大佬',
        text: '彻底悟了，戒掉不必要消费月花2000。不上班不内卷，欲望越少越自由。',
        share: '打工是不可能打工的，躺平才是终极归宿'
    },
    victory_buffett: {
        id: 'victory_buffett', type: 'victory', emoji: '📈', rarity: 'SR',
        title: '叫我巴菲特结局', subtitle: '从韭菜到股神的逆袭',
        text: '裸辞后误入股市，从看不懂K线到职业投资人。不给老板打工靠脑子吃饭，叫你股神不过分吧？',
        share: '裸辞炒股炒成巴菲特，脑子才是最好的印钞机'
    },
    victory_graduate: {
        id: 'victory_graduate', type: 'victory', emoji: '🎓', rarity: 'SR',
        title: '读研上岸逆袭结局', subtitle: '脱下工牌穿上学士服',
        text: '裸辞考研，从格子间到自习室，高分上岸录取通知书到手。这次裸辞赌对了。',
        share: '裸辞考研上岸985！种一棵树最好的时间是十年前，其次是现在🌱'
    },
    victory_petshop: {
        id: 'victory_petshop', type: 'victory', emoji: '🐾', rarity: 'SR',
        title: '宠物店老板逆袭结局', subtitle: '毛孩子带我找到人生方向',
        text: '裸辞养宠，从铲屎官到宠物博主再到社区口碑宠物店老板。裸辞不是失业，是换种活法。',
        share: '裸辞开了家宠物店🐾 毛孩子是最好的创业合伙人！'
    },
    victory_tennis_coach: {
        id: 'victory_tennis_coach', type: 'victory', emoji: '🎾', rarity: 'SR',
        title: '网球教练逆袭结局', subtitle: '从格子间到球场的华丽转身',
        text: '从9.9体验课到CTA教练证，月入2万四点半下班看夕阳。失去工位找到整片球场。',
        share: '裸辞当网球教练月入2万！🎾 前同事来约课时表情我能笑一年😎'
    },
    victory_travel_blogger: {
        id: 'victory_travel_blogger', type: 'victory', emoji: '🌍', rarity: 'SR',
        title: '旅游博主逆袭结局', subtitle: '从格子间到全世界',
        text: '随手发旅行笔记一路开挂到30万粉。从花钱旅行到旅游局倒贴请你去，活成别人的攻略。',
        share: '裸辞成了30万粉旅行博主🌍 从花钱旅行到被旅游局请😎'
    },
    victory_outdoor_blogger: {
        id: 'victory_outdoor_blogger', type: 'victory', emoji: '🏔️', rarity: 'SR',
        title: '户外博主逆袭结局', subtitle: '从沙发土豆到山野之王',
        text: '从第一次爬山腿抖到走完格聂大环面不改色。50万粉硬核户外博主，以前看别人视频现在别人看你的。',
        share: '裸辞成了50万粉户外博主🏔️ 以前凌晨看天花板现在凌晨看银河'
    },
    victory_outdoor_aotai: {
        id: 'victory_outdoor_aotai', type: 'hidden', emoji: '⛰️', rarity: 'SSR',
        title: '鳌太线·极限挑战者结局', subtitle: '用命换来的千万播放量',
        text: '挑战中国最危险徒步线鳌太线，80公里6天暴风雪全扛过。3700米山脊看云海日出，直播10万人在线。身体透支进了医院，但你笑着说："值了。"',
        share: '鳌太线走完了⛰️ 3700米山脊看云海那刻我哭了——直播10万人见证，视频破千万🏔️'
    },
    hidden_guard: {
        id: 'hidden_guard', type: 'hidden', emoji: '🛡️', rarity: 'SSR',
        title: '小区保安封神结局', subtitle: '写字楼逃兵，小区保安王',
        text: '小区保安，包吃包住月薪4000朝九晚五双休。保安室喝茶看报，年少不知保安香，错把大厂当梦想。',
        share: '年少不知保安香，错把大厂当梦想，裸辞当保安少走40年弯路'
    },
    hidden_monk: {
        id: 'hidden_monk', type: 'hidden', emoji: '☸️', rarity: 'SSR',
        title: '出家修行结局', subtitle: '职场内卷绝缘体',
        text: '彻底悟透了去寺庙出家，每天打坐念经种菜，再没有KPI和加班。阿弥陀佛善哉善哉。',
        share: '别人裸辞找工作，我裸辞出家，人生终极解脱阿弥陀佛'
    },
    hidden_rich_kid: {
        id: 'hidden_rich_kid', type: 'hidden', emoji: '💎', rarity: 'SSR',
        title: '隐形富二代结局', subtitle: '最后一个知道自己是富二代的人',
        text: '裸辞最大发现——你爸居然是隐藏霸总？！从小"省吃俭用"都是穷养教育。为泡面流的泪是真的，但你家有十几亿。',
        share: '裸辞后发现自己是富二代💎 吃了200碗泡面抢了300张券……结果家里有十几亿😂'
    },
    fail_broke: {
        id: 'fail_broke', type: 'failure', emoji: '💸', rarity: 'R',
        title: '紧急求生结局', subtitle: '余额火葬场',
        text: '存款归零全面逾期，只能跟家里坦白慢慢还钱。下次裸辞前，先存够。',
        share: '裸辞一时爽，余额火葬场，最终向生活低了头'
    },
    fail_health: {
        id: 'fail_health', type: 'failure', emoji: '🏥', rarity: 'R',
        title: '身体垮台结局', subtitle: '医院常客',
        text: '熬不完的夜止不住的胃痛，最终作进了医院。裸辞可以，身体不能垮。',
        share: '裸辞把身体搞垮了，最终向现实低了头'
    },
    fail_emotion: {
        id: 'fail_emotion', type: 'failure', emoji: '😭', rarity: 'R',
        title: '精神破防结局', subtitle: '外界压力终结者',
        text: '家人催、亲戚阴阳、同辈内卷，扛不住外界压力情绪崩了。',
        share: '没扛住外界压力，灰溜溜回去上班了'
    },
    fail_anxiety: {
        id: 'fail_anxiety', type: 'failure', emoji: '🌀', rarity: 'R',
        title: '内耗榨干结局', subtitle: '自我拉扯终极受害者',
        text: '每天在"我好自由"和"我好没用"之间横跳，内耗拉满彻底榨干。',
        share: '裸辞的内耗最终把我榨干了，还是上班适合我'
    },
    fail_control: {
        id: 'fail_control', type: 'failure', emoji: '🫠', rarity: 'R',
        title: '生存无能结局', subtitle: '除了上班啥也不会',
        text: '以为裸辞就能躺平，发现除了上班啥也不会。生活掌控力归零。',
        share: '除了上班啥也不会，裸辞最终翻车了'
    },
    fail_workhabit: {
        id: 'fail_workhabit', type: 'failure', emoji: '👔', rarity: 'R',
        title: '班味儿反噬结局', subtitle: '班味DNA觉醒者',
        text: '辞了工作没辞掉刻进DNA的班味儿，裸辞在家比上班还卷，最终回厂。',
        share: '辞了工作没辞掉班味儿，最终还是回去上班了'
    },
    fail_exam: {
        id: 'fail_exam', type: 'failure', emoji: '🐱', rarity: 'R',
        title: '薛定谔的裸辞人结局', subtitle: '既没上班也没躺平的叠加态',
        text: '裸辞快一年进入薛定谔状态——招聘App开了又关，外卖小哥比你妈还了解你。不是在摆烂，是在等"打开盒子"的人。可惜没人来。',
        share: '裸辞活成薛定谔的猫🐱 既没上班也没躺平，处于叠加态💀'
    },
    fail_homeless: {
        id: 'fail_homeless', type: 'failure', emoji: '🛒', rarity: 'SSR',
        title: '流浪汉Citywalker结局', subtitle: '全城最自由的人（物理）',
        text: '存款清零被换锁，拖着箱子走在深夜街头。公园长椅是大床房，24h麦当劳是办公室。"这叫沉浸式Citywalk。"',
        share: '裸辞后成了全城最自由的人——连房子都没了🛒 麦当劳是我的共享办公室'
    },
    victory_comedy: {
        id: 'victory_comedy', type: 'victory', emoji: '🎤', rarity: 'SR',
        title: '脱口秀演员逆袭结局', subtitle: '从社恐到全场最佳',
        text: '裸辞误入脱口秀俱乐部，从上台腿抖到500万播放爆款。把痛苦讲成段子，段子讲出来痛苦就消失了。',
        share: '裸辞成了脱口秀演员🎤 讲的全是被PUA、吃泡面的裸辞日常😂'
    },
    victory_love: {
        id: 'victory_love', type: 'victory', emoji: '💕', rarity: 'SR',
        title: '裸辞式爱情圆满结局', subtitle: '最低谷遇到最对的人',
        text: '裸辞这一年失去很多，但得到一个最落魄时选择留下的人。一起啃外卖、失眠夜里说"会好的"。真正的爱情不需要你成功，只需要你真实。',
        share: '裸辞最大收获是最低谷遇到最对的人💕 人生最好的offer不在招聘网站❤️'
    },
    victory_gaming_blogger: {
        id: 'victory_gaming_blogger', type: 'victory', emoji: '🎮', rarity: 'SR',
        title: '游戏博主逆袭结局', subtitle: '从摸鱼玩家到百万UP主',
        text: '裸辞后把打游戏的热爱做成了事业。从3个粉丝的小直播间到百万粉UP主，把每一局游戏都变成了内容。前同事偷看你视频被领导抓，你笑了一整年。',
        share: '裸辞成了百万粉游戏UP主🎮 以前上班摸鱼打游戏，现在打游戏就是上班😎'
    },
};

// ========== 灵魂拷问 ==========
export const SOUL_QUESTIONS = [
    '你敢裸辞吗？心里那个想跑路的声音，今天有多大？',
    '你的裸辞底线是多少存款？算算够裸辞几个月？',
    '明天就裸辞的话，你最怕失去什么？钱、面子还是安全感？',
    '上次为自己而活是什么时候？不为KPI，不为老板，只为自己',
    '人生还剩一年的话，你还会选择继续上班吗？',
    '有没有想过，你以为离不开工作，其实只是害怕面对自由？',
    '裸辞后最怕听到哪句？"什么时候上班"还是"钱够花吗"？',
    '如果可以重来，你会在什么时候裸辞？还是永远不会？',
    '你觉得自己是在追求自由，还是在逃避现实？',
    '你愿意用多少钱换一年不上班的自由？'
];