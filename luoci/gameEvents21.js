// gameEvents21.js - 数字游民迷你事件链（4个事件，每阶段1个）
// 前置依赖：通过旅行/自由类事件触发标签 wanderer 累计
// 叙事线：从"说走就走"到"边走边赚"到"全球远程"到"流浪是归宿"

export const NOMAD_MINI_EVENTS = [
    // ========== 第1阶段：说走就走 ==========
    {
        id: 'nm001', stage: 1,
        eventTitle: '🚂 说走就走的绿皮火车',
        background: '刷到帖子："裸辞后坐40小时绿皮火车穿越半个中国，硬座票98块"',
        dialog: { speaker: '帖主评论区', content: '人生不是轨道是旷野！裸辞不走一趟对不起这自由😭' },
        choices: [
            {
                text: '买了！98块买不了吃亏，说走就走🚂',
                effects: { savings: -500, anxiety: -10, toughness: 8, control: -3, health: -2 },
                tags: { wanderer: 3 },
                specialMessage: '🚂 绿皮火车晃了40小时，窗外从城市变麦田变雪山。硬座屁股疼，但这是裸辞以来最畅快的一天',
                triggerPre: 'victory_nomad'
            },
            {
                text: '看看就好，钱包不允许说走就走……',
                effects: { anxiety: 5, control: 5, toughness: -3 },
                tags: { minimalist: 1 },
                specialMessage: '💭 关掉帖子但心里痒痒的。再攒攒，也许下个月……'
            }
        ]
    },

    // ========== 第2阶段：流浪式打工 ==========
    {
        id: 'nm002', stage: 2,
        eventTitle: '💻 数字游民初体验',
        background: '在青旅遇到一个"数字游民"，靠笔记本在全国边走边接活',
        dialog: { speaker: '数字游民小哥', content: '一台电脑一个背包，大理住一个月花3000，接几单就够了。WiFi就是我的办公室☕' },
        choices: [
            {
                text: '这就是我想要的！学他接远程单试试💻',
                effects: { savings: 1500, control: 10, anxiety: -5, toughness: 8, health: -3 },
                tags: { wanderer: 3, hustler: 1 },
                specialMessage: '💻 第一单远程写旅行攻略赚了800。在大理对着雪山写稿——比格子间强一万倍',
                triggerPre: 'victory_nomad'
            },
            {
                text: '听着很美但不稳定，还是找正经工作吧',
                effects: { anxiety: 8, workHabit: 5, toughness: -3, control: 3 },
                tags: { careerist: 2 },
                specialMessage: '📱 打开招聘App投了简历。但脑海里一直浮现那个自由的背影'
            }
        ]
    },

    // ========== 第3阶段：远程工作体系 ==========
    {
        id: 'nm003', stage: 3,
        eventTitle: '🌍 游民生存指南走红',
        background: '远程接活稳定了，月入5k-8k够在二线城市活得滋润。朋友圈定位从大理→丽江→厦门→成都',
        dialog: { speaker: '朋友私信', content: '你定位每周换城市？？太爽了吧！怎么做到的教教我🥺' },
        choices: [
            {
                text: '写篇《数字游民生存指南》分享，顺便引流接更多单🌍',
                effects: { savings: 3000, control: 12, anxiety: -8, toughness: 10, health: -3 },
                tags: { wanderer: 3, hustler: 2 },
                specialMessage: '🌍 文章爆了！"裸辞不是失业是换种工作方式"引发共鸣。有品牌找你做推荐一篇2000',
                triggerPre: 'victory_nomad'
            },
            {
                text: '低调享受就好，不想把自由变成内卷',
                effects: { anxiety: -5, toughness: 8, control: 5, health: 3 },
                tags: { wanderer: 2, minimalist: 1 },
                specialMessage: '🌿 没发圈没写攻略，在成都小巷子吃了碗8块豆花。自由不需要被看见'
            }
        ]
    },

    // ========== 第4阶段：流浪是归宿 ==========
    {
        id: 'nm004', stage: 4,
        eventTitle: '✈️ 流浪是归宿',
        background: '裸辞快一年，走了20+座城市。不是没有归处，而是到处都是归处',
        dialog: { speaker: '内心OS', content: '一年前怕没地方去，现在怕时间不够用。每个城市都有想念的日落' },
        choices: [
            {
                text: '继续走！下一站东南亚，护照办好机票订好✈️',
                effects: { savings: -3000, anxiety: -15, toughness: 15, control: 10, health: 3 },
                tags: { wanderer: 5 },
                specialMessage: '✈️ 廉航红眼飞清迈，凌晨4点在机场啃三明治。旁边一群背包客——不是在逃跑，是在追光',
                triggerVictory: 'victory_nomad'
            },
            {
                text: '有点累了，找个城市歇歇脚再说🏠',
                effects: { anxiety: -8, toughness: 8, control: 8, health: 5 },
                tags: { wanderer: 2, smalltown: 2 },
                specialMessage: '🏠 在成都租了小屋歇脚。不确定是暂停还是终点，但窗外有银杏树，够了'
            }
        ]
    }
];