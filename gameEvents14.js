// gameEvents14.js - 考公上岸事件线（各阶段，裸辞后备考公务员的完整体验）

export const CIVIL_EXAM_EVENTS = [
    // ===== 第一阶段 考公事件 =====
    {
        id: 'civil001', stage: 1,
        eventTitle: '🏛️ 体制内凡尔赛',
        background: '刷到"体制内vs互联网"帖子，评论全是上岸凡尔赛：朝九晚五双休公积金拉满',
        dialog: { speaker: '小红书热帖', content: '🔥 上岸三年：工资不高但从不加班，双休雷打不动，公积金顶格。以前996现在准时下班逛公园' },
        choices: [
            { text: 'DNA动了！下单粉笔行测5000题📚', effects: { savings: -600, anxiety: 5, control: 8, workHabit: 5, toughness: 3 },
              specialMessage: '📦 翻开行测第一章"数量关系"——小学奥数加强版？但你小学也没学过。贴纸上墙：「上岸告別内卷！」',
              triggerPre: 'victory_civil' },
            { text: '体制内工资才4000？还是想搞钱', effects: { anxiety: 3, toughness: -3, control: -3 },
              specialMessage: '🤷 划走了但"朝九晚五双休"像钉子钉脑里。三天后偷偷搜了"考公值不值"' }
        ]
    },
    {
        id: 'civil002', stage: 1,
        eventTitle: '☕ 街道办朋友的日常',
        background: '街道办朋友让你破防：4点半下班周末煲剧遛狗，公积金+补贴到手不少',
        dialog: { speaker: '体制内朋友', content: '每天最大烦恼是午饭吃啥。你要考公我把当年资料给你，行测有套路' },
        choices: [
            { text: '白嫖资料+上岸学长，血赚！回家刷题', effects: { control: 8, anxiety: 3, toughness: 5, workHabit: 5 },
              specialMessage: '💡 拿到"行测速解公式"+"申论万能模板"像捡到秘籍。研究岗位表圈了几个竞争比小的',
              triggerPre: 'victory_civil' },
            { text: '应届和社畜转考能一样？先观望', effects: { anxiety: 8, toughness: -5, control: -3 },
              specialMessage: '😮‍💨 但又想起前公司晚上10点还在改方案——要不要拼一把？' }
        ]
    },
    {
        id: 'civil003', stage: 1,
        eventTitle: '📝 行测初体验',
        background: 'B站"行测大神7天上岸"看得热血沸腾，做模拟题——数量关系全蒙言语对半',
        dialog: { speaker: '内心OS', content: '鸡兔同笼排列组合不是小学的吗？为啥完全不会了？' },
        choices: [
            { text: '报粉笔网课从头学！行测就是刷+套路', effects: { savings: -2000, control: 10, anxiety: 5, health: -3, workHabit: 5 },
              specialMessage: '🎓 十字交叉、代入排除、整除特征……每掌握一个像解锁技能。行测不考智商考熟练度',
              triggerPre: 'victory_civil' },
            { text: '7天上岸是天才，我得7个月', effects: { anxiety: -3, toughness: -3, control: 3 },
              specialMessage: '📋 事业编有些岗位不考数学只考公基——条条大路通体制内' }
        ]
    },

    // ===== 第二阶段 考公事件 =====
    {
        id: 'civil004', stage: 2,
        eventTitle: '📱 手机在口袋里震了一下',
        background: '每天泡图书馆刷行测，没deadline没KPI全靠自律，经常刷着就摸出手机',
        dialog: { speaker: '内心OS', content: '又刷了一小时手机，模拟还是55分，数量关系完全放弃……到底能不能考上' },
        choices: [
            { text: '制定每日刷题计划！雷打不动执行💪', effects: { control: 12, anxiety: 8, health: -5, workHabit: 5, toughness: 5 },
              specialMessage: '📊 两周后言语正确率60%→80%！秘诀：量变产生质变',
              triggerPre: 'victory_civil' },
            { text: '行测太枯燥，先看申论换换脑子', effects: { anxiety: 5, control: -3, toughness: -3, workHabit: -3 },
              specialMessage: '📝 3000字材料"请概括主要问题"。憋半小时写出100字——每个字都对合一起全错' }
        ]
    },
    {
        id: 'civil005', stage: 2,
        eventTitle: '📊 考公群突然炸了',
        background: '考公群统计：国考平均竞争比68:1，热门岗位3000:1，直接人傻了',
        dialog: { speaker: '考公群', content: '国考报名又创新高😱 税务局3000:1！/ 选好岗位才是关键 / 我报冷门岗15:1照样上岸' },
        choices: [
            { text: '研究职位表！找低竞争比好岗精准出击🔍', effects: { control: 10, anxiety: 5, toughness: 5, workHabit: 3 },
              specialMessage: '🔍 锁定"理工科+2年经验+六级"岗位全符合，竞争比20:1——精准制导',
              triggerPre: 'victory_civil' },
            { text: '3000:1？省考事业编更稳妥', effects: { anxiety: -3, control: 5, toughness: -5, workHabit: 3 },
              specialMessage: '📋 国考冲省考稳事业编保——广撒网总有一个上岸' }
        ]
    },
    {
        id: 'civil006', stage: 2,
        eventTitle: '✍️ 申论大作文挑战',
        background: '申论大作文把你搞崩了，写的像高中作文，人家像人民日报社论',
        dialog: { speaker: '申论老师', content: '论点不鲜明论据缺数据文风偏口语。多看半月谈人民日报评论。22/40' },
        choices: [
            { text: '每天抄一篇人民日报社论背下来✍️', effects: { control: 8, anxiety: 8, toughness: 5, health: -3, workHabit: 5 },
              specialMessage: '✍️ 两周后张口就是"以人民为中心""高质量发展"。老师批了"进步明显"',
              triggerPre: 'victory_civil' },
            { text: '大作文太玄学，先把小题分拿稳', effects: { control: 3, anxiety: -5, toughness: 3, workHabit: -3 },
              specialMessage: '📑 "保小放大"策略——概括分析对策练到满分，大作文随缘' }
        ]
    },
    {
        id: 'civil007', stage: 2,
        eventTitle: '🥜 爸妈的核桃奶',
        background: '爸妈知道你考公后出奇积极——爸天天转"铁饭碗"文章，妈寄了一箱核桃补脑',
        dialog: { speaker: '妈妈微信', content: '宝，核桃奶寄了补脑！隔壁老李儿子税务局月入8000！好好考加油！' },
        choices: [
            { text: '干了核桃奶感觉智商+10！爸妈是最大动力❤️', effects: { anxiety: -10, toughness: 8, health: 5, control: 3 },
              specialMessage: '❤️ 妈每周视频监督背书，爸默默转了5000。日记本：一定上岸让爸妈安心' },
            { text: '妈别给压力，万一考不上呢……', effects: { anxiety: 12, toughness: -5, control: -3, health: 3 },
              specialMessage: '😣 嘴上这么说心里压力更大。裸辞考公没上岂不是两头空？' }
        ]
    },

    // ===== 第三阶段 考公事件 =====
    {
        id: 'civil008', stage: 3,
        eventTitle: '🔥 60天魔鬼冲刺',
        background: '距笔试60天！魔鬼冲刺：每天行测150道+申论1篇，7点到23点',
        dialog: { speaker: '冲刺计划', content: '📋 D-60：7-12行测 / 13-17申论 / 18-21模拟 / 21-23错题。目标行测75+申论65+' },
        choices: [
            { text: '冲！图书馆开门坐到闭馆🔥', effects: { control: 12, anxiety: 10, toughness: 8, health: -8, savings: -500 },
              specialMessage: '🔥 "图书馆钉子户"刷完3000道，模拟分稳定70+',
              triggerPre: 'victory_civil' },
            { text: '每天8小时劳逸结合，可持续发展', effects: { health: 5, anxiety: -5, control: 5, toughness: 3 },
              specialMessage: '🧘 进度慢点但状态一直好，不用担心考前崩' }
        ]
    },
    {
        id: 'civil009', stage: 3,
        eventTitle: '⏱️ 行测限时挑战',
        background: '行测模拟120分钟135题，只做了110道还有25道蒙的——时间根本不够',
        dialog: { speaker: '内心OS', content: '这速度去考试妥妥来不及！别人怎么都能做完？' },
        choices: [
            { text: '研究做题顺序！战略性放弃数量关系🧠', effects: { control: 10, anxiety: 5, toughness: 8, workHabit: 3 },
              specialMessage: '🧠 常识→言语→判断→资料→数量，完成度98%分数涨5分！行测考的是舍得放弃',
              triggerPre: 'victory_civil' },
            { text: '猛刷提速！一天200道起步⚡', effects: { health: -8, anxiety: 8, control: 5, toughness: -3 },
              specialMessage: '⚡ 一周1400道速度快了但脑子糊了。考公不是体力活' }
        ]
    },
    {
        id: 'civil010', stage: 3,
        eventTitle: '🏫 笔试日决战',
        background: '考试当天提前1小时到，考场外全是人低头翻笔记，空气弥漫紧张',
        dialog: { speaker: '考场外', content: '大叔背常识，女生刷数量关系，后面小伙深呼吸。摸了摸准考证——还在，稳了' },
        choices: [
            { text: '闭眼深呼吸相信积累，铃响冲！', effects: { control: 10, toughness: 12, anxiety: -8, health: -3 },
              specialMessage: '✍️ 按练了无数遍的顺序沉稳作答。申论大作文行云流水——该做的都做了',
              triggerPre: 'victory_civil' },
            { text: '最后1小时疯狂翻易错题📖', effects: { anxiety: 10, control: 3, toughness: -5, workHabit: 5 },
              specialMessage: '📖 前几道常识恰好看到——小赚！但越往后越紧张。五味杂陈' }
        ]
    },
    {
        id: 'civil011', stage: 3,
        eventTitle: '🎊 笔试成绩揭晓',
        background: '笔试成绩：行测74.5 申论68 总分142.5！岗位第2名，前3进面！',
        dialog: { speaker: '成绩查询', content: '📋 行测74.5 | 申论68 | 总分142.5 | 排名第2（共87人）' },
        choices: [
            { text: '第2进面！！赶紧准备面试！🎊', effects: { anxiety: -15, toughness: 12, control: 10, savings: -2000, health: 3 },
              specialMessage: '🎊 打了二十个电话报喜。冷静后立刻报面试班——面试才是真战场',
              triggerPre: 'victory_civil' },
            { text: '先别嗨，第2被逆袭就白忙了', effects: { anxiety: 5, control: 10, toughness: 8, workHabit: 5 },
              specialMessage: '🧐 第1名只高1.8分，面试翻盘概率很大。每天对镜子练到条理清晰' }
        ]
    },

    // ===== 第四阶段 考公事件 =====
    {
        id: 'civil012', stage: 4,
        eventTitle: '🎤 面试决胜局',
        background: '面试！穿新正装坐候考室，听到别人念答题模板',
        dialog: { speaker: '面试引导员', content: '请3号考生入场。20分钟4道题，思考后作答，计时开始' },
        choices: [
            { text: '深呼吸进场面带微笑，从容作答🎤', effects: { toughness: 12, control: 12, anxiety: -12, workHabit: 3 },
              specialMessage: '🎤 情景模拟用了裸辞真实经历，考官被打动。出来觉得：稳了',
              triggerPre: 'victory_civil' },
            { text: '有点紧张磕巴了，但后面渐入佳境', effects: { anxiety: 8, toughness: 5, control: 5, health: -3 },
              specialMessage: '😌 不是最好发挥但不差，笔试优势应该能保住' }
        ]
    },
    {
        id: 'civil013', stage: 4,
        eventTitle: '📋 拟录用公示',
        background: '体检政审都过了！拟录用公示名单你的名字赫然在列——从裸辞到准公务员，做到了！',
        dialog: { speaker: '录用公示', content: '📋 XX市XX局2026年度拟录用公务员名单公示……' },
        choices: [
            { text: '报到！走进机关大楼，从此朝九晚五🏛️', effects: { anxiety: -20, toughness: 18, control: 15, health: 8, savings: -1000 },
              specialMessage: '🏛️ 入职第一天5点半下班太阳还没落。发圈："从996到955，上岸了。"妈在家庭群转发，亲戚画风瞬变',
              triggerVictory: 'victory_civil' },
            { text: '看到名字反而慌了……体制内适合我吗？', effects: { anxiety: 15, toughness: -5, control: -8, health: -3 },
              specialMessage: '😔 爸妈打了十几个电话。半年考上的铁饭碗，败给"万一不适合怎么办"——自由和安稳，到底要哪个？' }
        ]
    }
];