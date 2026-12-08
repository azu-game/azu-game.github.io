// gameEvents20.js - 脱口秀演员结局事件（从社恐打工人到脱口秀演员的逆袭之路）
// 前置依赖：sp022（去看脱口秀现场演出）触发后标记 hasComedy=true
// 每阶段2个事件（第4阶段1个），共7个，涵盖"写段子+上台表演"双线叙事

export const COMEDY_EVENTS = [
    // ========== 第1阶段：种子萌芽（2个） ==========
    {
        id: 'cm001', stage: 1,
        eventTitle: '🎤 裸辞段子意外走红',
        background: '看完脱口秀回家路上蹦出段子："裸辞第一天发圈追梦，第二天梦没找到，外卖券领了30张。"发小红书一觉醒来500+赞',
        dialog: { speaker: '小红书评论', content: '笑死😂 "裸辞追梦人，外卖券猎人"太精准了！博主考虑下开放麦吗！' },
        choices: [
            {
                text: '报名费才30块，裸辞了还有啥不敢的🎤',
                effects: { control: 10, anxiety: -5, toughness: 8, savings: -300 },
                specialMessage: '🎤 颤抖着手点了报名——最坏不过被嘘下台嘛',
                triggerPre: 'victory_comedy'
            },
            {
                text: '上台太社恐了……在网上写段子就好',
                effects: { anxiety: 5, toughness: -3, control: 3, health: 3 },
                specialMessage: '😅 继续网上写段子偶尔几百赞。深夜刷到别人开放麦视频，心里痒痒的'
            }
        ]
    },
    {
        id: 'cm002', stage: 1,
        eventTitle: '🎭 人生第一次开放麦',
        background: '第一次开放麦！5分钟段子背了三天。讲了领导PUA、妈妈夺命连环call、在家一个月跟外卖小哥说话都结巴',
        dialog: { speaker: '俱乐部主理人', content: '第一次上台就能让观众笑成这样！每周三开放麦要不要常来？' },
        choices: [
            {
                text: '常来！裸辞素材够讲一整年🔥',
                effects: { savings: -200, control: 8, toughness: 10, anxiety: -8, health: -2 },
                specialMessage: '🎤 每周三固定出摊。相亲对象跑路、爸妈偷转心理咨询费——全是段子素材',
                triggerPre: 'victory_comedy'
            },
            {
                text: '太刺激了让我缓缓……下次再说',
                effects: { control: 5, anxiety: 3, toughness: 5, health: 3 },
                specialMessage: '💭 下台后腿还在抖，但心跳带来的不只是紧张——还有从未有过的兴奋'
            }
        ]
    },

    // ========== 第2阶段：认真入门（2个） ==========
    {
        id: 'cm003', stage: 2,
        eventTitle: '📝 驻场演员签约',
        background: '连续8场开放麦，"打工人嘴替"系列场场爆笑——996福报论、领导画饼、HR离职话术全被你编成段子。主理人找你谈合作了',
        dialog: { speaker: '俱乐部主理人', content: '"打工人嘴替"太炸了！签你当驻场，每周2场一场200，还能参加新人赛🤝' },
        choices: [
            {
                text: '签了！第一笔"说话赚钱"的收入📝',
                effects: { savings: 1600, control: 12, anxiety: -5, toughness: 8, health: -3 },
                specialMessage: '📝 月入1600/脱口秀。不够交房租，但够活在笑声里',
                triggerPre: 'victory_comedy'
            },
            {
                text: '先当兼职玩票，保持自由身',
                effects: { control: 5, anxiety: 3, toughness: 5, savings: 800 },
                specialMessage: '🌿 继续当"自由开放麦选手"。少了收入也少了约束'
            }
        ]
    },
    {
        id: 'cm004', stage: 2,
        eventTitle: '🧠 拆解笑点逻辑',
        background: '发现写段子得有结构。B站搜了黄西TED、周奇墨创作分享，开始像写代码一样拆解笑点逻辑',
        dialog: { speaker: '脱口秀搭档', content: '你以前做程序员/运营的吧？怪不得段子特别有结构感！找bug的本事用来找笑点太合适了😂' },
        choices: [
            {
                text: '每天写3个新段子死磕结构！做PPT的能力终于有用了💪',
                effects: { control: 12, toughness: 8, health: -3, anxiety: -5, savings: -200 },
                specialMessage: '📝 搭档说你是"最像产品经理的脱口秀演员"——前公司培训终于有用了',
                triggerPre: 'victory_comedy'
            },
            {
                text: '段子还是靠灵感吧，太刻意反而不好笑',
                effects: { health: 3, anxiety: -3, control: -3, toughness: 3 },
                specialMessage: '🎭 不想把脱口秀变成另一份"工作"。但上台前素材不够用时有点慌'
            }
        ]
    },

    // ========== 第3阶段：破茧蜕变（2个） ==========
    {
        id: 'cm005', stage: 3,
        eventTitle: '🏆 脱口秀新人赛',
        background: '城市级新人赛！初赛50取10，你准备了8分钟《裸辞后，我在开放麦找到了自己》。决赛300人观众，你排第7个',
        dialog: { speaker: '赛前后台', content: '（第6个选手下台全场爆笑）下一个请准备……心跳快到能听到血液流动声' },
        choices: [
            {
                text: '"大家好我裸辞了。（停顿）别鼓掌，我也没想好下一步"🏆',
                effects: { savings: 3000, control: 15, toughness: 12, anxiety: -12, health: -3 },
                specialMessage: '🏆 8分钟笑点全中！"前领导说离开公司你什么都不是——他说对了，但至少我不是你的员工了"新人赛第二名！',
                triggerPre: 'victory_comedy'
            },
            {
                text: '保持平常心，享受舞台比名次重要🎤',
                effects: { toughness: 10, anxiety: -5, control: 8, health: 3 },
                specialMessage: '🌟 没进前三但评委说"你的真实感很打动人"——值了'
            }
        ]
    },
    {
        id: 'cm006', stage: 3,
        eventTitle: '🚀 厂牌签约邀请',
        background: '新人赛后小有名气，有厂牌来签约了！签约后有固定演出、线上录制、商业分成',
        dialog: { speaker: '厂牌经纪人', content: '"打工人嘴替+裸辞生存指南"人设太精准！保底月排6场一场500，线上另算🚀' },
        choices: [
            {
                text: '签了！终于有了"说话就能赚钱"的offer💰',
                effects: { savings: 5000, control: 15, toughness: 10, anxiety: -8, health: -5 },
                specialMessage: '💰 首月演出8000+线上2000。前同事评论："PPT答辩能力终于找对场景了"',
                triggerPre: 'victory_comedy'
            },
            {
                text: '不签了，不想让脱口秀变成下一份打工🤔',
                effects: { toughness: 8, anxiety: -3, control: 5, savings: 2000, health: 3 },
                specialMessage: '🌿 婉拒签约继续当独立演员。给自己起了个厂牌名：一人喜剧'
            }
        ]
    },

    // ========== 第4阶段：脱口秀人生（1个） ==========
    {
        id: 'cm007', stage: 4,
        eventTitle: '🔥 500万播放爆款',
        background: '"裸辞后相亲对方听说没工作起身就走"片段播放500万，评论3万条"笑着笑着就哭了"。粉丝从2000涨到20万',
        dialog: { speaker: '前同事', content: 'B站500万那个是你？？我在工位偷看你视频笑出声被领导骂了😂 什么时候搞专场？' },
        choices: [
            {
                text: '专场《一个裸辞打工人的自我修养》200张票3分钟售罄🎫',
                effects: { savings: 12000, control: 15, toughness: 12, anxiety: -10, health: -5 },
                specialMessage: '🎫 60分钟从被PUA到裸辞到开放麦。最后一句："感谢前领导的996。"全场起立鼓掌',
                triggerVictory: 'victory_comedy'
            },
            {
                text: '有点倦了……段子越写越像上班，先停一停🛑',
                effects: { savings: 8000, control: 8, anxiety: -8, health: 5, toughness: 8 },
                specialMessage: '🛑 把麦克风收进抽屉。也许有些热爱适合当调味料，不适合当主食'
            }
        ]
    }
];