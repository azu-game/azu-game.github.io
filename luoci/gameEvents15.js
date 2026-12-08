// gameEvents15.js - 养宠物 + 开宠物店结局事件（需先养宠物才能触发）

export const PET_SHOP_EVENTS = [
    // ========== 第一阶段：和宠物的蜜月期 ==========
    {
        id: 'ps001', stage: 1,
        eventTitle: '🐾 宠物日常爆赞',
        background: '发了条宠物日常配文"唯一不催我找工作的同事"，一觉醒来500赞',
        dialog: { speaker: '小红书评论', content: '太治愈了😭 裸辞+养宠=神仙生活！' },
        choices: [
            { text: '认真拍vlog记录养宠日常，说不定能当博主📱', effects: { control: 8, toughness: 5, anxiety: -5, savings: -300 },
              triggerPre: 'victory_petshop',
              specialMessage: '📱 每条都有人说"被治愈了"——被需要的感觉比KPI好一万倍' },
            { text: '放下手机摸毛孩子，快乐不需要流量认证😌', effects: { toughness: 6, anxiety: -3, control: 3 },
              specialMessage: '🐾 它翻肚皮打哈欠——这一刻不需要任何人点赞' }
        ]
    },
    {
        id: 'ps002', stage: 1,
        eventTitle: '🏪 宠物店老板娘取经',
        background: '宠物公园遇到同样裸辞的姐姐，开了社区宠物店靠这养活自己和三只猫',
        dialog: { speaker: '宠物店老板娘', content: '我也互联网出来的，每天跟毛孩子打交道比对电脑强一万倍！来坐坐🐱' },
        choices: [
            { text: '去取经！"开宠物店"这颗种子种心里了🌱', effects: { control: 10, anxiety: -5, toughness: 5, savings: -100 },
              specialMessage: '🏪 店小但温馨得不行，第一次觉得"开店"不是遥不可及' },
            { text: '聊聊就好，开店风险大先搞定眼前', effects: { anxiety: 5, toughness: 3, control: -3 },
              specialMessage: '🤔 回家路上一直想：钱够了是不是也可以……' }
        ]
    },
    {
        id: 'ps003', stage: 1,
        eventTitle: '👟 回家推门一看……',
        background: '毛孩子拆了最后一双好鞋，想骂但它歪头看你——破防了',
        dialog: { speaker: '淘宝推荐', content: '🔥 宠物行为训练师认证课1980元！学完训自家还能当副业' },
        choices: [
            { text: '报名！训自家还能当副业，一举两得🎓', effects: { control: 12, savings: -1980, anxiety: 3, toughness: 5 },
              specialMessage: '🎓 比学编程还烧脑，但每次方法奏效成就感爆棚' },
            { text: '1980够买好几双鞋了，B站免费教程凑合学', effects: { anxiety: 3, savings: -200, toughness: -3, control: -2 },
              specialMessage: '🐾 学了半吊子，偶尔听话偶尔拆家——也算一种默契' }
        ]
    },

    // ========== 第二阶段：宠物经济觉醒 ==========
    {
        id: 'ps004', stage: 2,
        eventTitle: '🦠 毛孩子突然不对劲',
        background: '小区宠物店洗完澡回来一直挠，去医院查是真菌感染——消毒不到位',
        dialog: { speaker: '宠物医生', content: '真菌感染多半洗澡工具不卫生，很多店消毒不到位' },
        choices: [
            { text: '气到写3000字避雷帖，顺便研究行业标准📝', effects: { control: 10, toughness: 5, savings: -800, anxiety: 5 },
              specialMessage: '📝 2万赞评论全是相同遭遇——如果有家真正为毛孩子着想的店……等等这不就是商机？' },
            { text: '以后自己在家洗，虽然被挠满手但至少干净', effects: { health: -3, savings: -200, toughness: 5, control: 3 },
              specialMessage: '🛁 浴室变水灾现场，但洗完阳台吹风被邻居拍下："裸辞人的午后"' }
        ]
    },
    {
        id: 'ps005', stage: 2,
        eventTitle: '💬 宠物顾问出道',
        background: '宠物群帮人解答问题越来越多，私信咨询排起队',
        dialog: { speaker: '群友', content: '大佬能不能开付费咨询？我家狗拆家拆到想哭😭' },
        choices: [
            { text: '"宠物顾问"9.9一次先验证需求💰', effects: { savings: 2000, control: 10, anxiety: -5, toughness: 5 },
              triggerPre: 'victory_petshop',
              specialMessage: '💰 一周20多单！宠物赛道可能真有搞头' },
            { text: '都是爱宠人互相帮忙，收钱不好意思', effects: { toughness: 8, anxiety: -3, control: -5 },
              specialMessage: '😊 群里封了个"群宠医生"，没赚到钱，但被信任的感觉也很好' }
        ]
    },
    {
        id: 'ps006', stage: 2,
        eventTitle: '🎀 宠物社交派对',
        background: '宠物社交活动消费力惊人——手工蝴蝶结68，定制写真599起',
        dialog: { speaker: '组织者', content: '场场爆满！300多人参加人均消费200+，宠物经济太火了' },
        choices: [
            { text: '记下每个摊位定价，回去做份市场分析📊', effects: { control: 12, anxiety: 3, toughness: 3, savings: -300 },
              specialMessage: '📊 Excel比上班PPT还认真——食品、用品、医疗、美容，每个赛道都有机会' },
            { text: '买了可爱蝴蝶结给它戴，快乐最重要🎀', effects: { savings: -200, anxiety: -5, toughness: 3, health: 3 },
              specialMessage: '🎀 戴上蝴蝶结成全场焦点被拍照，你笑得比它还开心' }
        ]
    },
    {
        id: 'ps007', stage: 2,
        eventTitle: '🍖 冻干零食爆单',
        background: '闲鱼自制冻干零食口碑炸了，有宠物店老板问能不能批量供货',
        dialog: { speaker: '宠物店老板', content: '你做的鸡肉冻干反馈特别好！50包起订每包利润15块' },
        choices: [
            { text: '供！研究更多口味，打造宠物零食品牌🏭', effects: { savings: 3000, control: 12, anxiety: 5, health: -3 },
              triggerPre: 'victory_petshop',
              specialMessage: '🏭 厨房变零食工厂，毛孩子当试吃员。月销3000+比上班有成就感' },
            { text: '批量压力大万一食安出问题，小打小闹就好', effects: { savings: 500, anxiety: -3, control: 3, toughness: 3 },
              specialMessage: '🍖 每月多赚几百零花钱——它不知道主人在靠它恰饭' }
        ]
    },

    // ========== 第三阶段：宠物创业萌芽 ==========
    {
        id: 'ps008', stage: 3,
        eventTitle: '📹 品牌直播邀约',
        background: '账号2万粉，连锁品牌邀请新店开业直播，报酬3000+一年免费洗护',
        dialog: { speaker: '品牌方', content: '您粉丝粘性很高！邀请做开业直播，报酬+一年免费洗护' },
        choices: [
            { text: '接！顺便偷师学艺观察运营模式🕵️', effects: { savings: 3000, control: 12, anxiety: 3, toughness: 5 },
              specialMessage: '🕵️ 注意力全在偷看选品定价会员体系，偷拍30多张回去做了份"开店手册"' },
            { text: '社恐对镜头脚趾能抠出三室一厅，算了', effects: { anxiety: 5, toughness: -3, control: -3, savings: 0 },
              specialMessage: '🙈 看着毛孩子想：为了它勇气能多一点……下次吧' }
        ]
    },
    {
        id: 'ps009', stage: 3,
        eventTitle: '🏠 铺面开店抉择',
        background: '小区有铺面空着，房东是遛狗认识的邻居，愿给最低价月租3000',
        dialog: { speaker: '邻居大叔', content: '你天天遛狗又懂宠物又有人脉，这铺面开宠物店绝对合适！' },
        choices: [
            { text: '干了！写商业计划办执照，梦想照进现实🏪', effects: { savings: -15000, control: 15, anxiety: 10, toughness: 8 },
              triggerPre: 'victory_petshop',
              specialMessage: '🏪 招牌用毛孩子名字命名，开业那天眼眶红了——从裸辞到开店，走出了自己的路。但这只是开始，真正的考验还在后头' },
            { text: '万一赔了连裸辞底气都没了……再想想', effects: { anxiety: 12, control: -5, toughness: -5 },
              specialMessage: '😔 犹豫太久铺面被人租走。它蹭你的腿：没关系还有机会' }
        ]
    },
    {
        id: 'ps010', stage: 3,
        eventTitle: '🤝 合伙创业提议',
        background: '群里几个朋友提议合伙——一个会美容一个懂营养一个有供应链',
        dialog: { speaker: '合伙人A', content: '四人每人出2万！我美容你运营另两个管供应链配方，黄金组合！' },
        choices: [
            { text: '合伙创业！签协议分股份，宠物梦之队集结🤝', effects: { savings: -12000, control: 15, anxiety: 8, toughness: 8 },
              specialMessage: '🤝 吵了好几次架但达成共识——创业不是一个人的孤军奋战' },
            { text: '合伙最容易翻脸，朋友归朋友生意归生意', effects: { anxiety: 5, toughness: 5, control: 3 },
              specialMessage: '🤔 他们三个还是开了店，偶尔去帮忙，看着热闹心里五味杂陈' }
        ]
    },
    {
        id: 'ps011', stage: 3,
        eventTitle: '📰 宠物经济3000亿',
        background: '新闻：2024年宠物经济突破3000亿，年增长超20%',
        dialog: { speaker: '财经新闻', content: '🔥 宠物经济3000亿！单只年均消费超6000，服务增速最快' },
        choices: [
            { text: '3000亿！all in宠物赛道做大做强💪', effects: { control: 12, anxiety: 5, toughness: 8, savings: -2000 },
              triggerPre: 'victory_petshop',
              specialMessage: '🏪 写了三年规划：一年口碑、两年线上、三年分店。毛孩子趴在计划书上睡着了——它不知道自己就是这一切的起点。方向定了，接下来才是真正的考验' },
            { text: '泡沫可能也3000亿，竞争激烈谨慎为上', effects: { anxiety: 8, control: 5, toughness: -3 },
              specialMessage: '📉 几家新店没撑三个月就关了，创业果然不是靠情怀就行' }
        ]
    },

    // ========== 第四阶段：宠物事业腾飞 ==========
    {
        id: 'ps012', stage: 4,
        eventTitle: '⭐ 宝藏宠物店出圈',
        background: '宠物店回头客70%，点评4.9，小红书"必去宝藏宠物店"，周末排队预约',
        dialog: { speaker: '客户评价', content: '⭐⭐⭐⭐⭐ 老板超专业洗完还送手工零食！以后认准这家！' },
        choices: [
            { text: '趁热找投资开分店，宠物帝国起步🚀', effects: { savings: 15000, control: 15, anxiety: 5, health: -5 },
              triggerVictory: 'victory_petshop',
              specialMessage: '🚀 天使投资人看中"社区精品+线上IP"模式，拿到50万融资——路走通了' },
            { text: '突然好累……把店转让，回归普通养宠生活吧🐾', effects: { savings: 15000, anxiety: -12, toughness: 12, health: 5 },
              specialMessage: '🐾 把店转给合伙人回家撸猫——陪毛孩子不需要开店这个理由' }
        ]
    },
    {
        id: 'ps013', stage: 4,
        eventTitle: '💰 上市公司收购邀约',
        background: '宠物零食品牌月销破万，上市公司开价50万买断品牌+配方',
        dialog: { speaker: '上市公司', content: '50万收购品牌配方，您可留任顾问年薪30万起' },
        choices: [
            { text: '50万到手！从裸辞到被收购，赢麻了💰', effects: { savings: 50000, anxiety: -15, control: 10, toughness: 10 },
              triggerVictory: 'victory_petshop',
              specialMessage: '💰 签合同手都抖——裸辞时6万存款，现在靠毛孩子赚了好几倍' },
            { text: '品牌太累了，卖掉配方回去好好陪毛孩子😮‍💨', effects: { savings: 10000, control: 15, anxiety: 8, toughness: 12 },
              specialMessage: '😮‍💨 配方授权给代工厂收了一笔钱——也许陪伴才是最好的生意' }
        ]
    },
    {
        id: 'ps014', stage: 4,
        eventTitle: '🐶 裸辞一年感悟',
        background: '裸辞快一年，从内耗打工人变成小区最受欢迎的宠物店老板',
        dialog: { speaker: '内心OS', content: '裸辞最大收获不是自由不是钱，是找到了真正热爱的事' },
        choices: [
            { text: '开宠物公益基金帮助流浪动物🐾', effects: { savings: -5000, anxiety: -18, toughness: 15, health: 8 },
              specialMessage: '🐾 "毛孩子回家"第一批10只流浪猫全被领养——活成了最喜欢的样子' },
            { text: '在店里办"裸辞一周年"派对🎉', effects: { savings: -2000, anxiety: -15, toughness: 12, health: 5, control: 8 },
              specialMessage: '🎉 20多只毛孩子撒欢切爪印蛋糕——"后悔裸辞吗？""后悔没更早裸辞"' }
        ]
    },
    {
        id: 'ps015', stage: 4,
        eventTitle: '🎤 逆袭故事采访',
        background: '记者来采访"裸辞开宠物店逆袭"，说起毛孩子就打开话匣子',
        dialog: { speaker: '记者', content: '很多人裸辞后迷茫，您怎么找到宠物赛道的？' },
        choices: [
            { text: '"热爱。赚钱是副产品，跟毛孩子在一起才是主线"🎤', effects: { toughness: 15, anxiety: -12, control: 10, savings: 5000 },
              triggerVictory: 'victory_petshop',
              specialMessage: '🎤 报道后店爆火，它成了"镇店之宝"——不知道自己是整个故事的主角' },
            { text: '"其实在考虑关店试试别的……宠物会养但不当事业了"🤔', effects: { toughness: 10, anxiety: -10, control: 8, health: 5 },
              specialMessage: '🤔 记者愣了一下。回家路上想：宠物店教会很多，但也许还有其他可能' }
        ]
    }
];