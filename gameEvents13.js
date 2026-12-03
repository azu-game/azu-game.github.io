// gameEvents13.js - 考研上岸事件线（各阶段，裸辞后重新考研的完整体验）

export const GRAD_EXAM_EVENTS = [
    // ===== 第一阶段 考研事件 =====
    {
        id: 'grad001', stage: 1,
        eventTitle: '📚 裸辞考研种草',
        background: '小红书全是"裸辞考研上岸985"，28万阅读3.2万赞',
        dialog: { speaker: '小红书推送', content: '🔥 裸辞考研上岸人大！从卷狗到学术大佬只用一年！' },
        choices: [
            { text: '当场下单张宇高数+肖秀荣全套📚', effects: { savings: -800, anxiety: 5, control: 8, workHabit: 5, toughness: 3 },
              specialMessage: '📦 翻开高数看到"极限"就困。便利贴：「做个有学历的废物」' },
            { text: '看看就好，我连高考数学都没及格', effects: { anxiety: 3, toughness: -3, control: -3 },
              specialMessage: '🤷 划走了但"考研"像种子埋脑里。三天后搜了"文科生考研难吗"...' }
        ]
    },
    {
        id: 'grad002', stage: 1,
        eventTitle: '☕ 读研同学取经',
        background: '约在读研同学喝咖啡，对方一坐下就倒苦水',
        dialog: { speaker: '读研同学', content: '前半年爽后面被导师push跟上班差不多哈哈。但师兄出来年薪翻倍' },
        choices: [
            { text: '年薪翻倍？苦三年换一辈子学历，冲了！', effects: { control: 5, anxiety: 8, toughness: 5, workHabit: 3 },
              specialMessage: '💡 查了报录比竞争激烈——但裸辞人最不缺背水一战的勇气',
              triggerPre: 'victory_graduate' },
            { text: '读研也被导师PUA？从一个坑跳另一个？', effects: { anxiety: 5, toughness: -3, control: 3 },
              specialMessage: '😅 同学的话脑里翻来覆去，决定先观望想清楚再说' }
        ]
    },
    {
        id: 'grad003', stage: 1,
        eventTitle: '📖 大学课本重现',
        background: '翻出大学课本上面还有当年笔记——字迹工整得不敢认',
        dialog: { speaker: '内心OS', content: '泰勒展开是啥？当年的我也太强了吧' },
        choices: [
            { text: '底子还在！报网课捡起来', effects: { savings: -1200, control: 8, anxiety: 5, health: -3, workHabit: 5 },
              specialMessage: '🎓 张宇网课一半没懂但段子好笑。建了"考研倒计时"备忘录正式备考' },
            { text: '看到高数整个人PTSD了，学不来', effects: { anxiety: -3, toughness: -5, control: -3 },
              specialMessage: '📖 默默把课本塞回柜子最深处。也许你的路不在学术圈' }
        ]
    },

    // ===== 第二阶段 考研事件 =====
    {
        id: 'grad004', stage: 2,
        eventTitle: '📵 自习室自律战',
        background: '每天泡自习室，但没人监督全靠自律',
        dialog: { speaker: '内心OS', content: '坐了8小时有效学习2小时？其余时间刷手机发呆……' },
        choices: [
            { text: '手机锁柜子！Forest种树今天必须6小时', effects: { control: 10, anxiety: 8, health: -5, workHabit: 5, toughness: 3 },
              specialMessage: '🌳 种了片森林每棵树代表一段专注。看着"6h15min"成就感爆棚',
              triggerPre: 'victory_graduate' },
            { text: '今天状态不好，回家躺一天明天再努力', effects: { anxiety: 12, control: -5, toughness: -5, health: 3 },
              specialMessage: '😴 "明天再说"是考研最大敌人。刷一晚手机凌晨3点焦虑失眠' }
        ]
    },
    {
        id: 'grad005', stage: 2,
        eventTitle: '🧠 政治背诵大挑战',
        background: '政治背肖秀荣背一个忘一个，自习室差点哭出来',
        dialog: { speaker: '考研群', content: '有没有人政治背了就忘？马原模拟测28分要疯了😭' },
        choices: [
            { text: '艾宾浩斯遗忘曲线安排！科学复习计划', effects: { control: 8, anxiety: 5, toughness: 5, health: -3 },
              specialMessage: '🧠 每天像复读机但一周后分数真提了！科学方法YYDS',
              triggerPre: 'victory_graduate' },
            { text: '政治最后两月背肖四，先搞数学专业课', effects: { control: 5, anxiety: -3, toughness: 3, workHabit: -3 },
              specialMessage: '📝 策略有风险但有道理——"得数学者得天下"' }
        ]
    },
    {
        id: 'grad006', stage: 2,
        eventTitle: '🤝 考研搭子出现',
        background: '自习室认识同样裸辞考研的研友，开始互相监督',
        dialog: { speaker: '研友', content: '互相提问英语单词？我整理了真题解析要不要看？' },
        choices: [
            { text: '考研搭子+1！两人督促效率翻倍', effects: { anxiety: -8, toughness: 8, control: 5, health: 3 },
              specialMessage: '🤝 效率明显提高。考研最难不是知识是一个人扛的孤独感',
              triggerPre: 'victory_graduate' },
            { text: '怕凑一起变互相摸鱼，还是独狼模式', effects: { control: 5, anxiety: 5, toughness: -3, workHabit: 3 },
              specialMessage: 'ewolf 独狼效率高但深夜崩溃时还是想有个人陪' }
        ]
    },
    {
        id: 'grad007', stage: 2,
        eventTitle: '📝 首次真题模拟',
        background: '第一次完整真题模拟，对完答案——离目标比想象中远',
        dialog: { speaker: '内心OS', content: '国家线都到不了……换学校？还是放弃？' },
        choices: [
            { text: '差距就是进步空间！错题一个一个攻破', effects: { control: 10, anxiety: 10, toughness: 8, health: -5 },
              specialMessage: '💪 考研人字典里没"放弃"——有的话就把那页撕了',
              triggerPre: 'victory_graduate' },
            { text: '换个竞争没那么激烈的，活着上岸最重要', effects: { anxiety: -5, control: 3, toughness: -5, workHabit: 3 },
              specialMessage: '🔄 研究了B区和冷门专业。降低目标不丢人，上岸才是硬道理' },
            { text: '算了，真不是读书的料', effects: { anxiety: 15, toughness: -8, control: -8 },
              specialMessage: '😔 书合上了像泄气皮球。但半夜翻来覆去——不甘心' }
        ]
    },

    // ===== 第三阶段 考研事件 =====
    {
        id: 'grad008', stage: 3,
        eventTitle: '🔥 百日冲刺倒计时',
        background: '距初试100天！发"裸辞考研倒计时"收到超多鼓励',
        dialog: { speaker: '小红书评论', content: '加油一起上岸！/60天照样上985/你比我勇敢' },
        choices: [
            { text: '制定冲刺计划！100天每天打卡🔥', effects: { control: 12, anxiety: 8, toughness: 8, health: -5, savings: -500 },
              specialMessage: '🔥 倒计时贴书桌每天完成画✅。帖子变成互相鼓励的考研社区',
              triggerPre: 'victory_graduate' },
            { text: '100天有点慌，先降预期调整目标院校', effects: { anxiety: -3, control: 5, toughness: -3, workHabit: 3 },
              specialMessage: '📊 冷静分析调整目标。"先上岸再说"也是智慧' }
        ]
    },
    {
        id: 'grad009', stage: 3,
        eventTitle: '🌙 冲刺期睡眠考验',
        background: '冲刺期半夜醒来刷经验贴，看着别人进度陷入焦虑',
        dialog: { speaker: '内心OS', content: '别人复习三遍了我才一遍，真题没做完政治没背……' },
        choices: [
            { text: '先解决失眠！身体比任何科目重要', effects: { health: 8, anxiety: -8, control: 5, toughness: 5, savings: -300 },
              specialMessage: '😴 强制11点熄灯，三天好觉后效率翻倍——休息也是备考' },
            { text: '时间不够拼了！咖啡红牛续命学到凌晨2点', effects: { health: -12, anxiety: 10, control: 8, toughness: -5, workHabit: 5 },
              specialMessage: '☕ 一周14瓶红牛头晕心悸手抖——考研是马拉松不是百米冲刺' }
        ]
    },
    {
        id: 'grad010', stage: 3,
        eventTitle: '📢 考前信息风暴',
        background: '考前两周群里"今年题难""某校缩招"满天飞，心态动摇',
        dialog: { speaker: '考研群', content: '数学要大改革！/XX缩招30%/有没有人觉得要凉' },
        choices: [
            { text: '退群！考前心态最重要这些只增焦虑', effects: { toughness: 10, anxiety: -10, control: 8, workHabit: -3 },
              specialMessage: '🔇 一口气退6个群世界安静了。对镜子打气：「准备这么久相信自己」',
              triggerPre: 'victory_graduate' },
            { text: '不敢退万一有重要消息，设免打扰只看不说', effects: { anxiety: 8, control: 3, toughness: -3, workHabit: 3 },
              specialMessage: '👀 大部分是焦虑传染有用信息不到5%。但舍不得退——万一漏通知呢' }
        ]
    },
    {
        id: 'grad011', stage: 3,
        eventTitle: '✍️ 初试决战日',
        background: '考试当天三个闹钟。走进考场手心全汗心里出奇平静',
        dialog: { speaker: '内心OS', content: '失眠焦虑崩溃重建……不管结果，开卷！' },
        choices: [
            { text: '深呼吸按平时节奏答题，最后一题没出来但其他还行', effects: { control: 10, toughness: 12, anxiety: -5, health: -3 },
              specialMessage: '✍️ 走出考场泪止不住——不是没考好，是压力终于释放了',
              triggerPre: 'victory_graduate' },
            { text: '数学第一题就卡，越慌越做不出，感觉凉了一半', effects: { anxiety: 15, toughness: -8, control: -5, health: -5 },
              specialMessage: '😰 考完直接崩了。冷静想——也许总分还行，等成绩吧' }
        ]
    },

    // ===== 第四阶段 考研事件 =====
    {
        id: 'grad012', stage: 4,
        eventTitle: '🎉 初试成绩揭晓',
        background: '成绩出了！颤抖查分——总分395超复试线20多分！',
        dialog: { speaker: '查分系统', content: '📋 总分：395 | 数学：120 | 英语一：72 | 政治：68 | 专业课：135' },
        choices: [
            { text: '啊啊啊！！尖叫到邻居敲门！！上岸了！！', effects: { anxiety: -18, toughness: 15, control: 12, health: 5, savings: -500 },
              specialMessage: '🎉 出租屋蹦十分钟给爸妈哭着报喜。发"裸辞考研395"两小时破万赞。但还有复试！',
              triggerPre: 'victory_graduate' },
            { text: '先别激动万一分数线涨了，淡定等国家线', effects: { anxiety: 5, control: 8, toughness: 8 },
              specialMessage: '🧘 强制冷静开始备复试。"初试决定进门，复试决定坐下"' }
        ]
    },
    {
        id: 'grad013', stage: 4,
        eventTitle: '🎤 复试灵魂拷问',
        background: '复试穿正装站面试教室门口，面试官问了没准备的问题',
        dialog: { speaker: '面试官', content: '工作几年突然裸辞考研？确定不是逃避？给个理由' },
        choices: [
            { text: '坦诚回答：不是逃避是想清楚了，工作经验和学术结合', effects: { toughness: 12, control: 12, anxiety: -12, workHabit: 3, savings: -2000 },
              specialMessage: '🎤 面试官微微点头追问职业规划。走出考场那刻——赢了',
              triggerPre: 'victory_graduate' },
            { text: '有点紧张磕磕绊绊没完全展现出来', effects: { anxiety: 12, toughness: -5, control: -3, health: -3 },
              specialMessage: '😓 复盘越想越没说好。但初试分够高，不翻车应该能过' }
        ]
    },
    {
        id: 'grad014', stage: 4,
        eventTitle: '🏆 录取通知到手',
        background: '录取名单——你的名字赫然在列！从裸辞打工人到985研究生！',
        dialog: { speaker: '录取通知', content: '🎓 恭喜被XX大学录取为2026级硕士研究生！9月1日前报到' },
        choices: [
            { text: '录取通知书发朋友圈！裸辞考研最强逆袭！', effects: { anxiety: -20, toughness: 15, control: 15, health: 5, savings: -3000 },
              specialMessage: '🏆 300+赞前领导也点了。「种树最好时间是十年前，其次是现在」',
              triggerVictory: 'victory_graduate' },
            { text: '先别急庆祝，研究生也可能是另一个围城……🤔', effects: { anxiety: 5, toughness: 5, control: 8, health: 3 },
              specialMessage: '🤔 拿到通知却没想象中兴奋。读研三年出来32了——纠结要不要去报到' }
        ]
    },
];