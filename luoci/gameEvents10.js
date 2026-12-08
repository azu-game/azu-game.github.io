// gameEvents10.js - 二次元相关事件（20个，分布在4个阶段）

export const ACGN_EVENTS = [
    // ===== 第一阶段：二次元报复性快乐 =====
    {
        id: 'acg001', stage: 1,
        eventTitle: '📺 三年补番清仓',
        background: 'B站"有时间再看"清单攒了三年，终于能光明正大追番了',
        dialog: { speaker: '内心OS', content: '以前每天偷看一集，现在三年存粮一口气清仓！' },
        choices: [
            { text: '马拉松补番三天刷完《芙莉莲》', effects: { anxiety: -10, workHabit: -8, health: -5, toughness: 5, control: -3 },
              specialMessage: '📺 芙莉莲说"人的寿命太短了"——裸辞也像旅行，不为终点为路上每一刻。本周观看32小时' },
            { text: '每天只看3集不打乱作息', effects: { control: 8, anxiety: -3, workHabit: 3, toughness: -2, health: 2 },
              specialMessage: '🎯 晚饭后3集还写了长评，自律追番人设立住了' }
        ]
    },
    {
        id: 'acg002', stage: 1,
        eventTitle: '🎯 喜欢的角色出新品了',
        background: '最爱角色出新手办——纳西妲1/7预售899限量5000',
        dialog: { speaker: '手办预售', content: '⚡ 纳西妲1/7开启预售！限量899，错过不再！' },
        choices: [
            { text: '犹豫0.5秒下单了，精神食粮不能省', effects: { savings: -899, anxiety: -8, toughness: 5, control: -5, workHabit: -3 },
              specialMessage: '🎯 展示柜擦干净给纳西妲腾C位——裸辞人的快乐就这么朴实无华' },
            { text: '忍住了，899够吃一周半。拍图发群过瘾', effects: { control: 8, anxiety: 5, toughness: -3, savings: 0 },
              specialMessage: '💪 群友"你居然忍住了respect！"但还是时不时去刷预售页面……' }
        ]
    },
    {
        id: 'acg003', stage: 1,
        eventTitle: '📸 漫展出cos',
        background: '下月漫展朋友约一起出cos，终于有时间折腾了',
        dialog: { speaker: '闺蜜/哥们', content: '下月漫展！裸辞有时间了一起出cos！' },
        choices: [
            { text: '2000全套cos服+假发+道具+约拍', effects: { savings: -2000, anxiety: -10, toughness: 6, control: -3, health: 2, workHabit: -5 },
              specialMessage: '📸 穿上cos服觉得自己活了！"还原度太高"——裸辞最大福利是有时间做自己' },
            { text: '闲鱼淘二手cos服省一半也能出', effects: { savings: -500, anxiety: -5, control: 5, toughness: 3, workHabit: -3 },
              specialMessage: '🎮 游戏真香但深夜emo：队友骂菜，剧情刀。二次元的快乐是真的，逃避现实也是真的。钱包-0，时间-∞' }
        ]
    },
    {
        id: 'acg004', stage: 1,
        eventTitle: '🎨 同人创作群',
        background: '加入同人创作群，全是画画写文的人互相鼓励',
        dialog: { speaker: '同人群群主', content: '欢迎！每周主题创作画画写文都行，没门槛自由参与～' },
        choices: [
            { text: '每天两小时画同人图发群好评满满', effects: { anxiety: -8, toughness: 5, control: 5, workHabit: -3, health: -2 },
              specialMessage: '🎨 画了张CP图群友说"太绝了能出本吗？"——同人创作也许不只是爱好' },
            { text: '潜水看别人作品觉得不够好不敢发', effects: { anxiety: 5, toughness: -5, control: -3, workHabit: -2 },
              specialMessage: '😔 其实大家都是为爱发电水平参差不齐，没人在意画得好不好' }
        ]
    },
    {
        id: 'acg005', stage: 1,
        eventTitle: '🎪 春季漫展开幕',
        background: '春季漫展开幕！以前工作日只能看返图流泪',
        dialog: { speaker: '漫展公告', content: '🎉 春季ComicUp！单日票80，同人摊位+cos大赛等你！' },
        choices: [
            { text: '疯狂扫货同人本徽章立牌拎两袋回家', effects: { savings: -800, anxiety: -12, toughness: 6, control: -5, workHabit: -3, health: -2 },
              specialMessage: '🎪 尖叫买本抽到隐藏盲盒——拎战利品比拿年终奖还开心' },
            { text: '只带200预算逛一圈拍coser就走', effects: { savings: -200, anxiety: -5, control: 5, toughness: 3, health: 2 },
              specialMessage: '📷 拍了上百张发群"拍得好好！"——不花钱也能逛出快乐' }
        ]
    },

    // ===== 第二阶段：二次元与现实的拉扯 =====
    {
        id: 'acg006', stage: 2,
        eventTitle: '✨ 手游弹出了新公告',
        background: '手游限定UP池0.6%保底80抽，攒了60还差120抽',
        dialog: { speaker: '手游公告', content: '✨ 限定【流萤】UP池开启！拥有她就拥有一切！' },
        choices: [
            { text: '理智断裂充648，一定要抽到', effects: { savings: -648, anxiety: -5, control: -8, toughness: 3, workHabit: -3 },
              specialMessage: '🎰 第78抽金光一闪出了！蹦三圈后看余额笑容凝固……限定没了但钱也没了' },
            { text: '只用免费石头抽，没中就算了', effects: { control: 10, anxiety: 8, toughness: -3, workHabit: -2 },
              specialMessage: '😤 60抽出常驻看群友晒限定心在滴血……但存款才是真SSR' }
        ]
    },
    {
        id: 'acg007', stage: 2,
        eventTitle: '📝 追番完结热议',
        background: '追了三月的番完结——开放式结局？？评论区吵翻天',
        dialog: { speaker: 'B站评论区', content: '这叫什么结局？男主到底选谁？@导演出来挨打！' },
        choices: [
            { text: '气到写3000字长评分析还@制作组', effects: { anxiety: 5, toughness: 3, workHabit: -3, control: -3, health: -2 },
              specialMessage: '📝 长评2万赞"裸辞人番评比原作好看"！情绪输出成文字挺治愈' },
            { text: '深呼吸关评论区，画张心目中的结局', effects: { anxiety: -5, toughness: 5, control: 3, workHabit: -3, health: 2 },
              specialMessage: '🎨 同人图P站100+收藏——二次元魅力：结局我说了算' }
        ]
    },
    {
        id: 'acg008', stage: 2,
        eventTitle: '✏️ 有人想花钱买你的画',
        background: '接了同人插画委托下周截稿，但裸辞后一直拖',
        dialog: { speaker: '甲方', content: '亲下周三能交稿吗？是生日当天发的时间有点紧😊' },
        choices: [
            { text: '咬牙按时交了，赚到500块稿费', effects: { savings: 500, control: 8, anxiety: 5, health: -3, toughness: 3 },
              specialMessage: '✏️ 甲方超满意当场追加一单。500不多但靠喜欢的事赚的——意义不一样' },
            { text: '焦虑画不出来，跟甲方退单了', effects: { anxiety: 12, toughness: -8, control: -5, savings: 0, workHabit: -3 },
              specialMessage: '😢 退单后更焦虑"画画都做不好"——其实是裸辞惰性没调整别太自责' }
        ]
    },
    {
        id: 'acg009', stage: 2,
        eventTitle: '🎤 最爱的声优要来了',
        background: '最爱声优要来上海开live！门票880-1680',
        dialog: { speaker: '票务通知', content: '🎤 LiSA LIVE 2026上海站！880/1280/1680三档限量！' },
        choices: [
            { text: '手速抢到1280加机票酒店3000多但值！', effects: { savings: -3200, anxiety: -15, toughness: 8, control: -5, health: 2, workHabit: -3 },
              specialMessage: '🎵 《炎》前奏响起万人合唱你哭了。LiSA喊"你能来就很厉害了！"——裸辞后最治愈一天' },
            { text: '心疼钱在家看直播等有钱再去', effects: { anxiety: 8, toughness: -5, control: 5, savings: 0 },
              specialMessage: '📱 直播也好看但看返图还是酸了——有些氛围隔着屏幕替代不了' }
        ]
    },
    {
        id: 'acg010', stage: 2,
        eventTitle: '😱 官方搞事情了',
        background: '嗑的CP被官方拆了，群里集体暴怒"退坑"',
        dialog: { speaker: '群友', content: '官方什么操作？XX和XX明明官配！退坑抵制！！' },
        choices: [
            { text: '冷静退出争吵群，追番为快乐不是吵架', effects: { toughness: 8, anxiety: -5, control: 5, workHabit: -2, health: 2 },
              specialMessage: '🧘 退群世界清净了。继续画自己嗑的CP——同人世界里我就是上帝' },
            { text: '忍不住加入骂战写5000字论证正统', effects: { anxiety: 10, toughness: -5, control: -5, health: -3, workHabit: -5 },
              specialMessage: '🔥 吵三天发现焦虑不来自CP而来自裸辞迷茫——吵架只是发泄出口' }
        ]
    },

    // ===== 第三阶段：二次元可能成为出路 =====
    {
        id: 'acg011', stage: 3,
        eventTitle: '📹 二次元vlog爆了',
        background: '"裸辞二次元日常"vlog意外火了，粉丝100→5000',
        dialog: { speaker: 'B站私信', content: '博主视频太治愈！同样裸辞二次元人真的共鸣！' },
        choices: [
            { text: '当正经事做，每周3条研究运营变现', effects: { control: 10, savings: 1500, anxiety: 5, toughness: 5, health: -3, workHabit: 3 },
              specialMessage: '📹 开通创作激励第一笔几百块——谁说追番不能当饭吃' },
            { text: '佛系更新就好，变KPI就不快乐了', effects: { anxiety: -5, toughness: 5, control: -3, workHabit: -3, health: 2 },
              specialMessage: '🎐 粉丝说"喜欢你不急不躁的感觉"——不带目的的记录才最真实' }
        ]
    },
    {
        id: 'acg012', stage: 3,
        eventTitle: '🎨 约稿排队接单',
        background: '同人图越画越火，主动约稿排队了。每月5-6单能覆盖基本开销',
        dialog: { speaker: '约稿私信', content: '太太想约画XX半身立绘价格您定！很喜欢您画风🥺' },
        choices: [
            { text: '正式开约稿通道，定价格表排单规则', effects: { savings: 3000, control: 12, anxiety: 5, toughness: 5, health: -5, workHabit: 5 },
              specialMessage: '🎨 首月8单赚4000+。画PPT vs 画同人图——答案不言而喻' },
            { text: '怕变工作不快乐，只接想画的', effects: { savings: 800, anxiety: -3, toughness: 3, control: 3, health: 2 },
              specialMessage: '✨ 只接想画的画得很开心——创作自由比赚钱更重要' }
        ]
    },
    {
        id: 'acg013', stage: 3,
        eventTitle: '🗾 日本圣地巡礼',
        background: '二次元终极梦想——圣地巡礼！秋叶原+镰仓灌篮高手+京都柯南取景地',
        dialog: { speaker: '内心OS', content: '裸辞了不去圣地巡礼什么时候去！' },
        choices: [
            { text: '订机票！7天秋叶原→镰仓→京都→大阪', effects: { savings: -8000, anxiety: -15, toughness: 12, control: -5, health: 3, workHabit: -3 },
              conditionPenalty: { attr: 'health', op: '<', value: 30, extraEffects: { health: -8, savings: -2000, anxiety: 7 }, message: '🤒 每天暴走3万步第五天发烧酒店躺两天' },
              specialMessage: '🗾 镰仓高校前道口海风吹来热泪盈眶——二十年前看灌篮的小孩终于站在这了' },
            { text: '存款不够先在国内逛漫展，以后再去', effects: { control: 8, anxiety: 5, toughness: -5, savings: -200 } }
        ]
    },
    {
        id: 'acg014', stage: 3,
        eventTitle: '🎪 合伙做原创周边',
        background: '有人提议合伙做原创IP周边，贴纸立牌帆布袋低成本起步',
        dialog: { speaker: '创业朋友', content: '二次元经济这么火你画又好！一起做原创周边吧！' },
        choices: [
            { text: '合伙设计原创角色周边，第一批500份卖了一半', effects: { savings: -2000, control: 12, anxiety: 8, toughness: 8, workHabit: 5 },
              specialMessage: '🎪 好评"设计太好看什么时候出新款？"——二次元真能闯出路' },
            { text: '创业风险大，稳定接约稿更保险', effects: { control: 5, anxiety: 3, toughness: -3, savings: 500 },
              specialMessage: '📝 约稿不够刺激但月月有进账。稳也是一种勇气' }
        ]
    },
    {
        id: 'acg015', stage: 3,
        eventTitle: '📸 兼职coser模特',
        background: 'cos照小红书火了，摄影工作室找你当兼职coser模特',
        dialog: { speaker: '摄影工作室', content: '还原度太高！长期合作500-1000/次，cos服妆造全包！' },
        choices: [
            { text: '答应合作一月拍3-4次赚了好几千', effects: { savings: 3000, anxiety: -8, toughness: 8, control: 5, health: -3, workHabit: 3 },
              specialMessage: '📸 正式靠cos赚钱了！群友：\"你是裸辞界唯一越辞越美的人\"' },
            { text: 'cos是爱好变商业就变味了，婉拒', effects: { toughness: 5, control: 3, anxiety: 3, workHabit: -2 },
              specialMessage: '🌸 只cos喜欢的角色——有些快乐不该被商业化' }
        ]
    },

    // ===== 第四阶段：二次元成为人生的一部分 =====
    {
        id: 'acg016', stage: 4,
        eventTitle: '🏠 群里突然涌进一堆人',
        background: '二次元社群从50人发展到2000人，成了"裸辞宅人"聚集地',
        dialog: { speaker: '群友', content: '这群裸辞不孤独！大家做喜欢的事氛围太好！打算做大吗？' },
        choices: [
            { text: '系统运营——线下聚会创作企划品牌合作', effects: { savings: 2000, control: 10, anxiety: 5, toughness: 8, health: -3 },
              specialMessage: '🏠 有人找到甲方有人找到cos搭档——聚同频的人本身就有价值' },
            { text: '佛系运营，社群是交朋友不是赚钱', effects: { anxiety: -5, toughness: 5, control: 3, health: 3 },
              specialMessage: '🎐 群友说"没广告没KPI只有热爱的氛围"——不商业化就是最好运营' }
        ]
    },
    {
        id: 'acg017', stage: 4,
        eventTitle: '📚 出版社约插画集',
        background: '出版社找你合作出插画集——从同人画师到正式出道',
        dialog: { speaker: '出版社编辑', content: '想合作出原创插画集，后续可做联名周边IP授权！' },
        choices: [
            { text: '接下！花3月全力创作转型商业插画师', effects: { savings: 8000, control: 12, anxiety: -10, toughness: 12, health: -5 },
              specialMessage: '📚 看到自己的画变成书你哭了。签售排长队——人生转折藏在"不务正业"里' },
            { text: '怕爱好变职业就不快乐了，婉拒', effects: { anxiety: 5, toughness: -5, control: -3, workHabit: -3 },
              specialMessage: '🤔 "机会不常有再想想"——害怕画画不再是避风港' }
        ]
    },
    {
        id: 'acg018', stage: 4,
        eventTitle: '🎉 漫展摆摊首秀',
        background: '从逛漫展变摆摊！准备两月200本同人本+500份周边',
        dialog: { speaker: '内心OS', content: '从逛展到摆摊就是裸辞一年最大变化。希望能卖出去😢' },
        choices: [
            { text: '摆了一天卖出150本+300份净赚5000+！', effects: { savings: 5000, anxiety: -12, toughness: 12, control: 10, health: -5 },
              specialMessage: '🎉 摊前排队有粉丝来签名！看大家翻本子的表情——靠喜欢的事站在了这里' },
            { text: '准备一半觉得不够好怕丢人放弃了', effects: { anxiety: 10, toughness: -8, control: -5, savings: -800 },
              specialMessage: '😢 摊位费印刷费都花了还是退缩。看别人返图不如你画得好——下次一定' }
        ]
    },
    {
        id: 'acg019', stage: 4,
        eventTitle: '🌸 二次元拯救裸辞',
        background: '裸辞快一年——二次元从深夜偷看番的小确幸变成人生主旋律',
        dialog: { speaker: '内心OS', content: '上班时二次元是偷来的快乐，裸辞后变成面对现实的力量' },
        choices: [
            { text: '写"二次元如何拯救了我的裸辞"发B站', effects: { toughness: 10, anxiety: -10, control: 8, health: 3, workHabit: 3 },
              specialMessage: '📝 10万播放上热门。最高赞："二次元不只是逃避，是认真生活的方式"' },
            { text: '不需要总结，继续画画看番就是意义', effects: { anxiety: -8, toughness: 8, control: 3, health: 5, workHabit: -3 },
              specialMessage: '🌸 每天画画看番没大起大落但天天开心——做喜欢的事本身就够了' }
        ]
    },
    {
        id: 'acg020', stage: 4,
        eventTitle: '🎬 原创动画短片',
        background: '跟同样裸辞的朋友合作做3分钟原创手绘动画',
        dialog: { speaker: '合作伙伴', content: '画风互补你背景我角色，一个月能完成！' },
        choices: [
            { text: '全力投入！一月完成3分钟原创动画', effects: { savings: -500, anxiety: -12, toughness: 12, control: 10, health: -5, workHabit: 5 },
              specialMessage: '🎬 完成那天抱头痛哭——B站50万播放，有动画公司抛橄榄枝' },
            { text: '做动画太辛苦先练画技不急', effects: { control: 5, anxiety: 3, toughness: -3, health: 3 },
              specialMessage: '🎨 继续打磨画技。时机到了自然会做——不急' }
        ]
    }
];