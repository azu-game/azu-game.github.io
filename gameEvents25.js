// gameEvents25.js - 游戏博主事件链（从直播间到百万粉UP主）
// 入口依赖：以下任一事件选项可标记 hasGamingBlog=true
// - game008选项0："认真经营直播间"（直播初体验）
// - game005选项0："接几单代练试试"（代练赚钱 → 顺手录操作集锦）
// - game012选项0："接游戏评测"（游戏体验官 → 粉丝催开频道）
// - game015选项0："文章火了趁热更新"（游戏自律指南 → 读者求视频版）
// 事件ID前缀：gb（gaming blogger）

export const GAMING_BLOGGER_EVENTS = [
    // ===== 可跨阶段触发的游戏博主培养事件（非必需连续事件链）=====
    // [v47.0] 优化：游戏博主结局改为"Flag + 属性判定"模式
    // 只要标记了hasGamingBlog，满足属性条件即可在阶段4解锁结局，无需完成所有gb事件
    {
        id: 'gb001', stage: 2, minMonth: 2,
        eventTitle: '🎬 第一条游戏剪辑',
        background: '直播回放剪了个3分钟精华，配上热门BGM发B站。睡前看一眼——播放量破万了？！',
        dialog: { speaker: '弹幕', content: '"剪辑节奏太好了！""求BGM！""关注了催更！""这操作我看了三遍"' },
        choices: [
            {
                text: '研究爆款视频结构，每周固定更新两条',
                effects: { savings: 500, control: 10, anxiety: -5, health: -5, workHabit: 5, toughness: 5 },
                triggerPre: 'victory_gaming_blogger',
                specialMessage: '📈 坚持更新一个月粉丝破5000！评论区有人说"你是被大厂耽误的UP主"——笑着笑着哭了'
            },
            {
                text: '随缘更新，灵感来了就剪，没灵感就打游戏',
                effects: { anxiety: -3, control: 3, toughness: 3 },
                specialMessage: '😅 佛系更新一个月涨了200粉。算法不等人，但你的快乐不需要算法认证'
            }
        ]
    },
    {
        id: 'gb002', stage: 2, minMonth: 3,
        eventTitle: '🔥 黑粉来了',
        background: '一条吐槽某游戏BUG的视频火了，评论区涌入大量粉丝和黑粉对线',
        dialog: { speaker: '黑粉评论', content: '"就这水平也配做UP主？""裸辞的人果然闲得慌""回去上班吧别丢人了"' },
        choices: [
            {
                text: '把黑粉评论做成鬼畜视频，以毒攻毒',
                effects: { toughness: 10, control: 8, anxiety: -5, savings: 300 },
                triggerPre: 'victory_gaming_blogger',
                specialMessage: '🎭 鬼畜视频播放量是原视频的3倍！黑粉气到注销账号，粉丝笑称你是"互联网嘴替"'
            },
            {
                text: '关掉评论区躺了一天，怀疑自己是不是不适合',
                effects: { anxiety: 12, toughness: -5, control: -3, health: -3 },
                specialMessage: '😢 躺了一天后打开后台发现涨了800粉——原来争议就是流量，但心里的刺还在'
            }
        ]
    },

    // ===== 第三阶段 游戏博主事件 =====
    {
        id: 'gb003', stage: 2, minMonth: 4,
        eventTitle: '📊 选题焦虑症',
        background: '粉丝破2万但增长放缓。刷同行视频到凌晨3点，越看越焦虑——别人怎么都比我有创意',
        dialog: { speaker: '内心OS', content: '上一条视频数据扑了，是不是选题不行？要不要蹭热点？可蹭热点又觉得掉价……' },
        choices: [
            {
                text: '做自己擅长的深度游戏解析，不跟风不蹭热点',
                effects: { control: 10, toughness: 8, anxiety: -8, health: 3, workHabit: 3 },
                triggerPre: 'victory_gaming_blogger',
                specialMessage: '🎯 深度解析系列虽然播放量不高但完播率惊人，B站给了推荐位！粉丝说"全网只有你在认真做内容"'
            },
            {
                text: '什么火做什么，蹭热点追热搜效率最高',
                effects: { savings: 1500, anxiety: 5, control: 5, toughness: -3, health: -5 },
                specialMessage: '📈 蹭了三波热点涨了1万粉但掉粉也快。评论区开始说"变了"——流量和口碑真的不可兼得？'
            }
        ]
    },
    {
        id: 'gb004', stage: 3, minMonth: 4,
        eventTitle: '💰 第一笔恰饭',
        background: '一家游戏外设品牌找你做推广，报酬5000块。粉丝3万，终于有人愿意为你的内容买单了',
        dialog: { speaker: '品牌方', content: '我们很喜欢您的风格！这款机械键盘想请您做一期体验视频，预算5000，自由发挥' },
        choices: [
            {
                text: '接！但坚持真实体验，优缺点都说，不恰烂饭',
                effects: { savings: 5000, control: 10, toughness: 8, anxiety: -10 },
                triggerPre: 'victory_gaming_blogger',
                specialMessage: '✊ 视频里直说了键盘的缺点，品牌方居然追加了合作——"就喜欢你这种真实感"。粉丝刷屏"良心UP主"'
            },
            {
                text: '5000块够活一个月了，品牌方说啥我写啥',
                effects: { savings: 5000, anxiety: -5, toughness: -5, control: -3 },
                specialMessage: '💸 钱到手了但评论区一眼看出是广告。掉了500粉，有人取关时留言"取关了，变味了"——心里不是滋味'
            }
        ]
    },
    {
        id: 'gb005', stage: 3, minMonth: 5,
        eventTitle: '🤝 MCN找上门',
        background: '一家MCN公司看中你的成长潜力，开出保底月薪8000+流量分成的签约条件',
        dialog: { speaker: 'MCN经纪人', content: '签我们！保底8000，流量分成另算，还帮你对接品牌资源。独立UP主太难了，我们帮你少走弯路' },
        choices: [
            {
                text: '裸辞就是为了自由，签约不就又给人打工了？婉拒',
                effects: { toughness: 12, control: 8, anxiety: 5, workHabit: -3 },
                triggerPre: 'victory_gaming_blogger',
                specialMessage: '💪 拒绝后焦虑了两天，但打开后台看到粉丝留言"支持独立创作"——自由的代价是孤独，但值得'
            },
            {
                text: '先签着试试，有保底收入心里踏实，不行再解约',
                effects: { savings: 8000, anxiety: -10, control: -5, workHabit: 8 },
                specialMessage: '📋 签约后确实轻松了，但每周必须更新3条，选题要过审……怎么有种回到大厂写周报的感觉'
            }
        ]
    },

    // ===== 第四阶段 游戏博主事件（可触发结局）=====
    {
        id: 'gb006', stage: 4, minMonth: 7,
        eventTitle: '🏆 年度百大UP主',
        background: '粉丝破30万！B站年度百大UP主评选，你居然入围了游戏区TOP10',
        dialog: { speaker: 'B站官方', content: '恭喜您入围2025年度百大UP主候选名单！请确认出席颁奖典礼' },
        choices: [
            {
                text: '穿着裸辞那天的格子衫上台领奖，发言感谢每一个粉丝',
                effects: { savings: 20000, toughness: 15, control: 12, anxiety: -15, health: 3 },
                triggerPre: 'victory_gaming_blogger',
                specialMessage: '🏆 台上说"一年前我还在工位上偷偷打游戏，现在打游戏就是我的工作"——全场起立鼓掌，弹幕刷满了❤️'
            },
            {
                text: '太社恐了不敢上台，录了段视频远程参加',
                effects: { savings: 10000, anxiety: -8, toughness: 5, control: 5 },
                specialMessage: '📹 视频里说"社恐UP主的终极挑战不是游戏BOSS而是上台说话"——反而因为真实又圈了一波粉'
            }
        ]
    },
    {
        id: 'gb007', stage: 4, minMonth: 8,
        eventTitle: '🎮 游戏公司邀请内测',
        background: '某大厂新游戏邀请你做首批内测体验官，还给了独家爆料权。这意味着你已经是行业认可的KOL了',
        dialog: { speaker: '游戏制作人', content: '我们团队都是您的粉丝！新作想请您首发体验，独家内容随便发，我们只求真实反馈' },
        choices: [
            {
                text: '接了！认真体验写万字评测，这是对游戏和粉丝的尊重',
                effects: { savings: 15000, control: 12, toughness: 10, anxiety: -10, workHabit: 5 },
                triggerPre: 'victory_gaming_blogger',
                specialMessage: '📝 万字评测发出后制作人亲自转发说"这是我见过最专业的评测"。从玩家到被开发者认可——裸辞打游戏的终极形态'
            },
            {
                text: '随便玩玩出个视频就行，别太认真搞得像上班',
                effects: { savings: 8000, anxiety: -5, toughness: 3, control: -3 },
                specialMessage: '😅 视频确实轻松但评论区说"感觉敷衍了"。有时候认真和自由并不矛盾'
            }
        ]
    },
    {
        id: 'gb008', stage: 4, minMonth: 9,
        eventTitle: '🌟 百万粉达成',
        background: '粉丝突破100万！从裸辞第一天的3个粉丝直播间，到现在的百万粉游戏UP主。手机推送炸了，前同事群都在转你的视频',
        dialog: { speaker: '前同事', content: '卧槽百万粉那个UP主是你？？我天天午休看你视频！老板问我笑什么我说在看BUG文档😂' },
        choices: [
            {
                text: '发一条"从裸辞到百万粉"的纪录片，把这一年的心路历程都拍进去🎬',
                effects: { savings: 30000, control: 15, toughness: 15, anxiety: -15, health: 5 },
                triggerVictory: 'victory_gaming_blogger',
                specialMessage: '🎬 纪录片播放量破千万，热搜第一。弹幕最多的一句是"谢谢你让我相信热爱可以当饭吃"'
            },
            {
                text: '百万粉不是终点，签约游戏公司做联合创始人，把爱好做成事业帝国💎',
                effects: { savings: 50000, control: 18, anxiety: 5, health: -5, workHabit: 8 },
                tags: { hustler: 3 },
                triggerPre: 'victory_money'
            }
        ]
    }
];