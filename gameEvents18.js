// gameEvents18.js - 户外博主结局事件（从沙发土豆到百万粉户外博主的逆袭之路）
// 前置依赖：任意户外/运动类事件触发后标记 hasOutdoor=true
// 每阶段2个事件，共8个，涵盖"户外探险+内容创作"双线叙事
// 最终事件包含鳌太线挑战（选择去→健康归0→解锁隐藏成就）

export const OUTDOOR_BLOGGER_EVENTS = [
    // ========== 第1阶段：种子萌芽（2个） ==========
    {
        id: 'ob001', stage: 1,
        eventTitle: '🏕️ 户外vlog意外爆了',
        background: '随手发了条户外vlog"裸辞后第一次挑战XX，差点当场去世🤣"，一觉醒来3万赞8000收藏',
        dialog: { speaker: '小红书粉丝', content: '别的户外博主仙气飘飘，只有你是狼狈写实派🤣🤣 求出系列！' },
        choices: [
            {
                text: '开启"裸辞社畜户外求生记"系列！丑照配真话就是流量密码🔥',
                effects: { control: 10, anxiety: -8, toughness: 8, savings: -200 },
                specialMessage: '📱 连更三篇翻车日记全部爆了，粉丝300→8000。网友封你"用命在创作的户外博主"',
                triggerPre: 'victory_outdoor_blogger'
            },
            {
                text: '开心归开心，天天更新太累了……偶尔发发就好',
                effects: { anxiety: 3, toughness: -2, control: 3, health: 3 },
                specialMessage: '😌 没追赶流量但那条爆款持续涨粉。偶尔看到"博主更新了吗"又有点手痒'
            }
        ]
    },
    {
        id: 'ob002', stage: 1,
        eventTitle: '📸 户外装备大升级',
        background: '手机拍的画面抖成帕金森画质像马赛克。闲鱼GoPro+大疆Mini套装才4800',
        dialog: { speaker: '户外博主朋友', content: 'GoPro防水防摔第一视角绝了，加个无人机航拍直接专业级📸' },
        choices: [
            {
                text: '拿下！GoPro+无人机全套武装到牙齿💪',
                effects: { savings: -4800, control: 8, toughness: 6, anxiety: -3, health: -2 },
                specialMessage: '📸 GoPro第一视角+无人机航拍，质感飙升3档！设备投资4800，目标2个月回本',
                triggerPre: 'victory_outdoor_blogger'
            },
            {
                text: '先用手机+稳定器凑合，内容比画质重要📱',
                effects: { control: 8, anxiety: 5, toughness: -2, savings: 0 },
                specialMessage: '📱 99块稳定器画面稳了不少。粉丝说"你的内容不靠滤镜靠真实"'
            }
        ]
    },

    // ========== 第2阶段：认真入门（2个） ==========
    {
        id: 'ob003', stage: 2,
        eventTitle: '🚨 山里突然下起了雨',
        background: '粉丝涨到2万！但上次一个人进山差点迷路被搜救队教育了',
        dialog: { speaker: '搜救队大哥', content: '你这水平就敢进野线？先去考个急救证和户外领队资质！专业了才能走得远👊' },
        choices: [
            {
                text: '报名！急救证+领队培训，用专业打底才能浪得更远💪',
                effects: { savings: -3500, control: 12, anxiety: 3, toughness: 8, health: 5 },
                specialMessage: '🎓 两周集训拿下两张证！加了"安全科普"板块反而更火——粉丝说"终于有个靠谱的户外博主"',
                triggerPre: 'victory_outdoor_blogger'
            },
            {
                text: '先在网上自学吧，证以后再考🗺️',
                effects: { savings: 0, control: 5, anxiety: 5, toughness: 3, health: -3 },
                specialMessage: '📚 B站看了20+小时安全教程不算纯小白了。但心里总觉得少了点底气'
            }
        ]
    },
    {
        id: 'ob004', stage: 2,
        eventTitle: '🏔️ 武功山重装徒步',
        background: '第一次重装武功山3天，膝盖疼到怀疑人生脚上6个水泡。但金顶云海那一刻值了，视频播放50万',
        dialog: { speaker: '内心OS', content: '以为会累死在工位，没想到裸辞后真正"差点死"的是徒步😂 但云海比年终奖还爽' },
        choices: [
            {
                text: '疼也要继续！制定十大经典徒步挑战计划🏔️',
                effects: { savings: -1500, control: 12, toughness: 8, health: -5, anxiety: -5 },
                specialMessage: '🏔️ 武功山✅、虎跳峡、雨崩、洛克线……每走一条地图画红点。粉丝封你"徒步打卡狂魔"',
                triggerPre: 'victory_outdoor_blogger'
            },
            {
                text: '膝盖是一辈子的事，养好伤先做轻户外内容🌿',
                effects: { health: 5, anxiety: -3, control: -3, toughness: -3 },
                specialMessage: '🧊 冰敷休息两周做了几期"城市周边轻户外"，评论区说"这种我也能去！"'
            }
        ]
    },

    // ========== 第3阶段：破茧蜕变（2个） ==========
    {
        id: 'ob005', stage: 3,
        eventTitle: '🤝 品牌签约探险家',
        background: '全网粉丝突破10万！户外品牌找你做"年度签约探险家"——装备赞助+月保底1万',
        dialog: { speaker: '户外品牌PR', content: '签你做年度探险家——全套装备+月保底1万，每月走1条线产出内容，路线随你选！🤝' },
        choices: [
            {
                text: '签了！带粉丝走线+品牌赞助，爱好变事业😭',
                effects: { savings: 8000, control: 15, toughness: 12, anxiety: -12, health: -3 },
                specialMessage: '🏕️ "博主带你走"虎跳峡999/人30秒售罄！篝火旁半数人哭着说"人生最难忘三天"',
                triggerPre: 'victory_outdoor_blogger'
            },
            {
                text: '接赞助但不带团，户外快乐在于独处💎',
                effects: { savings: 5000, toughness: 8, control: 8, anxiety: -5, health: 3 },
                specialMessage: '💎 只接装备赞助不带团，想走就走。粉丝说"你是最像独行侠的户外博主"'
            }
        ]
    },
    {
        id: 'ob006', stage: 3,
        eventTitle: '🎬 户外综艺邀约',
        background: '内容进化成"安全+美景+人文+干货"硬核风格。某卫视户外综艺邀请你做嘉宾',
        dialog: { speaker: '综艺节目组', content: '云南无人区48小时生存挑战，你的真实风格正是我们需要的🎬' },
        choices: [
            {
                text: '参加！裸辞社畜进军综艺圈，剧本不敢这么写🎬',
                effects: { savings: 5000, control: 15, toughness: 12, anxiety: -8, health: -5 },
                specialMessage: '🎬 教明星搭帐篷生火，蛇吓到明星你冷静赶走。弹幕全是"真正的户外人"，涨粉20万🏆',
                triggerPre: 'victory_outdoor_blogger'
            },
            {
                text: '综艺太商业，专心做内容保持野生感🌲',
                effects: { toughness: 10, anxiety: -5, control: 5, health: 3 },
                specialMessage: '🌲 别人录综艺你独走格聂大环线。拍到雪山下野生藏狐回头——那张照片成全网最火'
            }
        ]
    },

    // ========== 第4阶段：博主人生（2个） ==========
    {
        id: 'ob007', stage: 4,
        eventTitle: '🚀 户外博主全线开花',
        background: '全网50万粉！推广报价8000-20000，领队培训课3999一分钟售罄',
        dialog: { speaker: '前同事', content: '50万粉还上综艺？？我在工位看你雪山自拍当场想辞职。带我爬山？免费那种🥺' },
        choices: [
            {
                text: '品牌+培训+社群全线开花！老同事友情价3888😏',
                effects: { savings: 15000, control: 15, toughness: 12, anxiety: -10, health: -5 },
                specialMessage: '🚀 培训课秒空。学员里35岁程序员走到终点红着眼说"回去就辞职"——你的人生成了别人的勇气',
                triggerVictory: 'victory_outdoor_blogger'
            },
            {
                text: '有点倦了……停更回归普通生活试试🌅',
                effects: { savings: 8000, control: 8, anxiety: -8, health: 5, toughness: 8 },
                specialMessage: '🌅 发了条"停更，去过不被镜头记录的生活"。关掉通知出门散步——没有GoPro，只有风和脚步声'
            }
        ]
    },
    {
        id: 'ob008', stage: 4,
        eventTitle: '⛰️ 鳌太线终极挑战',
        background: '从宅家社畜变50万粉硬核博主。现在盯上户外终极挑战——鳌太线，80公里海拔3000米+，中国最难徒步线之一',
        dialog: { speaker: '户外前辈', content: '鳌太线死过很多人——有经验有装备的照样出事。天气窗口就那几天，你确定？' },
        choices: [
            {
                text: '去。装备+卫星电话+保险买满，直播全程🏔️',
                effects: { health: -999, toughness: 25, anxiety: -20, control: 20, savings: -5000 },
                specialMessage: '🏔️ 暴风雪失温全扛过。第四天3700米云海日出跪地大哭，直播10万人在线。视频破千万⚠️ 透支进医院，但值了',
                triggerVictory: 'victory_outdoor_aotai'
            },
            {
                text: '不去。活着才能看到更多的山🧳',
                effects: { toughness: 15, anxiety: -12, control: 10, health: 5 },
                specialMessage: '🧳 发了"为什么我放弃鳌太线"——"敬畏自然不是征服是知进退"。10万赞，搜救队评论："这才是户外精神"',
                triggerVictory: 'victory_outdoor_blogger'
            }
        ]
    }
];