// gameEvents23.js - 极简躺平迷你事件链（4个事件，每阶段1个）
// 叙事线：从"断舍离"到"极简消费"到"精神富翁"到"躺平哲学家"

export const MINIMALISM_MINI_EVENTS = [
    // ========== 第1阶段：断舍离觉醒 ==========
    {
        id: 'ml001', stage: 1,
        eventTitle: '🧹 断舍离觉醒',
        background: '看了纪录片《极简主义》，突然觉得出租屋堆满了没用的东西——工牌、团建奖杯、三件同款白衬衫',
        dialog: { speaker: '内心OS', content: '买这些是因为需要还是焦虑？占空间，也占心力' },
        choices: [
            {
                text: '大扫除！没心动感的统统处理，只留30件物品🧹',
                effects: { control: 8, anxiety: -8, toughness: 5, savings: 500, health: 3 },
                tags: { minimalist: 3 },
                specialMessage: '🧹 扔了3大袋、闲鱼卖了500块。出租屋秒变禅意空间，坐在空地板上顿悟——少，才是多',
                triggerPre: 'victory_minimalism'
            },
            {
                text: '这个手办绝版不能扔，那个也有纪念意义……算了算了',
                effects: { anxiety: 3, control: -3, toughness: -2 },
                tags: { minimalist: -1 },
                specialMessage: '📦 犹豫一下午啥也没扔。断舍离最难断的是"万一有用"的执念'
            }
        ]
    },

    // ========== 第2阶段：极简消费实验 ==========
    {
        id: 'ml002', stage: 2,
        eventTitle: '💰 极简消费实验',
        background: '记账一个月：奶茶800、外卖3000、冲动消费2000+。月花6000但真正需要的不到2000',
        dialog: { speaker: '记账App', content: '💡 本月消费：必需仅占32%，冲动占34%，享乐占34%' },
        choices: [
            {
                text: '挑战"月花2000"！菜市场买菜、图书馆看书、公园跑步🌿',
                effects: { savings: 3000, control: 12, anxiety: -5, toughness: 8, health: 5 },
                tags: { minimalist: 4 },
                specialMessage: '🌿 第一个月花了1800！菜市场阿姨认识你了，图书馆大爷给你占座——不花钱的快乐真多',
                triggerPre: 'victory_minimalism'
            },
            {
                text: '省太狠会不幸福……控制在4000就好',
                effects: { savings: 1000, anxiety: -3, control: 5, toughness: 3 },
                tags: { minimalist: 1 },
                specialMessage: '💰 月花4000也省了一半，适度极简不虐待自己'
            }
        ]
    },

    // ========== 第3阶段：精神富翁 ==========
    {
        id: 'ml003', stage: 3,
        eventTitle: '🧘 精神富翁',
        background: '月花2000坚持3个月，存款不降反升。刷朋友圈看别人晒包晒车，毫无波动',
        dialog: { speaker: '朋友', content: '你最近变了欸，约你逛街都不去了，加入什么组织了？😂' },
        choices: [
            {
                text: '写了篇《月花2000的极简生活》发小红书，意外火了📱',
                effects: { savings: 2000, control: 15, anxiety: -10, toughness: 12, health: 3 },
                tags: { minimalist: 4 },
                specialMessage: '📱 3万赞！评论两极分化："太牛了"vs"这不就是穷"。你回复："穷是被迫的，极简是选择的"',
                triggerPre: 'victory_minimalism'
            },
            {
                text: '不发帖不炫耀，极简是自己的修行',
                effects: { anxiety: -8, toughness: 10, control: 8, health: 5 },
                tags: { minimalist: 3 },
                specialMessage: '🧘 安静做精神富翁。存款涨了物欲降了，自由度反而更高——无欲则刚'
            }
        ]
    },

    // ========== 第4阶段：躺平哲学家 ==========
    {
        id: 'ml004', stage: 4,
        eventTitle: '🕊️ 躺平哲学家',
        background: '裸辞快一年，月花2000，存款还剩不少。以前追求的升职加薪，现在一点不想要',
        dialog: { speaker: '前同事', content: '一整年月花2000？不无聊？不焦虑？你看着……好像挺开心的？？' },
        choices: [
            {
                text: '每天读书散步做饭发呆，时间反而不够用。欲望越少越自由🕊️',
                effects: { savings: 5000, control: 15, anxiety: -15, toughness: 18, health: 5 },
                tags: { minimalist: 5 },
                specialMessage: '🕊️ 泡壶茶坐窗边，阳光很好风很轻。人生最奢侈的不是名牌包，是什么都不需要也很满足',
                triggerVictory: 'victory_minimalism'
            },
            {
                text: '存够钱了，想折腾点别的——极简是手段不是目的🌟',
                effects: { savings: 8000, anxiety: -5, toughness: 8, control: 8, health: 3 },
                tags: { minimalist: 1, hustler: 3 },
                specialMessage: '🌟 极简一年攒下启动资金。笔记本写下第一行："用最少成本试最多可能"——极简思维用来搞钱更厉害'
            }
        ]
    }
];