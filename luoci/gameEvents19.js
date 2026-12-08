// gameEvents19.js - 富二代隐藏结局事件（陪伴家人解锁的隐藏身份揭晓路线）
// 前置依赖：familyBond >= 3 后开始触发事件链
// 每阶段2个事件，共8个，从"蛛丝马迹"到"身份揭晓"的反转叙事
// 核心设定：你以为自己是普通打工人裸辞，其实爸妈一直在背后默默兜底——因为他们根本不差钱

export const RICH_KID_EVENTS = [
    // ========== 第1阶段：蛛丝马迹（2个） ==========
    {
        id: 'rk001', stage: 1,
        eventTitle: '🛋️ 妈妈的实木家具',
        background: '和妈妈视频，瞥到身后全套实木家具和高档茶具。问了一嘴，妈慌张挪镜头："淘宝特价的"',
        dialog: { speaker: '妈妈', content: '拼多多买的！特别便宜！你别管这些，吃饭了没？别老点外卖！' },
        choices: [
            {
                text: '没多想，给妈妈转了500让她买好吃的🤗',
                effects: { anxiety: -5, toughness: 5, health: 3, control: 3 },
                specialMessage: '🤔 挂了电话越想越不对——妈退休工资4000，怎么买得起那种家具？算了也许是攒了一辈子的钱',
                triggerPre: 'hidden_rich_kid'
            },
            {
                text: '拼多多实木家具？我信你个鬼……算了不追问了',
                effects: { control: 5, anxiety: 3, toughness: 3 },
                specialMessage: '😅 没深究但疑惑埋心里了。妈你演技需要加强'
            }
        ]
    },
    {
        id: 'rk002', stage: 1,
        eventTitle: '💸 爸爸的神秘转账',
        background: '裸辞一个多月爸妈居然一次没催找工作？更离谱的是老爸主动转了2万，语气像给了20块零花钱',
        dialog: { speaker: '爸爸微信', content: '转了2万，在外面别委屈自己。不用急着找工作，年轻人多体验体验👍' },
        choices: [
            {
                text: '感动到哭——但只收了5000，爸妈退休金也不多',
                effects: { anxiety: -8, toughness: 8, savings: 5000, control: 3 },
                specialMessage: '💕 爸爸回了个"随你"的表情包，淡定得像亿万富翁。等等……以前上学生活费都精打细算的人？',
                triggerPre: 'hidden_rich_kid'
            },
            {
                text: '谢谢爸！先存着等我稳定了十倍还你💪',
                effects: { savings: 10000, anxiety: -5, control: -3, toughness: 3 },
                specialMessage: '💰 收下2万但越想越不对——退休教师月薪5000，随手转2万？翻记录发现这已经是第三次了……'
            }
        ]
    },

    // ========== 第2阶段：越来越可疑（2个） ==========
    {
        id: 'rk003', stage: 2,
        eventTitle: '🚗 车库里的奔驰',
        background: '过年回家车库多了辆奔驰GLC。爸说"表叔的帮忙看着"。但副驾有妈的丝巾后座有爸的保温杯',
        dialog: { speaker: '爸爸', content: '表叔的！他出国了让我帮开。坐上来试试？皮座椅舒服！' },
        choices: [
            {
                text: '"表叔"的车……行吧，陪爸兜风去🚗',
                effects: { anxiety: -10, toughness: 8, health: 5, control: 3, savings: -200 },
                specialMessage: '🚗 导航记录全是菜市场公园医院——这车明明是你们的！没拆穿，享受久违的父子/父女对话',
                triggerPre: 'hidden_rich_kid'
            },
            {
                text: '表叔不是在广州吗？算了爸开心就好',
                effects: { control: 5, anxiety: 3, toughness: 5, health: 3 },
                specialMessage: '🤫 晚上偷搜"奔驰GLC"——落地40万起？？表叔年薪才多少？？'
            }
        ]
    },
    {
        id: 'rk004', stage: 2,
        eventTitle: '🏨 妈妈的五星酒店',
        background: '妈来你城市"旅游"，住1200的五星酒店，约人均500日料。质疑后妈说"团购的"',
        dialog: { speaker: '妈妈', content: '团购的！原价1200现在只要……呃……980！来看你吃好点怎么了？' },
        choices: [
            {
                text: '不管了！妈来不容易，陪她好好吃好好逛❤️',
                effects: { savings: -1000, anxiety: -12, toughness: 10, health: 5, control: -3 },
                specialMessage: '❤️ 陪逛三天最后看夜景，妈说"你过得好妈就放心"。但结账时她掏出一张黑色信用卡——从没见过',
                triggerPre: 'hidden_rich_kid'
            },
            {
                text: '妈你退休金哪够住这？来住我家！',
                effects: { anxiety: 8, toughness: 5, control: 8, savings: -200 },
                specialMessage: '🏠 硬把妈接到出租屋做了三天饭。妈偷偷转了8000块……这什么退休金水平？？'
            }
        ]
    },

    // ========== 第3阶段：真相浮出水面（2个） ==========
    {
        id: 'rk005', stage: 3,
        eventTitle: '🤯 董事长群消息',
        background: '爸误转了一条消息——来自"XX集团董事会"群，头像旁写着"董事长"。你百度搜了……',
        dialog: { speaker: '百度搜索结果', content: 'XX集团 创始人兼董事长 [你爸名字]... 年营收约12亿... 旗下拥有XX广场等商业地产项目...' },
        choices: [
            {
                text: '……12亿？？我爸是董事长？？直接打电话质问🤯',
                effects: { anxiety: 15, toughness: -5, control: 15, savings: 0 },
                specialMessage: '📞 爸沉默很久："你看到了啊……本来想等你想明白再说。""省吃俭用"原来都是剧本',
                triggerPre: 'hidden_rich_kid'
            },
            {
                text: '先假装没看到继续观察，也许同名同姓呢🕵️',
                effects: { control: 10, anxiety: 10, toughness: 8 },
                specialMessage: '🕵️ 疯狂回忆：小时候常有"叔叔阿姨"来、爸妈经常"出差"、学费从没愁过——我是最后知道真相的人？'
            }
        ]
    },
    {
        id: 'rk006', stage: 3,
        eventTitle: '💎 身世大揭秘',
        background: '终于摊牌。爸确实是XX集团董事长，家族资产十几亿。从小让你"普通长大"是怕钱毁了你',
        dialog: { speaker: '爸爸', content: '我们不想让钱影响你成长。你裸辞后我们一直偷偷观察——你的坚强让我们骄傲。选择自己闯，比继承家业更了不起。' },
        choices: [
            {
                text: '演了我二十几年？？但……谢谢你们❤️',
                effects: { anxiety: -20, toughness: 15, control: 12, health: 5 },
                specialMessage: '😭 又哭又笑锤了爸一拳："我为省钱连奶茶都戒了！"妈笑："就是让你懂珍惜嘛"——不知道自己是富二代才有这些真实成长',
                triggerPre: 'hidden_rich_kid'
            },
            {
                text: '我需要时间消化……以后不许再骗我！😤',
                effects: { anxiety: 5, toughness: 10, control: 8, health: 3 },
                specialMessage: '🤔 一个人走了很久。这一年的挣扎都在"安全网"下发生，有点生气又有点感恩'
            }
        ]
    },

    // ========== 第4阶段：富二代的选择（2个） ==========
    {
        id: 'rk007', stage: 4,
        eventTitle: '👔 副总裁的邀约',
        background: '以前省钱吃泡面觉得很酷，现在觉得像傻子。爸问要不要接手集团，年薪200万起',
        dialog: { speaker: '爸爸', content: '体验够了吧？集团转型需要年轻人，先从副总做起，配车配房配助理。你这一年比商学院学得多。' },
        choices: [
            {
                text: '心动但——我想先证明不靠家里也行💪',
                effects: { savings: 10000, control: 18, toughness: 15, anxiety: -10, health: 3 },
                specialMessage: '💪 拒绝副总但接受100万创业基金。爸笑了："做出成绩再把集团交给你"',
                triggerPre: 'hidden_rich_kid'
            },
            {
                text: '接了！裸辞教会我——别跟钱过不去😎',
                effects: { savings: 20000, control: 10, anxiety: -15, toughness: 8, workHabit: 5 },
                specialMessage: '😎 上任第一天穿优衣库polo衫走进12亿总部。前台问找谁，你说"找我爸"——裸辞一年的打工人回来当副总了'
            }
        ]
    },
    {
        id: 'rk008', stage: 4,
        eventTitle: '👑 隐形富二代的抉择',
        background: '裸辞一周年。从焦虑打工人到十几亿家族继承人——剧本比狗血剧还离谱',
        dialog: { speaker: '内心OS', content: '裸辞最大发现不是自由，是我爸居然是隐藏霸总？？吃了200碗泡面抢了300张券……家里十几亿' },
        choices: [
            {
                text: '发圈："发现自己是富二代，但选择继续做自己"——配特价区自拍😂',
                effects: { toughness: 20, anxiety: -18, control: 15, health: 5 },
                specialMessage: '😂 朋友圈炸了："富二代还抢券？"最珍贵的不是家产，是不知道有钱时活出的那个自己',
                triggerVictory: 'hidden_rich_kid'
            },
            {
                text: '谁也不告诉，这秘密太重了🤫',
                effects: { toughness: 10, anxiety: 5, control: 5, health: 3 },
                specialMessage: '🤫 出门散步。早餐店老板娘照例多给个煎蛋——她不知道天天点8块豆浆的人家里十几亿。身份变了日子没变'
            }
        ]
    }
];