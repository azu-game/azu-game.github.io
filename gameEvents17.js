// gameEvents17.js - 旅游博主结局事件（从旅行爱好者到百万粉旅游博主的逆袭之路）
// 前置依赖：任意旅游事件触发后标记 hasTraveled=true
// 每阶段2个事件，共8个，涵盖"旅行体验+内容创作"双线叙事

export const TRAVEL_BLOGGER_EVENTS = [
    // ========== 第1阶段：种子萌芽（2个） ==========
    {
        id: 'tb001', stage: 1,
        eventTitle: '📸 裸辞旅行照爆了',
        background: '随手发了几张旅行照配文"裸辞后第一次说走就走"，一觉醒来999+通知——2万赞5000收藏',
        dialog: { speaker: '小红书粉丝', content: '博主攻略太绝了！求完整版🙏 拍照机位也太会找了吧！' },
        choices: [
            {
                text: '趁热打铁！连夜整理攻略，小红书日更模式ON🔥',
                effects: { control: 10, anxiety: -8, toughness: 8, savings: -300 },
                specialMessage: '📱 三天肝出攻略又爆了，粉丝200→5000。品牌开始私信"接推广吗"——裸辞+旅行这条路走通了',
                triggerPre: 'victory_travel_blogger'
            },
            {
                text: '开心归开心，当博主太累了……佛系发照片就好',
                effects: { anxiety: 3, toughness: -2, control: 3, health: 3 },
                specialMessage: '😌 没趁势追击，但爆款持续涨粉。评论区常出现"博主更新了吗"——看着看着又心动了'
            }
        ]
    },
    {
        id: 'tb002', stage: 1,
        eventTitle: '📷 摄影装备升级',
        background: '手机直出太业余，闲鱼二手索尼A6400+套机才3800',
        dialog: { speaker: '摄影朋友', content: '认真做博主相机是必须投资！A6400拍视频稳如狗，再加个大疆pocket双机位就专业了📸' },
        choices: [
            {
                text: '拿下！A6400+大疆pocket+三脚架，武装到牙齿📸',
                effects: { savings: -5500, control: 8, toughness: 6, anxiety: -3, health: -2 },
                specialMessage: '📸 新装备出片质感飙升！评论："博主换装备了吧"。目标3个月回本',
                triggerPre: 'victory_travel_blogger'
            },
            {
                text: 'iPhone也不差嘛，先用手机拍着省钱',
                effects: { control: 8, anxiety: 5, toughness: -2, savings: 0 },
                specialMessage: '📱 研究一堆iPhone拍摄技巧硬扛。有粉丝说"手机出片也好看"——内容比画质重要'
            }
        ]
    },

    // ========== 第2阶段：认真入门（2个） ==========
    {
        id: 'tb003', stage: 2,
        eventTitle: '🤝 MCN签约邀请',
        background: '粉丝破1万！B站搜"小红书运营教程"看了三天三夜笔记写满一本',
        dialog: { speaker: 'MCN机构', content: '内容质量很高！想签约你做独家博主🤝 有专人对接品牌策划选题，你只管拍就行' },
        choices: [
            {
                text: '先不签MCN！自己接品牌合作，独立博主才自由！',
                effects: { savings: 3000, control: 12, anxiety: 5, toughness: 8, health: -3 },
                specialMessage: '💪 自己谈了3个品牌合作，首月变现5000+！累到秃头但每分钱都是自己的',
                triggerPre: 'victory_travel_blogger'
            },
            {
                text: '签MCN省心！专业的人做专业的事，我负责浪🏖️',
                effects: { savings: 2000, control: 5, anxiety: -5, toughness: 3, workHabit: 5 },
                specialMessage: '🤝 签约后有人帮对接品牌轻松不少。但分成6:4，有些推广不想接也得接',
            }
        ]
    },
    {
        id: 'tb004', stage: 2,
        eventTitle: '🎒 旅行与创作的平衡',
        background: '以前旅行纯玩，现在要兼顾拍素材写脚本找机位赶日出。酒店剪视频到凌晨3点',
        dialog: { speaker: '内心OS', content: '以前"看到什么拍什么"，现在"拍什么才能火"……我是在旅行还是给小红书打工？😫' },
        choices: [
            {
                text: '规划"创作日+纯玩日"，一半拍素材一半放飞🌈',
                effects: { control: 12, toughness: 8, health: 5, anxiety: -5, savings: -500 },
                specialMessage: '🌈 纯玩时相机扔酒店，反而拍到最自然的素材。粉丝说"你比其他博主多了种真实的松弛感"',
                triggerPre: 'victory_travel_blogger'
            },
            {
                text: '不想这么累了，佛系更新爱拍就拍',
                effects: { health: 5, anxiety: -3, control: -5, toughness: -3 },
                specialMessage: '😴 更新频率降了人轻松不少。偶尔看到别人疯狂产出也焦虑，转念："我裸辞就是为了不卷啊"'
            }
        ]
    },

    // ========== 第3阶段：破茧蜕变（2个） ==========
    {
        id: 'tb005', stage: 3,
        eventTitle: '✈️ 旅游局免费邀约',
        background: '粉丝破5万！旅游局邀请参加博主考察团——7天五星+商务舱，发3篇推广即可',
        dialog: { speaker: '旅游局PR', content: '邀请您参加博主考察团🌟 全程我们承担，五星酒店+商务舱，产出3篇内容即可～' },
        choices: [
            {
                text: '以前花钱旅行现在被请去旅行，人生巅峰了吧😭',
                effects: { savings: 2000, control: 15, toughness: 12, anxiety: -12, health: 3 },
                specialMessage: '✈️ 商务舱宽得能翻跟头，vlog播放50万+！阳台喝香槟看日落——这辈子最想做的事找到了',
                triggerPre: 'victory_travel_blogger'
            },
            {
                text: '接了！但只推荐真心觉得好的，恰饭也要有底线💎',
                effects: { savings: 1000, toughness: 10, control: 8, anxiety: -5, health: 3 },
                specialMessage: '💎 7天只推荐5个真心觉得好的点位。旅游局不太高兴但粉丝炸了："不恰烂饭！"——口碑最值',
            }
        ]
    },
    {
        id: 'tb006', stage: 3,
        eventTitle: '🏆 年度旅行达人评选',
        background: '第一条旅行vlog抖音播放200万！某平台邀请参加"年度旅行达人"评选',
        dialog: { speaker: '旅行平台', content: '恭喜入围"年度旅行达人"🏆 决赛需提交一个5分钟旅行纪录短片，主题不限' },
        choices: [
            {
                text: '全力拍！题目就叫《裸辞后，我把旅行活成了事业》🎬',
                effects: { savings: -2000, control: 15, toughness: 12, anxiety: -8, health: -5 },
                specialMessage: '🎬 5分钟纪录片从裸辞迷茫到旅游局邀请，结尾："每次出发都是重新认识自己"。拿下年度达人🏆',
                triggerPre: 'victory_travel_blogger'
            },
            {
                text: '奖不奖无所谓，保持节奏继续创作🌿',
                effects: { toughness: 8, anxiety: -5, control: 5, health: 3 },
                specialMessage: '🌿 放弃评选去计划下一趟旅行。粉丝说"你是我关注的最佛系博主"——这是最好的夸奖'
            }
        ]
    },

    // ========== 第4阶段：博主人生 ==========
    {
        id: 'tb008', stage: 4,
        eventTitle: '📚 旅行随笔出书',
        background: '裸辞快一年，从不怎么刷小红书变成30万粉旅行博主。出版社邀请出书',
        dialog: { speaker: '出版社编辑', content: '想邀请您出版旅行随笔📚 书名《裸辞后，我在路上找到了自己》。您这一年的经历太动人了！' },
        choices: [
            {
                text: '出书！"每一次出发，都是一次新的人生"✨',
                effects: { toughness: 18, anxiety: -15, control: 12, health: 3 },
                specialMessage: '📚 豆瓣TOP3。签售会有女生哭着说"因你的书我辞了工"——签完名抱了抱她："路上见"',
                triggerVictory: 'victory_travel_blogger'
            },
            {
                text: '算了，当博主太累了……关掉后台，回归普通人的生活吧🌅',
                effects: { toughness: 12, anxiety: -10, control: 8, health: 5 },
                specialMessage: '🌅 账号设为私密，最后一条："博主去过自己的生活了。"——不是所有旅行都要被记录',
            }
        ]
    }
];