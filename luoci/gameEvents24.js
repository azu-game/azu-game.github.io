// gameEvents24.js - 女性视角高共鸣事件（5个，参考小红书热门内容）
// 主题覆盖：容貌焦虑、职场性别歧视回忆、独居安全感、月经/身体自主权、女性友谊

export const FEMALE_PERSPECTIVE_EVENTS = [
    // ===== 事件1：容貌焦虑与医美诱惑 =====
    {
        id: 'fw001', stage: 1,
        eventTitle: '💄 素颜挑战与医美抉择',
        background: '刷到"裸辞后素颜一个月皮肤变好了"，评论区全是医美广告。以前化妆2小时才敢出门，现在一周没照镜子了',
        dialog: { speaker: '闺蜜微信', content: '姐妹！趁裸辞去做个水光针💉 团购才1980！女人要对自己好一点～' },
        choices: [
            {
                text: '不了，素颜挺好的。现在只需要取悦自己🌿',
                effects: { anxiety: -8, control: 10, toughness: 8, health: 3, savings: 0 },
                specialMessage: '🪞 素颜自拍："裸辞30天，无粉底但有笑容"。姐妹评论"看哭了，我每天带妆12小时"——素颜出门，也是一种勇敢'
            },
            {
                text: '去！打工攒的钱不花在自己脸上花在哪💉',
                effects: { savings: -2500, anxiety: -5, control: -3, toughness: 3, health: -2 },
                specialMessage: '💉 做完确实嫩了，但恢复期红肿三天不敢出门。"花2500买了三天社恐"——想想以前买的500块口红，都是容貌焦虑税'
            }
        ]
    },

    // ===== 事件2：职场性别歧视的PTSD =====
    {
        id: 'fw003', stage: 2, minMonth: 3,
        eventTitle: '💪 职场往事与自我和解',
        background: '半夜梦到前公司——领导说"女生做到这样就可以了"。裸辞最后一根稻草，是那句"反正你早晚要回家带孩子"',
        dialog: { speaker: '内心OS', content: '业绩第一却被跳过晋升，理由是"快到结婚年龄了不稳定"。那套评价标准，从来不是为你设计的' },
        choices: [
            {
                text: '写了篇《领导对女员工说过的话》发脉脉，匿名的💢',
                effects: { anxiety: -10, control: 8, toughness: 12, health: 3 },
                specialMessage: '💢 炸了——3000+评论全是相似经历。"面试被问几岁生""怀孕被调岗"……不是不够优秀，是天花板本来就矮。把伤疤亮出来，就是在开路'
            },
            {
                text: '深呼吸，翻个身继续睡。过去的事就让它过去吧🌙',
                effects: { anxiety: -3, toughness: 5, health: 5, control: 3 },
                specialMessage: '🌙 睡前写了三行日记："不是我不够好，是那个环境配不上我。"——允许自己慢慢痊愈，不是所有伤口都要写成爆款'
            }
        ]
    },

    // ===== 事件3：独居安全感与夜晚恐惧 =====
    {
        id: 'fw004', stage: 1,
        eventTitle: '🔐 半夜门口有个奇怪的声音',
        background: '一个人住后发现安全感得自己搭建。上周快递被偷，物业说"注意安全"——于是研究了独居安全方案',
        dialog: { speaker: '小红书推送', content: '🔒 独居女生安全指南：智能门锁+摄像头+防狼喷雾三件套！评论：还要在门口放双男鞋……' },
        choices: [
            {
                text: '下单智能门锁+摄像头！安全感自己给，不需要摆男鞋🔐',
                effects: { savings: -1200, anxiety: -10, control: 12, toughness: 8, health: 3 },
                specialMessage: '🔐 装完智能锁那晚睡了最踏实的一觉。发小红书"独居女生不需要男鞋，需要智能锁和底气"——5000赞'
            },
            {
                text: '门口放了双42码运动鞋，便宜又有效……虽然心酸😅',
                effects: { savings: -30, anxiety: -3, control: -3, toughness: -2 },
                specialMessage: '👟 每次开门看到那双没有主人的鞋，都有点说不出的滋味。闺蜜来家问"交男朋友了？"你说"没有，那是我的保安"——笑着笑着有点想哭'
            }
        ]
    },

    // ===== 事件4：生理期与身体自主权 =====
    {
        id: 'fw005', stage: 2, minMonth: 2,
        eventTitle: '🩸 身体突然发来一条预警',
        background: '以前来姨妈只能偷偷吃止痛药硬撑开会，请假说"身体不舒服"领导问"是不是又来那个了"。现在终于可以光明正大躺一天',
        dialog: { speaker: '内心OS', content: '红糖水热水袋追剧一整天。以前觉得请假丢人，现在觉得——不舒服就休息，天经地义' },
        choices: [
            {
                text: '给自己设"月经假"——每月1天只做喜欢的事🩸',
                effects: { anxiety: -8, health: 8, toughness: 8, control: 5 },
                specialMessage: '🩸 热水袋+止痛药=温柔小窝。发"裸辞最大福利是月经假"，评论区哭了："上班六年没敢请过"——疼不丢人，忍着才丢人'
            },
            {
                text: '虽然不上班但还是内疚躺了一天……明天加倍努力💪',
                effects: { anxiety: 3, health: 3, toughness: -3, control: -2 },
                specialMessage: '😔 躺了一天但脑子没闲着，一直想明天干嘛。忽然意识到——学会休息本身也是技能'
            }
        ]
    },

    // ===== 事件5：女性友谊的力量 =====
    {
        id: 'fw006', stage: 2, minMonth: 3,
        eventTitle: '🍷 姐妹生死局之夜',
        background: '裸辞后社交圈缩小，但留下来的闺蜜更铁了。周五晚四个人聚你家，红酒薯片电影投屏——比任何团建都治愈',
        dialog: { speaker: '闺蜜群"姐妹生死局"', content: '🍷 今晚我家！红酒我带薯片你带！主题：骂前公司＋互吹彩虹屁＋搞钱计划！' },
        choices: [
            {
                text: '来！前领导最离谱语录比赛，输的洗碗🍷',
                effects: { anxiety: -12, toughness: 10, health: 5, control: 3 },
                specialMessage: '🍷 笑到肚疼哭到妆花。凌晨2点躺地上聊人生——最奢侈的不是包，是能说真话的朋友'
            },
            {
                text: '有点社恐……下次吧，今天就想一个人待着🛋️',
                effects: { anxiety: 3, toughness: -2, control: 5, health: -2 },
                specialMessage: '🛋️ 刷到闺蜜发的聚会照——看起来很开心。有点后悔，但确实没力气社交。发了个"下次一定"——希望不是客套话'
            }
        ]
    }
];