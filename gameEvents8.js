// gameEvents8.js - 理财相关事件（黄金、炒股、基金、虚拟币等整活理财事件）

export const FINANCE_EVENTS = [
    // ===== 第一阶段 理财事件 =====
    {
        id: 'fin001', stage: 1,
        eventTitle: '💰 黄金涨疯了',
        background: '黄金又涨了！从400涨到680一克，后悔当初没买',
        dialog: { speaker: '妈妈', content: '妈让你去年买黄金你不听，现在680了！你表姐买了100克赚了快3万！' },
        choices: [
            {
                text: '妈说得对！680就680先上车，买10克压惊🏃',
                effects: { savings: -6800, anxiety: 8, control: -5, toughness: -3 },
                specialMessage: '📉 买完第二天就回调了20块一克，心态崩了。追涨杀跌是理财大忌'
            },
            {
                text: '680属实有点高……再等等万一回调呢🤔',
                effects: { control: 8, toughness: 5, anxiety: 3 },
                specialMessage: '🧠 没被FOMO裹挟。"买在恐惧卖在贪婪"才是正确心态'
            }
        ]
    },
    {
        id: 'fin002', stage: 1,
        eventTitle: '🔥 抖音日入500的秘密',
        background: '刷到一个抖音博主分享炒股心得，看起来挺专业，评论区好多人说跟着赚了',
        dialog: { speaker: '股票大V', content: '跟我节奏走！今天又吃两个涨停！学员群998包你月入过万！' },
        choices: [
            {
                text: '998也不贵，万一学到东西呢？试试💰',
                effects: { savings: -3998, anxiety: 15, control: -8, toughness: -5 },
                specialMessage: '💀 推荐的股全暴跌，大V就是庄托先建仓再喊散户接盘，你成了韭菜'
            },
            {
                text: '日入500为什么还卖998的课？这逻辑……🧐',
                effects: { control: 10, toughness: 6, anxiety: -3 },
                specialMessage: '🎯 真赚钱的不会在抖音收998教你。三个月后大V被证监会处罚了'
            }
        ]
    },
    {
        id: 'fin004', stage: 1,
        eventTitle: '🪙 群里有人晒了一张收益图',
        background: '前同事群里炫耀炒比特币赚了10万，发了收益截图',
        dialog: { speaker: '前同事', content: '我前天买的比特币又涨了！一月翻倍！你们还拿死工资呢？[收益截图]' },
        choices: [
            {
                text: '冲！先入5000感受一下，万一暴富呢🚀',
                effects: { savings: -5000, anxiety: 15, control: -10, toughness: -5 },
                specialMessage: '🎢 买完连跌三天，第五天割肉亏1200。每5分钟看一次行情，币圈真不是你能玩的'
            },
            {
                text: '欣赏了一下截图就退出群聊，围观不参与🍿',
                effects: { control: 8, toughness: 8, anxiety: -3 },
                specialMessage: '🧊 一月后那同事群里哭诉亏了20万。你默默截图："炒币有风险，围观需谨慎"'
            }
        ]
    },
    {
        id: 'fin005', stage: 1,
        eventTitle: '✨ 妈妈牌金豆理财',
        background: '妈妈在菜市场听说"买金豆"最稳，转了5000让你去买',
        dialog: { speaker: '妈妈', content: '{playerName}，妈转了5000你去金店买几颗小金豆存着，比放银行划算！' },
        choices: [
            {
                text: '听妈妈的话，买7颗小金豆放抽屉，闪闪发光有安全感✨',
                effects: { savings: -500, anxiety: -8, control: 3, toughness: 5 },
                specialMessage: '✨ 焦虑时看一眼金豆就踏实了。"妈妈牌理财"给精神上的安全感'
            },
            {
                text: '跟妈妈科普黄金ETF手续费更低更划算📱',
                effects: { control: 5, anxiety: 3, toughness: -3 },
                specialMessage: '📊 妈妈不懂ETF以为你搞传销，教育了你一小时"实物黄金才是硬道理"——代沟啊'
            }
        ]
    },

    // ===== 第二阶段 理财事件 =====
    {
        id: 'fin006', stage: 2,
        eventTitle: '🐂 朋友圈突然热闹起来',
        background: 'A股暴涨5%！朋友圈全是"牛来了！冲！"',
        dialog: { speaker: '朋友圈', content: '"沪指暴涨5%牛市来了！""今天赚了一个月工资！""不入场来不及了！"' },
        choices: [
            {
                text: '开户入金2万！牛市来了不上车等啥🐂',
                effects: { savings: -8000, anxiety: 15, control: -10, toughness: -5, health: -3 },
                specialMessage: '📉 完美买在最高点，次日暴跌4%被套8000。左手盯股票右手查焦虑症'
            },
            {
                text: '刷完朋友圈关手机出门跑步，看戏就好🏃',
                effects: { control: 12, toughness: 8, anxiety: -3, health: 3 },
                specialMessage: '🏃 一周后A股果然大跌，冲进去的都在骂街。裸辞教你最重要的事："不跟风"'
            }
        ]
    },
    {
        id: 'fin007', stage: 2,
        eventTitle: '🍶 倒卖茅台套利',
        background: '小红书帖子："裸辞后倒卖茅台赚了5万"，官方1499转手2800',
        dialog: { speaker: '小红书帖子', content: '官方渠道抢飞天茅台1499转手卖2800，一瓶净赚1300！' },
        choices: [
            {
                text: '研究半月攻略花500买脚本，冲一把🍶',
                effects: { savings: 1500, anxiety: 5, control: 3, toughness: 3, health: -3 },
                specialMessage: '🍶 折腾一月抢到3瓶差价4200，净赚3200。不多但"套利思维"让你觉得开窍了'
            },
            {
                text: '抢茅台越来越卷了，不太靠谱算了🤷',
                effects: { control: 5, anxiety: 3, toughness: -3 },
                specialMessage: '🤷 后来茅台放开渠道价格跌到2200，囤货的人都亏了。有些钱不是所有人能赚的'
            }
        ]
    },
    {
        id: 'fin008', stage: 2,
        eventTitle: '🤖 AI炒股年化35%？',
        background: '前同事用ChatGPT写了量化策略，回测年化35%，拉你一起投',
        dialog: { speaker: '前同事', content: '我用AI写了量化策略回测年化35%！准备拿10万实盘，有人一起吗？' },
        choices: [
            {
                text: 'AI量化很前沿，跟着投5000试水🤖',
                effects: { savings: -3000, anxiety: 12, control: -5, toughness: -3 },
                specialMessage: '🤖 实盘两月策略拉胯——手续费滑点黑天鹅全没考虑，5000亏了3000。回测≠实战'
            },
            {
                text: '回测35%……真这么猛华尔街早抢着用了🤨',
                effects: { control: 8, toughness: 5, anxiety: -3 },
                specialMessage: '📈 你不懂量化但懂道理——AI真能稳赚35%华尔街早失业了'
            }
        ]
    },
    {
        id: 'fin009', stage: 2,
        eventTitle: '📋 UP主教的存钱大法',
        background: 'B站学理财，跟UP主弄懂了"资产配置"概念',
        dialog: { speaker: 'B站UP主', content: '今天教大家"4321法则"：40%保值增值、30%日常开销、20%投资自己、10%保险' },
        choices: [
            {
                text: '按4321法则重新规划，买了货基+指基+意外险📋',
                effects: { savings: -1500, anxiety: -6, control: 12, toughness: 8, health: 2 },
                specialMessage: '🎓 第一次有系统理财框架。理财不是"暴富"是"不变穷"，这认知比赚10万更值'
            },
            {
                text: '理论挺好但想搞刺激的，炒股它不香吗🎰',
                effects: { anxiety: 5, control: -5, toughness: -3 },
                specialMessage: '🎰 把理财当赌博追求刺激不追求稳健，迟早要交学费'
            }
        ]
    },
    {
        id: 'fin010', stage: 2,
        eventTitle: '📊 发现银行App一个新功能',
        background: '发现银行APP"纸黄金"功能，1块就能买，比实物黄金门槛低',
        dialog: { speaker: '内心OS', content: '纸黄金1块起买随时交易，比炒股简单啊' },
        choices: [
            {
                text: '投3000试试，定好止盈止损严格执行📊',
                effects: { savings: 800, anxiety: -3, control: 8, toughness: 5 },
                specialMessage: '📊 学会了"纪律交易"两个月小赚800。理财最重要不是技术是纪律'
            },
            {
                text: '每天盯着涨跌凭感觉操作，跟着心走📱',
                effects: { savings: -2000, anxiety: 15, control: -8, health: -5, toughness: -5 },
                specialMessage: '😵 犯了散户通病"卖飞+死扛"。裸辞本来就焦虑加上亏钱开始失眠了'
            }
        ]
    },

    // ===== 第三阶段 理财事件 =====
    {
        id: 'fin011', stage: 3,
        eventTitle: '🧠 6800块的财富密码',
        background: '朋友推荐理财训练营，说老师是金融圈大佬，好几人上完都说开窍了',
        dialog: { speaker: '朋友', content: '上了个财商课特别好！老师是金融集团前VP，3天教你打造被动收入！6800绝对值！' },
        choices: [
            {
                text: '投资大脑最好的投资！6800交了去开开眼界🧠',
                effects: { savings: -6800, anxiety: 10, control: -5, toughness: -5 },
                specialMessage: '💸 3天内容B站免费能学90%，剩下10%是让你买更贵的课。"财商培训"就是割韭菜'
            },
            {
                text: '6800够活一个月……还是B站自学吧📚',
                effects: { control: 8, toughness: 5, anxiety: -3 },
                specialMessage: '📚 真正理财知识都免费，付费的是"被成功学PUA的焦虑感"'
            }
        ]
    },
    {
        id: 'fin012', stage: 3,
        eventTitle: '🚨 小区群炸了一条消息',
        background: '邻居说认识某公司内部人，有内部认购机会，回报很可观',
        dialog: { speaker: '小区邻居', content: '我亲戚在XX公司明年上市！内部认购1万一份，上市后保守翻10倍！' },
        choices: [
            {
                text: '翻10倍？冲一份！搏一搏单车变摩托🏍️',
                effects: { savings: -10000, anxiety: 15, control: -10, toughness: -8 },
                specialMessage: '🚨 三月后根本没上市计划，"原始股"是废纸。邻居搬走了1万打水漂'
            },
            {
                text: '感觉哪里不对，别碰了顺便群里提醒大家🚨',
                effects: { control: 12, toughness: 8, anxiety: -5 },
                specialMessage: '🛡️ 你的提醒让几个邻居免于上当。一个阿姨差点投5万特意来敲门道谢'
            }
        ]
    },
    {
        id: 'fin013', stage: 3,
        eventTitle: '📈 金价突破720！冲还是跑？',
        background: '黄金涨到720历史新高！分析师有人说冲800有人说要崩',
        dialog: { speaker: '新闻', content: '📈 金价再创新高突破720/克！分析师观点分歧：冲800还是崩盘回调？' },
        choices: [
            {
                text: '不猜顶了，每月定投1000黄金ETF细水长流💧',
                effects: { savings: -1000, anxiety: -8, control: 12, toughness: 8 },
                specialMessage: '📈 "定投"是对抗市场波动最好武器。不再焦虑涨跌，三月后定投账户小赚8%'
            },
            {
                text: '720太贵了……再等等看说不定回调⏳',
                effects: { anxiety: 8, control: -3, toughness: -3 },
                specialMessage: '😤 三月后涨到780更不敢买，再三月820……永远在等便宜永远等不到'
            }
        ]
    },
    {
        id: 'fin014', stage: 3,
        eventTitle: '🐾 边玩边赚的链游邀请',
        background: '程序员朋友做了区块链养电子宠物游戏，每只是NFT，号称"Play to Earn"',
        dialog: { speaker: '程序员朋友', content: '做了个链游养虚拟宠物，最稀有的已经被炒到2个ETH！来玩有空投！' },
        choices: [
            {
                text: '花0.1个ETH入场试玩，边玩边赚🎮',
                effects: { savings: -2000, anxiety: 10, control: -5, health: -3, toughness: -3 },
                specialMessage: '🐾 肝两周养出稀有级，想卖时没人接盘。宠物在链上永垂不朽，钱回不来了'
            },
            {
                text: '实物宠物都养不起还养电子的？下次一定😂',
                effects: { control: 8, toughness: 5, anxiety: -3 },
                specialMessage: '🧠 学会了分辨"创新"和"套路"。真正有价值的项目不需要FOMO营销'
            }
        ]
    },
    {
        id: 'fin015', stage: 3,
        eventTitle: '📝 小白理财笔记火了',
        background: '做了"裸辞理财日记"账号，记录从小白到建立投资体系的过程',
        dialog: { speaker: '小红书粉丝', content: '"太真实了！""终于有人说人话不吹年化20%""关注了！"' },
        choices: [
            {
                text: '每周更新一篇理财复盘，分享真实收益和踩坑📝',
                effects: { savings: 2000, anxiety: -8, control: 10, toughness: 8, workHabit: 3 },
                specialMessage: '📝 真实接地气三月积累2万粉。有平台找你做科普，每篇稿费1000，踩坑也能变收入'
            },
            {
                text: '写了两篇发现自己赚的也不多，不好意思继续了😅',
                effects: { anxiety: 3, toughness: -5, control: -3 },
                specialMessage: '😔 小额理财经验其实比百万大V更有参考价值'
            }
        ]
    },

    // ===== 第四阶段 理财事件 =====
    {
        id: 'fin016', stage: 4,
        eventTitle: '🎯 被动收入体系',
        background: '理财体系建起来了——黄金定投+指基+货基，账户多了1.2万收益',
        dialog: { speaker: '内心OS', content: '理财账户赚了1.2万……不多但这是真正的"被动收入"！钱在帮我赚钱！' },
        choices: [
            {
                text: '收益继续复投！长期主义，目标覆盖20%生活费🎯',
                effects: { savings: 5000, anxiety: -8, control: 12, toughness: 10 },
                specialMessage: '🎯 被动收入覆盖20%支出，裸辞焦虑降了一大截。财务自由=被动收入>支出'
            },
            {
                text: '赚了1.2万信心大增！大部分存款All in股市📈',
                effects: { savings: -10000, anxiety: 15, control: -8, toughness: -5, health: -3 },
                specialMessage: '📉 贪心是理财最大敌人。加仓后暴跌一周亏掉半年利润——"别在赢时加注"'
            }
        ]
    },
    {
        id: 'fin017', stage: 4,
        eventTitle: '🎫 这站刚出了个二等奖',
        background: '路过彩票站看到"年轻人第一桶金来自彩票"的梗，鬼使神差走了进去',
        dialog: { speaker: '彩票站老板', content: '来一注？最近这站出了二等奖80万！试试手气？' },
        choices: [
            {
                text: '买100块当娱乐，中不中图个乐🎫',
                effects: { savings: -100, anxiety: -3, toughness: 3, control: 3 },
                specialMessage: '🎫 刮刮乐中了10块买了瓶水。彩票期望收益是负的但偶尔花100买个"希望"不算浪费'
            },
            {
                text: '手气要来了！以后每天50雷打不动买彩票🎰',
                effects: { savings: -3000, anxiety: 12, control: -6, toughness: -5 },
                specialMessage: '🎰 一月花3000最多中过200。终于醒悟——彩票是"穷人税"。把彩票站从地图上删了'
            }
        ]
    },
    {
        id: 'fin018', stage: 4,
        eventTitle: '👟 闲鱼倒卖商机',
        background: '闲鱼卖闲置发现商机——绝版球鞋限量手办价格翻了好几倍',
        dialog: { speaker: '闲鱼买家', content: '老板这双绝版AJ市场价8000了，我出7500你卖不卖？' },
        choices: [
            {
                text: '有搞头！系统研究二手市场搞个倒卖体系👟',
                effects: { savings: 8000, anxiety: -5, control: 10, toughness: 5, workHabit: 3 },
                specialMessage: '👟 球鞋手办停产乐高低买高卖，闲鱼店月入3000+。谁说理财一定要炒股买基金'
            },
            {
                text: '卖这双赚个差价就行，倒卖太费精力😴',
                effects: { savings: 3000, anxiety: -3, control: 3, toughness: -3 },
                specialMessage: '💤 偏好低风险低收益，每个人都有自己的"理财舒适区"'
            }
        ]
    },
    {
        id: 'fin019', stage: 4,
        eventTitle: '📝 理财博主出圈了',
        background: '理财日记账号破5万粉！券商找你做"投资者教育"合作年框10万',
        dialog: { speaker: '券商市场部', content: '关注您很久了，想合作一年投资者教育内容，合同10万有兴趣吗？' },
        choices: [
            {
                text: '接！踩坑经历终于变现，裸辞理财日记商业闭环达成🎉',
                effects: { savings: 15000, anxiety: -10, control: 12, toughness: 10, workHabit: 3 }
            },
            {
                text: '接，但只做不涉及荐股的合作，底线不能丢✊',
                effects: { savings: 15000, toughness: 12, control: 8, anxiety: -10 },
                specialMessage: '✊ 坚守底线不推不认可的产品。粉丝说"全网最真实理财博主"。信任才是最大资产'
            }
        ]
    },
    {
        id: 'fin020', stage: 4,
        eventTitle: '💎 裸辞理财年终盘点',
        background: '裸辞一年算账：理财收益1.8万+闲鱼6000+合作收入3万，存款居然比裸辞时还多',
        dialog: { speaker: '内心OS', content: '以为裸辞坐吃山空，没想到学会理财做内容建被动收入……存款不减反增？' },
        choices: [
            {
                text: '发朋友圈纪念里程碑，裸辞一年理财觉醒📱',
                effects: { savings: 5000, toughness: 12, anxiety: -10, control: 12, health: 3 },
                specialMessage: '💎 无数点赞私信。有人问怎么做到，你说"第一不贪第二不怕第三不停学习"'
            },
            {
                text: '默默看着余额微笑就好，低调才是真凡尔赛🤫',
                effects: { savings: 3000, toughness: 12, anxiety: -8, control: 8, health: 5 },
                specialMessage: '🤫 真赚到钱的人不炫耀。关掉手机泡杯茶，享受裸辞以来最平静的下午'
            }
        ]
    }
];