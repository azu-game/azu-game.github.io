// gameEvents6.js - AI时事热点相关事件（融合2025年AI热梗）

// ========== AI热点事件（分布在各阶段，融合OpenClaw养龙虾部署/调试、AI割韭菜等热梗） ==========
// OpenClaw = 开源AI智能体平台（图标是龙虾🦞），"养龙虾" = 部署训练自己的OpenClaw AI助手
export const AI_EVENTS = [
    // ===== 第一阶段 AI 事件 =====
    {
        id: 'ai001', stage: 1,
        eventTitle: '🦞 直播间的热门课程',
        background: '刷到直播间"教你养龙虾"——教部署OpenClaw AI助手，好几个学员在评论区晒出了收入截图',
        dialog: { speaker: '直播间主播', content: '手把手教你养龙虾🦞！OpenClaw部署+接单变现全套课程只要2万！300多学员已赚到第一桶金！' },
        choices: [
            {
                text: 'OpenClaw这么火，学会部署肯定赚！交2万上车🚀',
                effects: { savings: -20000, anxiety: 30, control: -20, toughness: -10 },
                triggerFail: 'fail_broke'
            },
            {
                text: 'OpenClaw不是开源免费的吗？交2万学部署？先冷静',
                effects: { control: 10, toughness: 8, anxiety: -3 },
                specialMessage: '🦞 后来曝光：课程就是念GitHub文档，学员截图全P的，创始人跑路东南亚。理智救命'
            }
        ]
    },
    {
        id: 'ai002', stage: 1,
        eventTitle: '🏠 上门装龙虾',
        background: '小区大爷大妈都想"养龙虾"但不会部署，有人在群里接单"上门装OpenClaw 200元/次"',
        dialog: { speaker: '小区群消息', content: '上门部署OpenClaw🦞 200元/次包教会！已帮50+住户成功养上龙虾！' },
        choices: [
            {
                text: '这不就是裸辞后第一桶金？研究部署流程然后也接单！',
                effects: { savings: 3000, control: 8, anxiety: -5, workHabit: 3, toughness: 3 },
                specialMessage: '🦞 帮十几户装了OpenClaw，教阿姨查菜价帮大爷读新闻。你成了小区"养龙虾技术顾问"'
            },
            {
                text: '帮大爷大妈装AI？这弯拐不过来……',
                effects: { anxiety: 5, control: -3, toughness: -4 },
                specialMessage: '😮‍💨 那人后来靠帮人部署OpenClaw月入两万还上了本地新闻，你酸了'
            }
        ]
    },
    {
        id: 'ai003', stage: 1,
        eventTitle: '📱 妈妈的AI烦恼',
        background: '妈妈打电话说手机被装了"AI助手"天天弹广告，卸不掉',
        dialog: { speaker: '妈妈', content: '{playerName}，手机上有个东西老弹广告写着AI助手，删不掉你帮看看！隔壁老王找人卸载收了100！' },
        choices: [
            {
                text: '开视频手把手教妈妈，顺便清理手机里的牛鬼蛇神',
                effects: { control: 5, anxiety: -3, toughness: 3, health: 2 },
                specialMessage: '🛡️ 帮妈妈清完顺便教她识别流氓软件。妈妈成了广场舞群"反诈达人"'
            },
            {
                text: '"妈上门卸载可是收费的！"边开玩笑边远程搞定',
                effects: { anxiety: -5, toughness: 5, control: 3, health: 3 },
                specialMessage: '😂 妈妈说"自己亲妈还收钱！不过你要是真能靠这个赚钱妈支持你！"——AI时代新型服务业'
            }
        ]
    },
    {
        id: 'ai004', stage: 1,
        eventTitle: '🤖 弹窗里的会员推荐',
        background: '刷到"AI一键生成小红书爆款"工具，注册后发现要199/月',
        dialog: { speaker: '弹窗广告', content: 'AI写作VIP限时特惠199/月，AI帮你日更10篇爆款躺着涨粉！' },
        choices: [
            {
                text: '199不贵，万一能靠AI搞自媒体？先订一个月',
                effects: { savings: -199, anxiety: 3, control: 3, workHabit: 3 },
                specialMessage: '🤖 AI文案千篇一律，发5篇阅读量个位数。同工具用户内容撞车，199买了个教训'
            },
            {
                text: '花钱买工具？OpenClaw免费还能本地部署，自己养只龙虾不香吗🦞',
                effects: { control: 8, toughness: 5, anxiety: -3, workHabit: 2 },
                specialMessage: '💡 本地部署OpenClaw花两天喂熟，训练它学你的风格。第一篇文章200多赞'
            }
        ]
    },
    {
        id: 'ai005', stage: 1,
        eventTitle: '🚨 一条奇怪的短信',
        background: '收到短信"快递异常请点击链接"，点进去是AI语音客服，声音像真人，让你输银行卡号',
        dialog: { speaker: 'AI语音客服', content: '您好，检测到您包裹异常，需验证身份，请提供银行卡号和验证码……' },
        choices: [
            {
                text: '等等AI都能克隆声音了？吓出冷汗，赶紧挂掉举报',
                effects: { toughness: 8, control: 5, anxiety: 5, health: -2 },
                specialMessage: '🚨 好险！最新AI语音克隆诈骗已有多人受骗，你的举报帮了大忙'
            },
            {
                text: '快递有问题自己去APP查，陌生链接一律不点，挂了',
                effects: { control: 8, toughness: 6, anxiety: -3 },
                specialMessage: '✅ 反诈意识一流！AI时代诈骗越来越逼真，保持警惕才能防住'
            }
        ]
    },

    // ===== 第二阶段 AI 事件 =====
    {
        id: 'ai006', stage: 2, minMonth: 3,
        eventTitle: '📝 刷到一条月入八千的帖子',
        background: '刷到"用AI帮人写简历单价500"的帖子，自己也会用AI，不如接单',
        dialog: { speaker: '帖子评论', content: '上月靠AI帮人改简历赚了8000多，需求特别大' },
        choices: [
            {
                text: '定价300一份在各平台挂出去，先干起来！',
                effects: { savings: 2400, control: 10, anxiety: -5, workHabit: 5, health: -3 },
                specialMessage: '📝 第一周接了8单！AI优化+人工润色，口碑好开始有回头客'
            },
            {
                text: 'AI以后人人都会用，这钱能赚多久？再想想别的',
                effects: { anxiety: 8, control: -3, toughness: -4, workHabit: -2 },
                specialMessage: '🤔 半年后赛道确实卷了，但早期入场的已靠口碑积累了长期客户'
            }
        ]
    },
    {
        id: 'ai007', stage: 2,
        eventTitle: '🦞 朋友的赚钱邀请',
        background: '朋友圈疯转"OpenClaw养龙虾"赚钱案例，有个认识的人说靠这个赚了不少，拉你一起入场',
        dialog: { speaker: '朋友', content: '你不是做互联网的吗？养龙虾看了没？我同事投了5万说一年翻倍！' },
        choices: [
            {
                text: '朋友都安利了，3万加入"龙虾合伙人"万一真能自动赚钱？',
                effects: { savings: -30000, anxiety: 20, control: -15, toughness: -8, health: -3 },
                specialMessage: '🦞💀 "AI系统"就是套壳脚本，截图全P的，本质拉人头传销。群主跑路3万打水漂'
            },
            {
                text: '先去GitHub看真正的OpenClaw……开源的自己部署不香吗？',
                effects: { control: 12, toughness: 8, anxiety: -5 },
                specialMessage: '🔍 GitHub上真正OpenClaw跟"合伙人计划"完全无关。提醒朋友退了钱请你吃大餐'
            }
        ]
    },
    {
        id: 'ai008', stage: 2,
        eventTitle: '🎨 朋友说学完就能月入两万',
        background: '朋友推荐了一个AI绘画训练营，说学完可以接商单，群里好多人在讨论',
        dialog: { speaker: '训练营老师', content: '学员平均月入2万！学完就能接商单！报名送价值2000提示词模板！' },
        choices: [
            {
                text: '系统学习总比瞎摸索强，4980投资自己',
                effects: { savings: -4980, anxiety: 10, control: -5, workHabit: 3, toughness: -3 },
                specialMessage: '😤 内容网上全能免费找到，"接单渠道"就是去某宝打价格战。4980又被割了'
            },
            {
                text: 'B站免费教程堆成山，先自学看效果',
                effects: { control: 10, toughness: 5, anxiety: -3, savings: 0 },
                specialMessage: '🎨 B站自学两周就上手了。没训练营那么快但省下5000比什么都实在'
            }
        ]
    },
    {
        id: 'ai009', stage: 2,
        eventTitle: '🔧 龙虾急救员',
        background: '小区物业找你：好多业主装了OpenClaw各种报错跑不起来，能不能做"上门调试服务"',
        dialog: { speaker: '物业经理', content: '好多人装了那个养龙虾的东西，不是报错就是卡死天天在群里问。你搞技术的能帮调调不？' },
        choices: [
            {
                text: '部署收80调试收80，两头赚！接！',
                effects: { savings: 2000, control: 12, anxiety: -8, toughness: 5, workHabit: 3 },
                specialMessage: '💰 成了小区"龙虾急救员"——配环境、排查崩溃、装插件统统收费。月入两千还上了公告栏'
            },
            {
                text: '帮人修AI部署？这活太奇葩了算了',
                effects: { anxiety: 5, control: -3, toughness: -3 },
                specialMessage: '😅 隔壁小区小伙靠这个月入过万还开了工作室，你又酸了'
            }
        ]
    },
    {
        id: 'ai010', stage: 2,
        eventTitle: '☕ 咖啡馆AI顾问',
        background: '咖啡馆用AI写方案，旁边创业者看呆了，当场要高价请你当"AI顾问"',
        dialog: { speaker: '创业者', content: '你AI用得太溜了！给你开1500一天顾问费，一周来两天就行！' },
        choices: [
            {
                text: '一周两天赚3000不影响自由？这种班我可以上！',
                effects: { savings: 6000, control: 10, anxiety: -8, workHabit: 3, toughness: 3 },
                specialMessage: '🤝 教他们用AI提效，老板太满意又介绍了两家公司。AI顾问生意越做越大'
            },
            {
                text: '当顾问也是上班吧……好不容易裸辞再想想别的',
                effects: { anxiety: 5, toughness: 5, control: -3, workHabit: -3 },
                specialMessage: '🤷 拒绝了但开始思考：也许能把AI技能包装成不被束缚的变现方式'
            }
        ]
    },

    // ===== 第三阶段 AI 事件 =====
    {
        id: 'ai011', stage: 3,
        eventTitle: '🚀 AI工具全通关',
        background: '身边自由职业朋友都在用AI提效，你也想系统学习提升竞争力',
        dialog: { speaker: '内心OS', content: 'AI不会取代人，但会用AI的人会取代不会用的人' },
        choices: [
            {
                text: '花一周把主流AI工具都摸一遍，融入工作流',
                effects: { control: 12, toughness: 5, anxiety: -5, workHabit: 5, health: -3 },
                specialMessage: '🚀 效率翻3倍！之前一天的方案现在2小时搞定，多出时间健身看书'
            },
            {
                text: '工具年年变，核心能力才是根本，先搞扎实专业',
                effects: { anxiety: 8, control: -5, toughness: 3, workHabit: -3 },
                specialMessage: '⚠️ 三个月后客户要求用AI出方案，不会AI的自由职业者接不到单了'
            }
        ]
    },
    {
        id: 'ai012', stage: 3,
        eventTitle: '🐕 一条合伙私信',
        background: '有人私信你合伙做"AI+宠物"——用AI识别宠物情绪卖智能项圈，给20%股份不用出钱',
        dialog: { speaker: '创业合伙人', content: '项目已拿到天使轮！就差懂AI的技术合伙人，给你20%股份不用出钱！' },
        choices: [
            {
                text: '20%股份不出钱？AI+宠物赛道也热，试试！',
                effects: { control: -3, anxiety: 10, workHabit: 5, health: -5, savings: 0 },
                specialMessage: '🐕 "天使轮"就是合伙人自掏3万，"AI识别情绪"根本做不到，三个月黄了。好在没出钱'
            },
            {
                text: '先查查这人背景……创业不能光靠热情',
                effects: { control: 10, toughness: 8, anxiety: -3 },
                specialMessage: '🔎 尽调救了你！项目果然烂尾，合伙人又跑去做"AI+相亲"了……'
            }
        ]
    },
    {
        id: 'ai013', stage: 3,
        eventTitle: '📋 90%的简历都是AI写的',
        background: '新闻曝光某公司用AI批量生成虚假简历，HR收到90%都是AI写的',
        dialog: { speaker: '新闻', content: '近30%简历由AI生成，HR越来越难分辨真人和AI简历……' },
        choices: [
            {
                text: '反向操作！做"AI简历检测器"卖给HR，用AI打败AI',
                effects: { savings: 5000, control: 15, anxiety: -5, workHabit: 5, health: -3 },
                specialMessage: '🎯 好几家猎头付费使用你的工具。魔法打败魔法！'
            },
            {
                text: '优化自己简历突出真实经验，跟AI拉开差距',
                effects: { anxiety: 3, control: 5, toughness: 3, workHabit: 5 },
                specialMessage: '📋 简历特别注明"非AI生成"附上真实评价，收到好几个面试邀请'
            }
        ]
    },
    {
        id: 'ai014', stage: 3,
        eventTitle: '🎰 妈妈转发的小程序',
        background: '妈妈在家族群转发"AI预测彩票号码"小程序，说有人中了500万',
        dialog: { speaker: '妈妈', content: '{playerName}快看！AI算彩票号码！群里都说很准！赶紧买几注！' },
        choices: [
            {
                text: '耐心给妈妈做了场"AI科普小课堂"，顺便群里辟谣',
                effects: { control: 5, toughness: 5, anxiety: -3, health: 2 },
                specialMessage: '✅ 用通俗的话解释AI能做什么不能做什么，至少妈妈不会被骗了'
            },
            {
                text: '虽然知道不靠谱但还是买了200……万一呢？（赌狗微笑）',
                effects: { savings: -200, anxiety: 3, toughness: -3, control: -3 },
                specialMessage: '🎰 一个没中。小程序真正目的是收集手机号卖给营销公司'
            }
        ]
    },
    {
        id: 'ai015', stage: 3,
        eventTitle: '💡 裸辞AI合伙',
        background: '在AI社群认识一群裸辞的人，商量合伙做"AI帮你打工"的SaaS产品',
        dialog: { speaker: '社群群友', content: '我们都是大厂裸辞的，每人都有AI技能，一起做个产品用AI帮企业提效收月费！' },
        choices: [
            {
                text: '同道中人一起做产品冲一波！',
                effects: { control: 15, anxiety: 5, workHabit: 8, health: -5, savings: -1000 },
                specialMessage: '🚀 3个月做出MVP，居然真有企业付费！收入不稳但看到希望了'
            },
            {
                text: '线上认识直接合伙？风险太大先观望',
                effects: { anxiety: 5, toughness: 3, control: -3, workHabit: -2 },
                specialMessage: '🤔 半年后他们产品融了天使——当然下一秒也可能死，创业就这样'
            }
        ]
    },

    // ===== 第四阶段 AI 事件 =====
    {
        id: 'ai016', stage: 4,
        eventTitle: '💼 大厂80万offer',
        background: '靠AI技能建立了稳定收入，大厂HR开出年薪80万邀你加入AI团队',
        dialog: { speaker: 'HR', content: '看了您的AI项目经验非常匹配，年薪80万期权另算，考虑一下？' },
        choices: [
            {
                text: '自由无价！现在赚的也不少，婉拒',
                effects: { toughness: 15, anxiety: -10, control: 12, workHabit: -5 }
            },
            {
                text: '80万做喜欢的AI方向？这班我愿意上！',
                effects: { anxiety: -12, workHabit: 10, savings: 8000, control: 5 },
                triggerPre: 'victory_offer'
            }
        ]
    },
    {
        id: 'ai017', stage: 4,
        eventTitle: '💰 投资人找上门',
        background: '之前做的AI工具火了，月收入破5万，有投资人主动谈融资',
        dialog: { speaker: '投资人', content: '你产品数据很好看，愿意投500万帮你做成公司' },
        choices: [
            {
                text: '接受融资把个人项目做成公司，冲更高天花板',
                effects: { savings: 15000, control: 18, anxiety: 8, health: -5, workHabit: 8 }
            },
            {
                text: '小而美挺好，一个人赚钱自由开心不想被资本绑架',
                effects: { savings: 10000, anxiety: -10, toughness: 12, control: 8 }
            }
        ]
    },
    {
        id: 'ai018', stage: 4,
        eventTitle: '🦞 龙虾便民店',
        background: '开了家"AI龙虾养殖便民服务店"——帮人安装部署和调教OpenClaw',
        dialog: { speaker: '内心OS', content: '"上门部署收费、训练调试也收费"居然成了一门生意。卖铲子的永远比挖金子的赚！' },
        choices: [
            {
                text: '做成连锁！让每个社区都有一家AI龙虾服务店🦞',
                effects: { savings: 12000, control: 15, anxiety: 5, health: -5, workHabit: 5 }
            },
            {
                text: '开一家就够，帮街坊养好龙虾赚够了收工享受小日子',
                effects: { savings: 10000, anxiety: -15, health: 8, toughness: 10 }
            }
        ]
    },
    {
        id: 'ai019', stage: 4,
        eventTitle: '🌟 AI逆袭走红',
        background: '把裸辞后用AI逆袭的经历写成教程和视频，意外走红',
        dialog: { speaker: '粉丝留言', content: '看了你的内容才知道AI还能这样用！我也靠AI接单月入过万了谢谢！' },
        choices: [
            {
                text: '全职AI教育博主！帮更多打工人学会用AI改变命运',
                effects: { savings: 15000, anxiety: -15, control: 15, toughness: 10, health: -3 }
            },
            {
                text: '佛系更新就好，博主是副业生活才是主业',
                effects: { savings: 8000, anxiety: -10, toughness: 8, control: 5, health: 5 }
            }
        ]
    },
    {
        id: 'ai020', stage: 4,
        eventTitle: '🔮 回头看这一年',
        background: '回顾裸辞一年，从只会用Office的打工人变成了AI自由职业者',
        dialog: { speaker: '内心OS', content: 'AI不是敌人是武器。裸辞被迫学AI，反而活得比上班更好' },
        choices: [
            {
                text: '继续All in AI赛道，用它创造更多价值，这就是新人生',
                effects: { control: 18, toughness: 12, anxiety: -15, workHabit: 5 }
            },
            {
                text: 'AI是好工具不是信仰，用它提效就好核心竞争力靠自己',
                effects: { toughness: 15, control: 10, anxiety: -10, health: 5, workHabit: 3 }
            }
        ]
    }
];