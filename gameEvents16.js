// gameEvents16.js - 网球教练结局事件（融合版：从业余爱好者到网球教练的逆袭之路）
// 前置依赖：sp021（9.9元网球体验课）触发后标记 hasTennis=true
// 每阶段2个事件，共8个，涵盖"打球成长+教练转型"双线叙事

export const TENNIS_COACH_EVENTS = [
    // ========== 第1阶段：种子萌芽（2个） ==========
    {
        id: 'tc001', stage: 1,
        eventTitle: '🎾 网球教练的高薪诱惑',
        background: '体验课后听到旁边妈妈问教练课多少钱——"400一节还排不上"。你一口水差点喷出来',
        dialog: { speaker: '网球教练', content: '你学球速度比90%新学员快🎾 考个CTA教练证就能接学生，400一节正常' },
        choices: [
            {
                text: '400一节？！偷偷搜"网球教练收入"越搜越心动🔥',
                effects: { control: 10, anxiety: -5, toughness: 8, savings: -500 },
                specialMessage: '🔍 私教时薪300-800，周末排满日入3000+。CTA学费8800——上班时薪才多少来着？',
                triggerPre: 'victory_tennis_coach'
            },
            {
                text: '肯定是教练话术，先专心打球就好',
                effects: { anxiety: 3, toughness: -2, control: 3, health: 3 },
                specialMessage: '😅 敷衍过去了，但"400一节"挥之不去。洗澡时还在算：一天4节=1600……'
            }
        ]
    },
    {
        id: 'tc002', stage: 1,
        eventTitle: '🏘️ 邻居求教球',
        background: '业主群有人问"有没有邻居能教小孩打网球？一次100就行"。你看了看刚学一个月的水平，犹豫了',
        dialog: { speaker: '业主群家长', content: '我家娃想学网球，外面教练太贵😭 有没有邻居会打的？教教基础就行，一次100块' },
        choices: [
            {
                text: '接了！顺便升级装备，Wilson球拍安排🎾',
                effects: { savings: -2400, control: 8, toughness: 6, anxiety: -3, health: 5 },
                specialMessage: '🎾 战战兢兢教了第一课，小朋友开心管你叫"教练"！月入400——比第一笔工资还激动',
                triggerPre: 'victory_tennis_coach'
            },
            {
                text: '才学一个月就教别人？太不靠谱了',
                effects: { control: 8, anxiety: 5, toughness: -2, health: 3 },
                specialMessage: '📝 一周后家长找了另一个邻居教——打得还没你好。错失的机会最让人心痒'
            }
        ]
    },

    // ========== 第2阶段：认真入门（2个） ==========
    {
        id: 'tc003', stage: 2,
        eventTitle: '🎓 CTA教练证抉择',
        background: '有3个小区学生了，家长觉得你"教得好有耐心关键便宜"。CTA初级教练证=入行敲门砖，学费8800',
        dialog: { speaker: '已考证球友', content: '考证不算难但也不简单，你有实战经验了去考个证正规起来，家长也更放心' },
        choices: [
            {
                text: '8800换入行门票！白天教球晚上练球双线并行📈',
                effects: { savings: -6400, control: 12, anxiety: 3, toughness: 8, health: -3 },
                specialMessage: '🎓 每天正手100个反手100个，野生教练月入3600+。球馆老板给了八折——裸辞人永远最拼',
                triggerPre: 'victory_tennis_coach'
            },
            {
                text: '8800太贵，先当野生教练攒攒经验',
                effects: { savings: 2400, control: 5, anxiety: 5, toughness: 3 },
                specialMessage: '⏰ 月入2000+但看着有证教练大方收300一节，心里痒得不行'
            }
        ]
    },
    {
        id: 'tc004', stage: 2,
        eventTitle: '📺 前程序员转教练',
        background: 'B站刷到"前程序员裸辞当网球教练月入2万"。打球崴脚在家躺一周，反而系统学了教学理论',
        dialog: { speaker: 'B站博主', content: '以前大厂写代码写到腰突，现在每天户外教球4小时月入2万🎾 这才是生活' },
        choices: [
            {
                text: '这不就是我的future！养伤啃完教学书直接实践💪',
                effects: { control: 12, toughness: 8, health: 5, anxiety: -5, savings: -200 },
                specialMessage: '📚 3本书+20小时视频+8页笔记。回球场技术理解力完全不同——以前用身体打球，现在用脑子。塞翁失足',
                triggerPre: 'victory_tennis_coach'
            },
            {
                text: '幸存者偏差吧……躺着刷手机等脚好',
                effects: { health: -3, anxiety: 8, control: -3, toughness: -3 },
                specialMessage: '📱 养伤期刷了200集短视频。脚好了回球场手感还在——身体记忆比想象中靠谱'
            }
        ]
    },

    // ========== 第3阶段：破茧蜕变（2个） ==========
    {
        id: 'tc005', stage: 3,
        eventTitle: '🏕️ CTA封闭集训',
        background: 'CTA初级培训！10天封闭集训每天6小时实操+2小时理论。还组了"裸辞网球社群"',
        dialog: { speaker: '培训导师', content: '好教练不是打得最好的，是最会教的。你的喂球精准度进步很快，加油🎾' },
        choices: [
            {
                text: '白天练到手起泡晚上背理论到凌晨💪',
                effects: { savings: -2200, health: -5, control: 15, toughness: 12, anxiety: -5 },
                specialMessage: '🏆 喂球精准度30%飙到85%！通过CTA考核！朋友圈"打工人→持证教练"，业余赛还拿了第三',
                triggerPre: 'victory_tennis_coach'
            },
            {
                text: '跟着大部队走就行，考过就好不给自己太大压力',
                effects: { control: 8, toughness: 5, anxiety: -3, health: -3, savings: -700 },
                specialMessage: '✅ 稳扎稳打通过考核拿到教练证。不是最突出学员但基本功都过关了'
            }
        ]
    },
    {
        id: 'tc006', stage: 3,
        eventTitle: '🏆 学生拿奖了',
        background: '拿证后口碑爆了——3天收8个学生定价250/节。你教的小学生区级少儿赛拿了第三！',
        dialog: { speaker: '学生家长', content: '教练！！乐乐拿奖了！！😭 多亏你！这1000块奖金你一定要收！' },
        choices: [
            {
                text: '收奖金+入驻球馆当驻场教练，成就感爆棚💖',
                effects: { savings: 8000, toughness: 15, anxiety: -12, control: 12, health: 3 },
                specialMessage: '🏟️ 入驻首月排满周末！学生奖牌照设成壁纸——以前用户从不说谢谢，现在满足感是真实的',
                triggerPre: 'victory_tennis_coach'
            },
            {
                text: '钱不收，球馆先不入驻，自己接私教更自由',
                effects: { toughness: 10, anxiety: -5, control: 8, savings: 3000 },
                specialMessage: '🌿 婉拒球馆继续自由接活。收入不如驻场稳定但自由度更高——这也是裸辞的初心'
            }
        ]
    },

    // ========== 第4阶段：教练人生（1个） ==========
    {
        id: 'tc008', stage: 4,
        eventTitle: '🌅 第100节私教课',
        background: '裸辞快一年，从不会握拍的小白到持证教练。今天第100节私教课，学生马上要参加省级锦标赛',
        dialog: { speaker: '学生', content: '教练，我有点紧张……万一输了怎么办？' },
        choices: [
            {
                text: '"赢了庆祝输了学习，都不亏"——发圈纪念这一年🎾',
                effects: { toughness: 18, anxiety: -15, control: 12, health: 5 },
                specialMessage: '🎾 学生省赛打出全场鼓掌的好球，赛后抱着你说"我要当职业选手"。妈妈评论"为你骄傲"——敢转弯就有风景',
                triggerVictory: 'victory_tennis_coach'
            },
            {
                text: '算了，教球不是长久之计……把学生转给其他教练🌅',
                effects: { toughness: 5, anxiety: 3, control: -3, health: 5 },
                specialMessage: '🌅 交接学生时小朋友哭着说"教练你不教了吗"。球包甩上肩走出球馆，夕阳正好——也许这只是裸辞路上一段插曲'
            }
        ]
    }
];