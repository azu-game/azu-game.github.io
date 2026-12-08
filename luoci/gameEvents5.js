// gameEvents5.js - 新增事件集：时事热点致命事件 + 相亲恋爱结婚养娃事件
// 注意：旅游类事件已合并到 gameEvents9.js 的 SPENDING_EVENTS 中
// [v15.0] 恋爱事件重构：添加前置依赖、恋爱状态标记、持续数值影响
// 依赖链：rel001(匹配) → rel002(邂逅,需relMet) → rel003/rel004(需inRelationship) → rel005/rel007(需inRelationship) → rel008-rel010(需inRelationship)
// [v48.0] 恋爱结局优化：参考考公结局设计，更早添加triggerPre，阶段4多个事件可直接触发triggerVictory
// rel006(份子钱)已移至消费事件 gameEvents9.js

// ========== 第一阶段致命陷阱事件（5个中国时事热点，选错直接结束游戏） ==========
export const STAGE1_TRAP_EVENTS = [
    {
        id: 'trap001', stage: 1, maxMonth: 2,
        eventTitle: '🧋 朋友圈都在转的机会',
        background: '刷到"哪吒仙饮"奶茶加盟广告，评论区全是晒收益的，朋友圈好几个人也在转',
        dialog: { speaker: '招商经理', content: '《哪吒2》官方联名品牌，首批优惠3.98万，今天交定金明天锁区！' },
        choices: [
            {
                text: '这波风口不蹭白不蹭，3.98万换奶茶店老板title',
                effects: { savings: -39800, anxiety: 30, control: -20 },
                triggerFail: 'fail_broke'
            },
            {
                text: '打工人直觉先搜一下，万一是智商税呢',
                effects: { control: 10, anxiety: 3, toughness: 5 },
                specialMessage: '🔍 搜索后发现全是骗局！"官方联名"全是山寨，交钱就跑路。还好没冲动'
            }
        ]
    },
    {
        id: 'trap002', stage: 1, maxMonth: 2,
        eventTitle: '🤖 直播间的AI新工具',
        background: '直播间推荐一套AI自动化工具，说是帮自由职业者批量接单提效，好多人在刷"已入手"',
        dialog: { speaker: '直播间主播', content: '家人们AI时代最大风口！买这套系统挂机就能赚！500多学员月入过万！今天特价19800！' },
        choices: [
            {
                text: 'AI是真风口，万一这就是逆袭机会？冲了',
                effects: { savings: -19800, anxiety: 35, control: -25, toughness: -10 },
                triggerFail: 'fail_broke'
            },
            {
                text: '挂机能赚钱主播自己挂着不就好了？关掉',
                effects: { control: 8, toughness: 6, anxiety: -3 },
                specialMessage: '🧠 后来新闻曝光了这骗局，AI系统是空壳，主播被警方抓了。理智救了你'
            }
        ]
    },
    {
        id: 'trap003', stage: 1, maxMonth: 2,
        eventTitle: '💰 老同学约你喝咖啡',
        background: '好久没联系的老同学突然约你喝咖啡，说最近在做一个投资项目收益不错',
        dialog: { speaker: '老同学', content: '有个项目特别稳，我投5万已经回本了，年化30%！赶紧投，没额度了！' },
        choices: [
            {
                text: '老同学都赚到了，年化30%确实香，跟一把',
                effects: { savings: -40000, anxiety: 40, control: -20, toughness: -15 },
                triggerFail: 'fail_broke'
            },
            {
                text: '年化30%？银行理财才3%啊……礼貌微笑提醒他小心',
                effects: { control: 12, toughness: 8, anxiety: -5 },
                specialMessage: '⚠️ 俩月后平台跑路了，老同学血本无归来借钱。幸好你够清醒'
            }
        ]
    },
    {
        id: 'trap004', stage: 1, maxMonth: 2,
        eventTitle: '🎬 一条意外的短信',
        background: '收到短信说被综艺节目选中当素人嘉宾，对方发来工作证和备案截图',
        dialog: { speaker: '节目组（假）', content: '恭喜被选中！报名包装费5000已收到✅ 接下来需缴28000培训费才能录制，名额有限今天截止！' },
        choices: [
            {
                text: '都交了5000了不能半途而废，咬牙再交28000赌一把',
                effects: { savings: -33000, anxiety: 35, control: -20, toughness: -10 },
                triggerFail: 'fail_broke',
                specialMessage: '🚨 交完33000对方人间蒸发！经典"先小后大"杀猪盘套路'
            },
            {
                text: '等等，先交5000又要28000？连环套！报警',
                effects: { savings: -5000, control: 10, toughness: 8, anxiety: 5 },
                specialMessage: '🚔 5000拿不回来了，但及时止损。警方说这类骗局专挑急于翻身的人'
            }
        ]
    },
    {
        id: 'trap005', stage: 1, maxMonth: 2,
        eventTitle: '📚 刷到一条课程广告',
        background: '刷到一个创业训练营广告，导师履历看着很厉害，学员案例也有截图，评论区好评如潮',
        dialog: { speaker: '创业导师', content: '我从打工人逆袭年入百万！9980元课程保你3个月月入3万！不赚全退！' },
        choices: [
            {
                text: '系统学习也不亏，万一能搞起来？投资自己嘛',
                effects: { savings: -9980, anxiety: 25, control: -15 },
                specialMessage: '💀 课程全是网上免费的内容，退款条款写满免责退不了。9980打水漂'
            },
            {
                text: '真赚钱的都闷声发大财，卖课的才吆喝，不约',
                effects: { control: 12, toughness: 6, anxiety: -3 },
                specialMessage: '🎯 逻辑救了你！这类"知识付费"割韭菜已被无数人验证'
            }
        ]
    }
];

// ========== 相亲/恋爱/结婚相关事件（9个，带前置依赖链） ==========
export const RELATIONSHIP_EVENTS = [
    {
        id: 'rel001', stage: 1,
        eventTitle: '💘 交友软件匹配',
        background: '裸辞后终于有时间刷交友软件，居然匹配到一个靠谱的',
        dialog: { speaker: '交友软件', content: '新匹配！对方发来消息：嗨，你主页好有趣，有空一起喝杯咖啡吗？' },
        choices: [
            {
                text: '裸辞最大福利不就是有时间吗？赴约！',
                effects: { anxiety: -5, toughness: 3, savings: -200, control: -3 },
                specialMessage: '☕ 聊了三小时，对方对你裸辞故事很感兴趣。回家路上忍不住看了三遍聊天记录',
                triggerPre: 'victory_love'
            },
            {
                text: '职业栏不知道填啥，等想好人设再说',
                effects: { anxiety: 8, toughness: -5, control: 3, workHabit: 3 }
            }
        ]
    },
    {
        id: 'rel002', stage: 2,
        eventTitle: '💕 裸辞式浪漫',
        background: '和交友软件认识的人约会好几次了，对方也是自由职业，越聊越投机',
        dialog: { speaker: '对方', content: '跟你在一起特别放松，不用装"正经人"😊 你裸辞后活得更真实了，我喜欢这样的你' },
        choices: [
            {
                text: '同是天涯自由人，在一起吧！开启裸辞式浪漫💕',
                effects: { anxiety: -12, toughness: 6, savings: -800, control: -3, health: 3 },
                specialMessage: '💕 正式在一起了！焦虑少了一大半。"别人AA制，我们互相治愈制"',
                triggerPre: 'victory_love'
            },
            {
                text: '聊得开心但也到这了，一个人的裸辞生活也挺好',
                effects: { anxiety: 5, control: 5, toughness: -4, workHabit: 2 }
            }
        ]
    },
    {
        id: 'rel003', stage: 2, minMonth: 2,
        eventTitle: '🎂 TA的生日礼物',
        background: '对方过生日快到了，要不要花大钱买礼物？余额有点肉疼',
        dialog: { speaker: '内心OS', content: '裸辞穷鬼的爱情该怎么表达？' },
        choices: [
            {
                text: '人生苦短，高级餐厅+心仪礼物直接安排🎁',
                effects: { savings: -1500, anxiety: 8, toughness: 3, control: -5 },
                specialMessage: '🎁 对方开心到发朋友圈，但你回家看账单心疼了——爱情和钱包总有一个要疼',
                triggerPre: 'victory_love'
            },
            {
                text: '亲手做礼物+烛光晚餐，裸辞人的浪漫不靠钱💝',
                effects: { savings: -200, control: 8, anxiety: -3, toughness: 5 },
                specialMessage: '💝 手工相册+烛光晚餐，对方感动到哭："比买贵礼物都好"',
                triggerPre: 'victory_love'
            }
        ]
    },
    {
        id: 'rel004', stage: 2, minMonth: 3,
        eventTitle: '👨‍👩‍👦 见家长大作战',
        background: '对方爸妈知道你裸辞了，坚决反对你们在一起',
        dialog: { speaker: '对方', content: '我爸妈知道你裸辞了让我分手，觉得你太不稳定……我不想分但家里压力好大😢' },
        choices: [
            {
                text: '用实力说话！疯狂接活搞钱，存够底气再去见面💪',
                effects: { savings: 5000, anxiety: 15, health: -5, control: 5, workHabit: 5 },
                specialMessage: '💪 拼命接了一个月活，余额终于好看了点。累到脱相但至少在对方爸妈面前多了底气',
                triggerPre: 'victory_love'
            },
            {
                text: '因为这就分那就分吧，自己人生不需要审批流程',
                effects: { toughness: 10, anxiety: 12, control: 3, health: -3 },
                specialMessage: '💔 和平分手了。嘴上说不需要审批，但回到空荡荡出租屋还是难过了好几天'
            }
        ]
    },
    {
        id: 'rel005', stage: 3,
        eventTitle: '🏠 同居提议',
        background: '在一起几个月了，对方暗示想同居——也能分摊房租',
        dialog: { speaker: '对方', content: '要不要考虑同居？能省一份房租，而且……想每天都看到你😊' },
        choices: [
            {
                text: '省房租+有人陪+有饭吃，一举三得！搬🏠',
                effects: { savings: -2000, anxiety: 8, control: 5, toughness: 3, health: 3 },
                specialMessage: '🏠 同居第一天对方把你书桌放窗边最好位置。"你负责追梦我负责后勤"——鼻子一酸',
                triggerPre: 'victory_love'
            },
            {
                text: '同居是大事，等经济稳了再说，不想拖累',
                effects: { anxiety: 8, toughness: 5, control: 3, health: -3 },
                specialMessage: '🤔 对方有点失望但表示理解。裸辞人的爱情里安全感总是稀缺品'
            }
        ]
    },
    {
        id: 'rel007', stage: 3,
        eventTitle: '🍽️ 去对方家吃饭',
        background: '去对方家吃饭！爸妈反复问"你做什么工作"，暗示不靠谱',
        dialog: { speaker: '对方爸妈', content: '自由职业啊……收入稳定吗？我们家孩子需要安全感，你要负责任啊' },
        choices: [
            {
                text: '深呼吸，诚恳聊规划和方向，用态度争取信任🤝',
                effects: { anxiety: 10, toughness: 8, control: 5, health: -3 },
                specialMessage: '🤝 掏手机给看收入记录，对方爸爸说"有规划就好"。态度缓和了',
                triggerPre: 'victory_love'
            },
            {
                text: '回家越想越堵，跟对象摊牌：你爸妈不认可得谈清楚',
                effects: { anxiety: 15, toughness: -8, control: -5, health: -2 },
                specialMessage: '😤 大吵一架，对方哭着说"别把我夹中间"。不安全感不只是你的'
            }
        ]
    },
    {
        id: 'rel008', stage: 4,
        eventTitle: '🌙 同居生活新挑战',
        background: '同居后生活习惯差异暴露了，你熬夜散漫对方正常上班，矛盾越来越多',
        dialog: { speaker: '对方', content: '能不能别天天熬到三四点？我明天还要上班！厨房也收拾一下吧……' },
        choices: [
            {
                text: '一起住就得互相迁就，调整作息配合，磨合也是爱💑',
                effects: { health: 5, control: 8, anxiety: 5, toughness: 3, workHabit: 3 },
                specialMessage: '💑 开始每天11点前睡、主动做饭洗碗。对方惊喜地说"你裸辞后生活能力居然进化了"',
                triggerPre: 'victory_love',
                triggerVictory: 'victory_love'
            },
            {
                text: '自由是裸辞的意义，各过各的才是最佳模式',
                effects: { anxiety: 12, toughness: -5, control: -5, health: -3 },
                specialMessage: '😕 拒绝改变。你凌晨三点打游戏，对方在卧室翻来覆去。"同住不同频"越来越窒息'
            }
        ]
    },
    {
        id: 'rel009', stage: 4,
        eventTitle: '💬 阳台上的深夜长谈',
        background: '在一起快一年了，对方开始认真聊未来——结婚、买房、生娃',
        dialog: { speaker: '对方', content: '在一起这么久了，你有没有想过以后怎么办？我不催你，但需要一个方向……' },
        choices: [
            {
                text: '掏心窝子聊未来，两个人的事就得一起想🗺️',
                effects: { anxiety: 10, control: 8, toughness: 5, workHabit: 5 },
                specialMessage: '🗺️ 阳台上聊了一整晚。没标准答案，但"一起想办法"就是最好的答案',
                triggerPre: 'victory_love',
                triggerVictory: 'victory_love'
            },
            {
                text: '坦白还没想清楚，但不想因此失去这个人',
                effects: { anxiety: 15, toughness: -5, control: -3, health: -3 },
                specialMessage: '😰 对方沉默很久说"我可以等但不能一直等"。连自己都没想清楚，怎么承诺？'
            }
        ]
    },
    {
        id: 'rel010', stage: 4,
        eventTitle: '❤️ 裸辞一年的爱情',
        background: '裸辞快一年，这段感情经历了很多波折，但对方始终没离开',
        dialog: { speaker: '对方', content: '你裸辞后整个人都变了——更自信更有主见更会生活了。不管以后怎样我都陪你❤️' },
        choices: [
            {
                text: '有人懂你就够了。裸辞最大收获可能不是自由，是遇见对的人💍',
                effects: { anxiety: -15, toughness: 12, health: 5, control: 5 },
                specialMessage: '💍 裸辞失去了很多，但得到一个最低谷还愿陪你的人。比什么offer都珍贵',
                triggerVictory: 'victory_love'
            },
            {
                text: '感谢陪伴，但还没准备好为谁停下来……放手吧🌅',
                effects: { anxiety: 10, toughness: 5, control: 3, health: -3 },
                specialMessage: '🌅 对方眼眶红了但没挽留。冰箱上还贴着俩人的拍贴。"好好告别"这课还在学'
            }
        ]
    }
];