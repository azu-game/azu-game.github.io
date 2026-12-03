// gameEvents11.js - 属性阈值奖惩事件（属性突破/跌破关键值时自动触发）v2.0 幽默版

export const THRESHOLD_EVENTS = [
    // ========================
    //     🏆 奖励事件（6个）
    // ========================

    // --- 存款 ≥ 60000 ---
    {
        id: 'th_reward_savings',
        type: 'threshold',
        eventTitle: '💰 裸辞理财达人',
        triggerCondition: { attr: 'savings', op: '>=', value: 60000, direction: 'reward' },
        background: '银行App差点扔手机——6万+？裸辞居然比上班还能攒？',
        dialog: { speaker: '银行App', content: '存款突破6万！超越99%同龄裸辞选手🏆' },
        choices: [
            { text: '拿3000报技能班，投资自己才是最大理财', effects: { control: 8, toughness: 5, savings: -3000, anxiety: -5 },
              specialMessage: '💰 【存款突破6万】钱包硬了腰杆直了。前同事看余额表示想裸辞' },
            { text: '继续苟！抠门界天花板不花就是赚', effects: { control: 5, anxiety: -8, toughness: 3 },
              specialMessage: '💰 【存款突破6万】余额是最好安眠药。已进化为「人形存钱罐」' }
        ]
    },

    // --- 健康度 ≥ 80 ---
    {
        id: 'th_reward_health',
        type: 'threshold',
        eventTitle: '❤️ 满血复活',
        triggerCondition: { attr: 'health', op: '>=', value: 80, direction: 'reward' },
        background: '早睡早起气色好到发光。前同事刷到自拍私信："整容了？"你回："裸辞"',
        dialog: { speaker: '运动手环', content: '连续30天心率睡眠运动全优！比上班年轻5岁🎉' },
        choices: [
            { text: '状态好不去爬山暴殄天物！说走就走', effects: { toughness: 8, control: 5, anxiety: -5, savings: -500 },
              specialMessage: '❤️ 【健康达到80】以前走路都喘现在跑10公里面不改色。不加班是最好保健品' },
            { text: '好状态要保持，把作息固化成习惯', effects: { health: 5, control: 8, anxiety: -3, workHabit: 3 },
              specialMessage: '❤️ 【健康达到80】黑眼圈消了胃不疼了头不秃了。裸辞=最佳养生' }
        ]
    },

    // --- 掌控力 ≥ 80 ---
    {
        id: 'th_reward_control',
        type: 'threshold',
        eventTitle: '🎯 生活管理大师',
        triggerCondition: { attr: 'control', op: '>=', value: 80, direction: 'reward' },
        background: '进化成生活管理大师：计划精准执行收支分毫不差。朋友："你确定裸辞了？"',
        dialog: { speaker: '内心OS', content: '不上班反而把日子过好了——以前哪有空啊' },
        choices: [
            { text: '写小红书分享"裸辞后满分生活"', effects: { savings: 1500, toughness: 5, anxiety: -3, workHabit: 5 },
              specialMessage: '🎯 【掌控达到80】帖子爆了！从失业青年进化成生活方式博主' },
            { text: '不需要向谁证明，默默过好就是胜利', effects: { toughness: 8, anxiety: -8, control: 3 },
              specialMessage: '🎯 【掌控达到80】以前被领导安排现在自己安排——掌控感是最好抗焦虑药' }
        ]
    },

    // --- 钝感力 ≥ 80 ---
    {
        id: 'th_reward_toughness',
        type: 'threshold',
        eventTitle: '🛡️ 情绪隔离舱',
        triggerCondition: { attr: 'toughness', op: '>=', value: 80, direction: 'reward' },
        background: '前同事群炸锅——年终奖缩水60%集体崩溃。你端着茶默默围观，心如止水',
        dialog: { speaker: '前同事小李', content: '我要疯了！干一年就给这么点？你当初走对了呜呜呜😭' },
        choices: [
            { text: '冷静给崩溃小李列了份离职评估清单', effects: { toughness: 8, control: 5, anxiety: -5 },
              specialMessage: '🛡️ 【钝感达到80】别人情绪海啸你稳如灯塔——因为暴风雨早淋过了' },
            { text: '放下手机继续看书，别人的暴风雨淋不到你', effects: { anxiety: -10, health: 5, toughness: 3 },
              specialMessage: '🛡️ 【钝感达到80】曾经你也是群里最先崩的。如今焦虑传不进你的结界' }
        ]
    },

    // --- 焦虑 ≤ 20 ---
    {
        id: 'th_reward_anxiety',
        type: 'threshold',
        eventTitle: '🌀 内心平静如水',
        triggerCondition: { attr: 'anxiety', op: '<=', value: 20, direction: 'reward' },
        background: '被鸟叫醒阳光洒进房间。成年以来第一次醒来没有焦虑——原来这才是正常人的早晨',
        dialog: { speaker: '内心OS', content: '连续一周没被焦虑惊醒了？以前以为失眠是默认设置！' },
        choices: [
            { text: '趁心态稳认真做人生规划——为自己不是为领导', effects: { control: 10, toughness: 5, workHabit: 3 },
              specialMessage: '🌀 【焦虑降至20以下】平静大脑终于能思考！以前80%焦虑都是上班制造的' },
            { text: '什么都不想，享受"不做也不慌"的奢侈', effects: { health: 8, toughness: 8, control: -3 },
              specialMessage: '🌀 【焦虑降至20以下】解锁失传技能：纯粹发呆。上班族看了流泪' }
        ]
    },

    // --- 班味儿 ≤ 15 ---
    {
        id: 'th_reward_workhabit',
        type: 'threshold',
        eventTitle: '👔 班味彻底消散',
        triggerCondition: { attr: 'workHabit', op: '<=', value: 15, direction: 'reward' },
        background: '周日不焦虑了，路过地铁站零PTSD，梦到前领导醒来哈哈大笑。班味清零了',
        dialog: { speaker: '内心OS', content: '听到钉钉提示音不心跳加速了——不对，卸三个月已经认不出来了哈哈' },
        choices: [
            { text: '举办"班味丧葬仪式"🪦 烧工牌祭天发朋友圈', effects: { control: 5, toughness: 10, anxiety: -5, savings: -200 },
              specialMessage: '👔 【班味降至15以下】仪式感拉满！前同事："我也想烧但还在上班😭"点赞破百' },
            { text: '穿拖鞋去前公司楼下星巴克坐一下午☕', effects: { health: 5, anxiety: -8, toughness: 8, savings: -100 },
              specialMessage: '👔 【班味降至15以下】前同事认出你："气色怎么这么好？"你笑："因为自由了"' }
        ]
    },

    // ========================
    //     ⚠️ 惩罚事件（6个）
    // ========================

    // --- 存款 ≤ 8000 ---
    {
        id: 'th_penalty_savings',
        type: 'threshold',
        eventTitle: '💳 钱包瘦身提醒',
        triggerCondition: { attr: 'savings', op: '<=', value: 8000, direction: 'penalty' },
        background: '深夜打开银行App看余额，盯着那个数字愣了好一会儿',
        dialog: { speaker: '银行App', content: '余额不足8000。按消费速率47天后归零。建议……找份工作？' },
        choices: [
            { text: '不管了该花花该用用，钱没了再说', effects: { savings: -3000, anxiety: 15, control: -10, toughness: -5 },
              triggerFail: 'fail_broke',
              specialMessage: '⚠️ 【存款不足8000】余额像沙漏流走……归零那天连泡面都买不起了' },
            { text: '咬牙接3份兼职：外卖+便利店+遛狗💪', effects: { savings: 3000, health: -15, anxiety: 5, workHabit: 12, control: 5 },
              specialMessage: '⚠️ 【存款不足8000】三份兼职累到起泡，但余额终于回涨。代价是身体被透支' }
        ]
    },

    // --- 健康度 ≤ 20 ---
    {
        id: 'th_penalty_health',
        type: 'threshold',
        eventTitle: '🏥 身体年检报告',
        triggerCondition: { attr: 'health', op: '<=', value: 20, direction: 'penalty' },
        background: '身体频繁发"消息"——头晕、浅眠、心跳快。决定去医院全面检查',
        dialog: { speaker: '医生', content: '心率血压肝功肠胃四项全异常。裸辞是为了躺平还是躺板板？' },
        choices: [
            { text: '年轻人扛一扛就过去了💪', effects: { health: -15, anxiety: 10, toughness: -5 },
              triggerFail: 'fail_health',
              specialMessage: '⚠️ 【健康低于20】忽视最后通牒。凌晨3点胸口剧痛——120拨出去才后悔' },
            { text: '命只一条！花钱住院调理，吃土也要活着🏥', effects: { health: 15, savings: -3000, anxiety: 10, control: -5, toughness: -3 },
              specialMessage: '⚠️ 【健康低于20】住院一周花3000，但心电图终于正常。护士："年轻人别作了"' }
        ]
    },

    // --- 掌控力 ≤ 15 ---
    {
        id: 'th_penalty_control',
        type: 'threshold',
        eventTitle: '🔄 生活节奏调整',
        triggerCondition: { attr: 'control', op: '<=', value: 15, direction: 'penalty' },
        background: '翻日程好几天空白，窗帘不知何时拉上的，手机屏幕时间倒是创新高',
        dialog: { speaker: '内心OS', content: '已经周四了？这周做了什么？什么都没做？我的人生怎么了？' },
        choices: [
            { text: '算了先看完这个视频再说……', effects: { control: -5, anxiety: 10, health: -5, toughness: -5 },
              triggerFail: 'fail_control',
              specialMessage: '⚠️ 【掌控低于15】"看完这个"变又刷6小时，越不做越不想做——彻底失控' },
            { text: '咬牙设闹钟！每天强制执行3件小事', effects: { control: 12, anxiety: 10, workHabit: 8, health: -5, toughness: -5 },
              specialMessage: '⚠️ 【掌控低于15】像新兵训练逼自己，焦虑飙升——但至少桌子能放东西了' }
        ]
    },

    // --- 钝感力 ≤ 15 ---
    {
        id: 'th_penalty_toughness',
        type: 'threshold',
        eventTitle: '🌊 深夜情绪翻涌',
        triggerCondition: { attr: 'toughness', op: '<=', value: 15, direction: 'penalty' },
        background: '深夜刷到《裸辞8个月真实感受》，三千评论越看越停不下来——每条都像在说自己',
        dialog: { speaker: '内心OS', content: '所有人都觉得裸辞是错的……只有我在后退……是不是废了' },
        choices: [
            { text: '继续翻，搜所有"裸辞后悔"的帖子……', effects: { toughness: -5, anxiety: 15, health: -5, workHabit: 8 },
              triggerFail: 'fail_emotion',
              specialMessage: '⚠️ 【钝感低于15】困在负面漩涡越陷越深，每条评论都像刀子——防线崩塌' },
            { text: '关手机冲出门，跑到喘不动为止🏃', effects: { toughness: 10, health: -12, savings: -500, anxiety: 8, control: -5 },
              specialMessage: '⚠️ 【钝感低于15】凌晨狂跑5公里膝盖疼得要命，但脑子终于安静了' }
        ]
    },

    // --- 焦虑 ≥ 85 ---
    {
        id: 'th_penalty_anxiety',
        type: 'threshold',
        eventTitle: '🧘 大脑需要重启',
        triggerCondition: { attr: 'anxiety', op: '>=', value: 85, direction: 'penalty' },
        background: '夜里醒得越来越早，脑子里总有关不掉的弹幕。白天走路也有点飘',
        dialog: { speaker: '内心OS', content: '一周没好好睡了。大脑关不掉这些声音快撑不住了……' },
        choices: [
            { text: '锁房间谁也别找我，手机关机被子蒙头🚪', effects: { anxiety: 20, toughness: -10, health: -8, control: -10 },
              triggerFail: 'fail_anxiety',
              specialMessage: '⚠️ 【焦虑飙到85】封闭自己让焦虑在黑暗中无限膨胀——弹幕变尖叫' },
            { text: '咬牙预约心理咨询，花钱也要关掉脑里的声音📞', effects: { anxiety: -15, savings: -2000, health: -8, control: -5, toughness: 5 },
              specialMessage: '⚠️ 【焦虑飙到85】咨询师："不是软弱是太久没被允许脆弱"。2000块换一个完整觉' }
        ]
    },

    // --- 班味儿 ≥ 85 ---
    {
        id: 'th_penalty_workhabit',
        type: 'threshold',
        eventTitle: '👔 班味浓度检测',
        triggerCondition: { attr: 'workHabit', op: '>=', value: 85, direction: 'penalty' },
        background: '朋友来家发现你裸辞半年还7:30准时醒写日报——"你确定辞了？"',
        dialog: { speaker: '内心OS', content: '班味怎么比上班还浓？梦里自愿加班？班味刻进DNA了？' },
        choices: [
            { text: '这就是自律！打开电脑写今日复盘💼', effects: { workHabit: 15, anxiety: 10, control: 5, toughness: -8 },
              triggerFail: 'fail_workhabit',
              specialMessage: '⚠️ 【班味飙到85】裸辞半年写了180篇日报——给自己当老板还不发工资' },
            { text: '被点醒！删待办报兴趣班找回生活🎨', effects: { workHabit: -15, savings: -2500, health: -5, anxiety: -8, toughness: 5 },
              specialMessage: '⚠️ 【班味飙到85】花2500报陶艺课做了个歪杯子——丑但快乐，班味直线下降' }
        ]
    }
];