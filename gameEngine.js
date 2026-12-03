// gameEngine.js - 游戏引擎核心逻辑（修复版 v2.0）
import { ATTR_CONFIG, STAGES, FIXED_ACTIONS, MONTHLY_EXPENSE, CONVERTED_FIXED_EVENTS, STAGE1_EVENTS, RESIGN_STYLES, MONTHLY_REVIEW } from './gameData.js';
import { STAGE2_EVENTS } from './gameEvents2.js';
import { STAGE3_EVENTS } from './gameEvents3.js';
import { STAGE4_EVENTS, ENDINGS } from './gameEvents4.js';
import { STAGE1_TRAP_EVENTS, RELATIONSHIP_EVENTS } from './gameEvents5.js';
import { AI_EVENTS } from './gameEvents6.js';
import { GAMING_EVENTS } from './gameEvents7.js';
import { FINANCE_EVENTS } from './gameEvents8.js';
import { SPENDING_EVENTS } from './gameEvents9.js';
import { ACGN_EVENTS } from './gameEvents10.js';
import { THRESHOLD_EVENTS } from './gameEvents11.js';
import { STOCK_EVENTS } from './gameEvents12.js';
import { GRAD_EXAM_EVENTS } from './gameEvents13.js';
import { CIVIL_EXAM_EVENTS } from './gameEvents14.js';
import { PET_SHOP_EVENTS } from './gameEvents15.js';
import { TENNIS_COACH_EVENTS } from './gameEvents16.js';
import { TRAVEL_BLOGGER_EVENTS } from './gameEvents17.js';
import { OUTDOOR_BLOGGER_EVENTS } from './gameEvents18.js';
import { RICH_KID_EVENTS } from './gameEvents19.js';
import { COMEDY_EVENTS } from './gameEvents20.js';
import { NOMAD_MINI_EVENTS } from './gameEvents21.js';
import { STARTUP_MINI_EVENTS } from './gameEvents22.js';
import { MINIMALISM_MINI_EVENTS } from './gameEvents23.js';
import { FEMALE_PERSPECTIVE_EVENTS } from './gameEvents24.js';
import { GAMING_BLOGGER_EVENTS } from './gameEvents25.js';

const ALL_STAGE_EVENTS = [...STAGE1_EVENTS, ...STAGE1_TRAP_EVENTS, ...STAGE2_EVENTS, ...STAGE3_EVENTS, ...STAGE4_EVENTS, ...RELATIONSHIP_EVENTS, ...AI_EVENTS, ...GAMING_EVENTS, ...FINANCE_EVENTS, ...SPENDING_EVENTS, ...ACGN_EVENTS, ...STOCK_EVENTS, ...GRAD_EXAM_EVENTS, ...CIVIL_EXAM_EVENTS, ...PET_SHOP_EVENTS, ...TENNIS_COACH_EVENTS, ...TRAVEL_BLOGGER_EVENTS, ...OUTDOOR_BLOGGER_EVENTS, ...RICH_KID_EVENTS, ...COMEDY_EVENTS, ...NOMAD_MINI_EVENTS, ...STARTUP_MINI_EVENTS, ...MINIMALISM_MINI_EVENTS, ...FEMALE_PERSPECTIVE_EVENTS, ...GAMING_BLOGGER_EVENTS, ...CONVERTED_FIXED_EVENTS];

const HUABEI_AMOUNT = 10000;
const HUABEI_INSTALLMENTS = 6;
const HUABEI_MONTHLY_FEE = Math.floor(HUABEI_AMOUNT * 0.025);

export class GameEngine {
    constructor() {
        this.state = null;
        this.listeners = {};
    }

    on(event, callback) {
        if (!this.listeners[event]) this.listeners[event] = [];
        this.listeners[event].push(callback);
    }
    emit(event, data) {
        (this.listeners[event] || []).forEach(cb => cb(data));
    }

    // 用裸辞姿势初始化
    initGame(resignStyleId, playerName, options = {}) {
        const style = RESIGN_STYLES.find(s => s.id === resignStyleId);
        if (!style) return;
        this.state = {
            resignStyle: style,
            playerName: playerName || '打工人',
            playerGender: 'female',
            attrs: { ...style.attrs },
            month: 1,
            currentStage: 1,
            monthlyExpenseModifier: 0, // 累计消耗降低百分比
            usedEventIds: new Set(),
            eventLog: [],
            ending: null,
            gameOver: false,
            unlockedEndings: this.loadUnlockedEndings(),
            unlockedPreConditions: [], // [BUG FIX v3] 改为数组保持顺序
            maxSavings: 40000,
            minWorkHabit: style.attrs.workHabit,
            totalMonths: 0,
            pendingEvent: null,
            // [BUG FIX] 新增：等待月度结算的流程控制标志
            waitingForSettlement: false,
            // [v23.0] 等待季度复盘弹窗关闭
            waitingForReview: false,
            chosenRoute: null,
            // [v36.0] 每月行动阶段：2=固定行动, 3=随机事件（Phase 1月初固定事件已废弃）
            monthPhase: 2,
            // [v6.1] 宠物事件依赖：玩家是否已养宠物（触发sp003后标记）
            hasPet: false,
            petSkipped: false, // 玩家是否在sp003事件中选择了"先不养"
            hasAlipayFinance: false, // [已废弃] 支付宝理财事件已删除，保留字段兼容旧存档
            // [v10.0] 网球教练事件依赖：玩家是否已开始打网球（触发sp021后标记）
            hasTennis: false,
            // [v11.0] 旅游博主事件依赖：玩家是否已开始旅行（触发任意旅游事件后标记）
            hasTraveled: false,
            // [v12.0] 户外博主事件依赖：玩家是否已开始户外运动（触发户外运动事件后标记）
            hasOutdoor: false,
            // [v13.0] 富二代隐藏结局：家人羁绊计数（选择陪伴家人的选项时+1）
            familyBond: 0,
            // [v14.0] 脱口秀演员事件依赖：玩家是否已看过脱口秀（触发sp037后标记）
            hasComedy: false,
            // [v25.0] 游戏博主事件依赖：玩家是否已开始经营直播间（触发game008选项1后标记）
            hasGamingBlog: false,
            // [v15.0] 恋爱系统状态
            relMet: false,            // 是否在交友软件上见过面（rel001选项1触发）
            relRejected: false,       // [v43.0] 玩家是否拒绝过恋爱线（第一次看到rel001没选/选了拒绝，永久关闭恋爱链）
            inRelationship: false,    // 是否正在恋爱中（rel002选项1触发）
            relBroken: false,         // 是否经历过分手（rel004选项2触发）
            relBrokenMonth: 0,        // 分手发生的月份（用于计算失恋debuff持续时间）
            relDateSkipped: false,    // [v50.0] 玩家是否在三选一中跳过了rel002（看到但没选，永久关闭）
            // [v7.0] 属性阈值奖惩事件：已触发过的阈值事件ID（每局每个只触发一次）
            triggeredThresholdIds: new Set(),
            pendingThresholdEvent: null,
            // [v16.0] 花呗借钱系统
            huabeiDebt: 0,            // 当前花呗欠款总额
            huabeiMonthlyPayment: 0,  // 每月还款额
            huabeiUsed: false,        // 是否已经用过花呗借钱（每局只能借一次）
            huabeiMonthsLeft: 0,      // 剩余还款月数
            huabeiNextPaymentMonth: 0,
            waitingForHuabei: false,  // 是否正在等待花呗事件弹窗
            pendingHuabeiSettlement: false, // 花呗弹窗关闭后是否需要继续月度结算
            huabeiGraceMonth: 0, // 拒绝借款后可用下个月的行动筹集生活费
            // [v17.0] 裸辞第一件事方向选择（影响事件概率权重）
            firstThingDirection: null,
            boostEventPrefixes: [],
            // [v18.0] 跳过第一个月固定事件已废弃（v36.0取消月固定事件）
            // [v28.0] 行为标签系统（方案C）：自动统计玩家行为倾向，影响结局权重
            tags: {
                wanderer: 0,     // 流浪者/游民倾向（旅行、自由、冒险选项）
                hustler: 0,      // 搞钱/创业倾向（赚钱、投资、创业选项）
                minimalist: 0,   // 极简/躺平倾向（省钱、断舍离、佛系选项）
                careerist: 0,    // 职场回归倾向（求职、面试、上班选项）
                smalltown: 0,    // 小城/安稳倾向（回老家、慢生活选项）
                investor: 0      // 投资/理财倾向（炒股、基金、理财选项）
            }
        };
        this.emit('gameStart', this.state);
        this.startMonth();
    }

    getCurrentStage() {
        return STAGES.find(s => s.months.includes(this.state.month)) || STAGES[3];
    }

    // 开始新的一个月
    startMonth() {
        if (this.state.gameOver) return;
        const stage = this.getCurrentStage();
        this.state.currentStage = stage.id;
        // [v36.0] 重置月度阶段，直接从Phase 2开始（取消Phase 1月初固定事件）
        this.state.monthPhase = 2;

        // [体验优化 v4] stage4时提示已解锁的前置条件
        if (stage.id === 4 && this.state.unlockedPreConditions.length > 0 && this.state.month === 7) {
            const lastPre = this.state.unlockedPreConditions[this.state.unlockedPreConditions.length - 1];
            const endingTitle = ENDINGS[lastPre]?.title || lastPre;
            this.addLog(`🎯 已解锁结局前置条件【${endingTitle}】，第9个月后将自动判定结局`);
        } else if (stage.id === 4 && this.state.month === 7) {
            this.addLog(`🏁 进入终局通关期！继续触发事件解锁结局路线，或在第12个月根据属性自动判定结局`);
        }

        // [v36.0] 取消月初固定事件，直接进入固定行动选择阶段
        this.state.monthPhase = 2;
        this.emit('monthPhaseUpdate', { phase: 2, month: this.state.month });
    }

    // [v45.0] 开局随机事件：裸辞第一件事选择后，从已有事件池中抽取与所选方向相关的事件
    triggerFirstDayEvent(direction) {
        if (this.state.gameOver) return;

        // 每个方向关联的事件ID前缀和具体事件ID
        const DIRECTION_EVENT_MAP = {
            goout: {
                // 出去浪一圈：旅行/户外/运动/探索类
                prefixes: ['tb', 'ob', 'tc'],
                eventIds: ['sp001', 'sp002', 'sp004', 'e016', 'e027', 'e034']
            },
            hustle: {
                // 搞钱搞事业：理财/投资/自律类（考公考研是学习类，和理财无关）
                prefixes: ['fin', 'stk'],
                eventIds: ['e025', 'e026', 'sp005']
            },
            fun: {
                // 找点乐子：脱口秀/宠物/二次元/追剧/社交/游戏/游戏博主类
                prefixes: ['cm', 'ps', 'pet', 'acg', 'gb', 'game'],
                eventIds: ['sp003', 'sp005', 'e022', 'e034', 'e021']
            },
            chill: {
                // 先躺为敬：躺平/断舍离/慢生活/极简/发呆类
                prefixes: ['rk', 'ml', 'nm'],
                eventIds: ['e018', 'e013', 'e029', 'e031', 'e019', 'e024', 'e020']
            }
        };

        const directionConfig = DIRECTION_EVENT_MAP[direction] || null;

        // 基础过滤条件：第1阶段、未使用、排除陷阱、排除恋爱入口
        const baseFilter = (e) => {
            if (e.stage !== 1) return false;
            if (this.state.usedEventIds.has(e.id)) return false;
            if (e.id.startsWith('trap')) return false;
            if (e.id.startsWith('rel')) return false;
            // 排除带有 triggerVictory/triggerFail 的最终结局事件（保留triggerPre，它只设置前置标记不直接触发结局）
            if (e.choices && e.choices.some(c => c.triggerVictory || c.triggerFail)) return false;
            return true;
        };

        // 判断事件是否与所选方向相关
        const isDirectionRelated = (e) => {
            if (!directionConfig) return false;
            // 匹配前缀
            if (directionConfig.prefixes.some(prefix => e.id.startsWith(prefix))) return true;
            // 匹配具体事件ID
            if (directionConfig.eventIds.includes(e.id)) return true;
            return false;
        };

        // 优先从方向相关事件中抽取
        let pool = ALL_STAGE_EVENTS.filter(e => baseFilter(e) && isDirectionRelated(e));

        // 如果方向相关事件池为空，回退到所有第1阶段普通事件（排除结局链）
        if (pool.length === 0) {
            const CHAIN_EVENT_PREFIXES = ['tc','tb','ob','cm','stk','rk','nm','su','ml','grad','civil','ps','rel','pet','gb'];
            pool = ALL_STAGE_EVENTS.filter(e => {
                if (!baseFilter(e)) return false;
                if (CHAIN_EVENT_PREFIXES.some(prefix => e.id.startsWith(prefix))) return false;
                return true;
            });
        }

        if (pool.length === 0) return;

        // 随机抽取一个事件
        const event = pool[Math.floor(Math.random() * pool.length)];
        // 标记为开局事件（不消耗行动次数）
        const processedEvent = this.processEventTemplate({ ...event, isFirstDayEvent: true });
        this.state.usedEventIds.add(event.id);
        this.addLog(`🎬 裸辞第一天遭遇随机事件：${processedEvent.eventTitle || '未知事件'}`);
        this.emit('showEvent', processedEvent);
    }

    // [v34.0] 固定事件完成后，进入固定行动阶段（保留用于兼容）
    enterActionPhase() {
        if (this.state.gameOver) return;
        this.state.monthPhase = 2;
        this.emit('monthPhaseUpdate', { phase: 2, month: this.state.month });
    }

    // [v34.0] 固定行动完成后，进入随机事件阶段
    enterRandomEventPhase() {
        if (this.state.gameOver) return;
        this.state.monthPhase = 3;
        this.triggerRandomEvent();
    }

    // [v6.0] 触发随机事件（阶段2自动触发）
    // [v39.1] 修复：强制事件也纳入三选一候选池，不再绕过命运牌机制
    triggerRandomEvent() {
        if (this.state.gameOver) return;

        // 收集本月需要强制出现的事件（作为优先候选放入三选一池中）
        const forcedCandidates = [];

        // [v9.0] 第一阶段第2个月强制触发一次养宠物事件sp003
        if (this.state.currentStage === 1 && this.state.month === 2
            && !this.state.hasPet && !this.state.petSkipped && !this.state.usedEventIds.has('sp003')) {
            const sp003evt = ALL_STAGE_EVENTS.find(e => e.id === 'sp003');
            if (sp003evt) forcedCandidates.push(sp003evt);
        }
        // [v26.0] 小红书1个赞裸辞事件sp039已改为普通随机事件，不再特殊触发
        // [v27.0] 前3个月保底触发一次恋爱线入口事件 rel001
        // [v43.0] 取消100%保底，改为3个月内30%概率强制出现；玩家拒绝过恋爱线则永不出现
        if (this.state.month <= 3 && !this.state.usedEventIds.has('rel001') && !this.state.relRejected) {
            const triggerChance = 0.3;
            if (Math.random() < triggerChance) {
                const rel001evt = ALL_STAGE_EVENTS.find(e => e.id === 'rel001');
                if (rel001evt) forcedCandidates.push(rel001evt);
            }
        }
        // [v50.0] rel001选择赴约后，rel002必定在第2-3个月命运卡中强制刷新1次
        // 如果玩家没选则标记relDateSkipped，永不再出现
        if (this.state.relMet && !this.state.usedEventIds.has('rel002') && !this.state.relDateSkipped
            && !this.state.relRejected && this.state.month >= 2 && this.state.month <= 3) {
            const rel002evt = ALL_STAGE_EVENTS.find(e => e.id === 'rel002');
            if (rel002evt) forcedCandidates.push(rel002evt);
        }

        // [v39.1] 将强制事件和普通候选事件合并进三选一候选池
        // 强制事件优先占位，剩余名额从普通池中抽取补充到3个
        const forcedIds = new Set(forcedCandidates.map(e => e.id));
        const remainingSlots = 3 - forcedCandidates.length;
        
        // [v41.0] 统计强制事件中结局相关事件的数量，传给pickMultipleStageEvents做限制
        const CHAIN_EVENT_PREFIXES_LOCAL = ['tc','tb','ob','cm','stk','rk','nm','su','ml','grad','civil','ps','rel','pet','gb'];
        const forcedEndingCount = forcedCandidates.filter(evt => {
            if (evt.id && CHAIN_EVENT_PREFIXES_LOCAL.some(prefix => evt.id.startsWith(prefix))) return true;
            if (evt.choices && evt.choices.some(c => c.triggerPre || c.triggerVictory || c.triggerFail)) return true;
            return false;
        }).length;
        
        // 从普通池中抽取补充事件（排除已在强制列表中的）
        let normalCandidates = [];
        if (remainingSlots > 0) {
            // 临时标记强制事件为已使用，避免pickMultipleStageEvents重复抽到
            forcedIds.forEach(id => this.state.usedEventIds.add(id));
            normalCandidates = this.pickMultipleStageEvents(remainingSlots, forcedEndingCount);
            // 恢复：移除临时标记（因为强制事件还没被玩家选中，不应标记为已使用）
            forcedIds.forEach(id => this.state.usedEventIds.delete(id));
        }

        // 合并：强制事件 + 普通补充事件
        const allCandidates = [
            ...forcedCandidates.map(evt => this.processEventTemplate(evt)),
            ...normalCandidates
        ];

        if (allCandidates.length === 0) {
            this.addLog('📝 当前阶段已无新事件，自动跳过');
            this.emit('monthAllActionsDone', {});
            return;
        }

        if (allCandidates.length === 1) {
            // 只有1个候选事件，直接展示（不走三选一）
            const event = allCandidates[0];
            this.state.usedEventIds.add(event.id);
            this.state.pendingEvent = event;
            this.emit('showEvent', event);
        } else {
            // 2-3个候选事件，展示三选一卡牌界面
            this.state.pendingEventCandidates = allCandidates;
            this.emit('showEventCandidates', allCandidates);
        }
    }

    // [v39.0] 从候选池中抽取多个不同事件（用于三选一机制）
    // [v41.0] forcedEndingCount: 强制事件中已包含的结局相关事件数量
    pickMultipleStageEvents(count, forcedEndingCount = 0) {
        const { currentStage, usedEventIds } = this.state;
        const PET_FOLLOW_UP_IDS = ['pet001','pet002','pet003','pet004','pet005','pet006','pet007','pet008','ps001','ps002','ps003','ps004','ps005','ps006','ps007','ps008','ps009','ps010','ps011','ps012','ps013','ps014','ps015'];
        const TENNIS_FOLLOW_UP_IDS = ['tc001','tc002','tc003','tc004','tc005','tc006','tc007','tc008'];
        const TRAVEL_FOLLOW_UP_IDS = ['tb001','tb002','tb003','tb004','tb005','tb006','tb007','tb008'];
        const OUTDOOR_FOLLOW_UP_IDS = ['ob001','ob002','ob003','ob004','ob005','ob006','ob007','ob008'];
        const RICH_KID_FOLLOW_UP_IDS = ['rk001','rk002','rk003','rk004','rk005','rk006','rk007','rk008'];
        const COMEDY_FOLLOW_UP_IDS = ['cm001','cm002','cm003','cm004','cm005','cm006','cm007','cm008'];
        const GAMING_BLOGGER_FOLLOW_UP_IDS = ['gb001','gb002','gb003','gb004','gb005','gb006','gb007','gb008'];
        const NOMAD_MINI_IDS = ['nm001','nm002','nm003','nm004'];
        const STARTUP_MINI_IDS = ['su001','su002','su003','su004'];
        const MINIMALISM_MINI_IDS = ['ml001','ml002','ml003','ml004'];
        const REL_NEEDS_MET = ['rel002'];
        const REL_NEEDS_RELATIONSHIP = ['rel003','rel004','rel005','rel007','rel008','rel009','rel010'];

        // 复用 pickStageEvent 的过滤逻辑
        const filterFn = (e) => {
            if (e.stage !== currentStage) return false;
            if (e.minMonth && this.state.month < e.minMonth) return false;
            if (e.maxMonth && this.state.month > e.maxMonth) return false;
            if (PET_FOLLOW_UP_IDS.includes(e.id) && !this.state.hasPet) return false;
            if (e.id === 'sp003' && (this.state.hasPet || this.state.petSkipped)) return false;
            if (TENNIS_FOLLOW_UP_IDS.includes(e.id) && !this.state.hasTennis) return false;
            if (TRAVEL_FOLLOW_UP_IDS.includes(e.id) && !this.state.hasTraveled) return false;
            if (OUTDOOR_FOLLOW_UP_IDS.includes(e.id) && !this.state.hasOutdoor) return false;
            if (RICH_KID_FOLLOW_UP_IDS.includes(e.id) && this.state.familyBond < 2) return false;
            if (COMEDY_FOLLOW_UP_IDS.includes(e.id) && !this.state.hasComedy) return false;
            if (GAMING_BLOGGER_FOLLOW_UP_IDS.includes(e.id) && !this.state.hasGamingBlog) return false;
            if (NOMAD_MINI_IDS.includes(e.id) && (this.state.tags.wanderer || 0) < 1) return false;
            if (STARTUP_MINI_IDS.includes(e.id) && (this.state.tags.hustler || 0) < 1) return false;
            if (MINIMALISM_MINI_IDS.includes(e.id) && (this.state.tags.minimalist || 0) < 1) return false;
            if (REL_NEEDS_MET.includes(e.id) && !this.state.relMet) return false;
            if (REL_NEEDS_RELATIONSHIP.includes(e.id) && !this.state.inRelationship) return false;
            // [v43.0] 玩家拒绝过恋爱线，所有rel开头事件永久不出现
            if (this.state.relRejected && e.id.startsWith('rel')) return false;
            // [v50.0] 玩家跳过rel002约会邀请，rel002永不再出现
            if (this.state.relDateSkipped && e.id === 'rel002') return false;
            return true;
        };

        let candidates = ALL_STAGE_EVENTS.filter(e => {
            if (usedEventIds.has(e.id)) return false;
            return filterFn(e);
        });

        if (candidates.length === 0) {
            // 重置本阶段事件
            const stageEvents = ALL_STAGE_EVENTS.filter(e => e.stage === currentStage);
            stageEvents.forEach(e => usedEventIds.delete(e.id));
            candidates = stageEvents.filter(e => filterFn(e));
        }

        if (candidates.length === 0) return [];

        // 加权随机抽取（复用 pickStageEvent 的权重逻辑）
        const boostPrefixes = this.state.boostEventPrefixes || [];
        const ENDING_TO_PREFIX_MAP = {
            'victory_graduate': ['grad'], 'victory_civil': ['civil'], 'victory_petshop': ['ps'],
            'victory_tennis_coach': ['tc'], 'victory_travel_blogger': ['tb'],
            'victory_outdoor_blogger': ['ob'], 'victory_outdoor_aotai': ['ob'],
            'victory_comedy': ['cm'], 'victory_buffett': ['stk'], 'hidden_rich_kid': ['rk'],
            'victory_nomad': ['nm'], 'victory_money': ['su'], 'victory_minimalism': ['ml'],
            'victory_gaming_blogger': ['gb'],
        };
        const endingBoostPrefixes = [];
        (this.state.unlockedPreConditions || []).forEach(endingId => {
            const prefixes = ENDING_TO_PREFIX_MAP[endingId];
            if (prefixes) prefixes.forEach(p => { if (!endingBoostPrefixes.includes(p)) endingBoostPrefixes.push(p); });
        });

        // [v40.0] 事件链结局事件的所有前缀列表
        const CHAIN_EVENT_PREFIXES = ['tc','tb','ob','cm','stk','rk','nm','su','ml','grad','civil','ps','rel','pet','gb'];

        // [v41.0] 判断事件是否为结局相关的特殊命运卡（与UI侧 isEndingRelated 逻辑一致）
        const isEndingRelatedEvent = (evt) => {
            if (evt.id && CHAIN_EVENT_PREFIXES.some(prefix => evt.id.startsWith(prefix))) return true;
            if (evt.choices && evt.choices.some(c => c.triggerPre || c.triggerVictory || c.triggerFail)) return true;
            return false;
        };

        const getWeight = (evt) => {
            let weight = 1;
            const isChainEvent = CHAIN_EVENT_PREFIXES.some(prefix => evt.id.startsWith(prefix));
            // [v48.0 修复] 游戏博主入口事件权重提升：game前缀不在CHAIN_EVENT_PREFIXES中，必须独立判断
            const GAMING_BLOGGER_ENTRY_IDS = ['game008', 'game005', 'game012', 'game015'];
            if (GAMING_BLOGGER_ENTRY_IDS.includes(evt.id)) {
                weight = 3; // 游戏博主入口事件权重更高，独立于链式事件判断
            } else if (isChainEvent) {
                // [v41.0] 结局相关事件基础权重降低为0.5（比普通事件更稀有）
                weight = 0.5;
            }
            // [v17.0] 方向选择加权
            if (boostPrefixes.length > 0) {
                const isBoosted = boostPrefixes.some(prefix => evt.id.startsWith(prefix));
                if (isBoosted) weight *= 3;
            }
            // [v27.0] 结局线事件概率提升：已触发过某条结局线的triggerPre后，该线后续事件×3
            if (endingBoostPrefixes.length > 0) {
                const isEndingBoosted = endingBoostPrefixes.some(prefix => evt.id.startsWith(prefix));
                if (isEndingBoosted) weight *= 3;
            }
            // [v46.0 优化] 触发hasGamingBlog后，gb事件权重额外×5
            if (this.state.hasGamingBlog && evt.id.startsWith('gb')) weight *= 5;
            if (this.state.month <= 2 && evt.id.startsWith('trap')) weight *= 5;
            if (evt.id.startsWith('rel') && (this.state.relMet || this.state.inRelationship)) weight *= 4;
            // [v49.0] 行动关联加权：本月选择的固定行动会提升相关事件的出现概率
            const actionEventMap = {
                freelance: ['stk', 'su', 'fin'],       // 搞钱副业 → 炒股、创业、理财
                exercise: ['tc', 'ob', 'tb'],           // 运动健身 → 网球教练、户外博主、旅游博主
                study: ['grad', 'civil', 'cm'],         // 学习充电 → 考研、考公、脱口秀
                social: ['rel', 'rk', 'cm'],            // 社交联谊 → 恋爱、富二代、脱口秀
                chill: ['nm', 'ml', 'pet', 'ps'],       // 放空摸鱼 → 数字游民、极简、宠物
                // rest: 无特殊加权
            };
            const boostedByAction = actionEventMap[this.state.currentMonthAction];
            if (boostedByAction && boostedByAction.some(prefix => evt.id.startsWith(prefix))) {
                weight *= 2;
            }
            return weight;
        };

        // 加权随机不放回抽取 count 个事件
        // [v41.0] 限制：3张候选卡中最多只能有1张结局相关的特殊命运卡
        const picked = [];
        const remaining = [...candidates];
        const actualCount = Math.min(count, remaining.length);
        let endingRelatedCount = forcedEndingCount; // 已抽到的结局相关事件数量（含强制事件中的）

        for (let i = 0; i < actualCount; i++) {
            const weighted = [];
            remaining.forEach(evt => {
                // [v41.0] 如果已有1张特殊命运卡，后续不再抽取结局相关事件
                if (endingRelatedCount >= 1 && isEndingRelatedEvent(evt)) return;
                const w = getWeight(evt);
                // 权重可能小于1（如0.5），用概率化处理：以50%概率放入1次
                if (w < 1) {
                    if (Math.random() < w) weighted.push(evt);
                } else {
                    for (let j = 0; j < Math.round(w); j++) weighted.push(evt);
                }
            });
            if (weighted.length === 0) {
                // [v42.0] 兜底：加权池为空时，从remaining池中等概率随机选取，避免跳过
                if (remaining.length === 0) break; // 真的没有可抽事件了
                const fallback = remaining[Math.floor(Math.random() * remaining.length)];
                picked.push(fallback);
                if (isEndingRelatedEvent(fallback)) endingRelatedCount++;
                const fbIdx = remaining.indexOf(fallback);
                if (fbIdx !== -1) remaining.splice(fbIdx, 1);
                continue;
            }
            const chosen = weighted[Math.floor(Math.random() * weighted.length)];
            picked.push(chosen);
            if (isEndingRelatedEvent(chosen)) endingRelatedCount++;
            const idx = remaining.indexOf(chosen);
            if (idx !== -1) remaining.splice(idx, 1);
        }

        // 标记为已使用（只标记被选中的那个，未选中的放回）
        // 注意：这里先不标记 usedEventIds，等玩家选择后再标记
        return picked.map(evt => this.processEventTemplate(evt));
    }

    // [v39.0] 玩家从三选一中选择了某个事件
    selectEventCandidate(index) {
        if (this.state.gameOver) return;
        const candidates = this.state.pendingEventCandidates;
        if (!candidates || index < 0 || index >= candidates.length) return;

        const event = candidates[index];
        // [v43.0] 三选一中有rel001但玩家没选它，标记relRejected，永久关闭恋爱链
        if (event.id !== 'rel001' && candidates.some(c => c.id === 'rel001') && !this.state.relRejected) {
            this.state.relRejected = true;
            this.addLog('📵 你略过了交友软件的消息，恋爱线已关闭');
        }
        // [v50.0] 三选一中有rel002但玩家没选它，标记relDateSkipped，rel002永不再出现
        if (event.id !== 'rel002' && candidates.some(c => c.id === 'rel002') && !this.state.relDateSkipped) {
            this.state.relDateSkipped = true;
            this.addLog('💔 你没有赴约，这段缘分就此错过了……');
        }
        // 标记选中的事件为已使用
        this.state.usedEventIds.add(event.id);
        // 清空候选列表
        this.state.pendingEventCandidates = null;
        // 设为当前事件并展示完整事件弹窗
        this.state.pendingEvent = event;
        this.emit('showEvent', event);
    }

    // 选择阶段专属事件
    pickStageEvent() {
        const { currentStage, usedEventIds } = this.state;
        // [v6.1] 宠物后续事件ID列表（需要先触发sp003养宠物事件）
        const PET_FOLLOW_UP_IDS = ['pet001','pet002','pet003','pet004','pet005','pet006','pet007','pet008','ps001','ps002','ps003','ps004','ps005','ps006','ps007','ps008','ps009','ps010','ps011','ps012','ps013','ps014','ps015'];
        // [v10.0] 网球教练事件ID列表（需要先触发sp021网球体验课事件）
        const TENNIS_FOLLOW_UP_IDS = ['tc001','tc002','tc003','tc004','tc005','tc006','tc007','tc008'];
        // [v11.0] 旅游博主事件ID列表（需要先触发旅游事件）
        const TRAVEL_FOLLOW_UP_IDS = ['tb001','tb002','tb003','tb004','tb005','tb006','tb007','tb008'];
        // [v12.0] 户外博主事件ID列表（需要先触发户外运动事件）
        const OUTDOOR_FOLLOW_UP_IDS = ['ob001','ob002','ob003','ob004','ob005','ob006','ob007','ob008'];
        // [v19.0] 富二代事件ID列表（需要先触发富二代相关事件）
        const RICH_KID_FOLLOW_UP_IDS = ['rk001','rk002','rk003','rk004','rk005','rk006','rk007','rk008'];
        // [v14.0] 脱口秀演员事件ID列表（需要先触发sp037选择看脱口秀）
        const COMEDY_FOLLOW_UP_IDS = ['cm001','cm002','cm003','cm004','cm005','cm006','cm007','cm008'];
        // [v25.0] 游戏博主事件ID列表（需要先触发game008选择经营直播间）
        const GAMING_BLOGGER_FOLLOW_UP_IDS = ['gb001','gb002','gb003','gb004','gb005','gb006','gb007','gb008'];
        // [v29.0] 迷你事件链ID列表（需要对应标签达到一定值才能触发）
        const NOMAD_MINI_IDS = ['nm001','nm002','nm003','nm004'];       // 需要 wanderer >= 2
        const STARTUP_MINI_IDS = ['su001','su002','su003','su004'];     // 需要 hustler >= 2
        const MINIMALISM_MINI_IDS = ['ml001','ml002','ml003','ml004']; // 需要 minimalist >= 2
        // [v15.0] 恋爱事件依赖链
        const REL_NEEDS_MET = ['rel002'];  // 需要relMet=true
        const REL_NEEDS_RELATIONSHIP = ['rel003','rel004','rel005','rel007','rel008','rel009','rel010'];  // 需要inRelationship=true
        let candidates = ALL_STAGE_EVENTS.filter(e => {
            if (usedEventIds.has(e.id)) return false;
            if (e.stage !== currentStage) return false;
            // [v21.0] 支持stage事件的minMonth过滤，避免时间线文案矛盾
            if (e.minMonth && this.state.month < e.minMonth) return false;
            // [v24.0] 支持maxMonth过滤，陷阱事件只在前2个月出现
            if (e.maxMonth && this.state.month > e.maxMonth) return false;
            // [v6.1] 宠物后续事件必须先养了宠物才能触发
            if (PET_FOLLOW_UP_IDS.includes(e.id) && !this.state.hasPet) return false;
            // 宠物店入口事件sp003：如果已养宠或已拒绝养宠，不再重复触发
            if (e.id === 'sp003' && (this.state.hasPet || this.state.petSkipped)) return false;
            // [v10.0] 网球教练事件必须先打过网球才能触发
            if (TENNIS_FOLLOW_UP_IDS.includes(e.id) && !this.state.hasTennis) return false;
            // [v11.0] 旅游博主事件必须先旅行过才能触发
            if (TRAVEL_FOLLOW_UP_IDS.includes(e.id) && !this.state.hasTraveled) return false;
            // [v12.0] 户外博主事件必须先玩过户外才能触发
            if (OUTDOOR_FOLLOW_UP_IDS.includes(e.id) && !this.state.hasOutdoor) return false;
            // [v13.0] 富二代事件必须familyBond >= 2才能触发
            if (RICH_KID_FOLLOW_UP_IDS.includes(e.id) && this.state.familyBond < 2) return false;
            // [v14.0] 脱口秀演员事件必须先看过脱口秀才能触发
            if (COMEDY_FOLLOW_UP_IDS.includes(e.id) && !this.state.hasComedy) return false;
            // [v25.0] 游戏博主事件必须先经营过直播间才能触发
            if (GAMING_BLOGGER_FOLLOW_UP_IDS.includes(e.id) && !this.state.hasGamingBlog) return false;
            // [v29.0] 迷你事件链：需要对应行为标签达到一定值才能触发
            if (NOMAD_MINI_IDS.includes(e.id) && (this.state.tags.wanderer || 0) < 1) return false;
            if (STARTUP_MINI_IDS.includes(e.id) && (this.state.tags.hustler || 0) < 1) return false;
            if (MINIMALISM_MINI_IDS.includes(e.id) && (this.state.tags.minimalist || 0) < 1) return false;
            // [v15.0] 恋爱事件依赖链过滤
            if (REL_NEEDS_MET.includes(e.id) && !this.state.relMet) return false;
            if (REL_NEEDS_RELATIONSHIP.includes(e.id) && !this.state.inRelationship) return false;
            // [v43.0] 玩家拒绝过恋爱线，所有rel开头事件永久不出现
            if (this.state.relRejected && e.id.startsWith('rel')) return false;
            // [v50.0] 玩家跳过rel002约会邀请，rel002永不再出现
            if (this.state.relDateSkipped && e.id === 'rel002') return false;
            return true;
        });
        if (candidates.length === 0) {
            // 重置本阶段事件
            const stageEvents = ALL_STAGE_EVENTS.filter(e => e.stage === currentStage);
            stageEvents.forEach(e => usedEventIds.delete(e.id));
            // [v6.1] 重置后仍然要过滤宠物依赖
            candidates = stageEvents.filter(e => {
                // [v21.0] 重置后仍然要过滤minMonth
                if (e.minMonth && this.state.month < e.minMonth) return false;
                // [v24.0] 重置后仍然要过滤maxMonth
                if (e.maxMonth && this.state.month > e.maxMonth) return false;
                if (PET_FOLLOW_UP_IDS.includes(e.id) && !this.state.hasPet) return false;
                // 重置后仍然要过滤宠物店入口事件sp003
                if (e.id === 'sp003' && (this.state.hasPet || this.state.petSkipped)) return false;
                // [v10.0] 重置后仍然要过滤网球教练依赖
                if (TENNIS_FOLLOW_UP_IDS.includes(e.id) && !this.state.hasTennis) return false;
                // [v11.0] 重置后仍然要过滤旅游博主依赖
                if (TRAVEL_FOLLOW_UP_IDS.includes(e.id) && !this.state.hasTraveled) return false;
                // [v12.0] 重置后仍然要过滤户外博主依赖
                if (OUTDOOR_FOLLOW_UP_IDS.includes(e.id) && !this.state.hasOutdoor) return false;
                // [v13.0] 重置后仍然要过滤富二代依赖
                if (RICH_KID_FOLLOW_UP_IDS.includes(e.id) && this.state.familyBond < 2) return false;
                // [v14.0] 重置后仍然要过滤脱口秀演员依赖
                if (COMEDY_FOLLOW_UP_IDS.includes(e.id) && !this.state.hasComedy) return false;
                // [v25.0] 重置后仍然要过滤游戏博主依赖
                if (GAMING_BLOGGER_FOLLOW_UP_IDS.includes(e.id) && !this.state.hasGamingBlog) return false;
                // [v29.0] 重置后仍然要过滤迷你事件链的标签依赖
                if (NOMAD_MINI_IDS.includes(e.id) && (this.state.tags.wanderer || 0) < 1) return false;
                if (STARTUP_MINI_IDS.includes(e.id) && (this.state.tags.hustler || 0) < 1) return false;
                if (MINIMALISM_MINI_IDS.includes(e.id) && (this.state.tags.minimalist || 0) < 1) return false;
                // [v15.0] 重置后仍然要过滤恋爱事件依赖
                if (REL_NEEDS_MET.includes(e.id) && !this.state.relMet) return false;
                if (REL_NEEDS_RELATIONSHIP.includes(e.id) && !this.state.inRelationship) return false;
                // [v43.0] 重置后仍然要过滤恋爱拒绝标记
                if (this.state.relRejected && e.id.startsWith('rel')) return false;
                // [v50.0] 重置后仍然要过滤rel002跳过标记
                if (this.state.relDateSkipped && e.id === 'rel002') return false;
                return true;
            });
        }
        if (candidates.length === 0) return null;
        // [v17.0] 方向选择加权：如果玩家选了"裸辞第一件事"，相关事件概率提升3倍
        const boostPrefixes = this.state.boostEventPrefixes || [];
        // [v27.0] 结局线事件概率提升：首个结局事件触发triggerPre后，后续相关事件出现概率×3
        // 映射：结局ID → 事件ID前缀
        const ENDING_TO_PREFIX_MAP = {
            'victory_graduate': ['grad'],
            'victory_civil': ['civil'],
            'victory_petshop': ['ps'],
            'victory_tennis_coach': ['tc'],
            'victory_travel_blogger': ['tb'],
            'victory_outdoor_blogger': ['ob'],
            'victory_outdoor_aotai': ['ob'],
            'victory_comedy': ['cm'],
            'victory_buffett': ['stk'],
            'hidden_rich_kid': ['rk'],
            'victory_nomad': ['nm'],
            'victory_money': ['su'],
            'victory_minimalism': ['ml'],
            'victory_gaming_blogger': ['gb'],
        };
        // 收集所有已解锁结局线对应的事件前缀
        const endingBoostPrefixes = [];
        (this.state.unlockedPreConditions || []).forEach(endingId => {
            const prefixes = ENDING_TO_PREFIX_MAP[endingId];
            if (prefixes) {
                prefixes.forEach(p => {
                    if (!endingBoostPrefixes.includes(p)) endingBoostPrefixes.push(p);
                });
            }
        });
        // [v40.0] 事件链结局事件的所有前缀列表
        const CHAIN_EVENT_PREFIXES = ['tc','tb','ob','cm','stk','rk','nm','su','ml','grad','civil','ps','rel','pet','gb'];
        if (candidates.length > 1) {
            const weighted = [];
            candidates.forEach(evt => {
                let weight = 1;
                const isChainEvent = CHAIN_EVENT_PREFIXES.some(prefix => evt.id.startsWith(prefix));
                // [v48.0 修复] 游戏博主入口事件权重提升：game前缀不在CHAIN_EVENT_PREFIXES中，必须独立判断
                const GAMING_BLOGGER_ENTRY_IDS = ['game008', 'game005', 'game012', 'game015'];
                if (GAMING_BLOGGER_ENTRY_IDS.includes(evt.id)) {
                    weight = 3; // 游戏博主入口事件权重更高，独立于链式事件判断
                } else if (isChainEvent) {
                    // [v41.0] 结局相关事件基础权重降低为0.5（比普通事件更稀有）
                    weight = 0.5;
                }
                // [v17.0] 方向选择加权
                if (boostPrefixes.length > 0) {
                    const isBoosted = boostPrefixes.some(prefix => evt.id.startsWith(prefix));
                    if (isBoosted) weight *= 3;
                }
                // [v27.0] 结局线事件概率提升：已触发过某条结局线的triggerPre后，该线后续事件×3
                if (endingBoostPrefixes.length > 0) {
                    const isEndingBoosted = endingBoostPrefixes.some(prefix => evt.id.startsWith(prefix));
                    if (isEndingBoosted) weight *= 3;
                }
                // [v46.0 优化] 触发hasGamingBlog后，gb事件权重额外×5
                if (this.state.hasGamingBlog && evt.id.startsWith('gb')) weight *= 5;
                // [v24.0] 前2个月陷阱事件权重提升5倍，确保玩家必定遇到
                if (this.state.month <= 2 && evt.id.startsWith('trap')) {
                    weight *= 5;
                }
                // [v27.1] 恋爱线事件加权：进入恋爱后，后续恋爱事件出现概率×4
                if (evt.id.startsWith('rel') && (this.state.relMet || this.state.inRelationship)) {
                    weight *= 4;
                }
                // 权重可能小于1，用概率化处理
                if (weight < 1) {
                    if (Math.random() < weight) weighted.push(evt);
                } else {
                    for (let i = 0; i < Math.round(weight); i++) weighted.push(evt);
                }
            });
            // [v42.0] 兜底：加权池为空时，从原candidates中等概率随机选取
            const evt = weighted.length > 0
                ? weighted[Math.floor(Math.random() * weighted.length)]
                : candidates[Math.floor(Math.random() * candidates.length)];
            usedEventIds.add(evt.id);
            return this.processEventTemplate(evt);
        }
        const evt = candidates[Math.floor(Math.random() * candidates.length)];
        usedEventIds.add(evt.id);
        return this.processEventTemplate(evt);
    }

    processEventTemplate(evt) {
        const processed = JSON.parse(JSON.stringify(evt));
        const name = this.state.playerName || '打工人';
        if (processed.dialog && processed.dialog.content) {
            processed.dialog.content = processed.dialog.content
                .replace('{savings}', this.state.attrs.savings)
                .replace(/\{playerName\}/g, () => name);
        }
        if (processed.background) {
            processed.background = processed.background.replace(/\{playerName\}/g, () => name);
        }
        // 替换选项文本中的占位符
        if (processed.choices) {
            processed.choices.forEach(choice => {
                if (choice.text) {
                    choice.text = choice.text.replace(/\{playerName\}/g, () => name);
                }
            });
        }
        return processed;
    }

    // 玩家选择事件选项
    chooseEventOption(event, choiceIndex) {
        if (this.state.gameOver) return;
        const choice = event.choices[choiceIndex];

        // 处理特殊标记: 直接触发胜利/失败结局
        if (choice.triggerVictory) {
            if (choice.effects && Object.keys(choice.effects).length > 0) {
                this.applyAttrChange(choice.effects);
            }
            this.triggerEnding(choice.triggerVictory);
            this.emit('eventResolved', { event, choiceIndex, choice });
            return;
        }
        if (choice.triggerFail) {
            if (choice.effects && Object.keys(choice.effects).length > 0) {
                this.applyAttrChange(choice.effects);
            }
            this.triggerEnding(choice.triggerFail);
            this.emit('eventResolved', { event, choiceIndex, choice });
            return;
        }

        // 正常应用属性变化
        if (choice.effects && Object.keys(choice.effects).length > 0) {
            this.applyAttrChange(choice.effects);
        }

        // [v6.1] 宠物事件依赖：触发sp003（买宠物）后标记hasPet
        // [v32.0] 新增"先不养"选项（skipPet），选了skipPet的不标记hasPet
        if (event.id === 'sp003' && !choice.skipPet) {
            this.state.hasPet = true;
            this.addLog('🐾 恭喜你成为铲屎官！后续将解锁宠物相关事件');
        }
        if (event.id === 'sp003' && choice.skipPet) {
            this.state.petSkipped = true;
        }

        // [v10.0] 网球事件依赖：触发sp021（网球体验课）后标记hasTennis
        if (event.id === 'sp021') {
            this.state.hasTennis = true;
            this.addLog('🎾 你开始打网球了！后续将解锁网球教练相关事件');
        }

        // [v11.0] 旅游事件依赖：触发任意旅游出行事件后标记hasTraveled
        const TRAVEL_TRIGGER_IDS = ['sp001','sp007','sp011','sp013','sp014','sp017','sp018','et001','et002','et003','et004','et005','et006','et007','et008','et009','et010','et011'];
        if (TRAVEL_TRIGGER_IDS.includes(event.id) && choiceIndex === 0 && !this.state.hasTraveled) {
            this.state.hasTraveled = true;
            this.addLog('🌍 你开始了旅行冒险！后续将解锁旅游博主相关事件');
        }

        // [v12.0] 户外运动事件依赖：触发户外运动类事件后标记hasOutdoor
        const OUTDOOR_TRIGGER_IDS = ['sp002','sp008','sp011','sp014','sp015','sp017','sp019','sp021'];
        if (OUTDOOR_TRIGGER_IDS.includes(event.id) && choiceIndex === 0 && !this.state.hasOutdoor) {
            this.state.hasOutdoor = true;
            this.addLog('🏔️ 你开始了户外运动之旅！后续将解锁户外博主相关事件');
        }

        // [v6.2] 支付宝理财事件已移除（fin003/fin_alipay_s2/fin_alipay_s3）

        // [v14.0] 脱口秀演员事件依赖：触发sp037选择第一个选项（看脱口秀）后标记
        if (event.id === 'sp037' && choiceIndex === 0) {
            this.state.hasComedy = true;
            this.addLog('😄 你开始看脱口秀了！后续将解锁脱口秀演员相关事件');
        }

        // [v25.0] 游戏博主事件依赖：多入口触发 hasGamingBlog
        // 入口1：game008选项0（认真经营直播间）—— 最直接的入口
        if (event.id === 'game008' && choiceIndex === 0 && !this.state.hasGamingBlog) {
            this.state.hasGamingBlog = true;
            this.addLog('🎮 你开始认真经营游戏直播间了！后续将解锁游戏博主相关事件');
        }
        // 入口2：game005选项0（接代练单）—— 体验了游戏变现，萌生做内容的想法
        if (event.id === 'game005' && choiceIndex === 0 && !this.state.hasGamingBlog) {
            this.state.hasGamingBlog = true;
            this.addLog('🎬 代练的经历让你发现游戏可以变现！你决定试试做游戏内容创作');
        }
        // 入口3：game012选项0（接游戏评测）—— 已经在做游戏内容输出
        if (event.id === 'game012' && choiceIndex === 0 && !this.state.hasGamingBlog) {
            this.state.hasGamingBlog = true;
            this.addLog('✍️ 写游戏评测让你找到了内容创作的感觉！后续将解锁游戏博主相关事件');
        }
        // 入口4：game015选项0（游戏自律指南火了）—— 内容输出获得正反馈
        if (event.id === 'game015' && choiceIndex === 0 && !this.state.hasGamingBlog) {
            this.state.hasGamingBlog = true;
            this.addLog('🔥 自律指南大火让你看到了内容创作的潜力！后续将解锁游戏博主相关事件');
        }

        // [v15.0] 恋爱系统状态标记
        // rel001 选项1：见面了，标记relMet
        if (event.id === 'rel001' && choiceIndex === 0) {
            this.state.relMet = true;
            this.addLog('☕ 你跟交友软件上的人见面了！后续可能会有进一步发展');
        }
        // [v43.0] rel001 选项2：拒绝见面，标记relRejected，永久关闭恋爱链
        if (event.id === 'rel001' && choiceIndex === 1) {
            this.state.relRejected = true;
            this.addLog('📵 你决定暂时不考虑恋爱，恋爱线已关闭');
        }
        // rel002 选项1：正式在一起，标记inRelationship
        if (event.id === 'rel002' && choiceIndex === 0) {
            this.state.inRelationship = true;
            this.addLog('💕 恋爱了！有人陪伴的裸辞生活，焦虑少了许多（每月焦虑-3、钝感力+2，但约会花销+500）');
        }
        // rel004 选项2：分手，标记inRelationship=false, relBroken=true
        if (event.id === 'rel004' && choiceIndex === 1) {
            this.state.inRelationship = false;
            this.state.relBroken = true;
            this.state.relBrokenMonth = this.state.month;
            this.addLog('💔 分手了……失恋debuff开启，接下来3个月焦虑会额外增加');
        }
        // rel007 选项2（摊牌吵架）：矛盾激化，50%概率触发关系破裂
        if (event.id === 'rel007' && choiceIndex === 1) {
            if (Math.random() < 0.5) {
                this.state.inRelationship = false;
                this.state.relBroken = true;
                this.state.relBrokenMonth = this.state.month;
                this.addLog('💔 这次吵架成了最后一根稻草……你们分手了。失恋debuff开启，接下来3个月焦虑额外增加');
            } else {
                this.addLog('😮‍💨 吵完冷战了两天，但最终和好了。关系裂痕已经产生，且行且珍惜');
            }
        }

        // [v13.0] 富二代隐藏结局依赖：在家人事件中选择"陪伴家人"的选项时增加familyBond
        // 固定事件：f013(告诉妈妈真相,选项0), f002(认真给妈妈看规划,选项0)
        // 阶段事件：e067(抱着妈妈哭,选项0), e084(回老家看看,选项0), e096(接爸妈来住,选项0/1都算)
        // 消费事件：sp018(带爸妈日本游,选项0)
        // 终局事件：e109(除夕带爸妈出去浪,选项1), e113(打电话给爸妈借钱,选项0)
        // AI事件：帮妈妈手机(ai003,选项0/1都算)
        // 考公事件：爸妈支持(civil003,选项0)
        const FAMILY_BOND_EVENTS = {
            'f013': [0],      // 坦白告诉妈妈裸辞
            'f002': [0],      // 认真给妈妈看规划
            'e067': [0],      // 抱着妈妈哭
            'e084': [0],      // 回老家看看
            'e096': [0, 1],   // 接爸妈来住/带爸妈环游
            'sp018': [0],     // 带爸妈日本游
            'e109': [1],      // 除夕带爸妈出去浪
            'e113': [0],      // 打电话给爸妈借钱
            'ai003': [0, 1],  // 帮妈妈处理手机
            'civil007': [0],  // 感恩爸妈支持考公
        };
        if (FAMILY_BOND_EVENTS[event.id] && FAMILY_BOND_EVENTS[event.id].includes(choiceIndex)) {
            this.state.familyBond++;
            this.addLog('💕 你选择了陪伴家人，家人羁绊+1（当前：' + this.state.familyBond + '）');
            if (this.state.familyBond === 2) {
                this.addLog('🔮 你对家人的陪伴似乎唤醒了什么……后续可能会有意想不到的事情发生');
            }
        }

        // [v5.0] 条件惩罚：旅游事件健康度低时触发额外负面效果
        if (choice.conditionPenalty) {
            const cp = choice.conditionPenalty;
            const attrVal = this.state.attrs[cp.attr];
            let triggered = false;
            if (cp.op === '<' && attrVal < cp.value) triggered = true;
            if (cp.op === '<=' && attrVal <= cp.value) triggered = true;
            if (cp.op === '>' && attrVal > cp.value) triggered = true;
            if (cp.op === '>=' && attrVal >= cp.value) triggered = true;
            if (triggered) {
                this.applyAttrChange(cp.extraEffects);
                this.addLog(cp.message);
                // 标记到choice上让UI展示
                choice._conditionPenaltyTriggered = true;
                choice._conditionPenaltyMessage = cp.message;
            }
        }

        // [v5.0] 特殊提示消息（致命陷阱事件的提示）
        if (choice.specialMessage) {
            this.addLog(choice.specialMessage);
            choice._specialMessageTriggered = true;
        }

        if (choice.special) {
            this.applySpecial(choice.special);
        }
        if (choice.triggerPre) {
            // [BUG FIX v3] 用数组保持顺序，去重后追加到末尾
            const idx = this.state.unlockedPreConditions.indexOf(choice.triggerPre);
            if (idx !== -1) this.state.unlockedPreConditions.splice(idx, 1);
            this.state.unlockedPreConditions.push(choice.triggerPre);
            this.addLog(`🔓 解锁前置条件：${ENDINGS[choice.triggerPre]?.title || choice.triggerPre}`);
        }
        if (choice.unlockRoute) {
            this.state.chosenRoute = choice.unlockRoute;
            this.addLog(`🛤️ 选择了${choice.unlockRoute === 'freedom' ? '自由' : '稳定'}路线`);
        }

        // [v28.0] 行为标签系统：累计选项上的标签
        if (choice.tags) {
            for (const [tag, val] of Object.entries(choice.tags)) {
                if (this.state.tags[tag] !== undefined) {
                    this.state.tags[tag] += val;
                }
            }
        }

        this.addLog(`📋 ${event.background.substring(0, 20)}... → 选择了方案${choiceIndex + 1}`);

        // [BUG FIX v5] 先emit eventResolved让UI显示选择结果，然后再checkFailure
        // checkFailure里的triggerEnding会设gameOver=true，showChoiceResultFeedback会检查这个标志
        this.emit('eventResolved', { event, choiceIndex, choice });

        // [BUG FIX v5] 检查失败（在eventResolved之后，因为需要先展示选择效果）
        if (this.checkFailure()) return;

        // [BUG FIX] 清空 pendingEvent
        this.state.pendingEvent = null;

        // [v7.0] 阈值奖惩事件不消耗行动，处理完后继续当前流程
        if (event.isThreshold) {
            this.state.pendingThresholdEvent = null;
            this.emit('thresholdEventDone', {});
            return;
        }

        // 固定周期事件不消耗行动，但需要在弹窗关闭后进入固定行动阶段
        // [v36.0] 原固定事件已转为随机事件，isFixed标记不再使用
        // 所有非阈值事件统一走 monthAllActionsDone 流程
        // [v44.0] 开局随机事件不消耗行动，处理完后继续当前月流程（进入行动面板）
        if (event.isFirstDayEvent) {
            return; // 开局事件不触发monthAllActionsDone，回到行动面板
        }
        // [v35.0] 随机事件完成后，直接结束本月（取消手动结算环节）
        this.emit('monthAllActionsDone', {});
    }

    // 执行固定行动（月度行动阶段phase 2）
    doFixedAction(actionId) {
        if (this.state.gameOver) return;
        // [v34.0] 固定行动只在 monthPhase 2 时可用
        if (this.state.monthPhase !== 2) return;
        const action = FIXED_ACTIONS.find(a => a.id === actionId);
        if (!action) return;
        // [v49.0] 记录本月选择的行动ID，用于随机事件关联加权
        this.state.currentMonthAction = actionId;
        this.applyAttrChange(action.effects);
        this.addLog(`⚡ 执行了行动：${action.name}`);
        this.emit('actionDone', { action });
        if (this.checkFailure()) {
            return;
        }
        // [v34.0] 固定行动完成后，进入随机事件阶段（phase 3）
        this.enterRandomEventPhase();
    }

    // [v35.0] 结束本月（取消结算弹窗，直接执行月末处理后进入下月）
    endMonth() {
        if (this.state.gameOver || this.state.waitingForHuabei ||
            this.state.pendingHuabeiSettlement || this.state.waitingForReview) return;

        // [v34.0] 每月自动增加精神内耗（模拟每天内耗侵蚀）
        // 第1个月是裸辞蜜月期，免内耗侵蚀，从第2个月开始
        if (this.state.month >= 2) {
            const monthlyAnxiety = 3; // 每月内耗+3（按月制平衡调整）
            this.state.attrs.anxiety = Math.min(100, this.state.attrs.anxiety + monthlyAnxiety);
            this.addLog(`😰 每日内耗侵蚀：精神内耗 +${monthlyAnxiety}`);
            this.emit('attrChange', { anxiety: monthlyAnxiety });
        }
        
        // 内耗后立即检查失败
        if (this.checkFailure()) return;

        // 月度结算：先扣除月度固定生活支出
        this.doMonthlyExpenseDeduction();
        if (this.state.gameOver || this.state.waitingForHuabei) return;

        // 月度联动结算（静默执行，不弹窗）
        this.doMonthlySettlement();

        // [v35.0] 取消结算弹窗，直接进入后续流程
        this.continueAfterSettlement();
    }

    getMonthlyExpense() {
        const modifier = Math.min(this.state.monthlyExpenseModifier || 0, 60);
        return Math.floor(MONTHLY_EXPENSE * (1 - modifier / 100));
    }

    getCurrentMonthExpense() {
        return this.state.month === 1 ? Math.floor(MONTHLY_EXPENSE / 2) : this.getMonthlyExpense();
    }

    doMonthlyExpenseDeduction() {
        const actualExpense = this.getCurrentMonthExpense();
        const modifier = Math.min(this.state.monthlyExpenseModifier || 0, 60);
        const discountLabel = this.state.month === 1 ? '（首月半价）' : modifier > 0 ? `（已节省${modifier}%）` : '';
        
        // [v16.0] 存款不足以支付月度支出时，且未用过花呗，触发花呗借钱事件
        if (this.state.attrs.savings < actualExpense && !this.state.huabeiUsed) {
            this.addLog(`💸 月度生活支出：需要¥${actualExpense.toLocaleString()}，但存款不足！`);
            this.triggerHuabeiEvent(actualExpense);
            return; // 花呗事件处理完后会回到正常流程
        }
        
        // 直接扣除存款（不通过applyAttrChange，因为这是固定支出）
        this.state.attrs.savings = Math.max(0, this.state.attrs.savings - actualExpense);
        
        this.addLog(`💸 月度生活支出：-¥${actualExpense.toLocaleString()}${discountLabel}`);
        
        this.emit('attrChange', { savings: -actualExpense });
        
        // 检查存款是否归零
        if (this.state.attrs.savings <= 0) {
            this.triggerEnding('fail_broke');
        }
    }

    // [v16.0] 触发花呗借钱事件
    triggerHuabeiEvent(monthlyExpense) {
        if (this.state.gameOver) return;
        const huabeiEvent = {
            id: 'huabei_rescue',
            type: 'huabei',
            background: `余额告急，房租水电吃饭……账单堆成山cover不住。你颤抖着打开花呗，"借钱"按钮闪烁着致命诱惑`,
            dialog: {
                speaker: '花呗提醒',
                content: `亲爱的用户，检测到您本月生活费紧张，您的可用额度为¥15,000，日利率仅0.05%，先用后还无压力哦~`
            },
            choices: [
                {
                    text: '借！先活过这个月再说，花呗救我狗命 🆘',
                    effects: { savings: HUABEI_AMOUNT, anxiety: 15, toughness: -5, control: -3 },
                    huabeiAction: 'borrow'
                },
                {
                    text: '打死不借！花呗就是个坑，宁愿吃土也不上杠杆 🚫',
                    effects: { anxiety: 8, toughness: 8, control: 5 },
                    huabeiAction: 'refuse'
                }
            ],
            isHuabei: true,
            _monthlyExpense: monthlyExpense
        };
        this.state.pendingEvent = huabeiEvent;
        this.state.waitingForHuabei = true;
        this.emit('showHuabeiEvent', huabeiEvent);
    }

    // [v16.0] 处理花呗事件选择结果
    resolveHuabeiEvent(choiceIndex) {
        if (this.state.gameOver) return;
        const event = this.state.pendingEvent;
        if (!event || !event.isHuabei) return;
        
        const choice = event.choices[choiceIndex];
        if (!choice) return;
        const monthlyExpense = event._monthlyExpense;
        
        // 应用选项效果
        if (choice.effects) {
            this.applyAttrChange(choice.effects);
        }
        
        if (choice.huabeiAction === 'borrow') {
            const monthlyPrincipal = Math.ceil(HUABEI_AMOUNT / HUABEI_INSTALLMENTS);
            this.state.huabeiUsed = true;
            this.state.huabeiDebt = HUABEI_AMOUNT;
            this.state.huabeiMonthlyPayment = monthlyPrincipal + HUABEI_MONTHLY_FEE;
            this.state.huabeiMonthsLeft = HUABEI_INSTALLMENTS;
            this.state.huabeiNextPaymentMonth = this.state.month + 1;

            this.addLog(`💳 花呗借了¥${HUABEI_AMOUNT.toLocaleString()}，从下月起分${HUABEI_INSTALLMENTS}期还款`);
            this.addLog(`⚠️ 注意：花呗利息不是"日利率0.05%"那么简单，实际年化接近30%！`);
            
            // 扣除本月月度支出（现在有钱了）
            this.state.attrs.savings = Math.max(0, this.state.attrs.savings - monthlyExpense);
            this.addLog(`💸 月度生活支出：-¥${monthlyExpense.toLocaleString()}`);
            this.emit('attrChange', { savings: -monthlyExpense });
            
        } else {
            // 拒绝借花呗：硬扛，存款归零但不直接破产
            // [BUG FIX] 给玩家一次求生机会，而不是直接触发破产结局
            this.state.huabeiUsed = true; // [BUG FIX] 标记花呗已触发过，防止下月再次弹出花呗导致无限循环
            const oldSavings = this.state.attrs.savings;
            this.state.attrs.savings = 0;
            if (this.state.month < 12) this.state.huabeiGraceMonth = this.state.month + 1;
            this.addLog(`💪 拒绝了花呗的诱惑！虽然穷但不欠债`);
            this.addLog(`💸 月度生活支出把最后的积蓄都掏光了`);
            this.addLog(this.state.month < 12
                ? '⚠️ 存款已清零！若能进入下个月，记得先筹齐生活费。'
                : '⚠️ 最后一个月的生活费尚未付清，存款已归零。');
            this.emit('attrChange', { savings: -oldSavings });
            
            // 不再直接触发破产，给玩家1个月的求生窗口
            // 如果下个月结算时存款仍然不足，才会再次触发花呗/破产流程
        }
        
        this.state.pendingEvent = null;
        this.state.waitingForHuabei = false;
        this.state.pendingHuabeiSettlement = true;
        this.emit('huabeiEventResolved', { event, choiceIndex, choice });
    }

    // [v16.0] 花呗弹窗关闭后继续月度结算
    continueAfterHuabei() {
        if (this.state.gameOver || !this.state.pendingHuabeiSettlement) return;
        this.state.pendingHuabeiSettlement = false;
        this.doMonthlySettlement();
        // [v35.0] 取消结算弹窗，直接进入后续流程
        this.continueAfterSettlement();
    }

    // [v35.0] 结算完成后继续流程（取消结算弹窗，直接执行）
    continueAfterSettlement() {
        if (this.state.gameOver) return;

        // ====== D方案：安全区机制 ======
        // 联动结算后，属性不会直接跌破失败线，保底留5点安全余量
        // 这样玩家在月度报告前看到的数值是"还活着"的，不会被联动直接杀死
        const SAFETY_MARGIN = 5;
        const { attrs } = this.state;
        let safetyTriggered = false;
        
        // 健康度：联动后不低于5（失败线是0）
        if (attrs.health <= 0 && attrs.health !== undefined) {
            attrs.health = SAFETY_MARGIN;
            safetyTriggered = true;
        }
        // 钝感力：联动后不低于5
        if (attrs.toughness <= 0 && attrs.toughness !== undefined) {
            attrs.toughness = SAFETY_MARGIN;
            safetyTriggered = true;
        }
        // 掌控力：联动后不低于5
        if (attrs.control <= 0 && attrs.control !== undefined) {
            attrs.control = SAFETY_MARGIN;
            safetyTriggered = true;
        }
        // 焦虑：联动后不超过95（失败线是100）
        if (attrs.anxiety >= 100 && attrs.anxiety !== undefined) {
            attrs.anxiety = 100 - SAFETY_MARGIN;
            safetyTriggered = true;
        }
        
        if (safetyTriggered) {
            this.addLog('🛡️ 安全区保护生效！联动结算触发了危险线，但你暂时撑住了——下个月要格外注意！');
            this.emit('attrChange', {}); // 通知UI刷新属性显示
        }

        // [BUG FIX v3] 安全区保护后不再检查联动导致的失败，给玩家一个月缓冲期
        // 注意：如果是存款<=0导致的破产，安全区不保护（存款问题在doMonthlyExpenseDeduction中处理）
        if (attrs.savings <= 0) {
            if (this.checkFailure()) return;
        }

        // 取消月考核，直接检查胜利后进入下月
        if (this.checkVictory()) return;

        // [v34.0] 季度复盘检查（只在第3/6/9月进行复盘）
        if (this.doQuarterlyReview()) return; // 如果触发了复盘弹窗，流程暂停等待用户关闭

        this.advanceToNextMonth();
    }

    // [v34.0] 季度复盘系统：每季度结束时（第3/6/9月）检查属性是否达标
    doQuarterlyReview() {
        if (this.state.gameOver) return false;
        // [v34.0] 只在季度末月进行复盘（3/6/9月），第12月无复盘
        const review = MONTHLY_REVIEW.find(r => r.month === this.state.month);
        if (!review) return false; // 不是季度复盘月

        const results = review.targets.map(target => {
            const val = this.state.attrs[target.attr];
            let passed = false;
            if (target.op === '>=') passed = val >= target.value;
            else if (target.op === '<=') passed = val <= target.value;
            else if (target.op === '>') passed = val > target.value;
            else if (target.op === '<') passed = val < target.value;
            return { ...target, currentValue: val, passed };
        });

        const allPassed = results.every(r => r.passed);

        this.state.waitingForReview = true;

        this.emit('showQuarterlyReview', {
            review,
            results,
            allPassed,
            month: this.state.month,
            attrs: { ...this.state.attrs }
        });

        return true; // 流程暂停，等待季度复盘弹窗关闭
    }

    // [v34.0] 季度复盘弹窗关闭后继续流程
    continueAfterReview(allPassed) {
        if (this.state.gameOver) return;
        this.state.waitingForReview = false;

        if (allPassed) {
            // 达标：发放奖励
            const review = MONTHLY_REVIEW.find(r => r.month === this.state.month);
            if (review && review.reward) {
                this.applyAttrChange(review.reward);
                this.addLog(`🎁 季度复盘达标！奖励：${review.rewardText}`);
            }
            this.advanceToNextMonth();
        } else {
            // 不达标：根据最差属性选择对应失败结局
            const review = MONTHLY_REVIEW.find(r => r.month === this.state.month);
            const { attrs } = this.state;

            // 属性→失败结局映射表
            const ATTR_FAIL_MAP = {
                savings: 'fail_broke',
                health: 'fail_health',
                toughness: 'fail_emotion',
                anxiety: 'fail_anxiety',
                control: 'fail_control',
                workHabit: 'fail_workhabit'
            };

            // 计算每个未达标项的偏离程度，找出最严重的
            let worstAttr = null;
            let worstDeviation = -1;

            if (review && review.targets) {
                for (const target of review.targets) {
                    const currentVal = target.attr === 'savings' ? attrs.savings : attrs[target.attr];
                    let passed = false;
                    let deviation = 0;

                    if (target.op === '>=') {
                        passed = currentVal >= target.value;
                        if (!passed) {
                            // 偏离程度 = (目标值 - 当前值) / 目标值
                            deviation = (target.value - currentVal) / Math.max(target.value, 1);
                        }
                    } else if (target.op === '<=') {
                        passed = currentVal <= target.value;
                        if (!passed) {
                            // 偏离程度 = (当前值 - 目标值) / (100 - 目标值) 归一化
                            deviation = (currentVal - target.value) / Math.max(100 - target.value, 1);
                        }
                    }

                    if (!passed && deviation > worstDeviation) {
                        worstDeviation = deviation;
                        worstAttr = target.attr;
                    }
                }
            }

            // 根据最差属性选择对应结局，兜底用 fail_control
            const failEndingId = (worstAttr && ATTR_FAIL_MAP[worstAttr]) ? ATTR_FAIL_MAP[worstAttr] : 'fail_control';

            this.addLog(`💀 季度复盘不达标！${review ? review.failText : '游戏结束'}`);
            this.triggerEnding(failEndingId);
        }
    }

    // [BUG FIX] 新增：推进到下个月
    advanceToNextMonth() {
        if (this.state.gameOver) return;
        this.state.month++;
        this.state.totalMonths++;
        this.startMonth();
    }

    // 月度结算（联动增减 - v6.0 按月制平衡版）
    // 联动惩罚进一步缓和，避免按月制下死亡螺旋
    doMonthlySettlement() {
        const { attrs } = this.state;
        const changes = {};

        // 精神内耗度>65 → 健康度每月-8
        if (attrs.anxiety > 65) {
            changes.health = (changes.health || 0) - 8;
        }
        // 精神内耗度>45 → 健康度-4
        else if (attrs.anxiety > 45) {
            changes.health = (changes.health || 0) - 4;
        }
        // 班味儿残留度>60 → 精神内耗度+8
        if (attrs.workHabit > 60) {
            changes.anxiety = (changes.anxiety || 0) + 8;
        }
        // 班味儿残留度>40 → 精神内耗度+4
        else if (attrs.workHabit > 40) {
            changes.anxiety = (changes.anxiety || 0) + 4;
        }
        // 掌控力<40 → 焦虑+4
        if (attrs.control < 40) {
            changes.anxiety = (changes.anxiety || 0) + 4;
        }
        // 健康度<40 → 钝感力-4
        if (attrs.health < 40) {
            changes.toughness = (changes.toughness || 0) - 4;
        }
        // 钝感力<35 → 焦虑+3
        if (attrs.toughness < 35) {
            changes.anxiety = (changes.anxiety || 0) + 3;
        }
        // 掌控力<35 → 焦虑+3
        if (attrs.control < 35) {
            changes.anxiety = (changes.anxiety || 0) + 3;
        }
        // 健康度<35 → 钝感力-3
        if (attrs.health < 35) {
            changes.toughness = (changes.toughness || 0) - 3;
        }
        // 钝感力<30 → 焦虑+3
        if (attrs.toughness < 30) {
            changes.anxiety = (changes.anxiety || 0) + 3;
        }
        // 裸辞时间越长，每月额外增加内耗（时间压力）—— 第6月起才开始
        if (this.state.month >= 6) {
            const timePressure = Math.floor((this.state.month - 5) * 1);
            changes.anxiety = (changes.anxiety || 0) + timePressure;
            this.addLog(`⏰ 裸辞时间压力：焦虑+${timePressure}（裸辞${this.state.month}个月的代价）`);
        }

        // ====== A方案：单月联动惩罚上限（按月制平衡版） ======
        // 焦虑联动最多+15，健康联动最多-10，钝感力联动最多-10
        const ANXIETY_CAP = 15;
        const HEALTH_CAP = -10;
        const TOUGHNESS_CAP = -10;
        if (changes.anxiety > ANXIETY_CAP) {
            this.addLog(`🛡️ 联动保护：焦虑惩罚触顶（${changes.anxiety}→${ANXIETY_CAP}）`);
            changes.anxiety = ANXIETY_CAP;
        }
        if (changes.health < HEALTH_CAP) {
            this.addLog(`🛡️ 联动保护：健康惩罚触顶（${changes.health}→${HEALTH_CAP}）`);
            changes.health = HEALTH_CAP;
        }
        if (changes.toughness < TOUGHNESS_CAP) {
            this.addLog(`🛡️ 联动保护：钝感力惩罚触顶（${changes.toughness}→${TOUGHNESS_CAP}）`);
            changes.toughness = TOUGHNESS_CAP;
        }

        // [v15.0] 恋爱状态持续影响
        if (this.state.inRelationship) {
            // 恋爱中：每月焦虑-3, 钝感力+2, 但约会花销-500
            changes.anxiety = (changes.anxiety || 0) - 3;
            changes.toughness = (changes.toughness || 0) + 2;
            changes.savings = (changes.savings || 0) - 500;
            this.addLog('💕 恋爱中：焦虑-3, 钝感力+2, 约会花销-¥500');
        }
        if (this.state.relBroken && this.state.month - this.state.relBrokenMonth <= 3) {
            // 分手后3个月内：失恋debuff，每月焦虑+5
            changes.anxiety = (changes.anxiety || 0) + 5;
            const remaining = 3 - (this.state.month - this.state.relBrokenMonth);
            this.addLog(`💔 失恋debuff：焦虑+5（剩余${remaining}个月）`);
        }

        // [v16.0] 花呗每月还款
        if (this.state.huabeiDebt > 0 && this.state.huabeiMonthsLeft > 0 &&
            this.state.month >= this.state.huabeiNextPaymentMonth) {
            const principal = this.state.huabeiMonthsLeft === 1
                ? this.state.huabeiDebt
                : Math.min(this.state.huabeiDebt, this.state.huabeiMonthlyPayment - HUABEI_MONTHLY_FEE);
            const payment = principal + HUABEI_MONTHLY_FEE;
            changes.savings = (changes.savings || 0) - payment;
            this.state.huabeiMonthsLeft--;
            this.state.huabeiDebt -= principal;
            this.state.huabeiNextPaymentMonth = this.state.month + 1;

            if (this.state.huabeiMonthsLeft <= 0) {
                this.state.huabeiDebt = 0;
                this.addLog(`💳 花呗还款：-¥${payment.toLocaleString()}（最后一期！终于还完了🎉）`);
                this.addLog(`🎊 花呗债务已清零！重获自由身！`);
            } else {
                this.addLog(`💳 花呗还款：-¥${payment.toLocaleString()}（剩余${this.state.huabeiMonthsLeft}期，还欠¥${this.state.huabeiDebt.toLocaleString()}）`);
            }
            // 花呗还款增加焦虑
            changes.anxiety = (changes.anxiety || 0) + 3;
            this.addLog(`😰 花呗还款压力：焦虑+3`);
        }

        if (Object.keys(changes).length > 0) {
            this.applyAttrChange(changes);
            this.addLog('📊 月度联动结算完成');
        }

        this.emit('monthlySettlement', { changes, attrs: { ...attrs } });
        // [BUG FIX] 不在这里checkFailure，因为需要先显示结算弹窗
    }

    // 应用属性变化
    applyAttrChange(effects) {
        if (!effects || Object.keys(effects).length === 0) return;
        const changes = {};
        for (const [attr, delta] of Object.entries(effects)) {
            if (!ATTR_CONFIG[attr]) continue;
            const old = this.state.attrs[attr];
            let newVal;
            if (ATTR_CONFIG[attr].isMoney) {
                // [BUG FIX] 存款允许到0但不低于0
                newVal = Math.max(0, old + delta);
            } else {
                newVal = Math.max(0, Math.min(100, old + delta));
            }
            this.state.attrs[attr] = newVal;
            changes[attr] = newVal - old;
        }
        // 更新记录
        if (this.state.attrs.savings > this.state.maxSavings) {
            this.state.maxSavings = this.state.attrs.savings;
        }
        if (this.state.attrs.workHabit < this.state.minWorkHabit) {
            this.state.minWorkHabit = this.state.attrs.workHabit;
        }
        this.emit('attrChange', changes);
        // [v7.0] 属性变化后标记需要检查阈值事件（不立即弹窗，由UI在安全时机触发）
        this._needsThresholdCheck = true;
    }

    // [v7.0] 检查属性阈值奖惩事件
    // [BUG FIX] 属性快速连续变化时，可能同时突破多个阈值，需要逐个处理而非只处理第一个
    checkThresholdEvents() {
        if (this.state.gameOver) return false;
        // 如果当前已有待处理的阈值事件，不再叠加
        if (this.state.pendingThresholdEvent) return false;
        
        // [BUG FIX v48] 第一个月保护期：不触发阈值惩罚事件，给玩家缓冲期
        if (this.state.month === 1) return false;
        
        // 只在标记需要检查时执行
        if (!this._needsThresholdCheck) return false;
        // [BUG FIX] 不在这里重置标志，而是在确认没有更多阈值事件时才重置
        // 这样当一个阈值事件处理完后，再次调用本方法时仍能继续检查剩余阈值
        const { attrs, triggeredThresholdIds } = this.state;
        for (const evt of THRESHOLD_EVENTS) {
            // 每个阈值事件每局只触发一次
            if (triggeredThresholdIds.has(evt.id)) continue;
            const cond = evt.triggerCondition;
            const val = cond.attr === 'savings' ? attrs.savings : attrs[cond.attr];
            let triggered = false;
            if (cond.op === '>=' && val >= cond.value) triggered = true;
            if (cond.op === '<=' && val <= cond.value) triggered = true;
            if (cond.op === '>' && val > cond.value) triggered = true;
            if (cond.op === '<' && val < cond.value) triggered = true;
            if (triggered) {
                triggeredThresholdIds.add(evt.id);
                const processed = this.processEventTemplate(evt);
                processed.isThreshold = true;
                processed.isReward = cond.direction === 'reward';
                // [v22.0] 附加具体触发属性信息，供UI展示
                const attrConfig = ATTR_CONFIG[cond.attr];
                const attrName = attrConfig ? attrConfig.name : cond.attr;
                const attrIcon = attrConfig ? attrConfig.icon : '';
                const displayVal = attrConfig?.isMoney ? `¥${val.toLocaleString()}` : val;
                const thresholdVal = attrConfig?.isMoney ? `¥${cond.value.toLocaleString()}` : cond.value;
                processed.triggerAttrName = attrName;
                processed.triggerAttrIcon = attrIcon;
                processed.triggerAttrValue = displayVal;
                processed.triggerThreshold = thresholdVal;
                processed.triggerOp = cond.op;
                this.state.pendingThresholdEvent = processed;
                if (cond.direction === 'reward') {
                    // 正向属性(存款/健康/掌控/钝感)奖励=达到高值，反向属性(焦虑/班味)奖励=降至低值
                    const rewardVerb = attrConfig?.isNegative ? `降至${thresholdVal}以下` : `达到${thresholdVal}`;
                    this.addLog(`🏆 【${attrIcon}${attrName}${rewardVerb}】触发奖励事件！当前：${displayVal}`);
                } else {
                    // 正向属性惩罚=跌至低值，反向属性惩罚=飙升至高值
                    const penaltyVerb = attrConfig?.isNegative ? `飙升至${thresholdVal}` : `跌至${thresholdVal}以下`;
                    this.addLog(`⚠️ 【${attrIcon}${attrName}${penaltyVerb}】触发惩罚事件！当前：${displayVal}`);
                }
                this.emit('showThresholdEvent', processed);
                return true; // 触发了一个阈值事件，_needsThresholdCheck保持true以便后续继续检查
            }
        }
        // [BUG FIX] 所有阈值事件都检查完毕，没有更多需要触发的，才重置标志
        this._needsThresholdCheck = false;
        return false;
    }

    applySpecial(special) {
        if (special.includes('月度') && special.includes('降低')) {
            const match = special.match(/(\d+)%/);
            if (match) {
                this.state.monthlyExpenseModifier += parseInt(match[1]);
                this.addLog(`💡 特殊效果：${special}`);
            }
        }
    }

    // [BUG FIX] 检查失败条件（存款<=0而非<0）
    checkFailure() {
        const { attrs } = this.state;
        if (attrs.savings <= 0 && this.state.huabeiGraceMonth < this.state.month) {
            this.triggerEnding('fail_broke');
            return true;
        }
        if (attrs.health <= 0) { this.triggerEnding('fail_health'); return true; }
        if (attrs.toughness <= 0) { this.triggerEnding('fail_emotion'); return true; }
        if (attrs.anxiety >= 100) { this.triggerEnding('fail_anxiety'); return true; }
        if (attrs.control <= 0) { this.triggerEnding('fail_control'); return true; }
        if (attrs.workHabit >= 100) { this.triggerEnding('fail_workhabit'); return true; }
        return false;
    }

    // 优先判定最近解锁且属性达标的路线
    checkVictory() {
        if (this.state.gameOver || this.state.currentStage < 4) return false;

        // [BUG FIX v4] 前置条件至少在month>=9才自动判定
        if (this.state.month >= 9) {
            const endingId = [...this.state.unlockedPreConditions].reverse()
                .find(id => Object.hasOwn(ENDINGS, id) && this.validateVictoryCondition(id));
            if (endingId) {
                this.triggerEnding(endingId);
                return true;
            }
        }

        // 超过12个月仍无结局则根据属性自动判定
        if (this.state.month >= 12) {
            return this.autoResolveEnding();
        }

        return false;
    }

    // [v6.0] 验证胜利前置条件是否满足（按月制平衡版）
    validateVictoryCondition(endingId) {
        const { attrs } = this.state;
        switch (endingId) {
            case 'victory_money':
                // [优化] 降低门槛：阶段3即可触发结局，不需要走完所有事件链
                return attrs.savings >= 50000 && attrs.control >= 40;
            case 'victory_offer':
                return attrs.toughness >= 45 && attrs.control >= 45 && attrs.anxiety <= 50;
            case 'victory_small_city':
                return attrs.anxiety <= 35 && attrs.health >= 50 && attrs.toughness >= 40;
            case 'victory_nomad':
                return attrs.toughness >= 50 && attrs.anxiety <= 40 && attrs.health >= 35;
            case 'victory_minimalism':
                return attrs.workHabit <= 20 && attrs.control >= 45 && attrs.anxiety <= 45;
            case 'victory_buffett':
                // [优化] 降低门槛：阶段3即可触发结局，不需要走完所有事件链
                return attrs.savings >= 30000 && attrs.control >= 35 && attrs.toughness >= 35;
            case 'victory_graduate':
                return attrs.control >= 55 && attrs.toughness >= 50 && attrs.anxiety <= 45 && attrs.health >= 35;
            case 'victory_civil':
                return attrs.control >= 55 && attrs.toughness >= 45 && attrs.anxiety <= 40;
            case 'victory_petshop':
                // [优化] 降低门槛：阶段3即可触发结局，不需要走完所有事件链
                return attrs.savings >= 20000 && attrs.control >= 40 && attrs.toughness >= 35 && attrs.anxiety <= 55;
            case 'victory_tennis_coach':
                return attrs.control >= 50 && attrs.toughness >= 50 && attrs.anxiety <= 45 && attrs.health >= 40;
            case 'victory_travel_blogger':
                return attrs.control >= 50 && attrs.toughness >= 50 && attrs.anxiety <= 40 && attrs.health >= 40;
            case 'victory_outdoor_blogger':
                return attrs.control >= 50 && attrs.toughness >= 50 && attrs.anxiety <= 40 && attrs.health >= 40;
            case 'victory_outdoor_aotai':
                return attrs.toughness >= 20 && attrs.control >= 15;
            case 'hidden_guard':
                return attrs.anxiety <= 50 && attrs.health >= 35;
            case 'hidden_monk':
                return attrs.anxiety <= 40 && attrs.toughness >= 40;
            case 'hidden_rich_kid':
                return this.state.familyBond >= 3 && attrs.toughness >= 30;
            case 'victory_comedy':
                // [优化] 降低门槛：阶段3即可触发结局，不需要走完所有事件链
                return attrs.control >= 45 && attrs.toughness >= 40 && attrs.anxiety <= 55 && attrs.health >= 35;
            case 'victory_gaming_blogger':
                // [v47.0] 游戏博主结局：只要标记了hasGamingBlog且属性达标即可解锁，无需完成所有gb事件
                return attrs.control >= 45 && attrs.toughness >= 45 && attrs.anxiety <= 55 && attrs.health >= 30;
            case 'victory_love':
                // [v48.0] 降低属性门槛：韧性45→35，焦虑45→55，使恋爱结局更容易达成
                return this.state.inRelationship && attrs.toughness >= 35 && attrs.anxiety <= 55;
            default:
                return true;
        }
    }

    // [BUG FIX v4] 超时自动判定结局（增强版，更多分支+中性结局+标签加权）
    // [BUG FIX v6] 统一复用 validateVictoryCondition() 的条件，避免两套不一致的判定逻辑
    autoResolveEnding() {
        const tags = this.state.tags || {};
        
        // [v28.0] 标签加权自动判定：先收集所有可能达成的结局，按标签得分排序
        const candidates = [];
        
        // 所有可自动判定的结局及其标签加成分数
        // 条件统一通过 validateVictoryCondition() 检查，不再重复硬编码
        const autoEndingScores = [
            { id: 'hidden_rich_kid', score: (tags.investor || 0) * 2 + 50 },
            { id: 'victory_money', score: (tags.hustler || 0) * 2 + 50 },
            { id: 'victory_buffett', score: (tags.investor || 0) * 3 + 40 },
            { id: 'victory_minimalism', score: (tags.minimalist || 0) * 3 + 45 },
            { id: 'victory_nomad', score: (tags.wanderer || 0) * 3 + 45 },
            { id: 'victory_small_city', score: (tags.smalltown || 0) * 3 + 40 },
            { id: 'victory_offer', score: (tags.careerist || 0) * 3 + 35 },
            { id: 'victory_love', score: 40 },
            { id: 'victory_graduate', score: 30 },
            { id: 'victory_civil', score: 30 },
            // 专属事件链结局：需要对应flag，validateVictoryCondition已包含属性条件
            { id: 'victory_petshop', score: 35, requireFlag: () => this.state.hasPet },
            { id: 'victory_tennis_coach', score: 35, requireFlag: () => this.state.hasTennis },
            { id: 'victory_travel_blogger', score: 35, requireFlag: () => this.state.hasTraveled },
            { id: 'victory_outdoor_blogger', score: 35, requireFlag: () => this.state.hasOutdoor },
            { id: 'victory_comedy', score: 35, requireFlag: () => this.state.hasComedy },
            // [v47.0] 游戏博主结局：只要有hasGamingBlog标记+属性达标即可触发，不需要完成全部gb事件链
            { id: 'victory_gaming_blogger', score: 45, requireFlag: () => this.state.hasGamingBlog },
        ];
        
        for (const entry of autoEndingScores) {
            // 如果有前置flag要求且不满足，跳过
            if (entry.requireFlag && !entry.requireFlag()) continue;
            // 统一使用 validateVictoryCondition 检查属性条件
            if (this.validateVictoryCondition(entry.id)) {
                candidates.push({ id: entry.id, score: entry.score });
            }
        }
        
        // 如果有候选好结局，按标签得分排序取最高的
        if (candidates.length > 0) {
            candidates.sort((a, b) => b.score - a.score);
            this.triggerEnding(candidates[0].id);
        } else if (this.state.attrs.savings <= 3000 && this.state.attrs.control <= 25 && this.state.attrs.health <= 30) {
            this.triggerEnding('fail_homeless');
        } else {
            this.triggerEnding('fail_exam');
        }
        return true;
    }

    triggerEnding(endingId) {
        if (this.state.gameOver) return;
        this.state.gameOver = true;
        this.state.ending = ENDINGS[endingId];
        if (!this.state.ending) {
            // 防护：结局ID不存在时使用默认结局
            this.state.ending = ENDINGS['fail_exam'];
        }
        this.saveUnlockedEnding(endingId);
        this.emit('gameEnd', {
            ending: this.state.ending,
            attrs: { ...this.state.attrs },
            totalDays: this.state.month * 30,
            totalMonths: this.state.month
        });
    }

    addLog(text) {
        const logEntry = { text, month: this.state.month, time: Date.now() };
        this.state.eventLog.unshift(logEntry);
        if (this.state.eventLog.length > 50) this.state.eventLog.pop();
        this.emit('logUpdate', logEntry);
    }

    saveGame() {
        const saveData = {
            ...this.state,
            usedEventIds: [...this.state.usedEventIds],
            unlockedPreConditions: [...this.state.unlockedPreConditions],
            // [v7.0] 序列化阈值事件记录
            triggeredThresholdIds: [...(this.state.triggeredThresholdIds || [])]
        };
        localStorage.setItem('naoci_save', JSON.stringify(saveData));
        this.addLog('💾 游戏已存档');
    }
    loadGame() {
        const data = localStorage.getItem('naoci_save');
        if (!data) return false;
        this.state = JSON.parse(data);
        // 旧存档的形象保存在浏览器偏好里，新存档使用本局的选择。
        const savedGender = this.state.playerGender ?? localStorage.getItem('naoci_gender');
        this.state.playerGender = savedGender === 'male' ? 'male' : 'female';
        this.state.usedEventIds = new Set(this.state.usedEventIds);
        this.state.unlockedPreConditions = Array.isArray(this.state.unlockedPreConditions) ? this.state.unlockedPreConditions : [];
        this.state.unlockedEndings = this.loadUnlockedEndings();
        // [v6.1] 兜底旧存档没有hasPet字段
        if (this.state.hasPet === undefined) this.state.hasPet = false;
        if (this.state.petSkipped === undefined) this.state.petSkipped = false;
        // [v6.2] 兜底旧存档没有hasAlipayFinance字段（事件已删除，保留兼容）
        if (this.state.hasAlipayFinance === undefined) this.state.hasAlipayFinance = false;
        // [v10.0] 兜底旧存档没有hasTennis字段
        if (this.state.hasTennis === undefined) this.state.hasTennis = false;
        // [v11.0] 兜底旧存档没有hasTraveled字段
        if (this.state.hasTraveled === undefined) this.state.hasTraveled = false;
        // [v12.0] 兜底旧存档没有hasOutdoor字段
        if (this.state.hasOutdoor === undefined) this.state.hasOutdoor = false;
        // [v13.0] 兜底旧存档没有familyBond字段
        if (this.state.familyBond === undefined) this.state.familyBond = 0;
        // [v14.0] 兜底旧存档没有hasComedy字段
        if (this.state.hasComedy === undefined) this.state.hasComedy = false;
        // [v25.0] 兜底旧存档没有hasGamingBlog字段
        if (this.state.hasGamingBlog === undefined) this.state.hasGamingBlog = false;
        // [v15.0] 兜底旧存档没有恋爱状态字段
        if (this.state.relMet === undefined) this.state.relMet = false;
        if (this.state.relRejected === undefined) this.state.relRejected = false;
        if (this.state.inRelationship === undefined) this.state.inRelationship = false;
        if (this.state.relBroken === undefined) this.state.relBroken = false;
        if (this.state.relBrokenMonth === undefined) this.state.relBrokenMonth = 0;
        // [v50.0] 兜底旧存档没有relDateSkipped字段
        if (this.state.relDateSkipped === undefined) this.state.relDateSkipped = false;
        // [v50.0] 兜底旧存档没有relDateSkipped字段
        if (this.state.relDateSkipped === undefined) this.state.relDateSkipped = false;
        // [v7.0] 兜底旧存档没有triggeredThresholdIds字段
        this.state.triggeredThresholdIds = new Set(this.state.triggeredThresholdIds || []);
        this.state.pendingThresholdEvent = this.state.pendingThresholdEvent || null;
        // [v16.0] 兜底旧存档没有花呗字段
        if (this.state.huabeiDebt === undefined) this.state.huabeiDebt = 0;
        if (this.state.huabeiMonthlyPayment === undefined) this.state.huabeiMonthlyPayment = 0;
        if (this.state.huabeiUsed === undefined) this.state.huabeiUsed = false;
        if (this.state.huabeiMonthsLeft === undefined) this.state.huabeiMonthsLeft = 0;
        if (this.state.huabeiNextPaymentMonth === undefined) this.state.huabeiNextPaymentMonth = this.state.month;
        this.state.waitingForHuabei = !!this.state.pendingEvent?.isHuabei;
        if (this.state.pendingHuabeiSettlement === undefined) this.state.pendingHuabeiSettlement = false;
        if (this.state.huabeiGraceMonth === undefined) this.state.huabeiGraceMonth = 0;
        // [v39.0] 兜底旧存档没有pendingEventCandidates字段
        if (this.state.pendingEventCandidates === undefined) this.state.pendingEventCandidates = null;
        // [v17.0] 兜底旧存档没有方向选择字段
        if (this.state.firstThingDirection === undefined) this.state.firstThingDirection = null;
        if (this.state.boostEventPrefixes === undefined) this.state.boostEventPrefixes = [];
        // [v23.0] 兜底旧存档没有waitingForReview字段
        if (this.state.waitingForReview === undefined) this.state.waitingForReview = false;
        // [v36.0] 兜底旧存档monthPhase，默认从Phase 2开始
        if (this.state.monthPhase === undefined || this.state.monthPhase === 1) this.state.monthPhase = 2;
        // [v28.0] 兜底旧存档没有tags字段
        if (!this.state.tags) this.state.tags = { wanderer: 0, hustler: 0, minimalist: 0, careerist: 0, smalltown: 0, investor: 0 };
        return true;
    }

    loadUnlockedEndings() {
        try { return JSON.parse(localStorage.getItem('naoci_endings') || '[]'); }
        catch { return []; }
    }
    saveUnlockedEnding(endingId) {
        const list = this.loadUnlockedEndings();
        if (!list.includes(endingId)) {
            list.push(endingId);
            localStorage.setItem('naoci_endings', JSON.stringify(list));
        }
    }

    getAvailableActions() { return FIXED_ACTIONS; }
    getState() { return { ...this.state }; }
    getAllEndings() { return ENDINGS; }
}
