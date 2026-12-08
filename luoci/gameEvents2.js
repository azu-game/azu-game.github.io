// gameEvents2.js - 第二阶段：摇摆内耗期（25个事件 - 所有选项正负混合 v4.0）
export const STAGE2_EVENTS = [
    {
        id: 'e038', stage: 2,
        eventTitle: '📱 招聘软件诱惑',
        background: '裸辞一个月，手痒打开招聘软件看看外面的世界',
        dialog: { speaker: '内心OS', content: '看看现在市场什么行情，顺便了解下自己值多少钱' },
        choices: [
            { text: '一键卸载，这破软件比前任还上头，不看了', effects: { workHabit: -8, anxiety: 6, toughness: -4, control: -3 }, tags: { wanderer: 1, minimalist: 1 } },
            { text: '边骂边刷，顺手把简历改了——骂归骂，机会还是要看', effects: { workHabit: 10, control: 4, anxiety: 10, toughness: -3 }, tags: { careerist: 2 } }
        ]
    },
    {
        id: 'e040', stage: 2,
        eventTitle: '🌴 朋友圈年终奖围观',
        background: '朋友圈里前同事晒年终奖和三亚团建',
        dialog: { speaker: '内心OS', content: '他们过得挺好的，我是不是太冲动了？' },
        choices: [
            { text: '微笑屏蔽，朋友圈只留美食和猫，精神洁癖启动', effects: { toughness: 4, anxiety: -3, workHabit: -4, control: -4 } },
            { text: '点了个赞顺手私聊："最近还招人不？我内推我自己"', effects: { anxiety: 12, workHabit: 10, toughness: -8, control: 3 } }
        ]
    },
    {
        id: 'e041', stage: 2,
        eventTitle: '💰 账单里藏着一个秘密',
        background: '月底算账，房租+水电+吃饭一个月快6000',
        dialog: { speaker: '内心OS', content: '再这么下去钱很快花完了' },
        choices: [
            { text: '打开Excel做预算，奶茶从每天降到每周，自律DNA动了', effects: { control: 10, anxiety: 4, health: 2, toughness: -3 }, tags: { minimalist: 2 }, special: '月度生存消耗永久降低10%' },
            { text: '"钱是赚出来的不是省出来的"——先发条鸡汤稳住心态', effects: { savings: -200, anxiety: 10, control: -8, toughness: 3 }, tags: { hustler: 1 } }
        ]
    },
    {
        id: 'e042', stage: 2, minMonth: 3,
        eventTitle: '📧 简历有回音了',
        background: '投了十几份简历试水，终于有一家回复面试邀请了',
        dialog: { speaker: '内心OS', content: '有人约面试了！市场还是需要我的' },
        choices: [
            { text: '认真准备面试，顺便整理作品集——机会来了就接住', effects: { control: 10, workHabit: 10, anxiety: -5, toughness: 5 }, tags: { careerist: 1 } },
            { text: '含泪复盘拒信，简历改到第18版——打不死的小强', effects: { control: 8, workHabit: 12, anxiety: 8, toughness: -5 } }
        ]
    },
    {
        id: 'e043', stage: 2,
        eventTitle: '🤷 整个城市都是你的',
        background: '想约朋友出去玩，问了一圈全在上班',
        dialog: { speaker: '内心OS', content: '裸辞之后连个一起玩的人都没有' },
        choices: [
            { text: '一个人看电影逛展喝咖啡——社恐天堂来了', effects: { toughness: 6, control: 3, anxiety: -3, savings: -200, health: -2 } },
            { text: '算了不出门，被窝才是永远不会拒绝我的朋友', effects: { anxiety: 8, health: -5, toughness: -8, workHabit: -3 } }
        ]
    },
    {
        id: 'e044', stage: 2,
        eventTitle: '📹 裸辞vlog首秀',
        background: '跟风拍了第一条裸辞vlog，播放量50',
        dialog: { speaker: '内心OS', content: '别人做就火，我做就没人看？' },
        choices: [
            { text: '50播放也是50个真爱粉！继续更，万一哪天就火了', effects: { control: 6, toughness: 4, anxiety: 5, health: -3 } },
            { text: '秒删注销，这段黑历史必须从互联网消失', effects: { anxiety: 8, control: -4, toughness: -4, workHabit: -3 } }
        ]
    },
    {
        id: 'e045', stage: 2, minMonth: 3,
        eventTitle: '🏠 久违的出门日',
        background: '宅了俩月终于出门，发现跟人说话有点生疏了',
        dialog: { speaker: '内心OS', content: '社交技能需要重启一下' },
        choices: [
            { text: '去菜市场跟大妈battle砍价，当社交恢复训练', effects: { toughness: 6, health: 4, anxiety: -5, control: -3, workHabit: 3 } },
            { text: '外卖和网购是人类最伟大的发明，谢谢', effects: { anxiety: 12, toughness: -8, health: -5, savings: -300 } }
        ]
    },
    {
        id: 'e046', stage: 2,
        eventTitle: '📞 前领导招你回去',
        background: '前领导突然找你回去上班，涨500块',
        dialog: { speaker: '前领导', content: '{playerName}，有没有兴趣回来？给你涨500' },
        choices: [
            { text: '"500够买两杯星巴克吗？"——已读不回，好马不吃回头草', effects: { workHabit: -8, toughness: 6, anxiety: 5, control: -4 } },
            { text: '"我考虑考虑"——先留后路，万一真活不下去呢', effects: { workHabit: 12, anxiety: 8, toughness: -4, control: 4 } }
        ]
    },
    {
        id: 'e047', stage: 2,
        eventTitle: '🍻 收到一条群消息',
        background: '同学聚会，大家都混得风生水起',
        dialog: { speaker: '同学', content: '{playerName}，你现在在哪高就啊？' },
        choices: [
            { text: '"裸辞了，专业躺平中"——说完端起酒杯一饮而尽', effects: { toughness: 10, anxiety: -5, workHabit: -4, savings: -300 } },
            { text: '"在做自由职业"——技术性回避，保留社交体面', effects: { anxiety: 12, toughness: -8, workHabit: 4, control: 3 } }
        ]
    },
    {
        id: 'e049', stage: 2,
        eventTitle: '🌙 凌晨三点的灵光一闪',
        background: '深夜躺在床上翻来覆去睡不着，脑子像开了八个浏览器标签页',
        dialog: { speaker: '内心OS', content: '钱、工作、未来……要不起来想想办法？' },
        choices: [
            { text: '放下手机听白噪音，数羊数到第3000只终于困了', effects: { health: 6, anxiety: -6, control: 3, toughness: -3 } },
            { text: '睡不着就别睡了，打开招聘软件battle到天亮', effects: { health: -12, anxiety: 15, toughness: -3, workHabit: 5 } }
        ]
    },
    {
        id: 'e050', stage: 2,
        eventTitle: '📚 图书馆自救',
        background: '太焦虑了，去图书馆找个有人的地方待着',
        dialog: { speaker: '内心OS', content: '大家都有目标，只有我不知道未来在哪' },
        choices: [
            { text: '随手翻了本《被讨厌的勇气》，居然看进去了', effects: { toughness: 6, anxiety: -6, control: 3, workHabit: 3 } },
            { text: '被旁边考公大军感染，买了套行测申论——来都来了就卷', effects: { workHabit: 8, anxiety: 5, control: 6, savings: -500 } }
        ]
    },
    {
        id: 'e053', stage: 2,
        eventTitle: '🏷️ 比价达人觉醒',
        background: '记完账发现自己已经学会精打细算了，连牙膏都研究性价比',
        dialog: { speaker: '内心OS', content: '以前花钱随便刷，现在居然成了比价达人' },
        choices: [
            { text: '"薅羊毛"模式启动——优惠券研究到PhD，比价App装了6个', effects: { control: 10, anxiety: 4, toughness: -3, health: -2 }, tags: { minimalist: 2 }, special: '月度生存消耗永久降低12%' },
            { text: '想到以前随便花现在抠成这样……emo了', effects: { anxiety: 8, toughness: -4, control: -4, workHabit: 3 } }
        ]
    },
    {
        id: 'e056', stage: 2,
        eventTitle: '🛵 刷到一条招聘帖子',
        background: '刷到"35岁裸辞送外卖月入过万"，动了念头',
        dialog: { speaker: '站长', content: '勤快点一个月一万多没问题，就是辛苦' },
        choices: [
            { text: '注册！明天就开跑！送外卖也是靠自己吃饭', effects: { savings: 1500, control: 6, anxiety: -6, health: -5, workHabit: 5 }, tags: { hustler: 2 } },
            { text: '手指悬在"注册"上5分钟……算了，还没到那步', effects: { anxiety: 10, toughness: -8, control: -4, workHabit: -3 } }
        ]
    },
    {
        id: 'e057', stage: 2,
        eventTitle: '🤝 裸辞搭子来了',
        background: '好朋友也裸辞了，来问你接下来的打算',
        dialog: { speaker: '朋友', content: '我也裸辞了！你裸辞后都在干嘛？' },
        choices: [
            { text: '裸辞搭子+1！约出去吃顿好的互相打气', effects: { anxiety: -8, toughness: 6, health: 3, savings: -300, control: -3 } },
            { text: '疯狂吐槽裸辞的坑，最后总结："姐妹你快回去上班吧"', effects: { anxiety: 8, toughness: -4, workHabit: 5, control: 3 } }
        ]
    },
    {
        id: 'e058', stage: 2, minMonth: 3,
        eventTitle: '🪞 镜子里的人有话说',
        background: '裸辞两个月，自由是自由了，但作息全乱了',
        dialog: { speaker: '内心OS', content: '镜子里的人好像有点憔悴' },
        choices: [
            { text: '镜子里的人吓到我了，从今天起早睡早起当自己的甲方', effects: { health: 12, control: 8, anxiety: -5, workHabit: 5 } },
            { text: '反正没人看，邋遢也是自由——叫"原生态生活方式"', effects: { health: -12, control: -8, anxiety: 8, toughness: -4 } }
        ]
    },
    {
        id: 'e060', stage: 2,
        eventTitle: '📦 闲鱼开张',
        background: '挂闲鱼卖闲置，没想到几件二手一天卖了好几百',
        dialog: { speaker: '买家', content: '亲还在吗？能便宜点吗？现在就拍！' },
        choices: [
            { text: '全家大扫荡！能卖的全挂上，解锁"闲鱼倒爷"隐藏职业', effects: { savings: 1500, control: 8, anxiety: -5, health: -2 } },
            { text: '卖两件就累了，跟砍价买家斗智斗勇比上班还费脑', effects: { savings: 300, anxiety: 3, control: -3, toughness: 3 } }
        ]
    },
    {
        id: 'e061', stage: 2,
        eventTitle: '🌙 出租屋突然安静了',
        background: '深夜出租屋一个人待着，突然鼻子一酸，也不知道为啥',
        dialog: { speaker: '内心OS', content: '大概是攒了太多情绪没地方放吧' },
        choices: [
            { text: '哭完给好朋友打电话："你睡了吗？没事就是想骂两句"', effects: { anxiety: -12, toughness: 4, health: 3, control: -4 } },
            { text: '哭着哭着打开招聘软件——emo和求职居然能同时进行', effects: { anxiety: 15, workHabit: 12, toughness: -12, control: 3 } }
        ]
    },
    {
        id: 'e062', stage: 2,
        eventTitle: '🌆 小区烟火气',
        background: '下楼散步，小区里遛狗的、跳广场舞的、下棋的，烟火气十足',
        dialog: { speaker: '内心OS', content: '大家都在用自己的方式过日子，我也该找找自己的节奏' },
        choices: [
            { text: '凑过去看大爷下棋，被拉着聊了一下午——免费心理咨询get', effects: { toughness: 8, anxiety: -8, health: 5, control: -4 } },
            { text: '溜回家锁门——被窝才是我的结界', effects: { anxiety: 12, toughness: -8, health: -4, workHabit: -2 } }
        ]
    }
];