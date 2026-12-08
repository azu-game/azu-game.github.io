// gameEvents22.js - 创业逆袭迷你事件链（4个事件，每阶段1个）
// 叙事线：从"副业试水"到"找到模式"到"拿到融资"到"当上老板"

export const STARTUP_MINI_EVENTS = [
    // ========== 第1阶段：副业萌芽 ==========
    {
        id: 'su001', stage: 1,
        eventTitle: '💡 副业试水接单',
        background: '刷到帖子"裸辞后靠帮人写简历月入1万"。想想自己也会写文案做PPT，现成的手艺啊',
        dialog: { speaker: '小红书帖主', content: '把打工技能拆开卖！简历润色一单200，一天5单就是1000💰' },
        choices: [
            {
                text: '试试！闲鱼挂"PPT代做+简历润色"，198起步🔥',
                effects: { savings: 800, control: 8, anxiety: -3, toughness: 5, health: -2 },
                tags: { hustler: 3 },
                specialMessage: '💡 第一天接了3单！原来打工十年练的技能，拆开卖比月薪还值钱',
                triggerPre: 'victory_money'
            },
            {
                text: '帮人写简历？我自己的都不想写……算了',
                effects: { anxiety: 5, control: -3, toughness: -2 },
                tags: { minimalist: 1 },
                specialMessage: '😅 关掉帖子继续躺平。但外卖小哥月入过万让你沉默了'
            }
        ]
    },

    // ========== 第2阶段：搞钱模式验证 ==========
    {
        id: 'su002', stage: 2,
        eventTitle: '🏢 一人工作室成立',
        background: '副业干了俩月，闲鱼+淘宝代运营+自媒体写文案，三线并进月入8000+',
        dialog: { speaker: '创业朋友', content: '你这不就是一人MCN？注册个工作室，报价翻倍客户反而更信你🏢' },
        choices: [
            {
                text: '注册！"XX创意工作室"成立，我是CEO兼唯一员工💪',
                effects: { savings: -1500, control: 12, anxiety: 5, toughness: 8, health: -3 },
                tags: { hustler: 3 },
                specialMessage: '🏢 营业执照到手发了朋友圈："打工人→法人，裸辞167天。"前同事："你认真的？？"',
                triggerPre: 'victory_money'
            },
            {
                text: '注册公司太正式了，先个人名义接着干',
                effects: { savings: 2000, control: 5, anxiety: -3, toughness: 3 },
                tags: { hustler: 1 },
                specialMessage: '📝 月入8000虽少但零通勤零加班零PUA——性价比反而更高'
            }
        ]
    },

    // ========== 第3阶段：破局增长 ==========
    {
        id: 'su003', stage: 3,
        eventTitle: '🚀 三万大单来了',
        background: '工作室半年口碑起来了，大客户找你做整套品牌方案，报价3万',
        dialog: { speaker: '大客户', content: '看了你案例很喜欢！想做整套品牌升级，预算3万可以吗？' },
        choices: [
            {
                text: '接！找两个搭档组队，一个月干完分2万！🚀',
                effects: { savings: 15000, control: 15, anxiety: 8, toughness: 10, health: -5 },
                tags: { hustler: 4 },
                specialMessage: '🚀 临时3人团队熬了两周，客户满意追加5万年度合作！单月收入超在职年终奖',
                triggerPre: 'victory_money'
            },
            {
                text: '3万太大怕接不住，推荐给之前公司吧',
                effects: { anxiety: -3, toughness: 5, control: -5 },
                tags: { careerist: 1 },
                specialMessage: '🤔 推掉后有点后悔。前同事接了赚3万，还发圈感谢你推荐……'
            }
        ]
    },

    // ========== 第4阶段：创业有成 ==========
    {
        id: 'su004', stage: 4,
        eventTitle: '💎 天使轮融资邀约',
        background: '工作室年收入破30万。投资人找你聊天使轮，也有大公司想高薪挖你回去',
        dialog: { speaker: '投资人', content: '你的模式很轻很灵活，愿意规模化的话我们可以投100万天使轮🤝' },
        choices: [
            {
                text: '拿融资！从一人工作室到正经公司，裸辞逆袭进行时💎',
                effects: { savings: 30000, control: 18, anxiety: 5, toughness: 12, health: -5 },
                tags: { hustler: 5 },
                specialMessage: '💎 签约那天在前公司楼下喝咖啡，看着匆忙的打工人——一年前你也是其中之一，现在你是CEO',
                triggerVictory: 'victory_money'
            },
            {
                text: '算了……创业太累，关了工作室歇歇，想过简单生活🌿',
                effects: { savings: 15000, anxiety: -10, toughness: 15, control: 10, health: 3 },
                tags: { hustler: -2, minimalist: 2 },
                specialMessage: '🌿 注销营业执照那天反而轻松了。创业一年学到很多，但发现自己不想一辈子当老板。关上门，也许会开窗'
            }
        ]
    }
];