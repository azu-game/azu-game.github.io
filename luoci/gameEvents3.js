// gameEvents3.js - 第三阶段：破局抉择期（25个事件 - 所有选项正负混合 v4.0）
export const STAGE3_EVENTS = [
    {
        id: 'e063', stage: 3,
        eventTitle: '🔀 十字路口',
        background: '裸辞3个月，必须做选择了：自由职业还是降低要求找全职',
        dialog: { speaker: '内心OS', content: '继续追求自由，还是向现实低头？' },
        choices: [
            { text: '自由万岁！我命由我不由HR，搞起来', effects: { workHabit: -15, control: 10, anxiety: 8, health: -3 }, tags: { wanderer: 2, hustler: 1 }, unlockRoute: 'freedom' },
            { text: '理想先放放恰饭要紧，打开招聘软件重新做人', effects: { workHabit: 15, control: 6, anxiety: 5, toughness: -5 }, tags: { careerist: 3 }, unlockRoute: 'stable' }
        ]
    },
    {
        id: 'e064', stage: 3,
        eventTitle: '💰 恰饭第一单',
        background: '自媒体有起色了，品牌方来谈合作，5000块广告费',
        dialog: { speaker: '品牌方', content: '想跟您合作一条推广，合作费5000' },
        choices: [
            { text: '恰饭第一单！认真搞内容，把自媒体当正经事业', effects: { savings: 5000, control: 12, anxiety: 5, health: -4 } },
            { text: '万一翻车砸招牌就完了，先观望', effects: { anxiety: 10, control: -8, toughness: -4, workHabit: -3 } }
        ]
    },
    {
        id: 'e065', stage: 3,
        eventTitle: '✨ 神仙offer',
        background: '拿到神仙offer，朝九晚五双休不加班，涨薪20%',
        dialog: { speaker: 'HR', content: '正式发offer，下周一可以入职' },
        choices: [
            { text: '神仙offer不接等过年？签了！裸辞大结局', effects: { anxiety: -12, workHabit: 10, toughness: -5, control: -3 }, tags: { careerist: 3 }, triggerPre: 'victory_offer' },
            { text: '自由三个月又回去坐牢？再想想吧', effects: { anxiety: 8, workHabit: -10, control: 8, health: -3 }, tags: { wanderer: 1 } }
        ]
    },
    {
        id: 'e066', stage: 3,
        eventTitle: '🏡 回老家的念头',
        background: '一线城市高房租高消费，动了回老家的念头',
        dialog: { speaker: '内心OS', content: '漂了这么多年，到底是去是留？' },
        choices: [
            { text: '润了润了，回老家当小城青年，卷不动了', effects: { savings: 5000, anxiety: -5, health: 6, toughness: -5, control: -4 }, tags: { smalltown: 3 }, triggerPre: 'victory_small_city' },
            { text: '回家充几天电就好，一线的故事还没写完', effects: { anxiety: -8, toughness: 6, control: 3, workHabit: 5 }, tags: { hustler: 1 } }
        ]
    },
    {
        id: 'e067', stage: 3,
        eventTitle: '🍲 爸妈来了',
        background: '爸妈从老家来看你，做了一桌好吃的',
        dialog: { speaker: '妈妈', content: '{playerName}，别给自己太大压力，没钱跟家里说' },
        choices: [
            { text: '绷不住了，抱着妈妈哭成泪人，仨月委屈全倒出来', effects: { anxiety: -12, toughness: 8, health: 5, workHabit: 5, control: -5 } },
            { text: '"放心妈我好着呢！"（笑容逐渐僵硬.jpg）', effects: { anxiety: 8, toughness: -4, workHabit: 4, control: 4 } }
        ]
    },
    {
        id: 'e068', stage: 3,
        eventTitle: '🌙 夜市出摊',
        background: '夜市摆了个小摊，没想到生意火爆',
        dialog: { speaker: '顾客', content: '老板这个好喝！多少钱一杯？来两杯！' },
        choices: [
            { text: '走得通！研究新品找摊位，摆摊宇宙启动', effects: { savings: 1500, control: 12, anxiety: 5, health: -5 }, tags: { hustler: 3 } },
            { text: '腰快断了脚也废了，摆摊人的苦谁懂，不干了', effects: { savings: 300, anxiety: 8, control: -4, toughness: 3 } }
        ]
    },
    {
        id: 'e069', stage: 3,
        eventTitle: '📚 考公之路',
        background: '厌倦内卷决定考公，每天泡自习室刷题',
        dialog: { speaker: '内心OS', content: '考上公务员就再也不怕被裁了' },
        choices: [
            { text: '冲！泡图书馆刷题，上岸了这辈子就稳了', effects: { control: 10, anxiety: 5, workHabit: 5, health: -4 }, triggerPre: 'victory_civil' },
            { text: '学了三天就困了，跟体制内可能八字不合', effects: { anxiety: 12, control: -8, toughness: -4, workHabit: -3 } }
        ]
    },
    {
        id: 'e070', stage: 3,
        eventTitle: '🌍 数字游民',
        background: '边旅行边远程办公，在大理待了一个月',
        dialog: { speaker: '内心OS', content: '原来人生不只有上班这一条路' },
        choices: [
            { text: '这才是人生！背上电脑走天涯，数字游民出道', effects: { anxiety: -12, toughness: 12, workHabit: -10, savings: -2000, control: -4 }, tags: { wanderer: 3 }, triggerPre: 'victory_nomad' },
            { text: '诗和远方体验完了，得回来面对柴米油盐', effects: { anxiety: 8, workHabit: 8, toughness: -4, control: 4 }, tags: { careerist: 1 } }
        ]
    },
    {
        id: 'e071', stage: 3,
        eventTitle: '🧘 极简生活',
        background: '尝试极简生活，没用的全清掉，发现一个月2000就能活',
        dialog: { speaker: '内心OS', content: '欲望越少越自由' },
        choices: [
            { text: '悟了！欲望是痛苦的根源，极简生活全都要', effects: { control: 10, anxiety: -8, health: -4, toughness: -3 }, tags: { minimalist: 3 }, special: '月度生存消耗永久降低20%', triggerPre: 'victory_minimalism' },
            { text: '三天没喝奶茶已经是极限，快乐才是第一生产力', effects: { savings: -600, anxiety: 8, control: -8, toughness: 3 } }
        ]
    },
    {
        id: 'e072', stage: 3,
        eventTitle: '📩 前公司又来了',
        background: '之前拒你的公司又发offer了，薪资涨到1.5倍',
        dialog: { speaker: 'HR', content: '给你开之前1.5倍，有兴趣吗？' },
        choices: [
            { text: '1.5倍？真香！这价码值得卖身', effects: { anxiety: -8, workHabit: 12, toughness: -5, control: -3 }, tags: { careerist: 3 }, triggerPre: 'victory_offer' },
            { text: '给多少都不回去，自由这东西尝过就回不了头', effects: { toughness: 10, workHabit: -15, anxiety: 5, savings: -500 }, tags: { wanderer: 2 } }
        ]
    },
    {
        id: 'e073', stage: 3,
        eventTitle: '🚀 合伙创业',
        background: '和前同事合伙创业，投资人愿意投50万',
        dialog: { speaker: '投资人', content: '很看好你们的项目，愿意投50万' },
        choices: [
            { text: '50万到嘴边了还不张嘴？创业走起！', effects: { control: 15, anxiety: 8, health: -5, workHabit: 5 }, tags: { hustler: 3 }, triggerPre: 'victory_money' },
            { text: '创业九死一生，万一赔了连裸辞资本都没了', effects: { anxiety: 12, control: -8, toughness: -4, workHabit: -3 } }
        ]
    },
    {
        id: 'e074', stage: 3,
        eventTitle: '🏥 腰咔了一声',
        background: '伸懒腰时腰咔了一声，去医院一查结果有点意外',
        dialog: { speaker: '医生', content: '久坐不动导致的，必须坚持康复训练' },
        choices: [
            { text: '瑜伽垫护腰枕安排！腰是革命本钱，不能废在沙发上', effects: { health: 12, control: 8, anxiety: 3, savings: -800 } },
            { text: '吃片止疼药完事，年轻人哪那么脆弱', effects: { health: -12, anxiety: 8, control: -8, toughness: 3 } }
        ]
    },
    {
        id: 'e075', stage: 3,
        eventTitle: '💼 私活大丰收',
        background: '私活积累了好多客户，收入已超之前工资',
        dialog: { speaker: '客户', content: '{playerName}做得好，给你介绍了几个朋友想合作' },
        choices: [
            { text: '收入超工资了，这不就是天选自由职业人？', effects: { savings: 6000, control: 15, anxiety: 5, health: -5 } },
            { text: '私活再好也不稳定，还是找个正经班踏实', effects: { savings: 6000, anxiety: 8, workHabit: 8, toughness: -5 } }
        ]
    },
    {
        id: 'e076', stage: 3,
        eventTitle: '💒 收到一张请帖',
        background: '参加同学婚礼，亲戚围着你问东问西',
        dialog: { speaker: '亲戚', content: '{playerName}在哪上班？什么时候结婚啊？' },
        choices: [
            { text: '"过得可好了！"微笑面对灵魂拷问', effects: { toughness: 12, anxiety: 5, workHabit: -4, savings: -500 } },
            { text: '笑容消失，找借口溜了，回家疯狂投简历', effects: { anxiety: 12, toughness: -8, workHabit: 12, control: 3 } }
        ]
    },
    {
        id: 'e077', stage: 3,
        eventTitle: '🏠 房东突然发来消息',
        background: '房东说房子要卖了，一个月内搬走',
        dialog: { speaker: '房东', content: '房子要卖了，一个月内搬走吧' },
        choices: [
            { text: '正好搬朋友家合租，省一半房租还有人一起吃外卖🏠', effects: { savings: 3000, anxiety: -5, health: 5, toughness: 5, control: 3 } },
            { text: '贵就贵吧，这座城市的故事没讲完，咬牙租更好的', effects: { savings: -3500, anxiety: 12, control: 4, toughness: 4 } }
        ]
    },
    {
        id: 'e078', stage: 3,
        eventTitle: '📊 记账App弹了条提醒',
        background: '月底习惯性打开记账App，算了算接下来的花销节奏',
        dialog: { speaker: '内心OS', content: '只剩3个月的钱了，不能再混了' },
        choices: [
            { text: '背水一战！副业/创业全力冲，赢了会所输了……再说', effects: { control: 10, anxiety: 10, toughness: 6, health: -5 } },
            { text: '别折腾了，先找份工作续上血条', effects: { workHabit: 15, anxiety: 12, control: 4, toughness: -8 } }
        ]
    },
    {
        id: 'e079', stage: 3,
        eventTitle: '🛕 寺庙顿悟',
        background: '焦虑之下去寺庙上香，听着钟声突然内心平静',
        dialog: { speaker: '内心OS', content: '人生意义也许不是赚钱，而是内心平静' },
        choices: [
            { text: '留下做义工吧，听钟声扫落叶，佛祖请我上班了', effects: { anxiety: -18, toughness: 15, workHabit: -15, control: -3, savings: -500 }, triggerPre: 'hidden_monk' },
            { text: '阿弥陀佛保佑找到好工作🙏 上完香回去搬砖', effects: { anxiety: -8, toughness: 6, control: 4, workHabit: 3 } }
        ]
    },
    {
        id: 'e080', stage: 3,
        eventTitle: '📺 直播首秀',
        background: '尝试做直播，意外火了，几百人在线',
        dialog: { speaker: '粉丝', content: '主播太真实了！加油！' },
        choices: [
            { text: '家人们谁懂啊！泼天流量我接住了，全职主播启动', effects: { savings: 2500, control: 12, anxiety: 5, health: -5 } },
            { text: '直播一场嗓子冒烟还有键盘侠喷，算了润了', effects: { anxiety: 8, control: -8, toughness: -4, workHabit: -3 } }
        ]
    },
    {
        id: 'e081', stage: 3,
        eventTitle: '📢 前同事突然发来消息',
        background: '前公司大裁员，一半人被优化，留下的降薪20%',
        dialog: { speaker: '前同事', content: '还好你走得早，现在天天裁员降薪' },
        choices: [
            { text: '笑出声！提前跑路简直神预判，前公司RIP', effects: { anxiety: -12, toughness: 8, workHabit: -8, control: -4 } },
            { text: '笑着笑着慌了——大环境这么差还能找到工作吗？', effects: { anxiety: 15, toughness: -8, workHabit: 12, control: 4 } }
        ]
    },
    {
        id: 'e083', stage: 3,
        eventTitle: '🛡️ 自由职业人的体面',
        background: '决定长期自由职业，去办了灵活就业社保',
        dialog: { speaker: '工作人员', content: '灵活就业社保交满年限和职工待遇一样' },
        choices: [
            { text: '自己交虽然肉疼，但自由职业人也要有五险的体面', effects: { savings: -1500, control: 12, anxiety: 5, workHabit: -3 } },
            { text: '自己交太贵了，还是找个公司帮交吧（就是上班）', effects: { workHabit: 12, anxiety: 4, control: -4, toughness: -3 } }
        ]
    },
    {
        id: 'e084', stage: 3,
        eventTitle: '🏠 老家的工作室',
        background: '爸妈说老家房间留着，还收拾了一间当工作室',
        dialog: { speaker: '爸爸', content: '想做什么就去做，家里永远是你的后盾' },
        choices: [
            { text: '回去看看！房租为零饭菜免费，搞事业性价比拉满', effects: { control: 12, anxiety: -12, toughness: -5, workHabit: 3 }, tags: { smalltown: 3 }, triggerPre: 'victory_small_city' },
            { text: '待了一周就想跑，小城市节奏能把人闷出蘑菇', effects: { anxiety: 8, control: -4, toughness: 4, workHabit: 5 } }
        ]
    },
    {
        id: 'e085', stage: 3,
        eventTitle: '📞 前领导挖人',
        background: '前领导跳槽想挖你当部门负责人，薪资翻倍',
        dialog: { speaker: '前领导', content: '新公司想让你当负责人，薪资翻倍' },
        choices: [
            { text: '翻倍还当负责人？老板我明天就能到岗！', effects: { anxiety: -12, workHabit: 10, toughness: -5, health: -3 }, tags: { careerist: 3 }, triggerPre: 'victory_offer' },
            { text: '再高都不回去，打工DNA已被我彻底改写', effects: { toughness: 12, workHabit: -15, anxiety: 5, control: -4 }, tags: { wanderer: 2, minimalist: 1 } }
        ]
    },
    {
        id: 'e086', stage: 3,
        eventTitle: '🎒 Gap Year',
        background: '决定给自己一个gap year，背包环游中国',
        dialog: { speaker: '内心OS', content: '人生只有一次，不想活在格子间里' },
        choices: [
            { text: '总要疯一次！转租房子背上包，中国地图我来了', effects: { anxiety: -15, toughness: 12, workHabit: -15, savings: -3000, health: -4 }, tags: { wanderer: 3 } },
            { text: '想想就算了，诗和远方哪有暖气和外卖香', effects: { anxiety: 12, workHabit: 8, toughness: -8, control: 4 } }
        ]
    },
    {
        id: 'e088', stage: 3,
        eventTitle: '😤 面试白嫖疑云',
        background: '花三天做完面试作业，等一周收到HR的拒信',
        dialog: { speaker: '朋友', content: '这不就是白嫖你方案吗？好多公司都这样' },
        choices: [
            { text: '忍不了！社交平台挂他们，让打工人评理🔥', effects: { anxiety: 10, toughness: 12, control: 8, workHabit: -5 }, special: '帖子火了，评论区全是类似经历的打工人' },
            { text: '吞了血亏，以后面试作业只给骨架不给血肉', effects: { toughness: 8, control: 10, anxiety: 5, workHabit: 5 }, special: '吃一堑长一智，求职段位+1' },
            { text: '职场全是套路，不找了爱咋咋地', effects: { anxiety: 15, workHabit: -12, toughness: -8, control: -5 } }
        ]
    },
    {
        id: 'e087', stage: 3,
        eventTitle: '🎓 笔试过了',
        background: '备考几个月的公考，笔试过了，准备面试',
        dialog: { speaker: '考试通知', content: '恭喜通过笔试，请于XX日参加面试' },
        choices: [
            { text: '冲！面试课程资料买起来，上岸就在这一哆嗦', effects: { anxiety: -8, control: 12, toughness: 8, savings: -1500 }, triggerPre: 'victory_civil' },
            { text: '考上了就得坐班到退休……不确定这是不是我想要的', effects: { anxiety: 8, control: 6, workHabit: -12, toughness: -5 } }
        ]
    }
];