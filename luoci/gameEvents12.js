// gameEvents12.js - 炒股投资事件（各阶段，选择参与有概率赚/亏，不参与不赚不扣）

export const STOCK_EVENTS = [
    // ===== 第一阶段 炒股事件 =====
    {
        id: 'stk001', stage: 1,
        eventTitle: '📈 大学账户复活',
        background: '翻出大学时的股票账户，500块居然涨了30%',
        dialog: { speaker: '炒股App', content: '📢 持仓XX科技涨停！+10.02%，盈利￥168.50' },
        choices: [
            { text: '天意！追加5000我看好你🚀', effects: { savings: -2000, anxiety: 10, control: -3 },
              specialMessage: '📉 追进去次日回调亏800。安慰自己"长线看好"但晚上翻来覆去',
              triggerPre: 'victory_buffett' },
            { text: '运气而已，提盈利喝杯咖啡收手', effects: { savings: 168, anxiety: -3, control: 3, toughness: 3 },
              specialMessage: '☕ 炒股赚的钱喝了最贵手冲，格外香。裸辞期间不碰股市了' },
            { text: '不动不管当500块不存在', effects: {},
              specialMessage: '🤷 关掉App假装没有股票账户——不参与就不亏，禅意满满' }
        ]
    },
    {
        id: 'stk002', stage: 1,
        eventTitle: '💹 表哥突然私聊你',
        background: '表哥家族群晒截图月赚8万，你忍不住私聊问买了啥',
        dialog: { speaker: '表哥', content: '重仓新能源政策利好！跟不跟？给你推几只保靠谱！' },
        choices: [
            { text: '表哥带飞！投8000亲戚不坑自己人', effects: { savings: 3000, anxiety: 5, control: -3, toughness: 3 },
              specialMessage: '📈 运气好涨15%赚3000——但后面推三只全跌，幸存者偏差交了半学费',
              triggerPre: 'victory_buffett' },
            { text: '亲戚荐股不敢碰，历史教训太多', effects: {},
              specialMessage: '🧠 三月后群安静了表哥也不发截图了——暗自庆幸' }
        ]
    },
    {
        id: 'stk003', stage: 1,
        eventTitle: '🤑 刷到一条暴富帖子',
        background: '帖子说"裸辞全职炒股月入5万"评论有人晒有人骂',
        dialog: { speaker: '帖子评论', content: '全职炒股三年赚40万/别听他的亏掉首付的大有人在' },
        choices: [
            { text: '模拟盘先练不投真金白银试试天赋', effects: { control: 5, anxiety: 3, toughness: 3 },
              specialMessage: '🎮 模拟盘一月+20%信心爆棚——但没真金白银的心态压力，实盘完全两回事',
              triggerPre: 'victory_buffett' },
            { text: '全职炒股？全职躺平都没躺明白算了', effects: {},
              specialMessage: '💤 关帖继续追剧。不是每个裸辞人都需要变股神' }
        ]
    },

    // ===== 第二阶段 炒股事件 =====
    {
        id: 'stk004', stage: 2, minMonth: 3,
        eventTitle: '📊 朋友神秘兮兮找你',
        background: '存款告急，朋友说"大盘3000点历史大底闭眼买都赚"',
        dialog: { speaker: '朋友', content: '3000点历史大底闭着眼睛买！过了这村没这店！' },
        choices: [
            { text: '拿1万"抄底"搏一把', effects: { savings: -4000, anxiety: 15, control: -5, health: -3 },
              specialMessage: '📉 3000不是底，2900才是——套了4000。"别人恐惧你贪婪"不是叫你接飞刀' },
            { text: '1万分散买蓝筹不把鸡蛋放一个篮子', effects: { savings: 5000, anxiety: 8, control: 3, toughness: 5 },
              specialMessage: '📈 分散投资有跌有涨总体赚5000——教科书操作',
              triggerPre: 'victory_buffett' },
            { text: '3000点是底？去年也这么说。不碰', effects: {},
              specialMessage: '😌 按兵不动。一月后反弹又跌回去了——不参与不亏，心态稳如老狗' }
        ]
    },
    {
        id: 'stk005', stage: 2,
        eventTitle: '📊 财经博主点名了一只票',
        background: '财经博主推荐"底部放量即将起飞"的医药股',
        dialog: { speaker: '财经博主', content: '底部放量MACD金叉主力净流入——三大信号全齐上车！' },
        choices: [
            { text: '技术分析很专业，买3000试水', effects: { savings: -3000, anxiety: 12, control: -5, toughness: -3 },
              specialMessage: '😱 第三天暴跌8%业绩暴雷——博主技术分析没分析基本面。含泪割肉取关' },
            { text: '看不懂就不碰，不懂的钱不赚', effects: {},
              specialMessage: '🧐 "不懂的钱不赚"本身就是最大智慧' }
        ]
    },
    {
        id: 'stk006', stage: 2,
        eventTitle: '🔥 新闻推送弹了条重磅消息',
        background: '重磅政策利好半导体！相关股票全线涨停',
        dialog: { speaker: '新闻推送', content: '🔥 芯片板块集体涨停！分析师：十年一遇的机会！' },
        choices: [
            { text: '政策利好真金白银！投5000追龙头', effects: { savings: 3000, anxiety: 8, control: 3, toughness: 3 },
              specialMessage: '📈 龙头一周涨18%赚3000！"买预期卖事实"见好就收落袋为安',
              triggerPre: 'victory_buffett' },
            { text: '涨停再追不就是接盘侠？看看就好', effects: {},
              specialMessage: '🍿 旁观心态很好——股市机会天天有不急这一次' }
        ]
    },
    {
        id: 'stk007', stage: 2,
        eventTitle: '📚 价值投资觉醒',
        background: '开始认真学炒股，每天啃《聪明的投资者》研究财报',
        dialog: { speaker: '内心OS', content: '看了一月书感觉开悟了！价值投资找被低估的好公司！巴菲特我来了！' },
        choices: [
            { text: '精挑细选被低估的消费股投8000', effects: { savings: 6000, anxiety: 5, control: 8, toughness: 5 },
              specialMessage: '📚 三月稳涨20%赚6000——读书管用，价值投资真香',
              tags: { investor: 3 },
              triggerPre: 'victory_buffett' },
            { text: '理论归理论，信心不够先多看少动', effects: { control: 3, toughness: 3 },
              specialMessage: '📖 "知道不等于做到"但保持观望也是投资纪律' }
        ]
    },

    // ===== 第三阶段 炒股事件 =====
    {
        id: 'stk008', stage: 3,
        eventTitle: '💼 账户余额让你心动了',
        background: '学习实战几月累计盈利超1万，考虑把炒股当"职业"',
        dialog: { speaker: '内心OS', content: '存款30万稳定年化20%一年赚6万够活……全职炒股可行？' },
        choices: [
            { text: '追加到3万严格按体系操作', effects: { savings: 8000, anxiety: 8, control: 10, toughness: 5, health: -3 },
              specialMessage: '📈 严格止盈止损三月净赚8000——交易系统逐渐成型',
              triggerPre: 'victory_buffett' },
            { text: '赚了1万见好就收全部撤出', effects: { savings: 10000, anxiety: -8, control: 5, toughness: 5 },
              specialMessage: '💰 全部撤出看着多了1万心里踏实——也许不适合全职但学到了很多' },
            { text: '全职炒股压力太大当爱好就好', effects: {},
              specialMessage: '🎣 炒股只当爱好不赌生活费——这个认知很多人交几十万学费才领悟' }
        ]
    },
    {
        id: 'stk009', stage: 3,
        eventTitle: '🔔 手机弹了条紧急推送',
        background: '股市暴跌一天-6%，持仓蒸发好几千',
        dialog: { speaker: '财经新闻', content: '🔴 三大指数暴跌超5%！超4000只个股下跌！' },
        choices: [
            { text: '别人恐惧我贪婪！趁暴跌加仓5000', effects: { savings: 8000, anxiety: 12, control: 5, toughness: 8 },
              specialMessage: '🎯 逆势加仓一周V型反弹赚60%！赚到了但知道这次是运气',
              triggerPre: 'victory_buffett' },
            { text: '赶紧割肉跑路保住本金！', effects: { savings: -5000, anxiety: 15, control: -5, toughness: -5 },
              specialMessage: '😢 恐慌割肉亏5000第二天就反弹——最恐惧时做了最错的决定' },
            { text: '不加不割不动如山该干嘛干嘛', effects: {},
              specialMessage: '⛰️ 什么都不做一周后慢慢回本——有时候不操作就是最好的操作' }
        ]
    },
    {
        id: 'stk010', stage: 3,
        eventTitle: '⭐ 雪球意外走红',
        background: '雪球分享炒股心得意外获关注，有人私信让帮看股票',
        dialog: { speaker: '雪球粉丝', content: '大佬分析太准！能帮看看手里这只该不该卖？买了10万' },
        choices: [
            { text: '开心帮忙！开了实盘组合让大家跟', effects: { savings: 2000, anxiety: 5, control: 5, toughness: 5, workHabit: 3 },
              specialMessage: '📊 实盘一月+8%粉丝暴涨——有人找你写专栏一篇500，分享也能变现',
              triggerPre: 'victory_buffett' },
            { text: '别人的钱不敢指点，婉拒了', effects: { control: 5, toughness: 5 },
              specialMessage: '🙏 荐股赚了你牛亏了你害的——低调才是正道' }
        ]
    },
    {
        id: 'stk011', stage: 3,
        eventTitle: '🎯 券商App弹了条中签提醒',
        background: '发现打新股中签率低但中了稳赚，裸辞有时间每天准时打',
        dialog: { speaker: '券商App', content: '📌 明日新股：XX生物发行价12.8预计首日+30%-80%' },
        choices: [
            { text: '每天定时打新万一中了呢反正不要钱', effects: { savings: 5000, anxiety: -3, control: 5, toughness: 3 },
              specialMessage: '🎊 坚持两月终于中一签！首日+65%净赚5000——中签靠运气但纪律有回报',
              triggerPre: 'victory_buffett' },
            { text: '中签率万分之三跟买彩票有啥区别', effects: {},
              specialMessage: '🎰 概率确实低——不过打新不要本金，但时间也是成本' }
        ]
    },

    // ===== 第四阶段 炒股事件 =====
    {
        id: 'stk012', stage: 4,
        eventTitle: '🏅 年终账户弹出一行大字',
        background: '炒股快一年，从追涨杀跌变稳健价值投资，累计收益超5万',
        dialog: { speaker: '内心OS', content: '一年赚5万年化约25%……巴菲特也就20%出头。我不会比股神还强吧？' },
        choices: [
            { text: '继续精进！报CFA一级走专业投资路线', effects: { savings: 10000, anxiety: 5, control: 15, toughness: 10, health: -3 },
              specialMessage: '📚 业余爱好升级职业赛道——CFA加持，收益更稳了',
              triggerVictory: 'victory_buffett' },
            { text: '见好就收，大部分利润取出当生活费', effects: { savings: 15000, anxiety: -10, control: 8, toughness: 5 },
              specialMessage: '💰 从股市取出大笔利润余额踏实——炒股能赚但不能绑架生活',
              triggerVictory: 'victory_buffett' }
        ]
    },
    {
        id: 'stk013', stage: 4,
        eventTitle: '🤝 投资圈朋友拉你入伙',
        background: '认识一群全职投资的朋友，每周分享研报',
        dialog: { speaker: '投资圈朋友', content: '我们合伙搞了私募你有兴趣？你负责消费板块研究收益分成' },
        choices: [
            { text: '加入！从散户到私募投资生涯重大升级', effects: { savings: 10000, anxiety: 8, control: 12, toughness: 8, workHabit: 5 },
              specialMessage: '🏢 负责消费板块研究，首季+15%分到1万——散户变私募研究员',
              triggerVictory: 'victory_buffett' },
            { text: '合伙做投资风险大，亏了友谊翻船', effects: { control: 5, toughness: 3, anxiety: -3 },
              specialMessage: '🚢 谨慎拒绝。后来他们第一年赚不少第二年熊市回撤30%——暗自庆幸' }
        ]
    },
    {
        id: 'stk014', stage: 4,
        eventTitle: '🧘 突然不怕亏钱了',
        background: '炒股一年暴跌恐惧过暴涨贪婪过，终于"不以涨喜不以跌悲"了',
        dialog: { speaker: '内心OS', content: '炒股教会的不只赚钱——更是认识贪婪、恐惧和冲动的自己' },
        choices: [
            { text: '写"裸辞到股神之路"系列文章', effects: { savings: 5000, toughness: 12, anxiety: -12, control: 10, health: 3 },
              specialMessage: '✍️ 雪球火了多家转载——出版社找出书，打工人变投资KOL',
              triggerVictory: 'victory_buffett' },
            { text: '投资是一个人的修行，默默赚钱就好', effects: { savings: 8000, toughness: 10, anxiety: -8, control: 5 },
              specialMessage: '🧘 不发朋友圈不晒收益不推股票——真正高手闷声发大财' }
        ]
    },
    {
        id: 'stk015', stage: 4,
        eventTitle: '🏆 股市达人认证',
        background: '裸辞一年股票账户从500变8万多翻了十几倍',
        dialog: { speaker: '券商App', content: '🏆 年度收益率87.6%超越99.2%投资者！恭喜"股市达人"！' },
        choices: [
            { text: '叫我巴菲特！裸辞让我发现投资天赋', effects: { savings: 15000, anxiety: -18, control: 15, toughness: 15, health: 3 },
              specialMessage: '🏆 裸辞打工人→年度股市达人——不上班也能赚钱，还比上班多',
              tags: { investor: 5 },
              triggerVictory: 'victory_buffett' },
            { text: '见好就收！清仓落袋为安，股市水太深不玩了💰', effects: { savings: 8000, toughness: 12, anxiety: -10, control: 10 },
              specialMessage: '💰 8万利润全部转出，赚到就走。炒股教会很多，但人生不只有K线图' }
        ]
    }
];