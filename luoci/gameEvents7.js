// gameEvents7.js - 游戏相关事件（QQ飞车、王者荣耀、三角洲行动）

export const GAMING_EVENTS = [
    // ===== 第一阶段 游戏事件 =====
    {
        id: 'game001', stage: 1,
        eventTitle: '🏎️ 尘封的飞车',
        background: '打开尘封两年的QQ飞车，赛道熟悉手感还在',
        dialog: { speaker: '内心OS', content: '快两年没碰飞车了，今天不上班先来几把！' },
        choices: [
            {
                text: '根本停不下来，一上午20把，青铜升白银',
                effects: { anxiety: -10, workHabit: -5, control: -5, health: -3 },
                specialMessage: '🏎️ 手速回来了但一看下午2点午饭都忘吃。不过上班也经常忘吃啊'
            },
            {
                text: '玩了两把过瘾，定个"每天最多1小时"规矩',
                effects: { anxiety: -5, control: 8, toughness: 3, health: 2 },
                specialMessage: '⏰ 闹钟响了恋恋不舍退出。能对游戏设闹钟的人，上班肯定也是到点就走的狠人'
            }
        ]
    },
    {
        id: 'game002', stage: 1,
        eventTitle: '👑 前同事求带飞',
        background: '前同事拉你打王者五排："你不是闲着吗，帮我们上分"',
        dialog: { speaker: '前同事', content: '快来五排！就差你！你裸辞了有大把时间帮冲钻石！' },
        choices: [
            {
                text: '来了！选最拿手英雄，一晚帮队友黄金打到铂金',
                effects: { anxiety: -8, workHabit: -3, control: -4, health: -5 },
                specialMessage: '👑 貂蝉连续MVP，前同事惊呼"辞职后游戏都变强了"。打到凌晨3点第二天睡到下午'
            },
            {
                text: '打了两把意思下就溜，说"还有事"',
                effects: { anxiety: -3, control: 5, toughness: 3, workHabit: 2 },
                specialMessage: '🎯 前同事说你裸辞了还装忙。保持"我有事"的幻觉也挺重要的'
            }
        ]
    },
    {
        id: 'game003', stage: 1,
        eventTitle: '🔫 三角洲入坑',
        background: '刷到三角洲行动炫酷操作集锦，下载一玩就上瘾了',
        dialog: { speaker: '游戏队友', content: '卧槽兄弟你枪法可以啊！加好友一起打排位！' },
        choices: [
            {
                text: '三天三夜肝到精英段位，整个人升华了',
                effects: { anxiety: -12, health: -10, workHabit: -8, control: -8, toughness: -3 },
                specialMessage: '🔫 三天精英段位，你妈看你的眼神像看废人。但上班谁给你三天三夜打游戏的机会？'
            },
            {
                text: '玩了一局就卸载，太了解自己会上瘾',
                effects: { control: 10, toughness: 5, anxiety: 3 },
                specialMessage: '💪 知道自己几斤几两也是超能力。卸载时手指颤抖但理智赢了'
            }
        ]
    },
    {
        id: 'game004', stage: 1,
        eventTitle: '📱 来自老家的夺命连环call',
        background: '不知不觉形成了新的日常节奏，每天醒来第一件事就是打开游戏',
        dialog: { speaker: '妈妈', content: '{playerName}，天天打游戏跟啃老有什么区别！' },
        choices: [
            {
                text: '沉默了一下，默默卸载游戏想想接下来干啥',
                effects: { control: 12, toughness: 8, anxiety: 8, workHabit: 5, health: 3 },
                specialMessage: '📝 列了张"裸辞规划清单"，写到第三条卡住了，但至少开始思考了'
            },
            {
                text: '怼回去："放松一下怎么了"',
                effects: { anxiety: 12, toughness: -5, control: -8, health: -3, workHabit: -5 },
                specialMessage: '😤 吵完继续打但怎么也不开心了，MVP变送人头——心态崩了游戏都打不好'
            }
        ]
    },
    {
        id: 'game005', stage: 1,
        eventTitle: '🎮 代练赚钱？',
        background: '刷到帖子：有人裸辞后靠王者代练月入过万',
        dialog: { speaker: '代练广告', content: '王者代练招聘！星耀以上接单！一单50-200，时间自由在家赚钱！' },
        choices: [
            {
                text: '段位不低接几单试试，体验打游戏上班',
                effects: { savings: 500, anxiety: 3, control: 3, health: -5, workHabit: 3 },
                specialMessage: '🎮 一单50打两小时时薪不如送外卖。输了还被客户骂——不过代练过程顺手录了几段操作集锦，发到B站居然有人催更？也许可以试试做游戏内容……'
            },
            {
                text: '想了想打游戏就为快乐，接单不就成游戏打工人',
                effects: { control: 8, toughness: 5, anxiety: -3 },
                specialMessage: '🧠 刚从工位逃出来，不想被困在"虚拟工位"上'
            }
        ]
    },

    // ===== 第二阶段 游戏事件 =====
    {
        id: 'game006', stage: 2, minMonth: 3,
        eventTitle: '💸 限定皮肤最后7天',
        background: '成功戒掉游戏瘾，但QQ飞车限定赛车上线，充648才能拿',
        dialog: { speaker: 'QQ飞车推送', content: '赛车！充值648即可拥有，限时7天！' },
        choices: [
            {
                text: '犹豫三秒就充了——限定错过就没了',
                effects: { savings: -648, anxiety: 5, control: -5, toughness: -3 },
                specialMessage: '💸 充完确实爽但看余额又焦虑了。648够吃一周饭……不过赛车真帅'
            },
            {
                text: '手指悬在充值按钮五分钟，最终退出了',
                effects: { control: 10, toughness: 8, anxiety: -3 },
                specialMessage: '💪 抵住诱惑，内心OS："等东山再起买十个限定"。虽然那时可能不想要了'
            }
        ]
    },
    {
        id: 'game007', stage: 2,
        eventTitle: '🏆 电竞梦想赛',
        background: '三角洲电竞赛奖金池10万，你段位不低队友怂恿参赛',
        dialog: { speaker: '游戏队友', content: '三角洲城市赛奖金10万！你水平能进前八，赶紧报名！' },
        choices: [
            {
                text: '冲了！有的是时间训练，万一拿奖呢',
                effects: { anxiety: 5, health: -8, control: 3, workHabit: -3, toughness: 5 },
                specialMessage: '🏆 苦练两周进64强，32强被半职业队淘汰。没拿奖金但肾上腺素比上班刺激万倍'
            },
            {
                text: '看了看职业选手操作，默默关掉报名页',
                effects: { control: 8, toughness: 3, anxiety: -3, workHabit: 3 },
                specialMessage: '🎯 知道几斤几两也是智慧。不过队友打进16强，你陷入沉思'
            }
        ]
    },
    {
        id: 'game008', stage: 2,
        eventTitle: '📺 直播初体验',
        background: 'B站直播打王者，解说幽默操作犀利，居然有人看',
        dialog: { speaker: '弹幕', content: '"主播好猛！""笑死""解说太有才""关注了！"' },
        choices: [
            {
                text: '认真经营直播间，每天固定开播唠嗑',
                effects: { savings: 800, anxiety: -5, control: 5, health: -5, workHabit: 5, toughness: 5 },
                specialMessage: '📺 两个月3000粉，月入几百但有品牌方找你了。打游戏打出事业第二春？'
            },
            {
                text: '播了几天太累了，比开会还费嗓子',
                effects: { anxiety: 3, toughness: -3, control: 3, health: 3 },
                specialMessage: '😅 直播3小时不停说加操作，嗓子哑脖子酸。终于理解主播说"比上班还累"'
            }
        ]
    },
    {
        id: 'game009', stage: 2,
        eventTitle: '🧠 奇怪，游戏突然不香了',
        background: '裸辞后玩游戏心态变了——上班时是偷闲快感，现在是逃避空虚',
        dialog: { speaker: '内心OS', content: '以前摸鱼打两把特别爽，现在随便玩反而没意思……快感来自罪恶感？' },
        choices: [
            {
                text: '定规矩：每天完成3件正事才能打游戏',
                effects: { control: 12, toughness: 8, anxiety: -5, workHabit: 5 },
                specialMessage: '🧠 意外好用！游戏快乐需要"今天很努力"作为前置buff才能触发'
            },
            {
                text: '不好玩就不玩了，刷短视频也一样',
                effects: { anxiety: 5, control: -5, toughness: -3, workHabit: -3 },
                specialMessage: '📱 从打游戏变刷短视频，换个姿势继续躺。一天刷6小时——躺平也有段位之分'
            }
        ]
    },
    {
        id: 'game010', stage: 2,
        eventTitle: '🤝 飞车自律搭子',
        background: 'QQ飞车认识同样裸辞的网友，飙了一下午后聊起裸辞经历',
        dialog: { speaker: '飞车网友', content: '你也裸辞了？我辞三个月天天打游戏快废了，你有规划吗？' },
        choices: [
            {
                text: '互相分享心得，约好每天打卡学完再飙车',
                effects: { anxiety: -8, toughness: 8, control: 5, health: 2 },
                specialMessage: '🤝 组了互助小分队每天分享进度。游戏从"逃避工具"变"打卡奖励"——网友也能成自律搭子'
            },
            {
                text: '聊着聊着比谁前公司更离谱，聊到通宵',
                effects: { anxiety: 8, health: -8, control: -5, toughness: 3 },
                specialMessage: '😩 吐槽到打通宵第二天头昏脑胀。不过找到感同身受的人，被理解的感觉挺珍贵'
            }
        ]
    },

    // ===== 第三阶段 游戏事件 =====
    {
        id: 'game011', stage: 3,
        eventTitle: '⚔️ 自由侠上线',
        background: '游戏已从"逃避"变成"放松"。王者新英雄台词居然是"打工是不可能打工的"',
        dialog: { speaker: '王者荣耀公告', content: '新英雄"自由侠"——被动：脱离战斗5秒回血，寓意"懂得退出才能重新出发"' },
        choices: [
            {
                text: '哈哈这不就是我！玩几把心情愉悦继续搞正事',
                effects: { anxiety: -5, control: 5, toughness: 3, health: 2 },
                specialMessage: '😄 "脱离战斗5秒回血"简直裸辞隐喻。想玩就玩想停就停——这才是真正自由'
            },
            {
                text: '直接整破防了——存款可不答应',
                effects: { anxiety: 10, toughness: -5, control: -3 },
                specialMessage: '😢 嘴上说不打工但存款不骗人。关掉游戏盯天花板——自由和穷一线之隔'
            }
        ]
    },
    {
        id: 'game012', stage: 3,
        eventTitle: '✍️ 游戏体验官',
        background: '游戏公司看中你的评测和社区影响力，邀你当体验官写评测，500/篇',
        dialog: { speaker: '游戏公司HR', content: '您对游戏理解和表达能力不错，有兴趣合作吗？500元/篇评测' },
        choices: [
            {
                text: '玩游戏还赚钱？这好事必须接！',
                effects: { savings: 2500, control: 8, anxiety: -5, workHabit: 3, health: -3 },
                specialMessage: '🎮✍️ 5篇入账2500！写评测要认真体验比随便玩累——有读者私信说"你的评测比官方预告片还好看，开个频道呗"。游戏内容创作这条路，好像真的走通了'
            },
            {
                text: '婉拒——带任务玩游戏失去裸辞意义',
                effects: { toughness: 5, control: -3, anxiety: 3 },
                specialMessage: '🤔 坚持"游戏就是纯放松"，不想沾KPI味'
            }
        ]
    },
    {
        id: 'game013', stage: 3,
        eventTitle: '🏎️ 车队变外包',
        background: '发现飞车车队全是程序员设计师产品经理——不如组团接项目？',
        dialog: { speaker: '车队队长', content: '我们车队全是互联网人？直接组团接项目？' },
        choices: [
            {
                text: '发起"车队接私活"计划，先接个小项目',
                effects: { savings: 5000, control: 12, anxiety: -8, workHabit: 5, toughness: 5 },
                specialMessage: '🏎️💼 给奶茶店做小程序，每周五先开会再飙车。飞车车队→IT外包团队，谁能想到'
            },
            {
                text: '游戏是游戏搞钱是搞钱，安静飙车就好',
                effects: { control: 3, toughness: -3, anxiety: 5 },
                specialMessage: '😅 后来车队真接了几个项目还上热搜。你心情复杂——早知道跟了'
            }
        ]
    },
    {
        id: 'game014', stage: 3,
        eventTitle: '📈 虚拟倒爷',
        background: '三角洲新增"战术商人"系统，倒买倒卖装备能赚虚拟币',
        dialog: { speaker: '游戏好友', content: '三角洲市场系统，有大佬靠倒腾装备月赚好几千游戏币！' },
        choices: [
            {
                text: '研究游戏经济系统，低买高卖跟炒股挺像',
                effects: { control: 8, toughness: 5, anxiety: -3, workHabit: 3 },
                specialMessage: '📈 玩着搞懂了供需关系和止损，还用到现实理财上。谁说打游戏学不到东西'
            },
            {
                text: '疯狂倒腾装备沉迷到不可自拔',
                effects: { anxiety: 8, control: -5, health: -5, savings: -200 },
                specialMessage: '💀 虚拟世界首富现实存款持续减少，看两边资产陷入哲学思考'
            }
        ]
    },
    {
        id: 'game015', stage: 3,
        eventTitle: '📝 游戏自律指南',
        background: '把裸辞玩游戏的心路写成文章：《从"全职打游戏"到"用游戏自律"》',
        dialog: { speaker: '小红书评论', content: '"太真实了！""我也裸辞天天打游戏看了你的决定改变""已收藏分享"' },
        choices: [
            {
                text: '文章火了！趁热更新裸辞自律指南',
                effects: { savings: 1500, control: 10, anxiety: -8, toughness: 8, workHabit: 3 },
                specialMessage: '🔥 系列阅读破10万有出版社谈出书！B站粉丝喊你把文章拍成视频，评论区最高赞："求UP主开个游戏频道，文字版完全不够看！"——内容博主的路，越走越宽了'
            },
            {
                text: '写了一篇就停了，在评论区回复网友比写文章有意思',
                effects: { anxiety: 3, toughness: -3, control: -3 },
                specialMessage: '📝 评论区聊得热火朝天收获一堆裸辞朋友。社交也是一种输出'
            }
        ]
    },

    // ===== 第四阶段 游戏事件 =====
    {
        id: 'game016', stage: 4,
        eventTitle: '🎯 游戏策划offer',
        background: '游戏公司看中你的评测和社区影响力，邀你做游戏策划，年薪35万',
        dialog: { speaker: '游戏公司HR', content: '您对游戏理解和表达出色，有兴趣做游戏策划吗？年薪35万起' },
        choices: [
            {
                text: '打游戏打成游戏策划？剧本太爽接了！',
                effects: { savings: 5000, anxiety: -15, control: 10, workHabit: 8, toughness: 5 },
                triggerPre: 'victory_offer'
            },
            {
                text: '已经习惯自由节奏了，不想再"打卡上班"',
                effects: { toughness: 12, anxiety: 3, control: 5, workHabit: -8 }
            }
        ]
    },
    {
        id: 'game017', stage: 4,
        eventTitle: '💰 战友即投资人',
        background: '三角洲比赛认识的战友居然是投资人，对你执行力很认可',
        dialog: { speaker: '投资人战友', content: '观察你很久了，打游戏的策略思维和抗压都很强。有兴趣创业吗？我投你' },
        choices: [
            {
                text: '打游戏打出投资人！认真聊聊创业方向',
                effects: { savings: 10000, control: 15, anxiety: 5, health: -5, workHabit: 5 }
            },
            {
                text: '谢谢认可，比起创业更享受没KPI的日子',
                effects: { toughness: 10, anxiety: -8, control: 5, health: 3 }
            }
        ]
    },
    {
        id: 'game018', stage: 4,
        eventTitle: '🏆 十年老兵赛',
        background: 'QQ飞车官方"老玩家回归赛"，你十年老兵被邀参赛，奖金3万',
        dialog: { speaker: 'QQ飞车官方', content: '诚邀十年飞车老玩家参赛！前三名奖金1万/2万/3万！' },
        choices: [
            {
                text: '十年老兵报名参赛！苦练一周拿了第二',
                effects: { savings: 20000, anxiety: -10, toughness: 10, control: 8, health: -3 },
                specialMessage: '🏆 领奖台感慨——十年前没想到靠飞车赚两万。"浪费"在游戏上的青春都暗中标好了价格'
            },
            {
                text: '不参加了，比赛有压力——游戏快乐就好',
                effects: { toughness: 8, anxiety: -5, control: 3, health: 3 },
                specialMessage: '😌 选择快乐飞车而非竞技飞车，赛道上悠闲飘着不在意名次——这才是裸辞想要的'
            }
        ]
    },
    {
        id: 'game019', stage: 4,
        eventTitle: '🤝 品牌方敲门',
        background: '"裸辞自律指南"越做越好，王者和三角洲都发来合作邀约',
        dialog: { speaker: '品牌方', content: '邀您做新赛季"游戏与自律"主题推广，合作费3万' },
        choices: [
            {
                text: '全接！裸辞玩家人设终于变现了',
                effects: { savings: 30000, control: 12, anxiety: -12, toughness: 8, workHabit: 3 }
            },
            {
                text: '挑着接，保持真实比赚钱更重要',
                effects: { savings: 10000, toughness: 12, control: 8, anxiety: -8 },
                specialMessage: '✊ 拒了尬吹只接真心推荐。粉丝说"就喜欢你不恰烂钱"——长期主义者胜利'
            }
        ]
    },
    {
        id: 'game020', stage: 4,
        eventTitle: '🎮 游戏人生感悟',
        background: '裸辞一年回顾游戏人生：沉迷→戒断→自律→赋能',
        dialog: { speaker: '内心OS', content: '以为会成全职玩家，游戏最后教会我——在自由中保持自律，在混乱中找到节奏' },
        choices: [
            {
                text: '发朋友圈："游戏不是退路，但可以是彩蛋🎮"',
                effects: { toughness: 15, anxiety: -15, control: 10, health: 5 },
                specialMessage: '🎮❤️ 点赞无数，前同事评论"你过得太精彩我也想裸辞"——你光速回复："三思！"'
            },
            {
                text: '没啥好感慨的，打开飞车继续飙',
                effects: { anxiety: -10, toughness: 10, control: 5, health: 3 },
                specialMessage: '🏎️ 赛道依然熟悉漂移依然流畅。管它裸辞还是上班，有游戏的日子就不差'
            }
        ]
    }
];