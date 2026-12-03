// gameUI.js - UI渲染与交互模块 v3.0 (大幅优化版)
import { ATTR_CONFIG, STAGES, FIXED_ACTIONS, MONTHLY_REVIEW } from './gameData.js';
import { escapeHtml } from './text.js';
import { generatePixelArt } from './pixelArt.js';
import { PixelCharacter, createPixelCharacter } from './pixelCharacter.js';

function loadScreenshotRenderer() {
    if (typeof globalThis.html2canvas === 'function') return Promise.resolve(globalThis.html2canvas);

    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js';
        script.onload = () => {
            if (typeof globalThis.html2canvas === 'function') resolve(globalThis.html2canvas);
            else reject(new Error('截图组件未加载'));
        };
        script.onerror = () => {
            script.remove();
            reject(new Error('截图组件下载失败'));
        };
        document.head.appendChild(script);
    });
}

// ========== 音效系统 ==========
class SoundFX {
    constructor() {
        this.ctx = null;
        this.enabled = true;
        this.volume = 0.3;
    }
    init() {
        try {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) { this.enabled = false; }
    }
    ensure() {
        if (!this.ctx) this.init();
        if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    }
    play(type) {
        if (!this.enabled) return;
        this.ensure();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        try {
            switch (type) {
                case 'click': this._tone(800, 0.06, 'sine'); break;
                case 'select': this._tone(600, 0.08, 'sine'); setTimeout(() => this._tone(900, 0.08, 'sine'), 80); break;
                case 'positive': this._tone(523, 0.1, 'sine'); setTimeout(() => this._tone(659, 0.1, 'sine'), 100); setTimeout(() => this._tone(784, 0.12, 'sine'), 200); break;
                case 'negative': this._tone(400, 0.15, 'sawtooth'); setTimeout(() => this._tone(300, 0.15, 'sawtooth'), 120); break;
                case 'warning': this._tone(440, 0.2, 'square'); setTimeout(() => this._tone(440, 0.2, 'square'), 250); break;
                case 'achievement': this._tone(523, 0.1, 'sine'); setTimeout(() => this._tone(659, 0.08, 'sine'), 100); setTimeout(() => this._tone(784, 0.08, 'sine'), 200); setTimeout(() => this._tone(1047, 0.15, 'sine'), 300); break;
                case 'victory': this._playVictory(); break;
                case 'failure': this._tone(300, 0.3, 'sawtooth'); setTimeout(() => this._tone(250, 0.3, 'sawtooth'), 200); setTimeout(() => this._tone(200, 0.4, 'sawtooth'), 400); break;
                case 'notify': this._tone(880, 0.05, 'sine'); setTimeout(() => this._tone(1100, 0.08, 'sine'), 60); break;
                case 'typewriter': this._tone(1200 + Math.random() * 400, 0.02, 'sine'); break;
                case 'endweek': this._tone(440, 0.08, 'sine'); setTimeout(() => this._tone(550, 0.08, 'sine'), 80); setTimeout(() => this._tone(660, 0.1, 'sine'), 160); break;
            }
        } catch (e) {}
    }
    _tone(freq, dur, type) {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(this.volume * 0.5, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + dur);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + dur + 0.01);
    }
    _playVictory() {
        const notes = [523, 587, 659, 784, 880, 1047];
        notes.forEach((n, i) => setTimeout(() => this._tone(n, 0.15, 'sine'), i * 120));
    }
}

// ========== 打字机效果引擎 ==========
class TypewriterEngine {
    constructor(sfx) {
        this.sfx = sfx;
        this.activeAnimations = [];
    }
    async type(element, text, speed = 28) {
        return new Promise(resolve => {
            element.textContent = '';
            const cursor = document.createElement('span');
            cursor.className = 'typewriter-cursor';
            element.appendChild(cursor);
            // 使用 Array.from 按 Unicode 字符拆分，避免 emoji 等多字节字符被截断导致乱码
            const chars = Array.from(text);
            let i = 0;
            const id = setInterval(() => {
                if (i < chars.length) {
                    const char = document.createTextNode(chars[i]);
                    element.insertBefore(char, cursor);
                    if (i % 3 === 0) this.sfx.play('typewriter');
                    i++;
                } else {
                    clearInterval(id);
                    setTimeout(() => cursor.remove(), 600);
                    resolve();
                }
            }, speed);
            this.activeAnimations.push(id);
        });
    }
    skipAll() {
        this.activeAnimations.forEach(id => clearInterval(id));
        this.activeAnimations = [];
    }
}

// ========== 通知管理器 ==========
class NotificationManager {
    constructor(sfx) {
        this.sfx = sfx;
        this.queue = [];
        this.showing = false;
    }
    push(icon, title, text, bgColor = 'rgba(124,58,237,0.12)') {
        this.queue.push({ icon, title, text, bgColor });
        if (!this.showing) this._showNext();
    }
    _showNext() {
        if (this.queue.length === 0) { this.showing = false; return; }
        this.showing = true;
        const { icon, title, text, bgColor } = this.queue.shift();
        this.sfx.play('notify');
        const el = document.createElement('div');
        el.className = 'notification-toast';
        el.innerHTML = `<div class="notification-inner">
            <div class="notification-icon" style="background:${bgColor}">${icon}</div>
            <div class="notification-body">
                <div class="notification-title">${title}</div>
                <div class="notification-text">${text}</div>
            </div>
        </div>`;
        document.body.appendChild(el);
        setTimeout(() => { el.remove(); this._showNext(); }, 3600);
    }
}

// ========== 成就管理器 ==========
const ACHIEVEMENTS = [
    // ===== 裸辞里程碑 =====
    { id: 'first_event', name: '正式失业', desc: '完成第一个事件，从此告别早八', icon: '🌟', check: (s) => s.eventLog.length >= 1 },
    { id: 'month3', name: '试用期都没你久', desc: '裸辞满3个月，比好多人试用期还长', icon: '📅', check: (s) => s.month >= 3 },
    { id: 'month6', name: '半年不上班照样活', desc: '裸辞满6个月，HR都追不上你的gap', icon: '🏆', check: (s) => s.month >= 6 },
    { id: 'month9', name: '简历空窗期王者', desc: '裸辞满9个月，简历已经有一条长长的空白', icon: '👑', check: (s) => s.month >= 9 },
    { id: 'month12', name: '整整一年没给资本家打工', desc: '裸辞满12个月，已羡煞全部社畜朋友', icon: '🎉', check: (s) => s.month >= 12 },

    // ===== 属性极限 =====
    { id: 'zero_anxiety', name: '精神内耗？不认识', desc: '内耗度降至5以下，你已经不会emo了', icon: '🧘', check: (s) => s.attrs.anxiety < 5 },
    { id: 'zero_workhabit', name: '班味儿彻底除灵', desc: '班味残留降至5以下，闻到Excel都不反射了', icon: '🦋', check: (s) => s.attrs.workHabit < 5 },
    { id: 'max_tough', name: '亲戚催婚催工作？无感', desc: '钝感力达到90，什么都伤不了你了', icon: '🛡️', check: (s) => s.attrs.toughness >= 90 },
    { id: 'max_control', name: '没有领导我活得更好', desc: '掌控力达到90，不上班也能明明白白', icon: '🎯', check: (s) => s.attrs.control >= 90 },
    { id: 'max_health', name: '裸辞是最好的保健品', desc: '健康度达到90，不加班果然更健康', icon: '💪', check: (s) => s.attrs.health >= 90 },

    // ===== 搞钱成就 =====
    { id: 'rich', name: '裸辞反而更有钱了', desc: '存款超过8万，打工人的终极凡尔赛', icon: '💎', check: (s) => s.attrs.savings >= 80000 },
    { id: 'broke_survive', name: '穷但快乐着', desc: '存款低于5000还在苟，精神富翁', icon: '🥲', check: (s) => s.attrs.savings <= 5000 && s.attrs.savings > 0 && s.month >= 3 },
    { id: 'frugal_master', name: '节流大师·人间清醒', desc: '月度消耗降低超过30%，抠门是门艺术', icon: '🪙', check: (s) => s.monthlyExpenseModifier >= 30 },

    // ===== 路线与结局 =====
    { id: 'freedom_route', name: '自由职业勇士', desc: '选了自由路线，格子间再见不送', icon: '🌊', check: (s) => s.chosenRoute === 'freedom' },
    { id: 'stable_route', name: '回去但不一样了', desc: '选了稳定路线，这次要找正常班', icon: '🏢', check: (s) => s.chosenRoute === 'stable' },
    { id: 'unlock_offer', name: 'offer收割机', desc: '解锁了神仙offer结局，职场等你逆袭', icon: '✨', check: (s) => s.unlockedPreConditions.includes('victory_offer') },
    { id: 'unlock_monk', name: '佛祖请你去上班', desc: '解锁了出家修行隐藏结局，善哉善哉', icon: '☸️', check: (s) => s.unlockedPreConditions.includes('hidden_monk') },
    { id: 'unlock_guard', name: '小区保安天花板', desc: '解锁了保安封神结局，少走40年弯路', icon: '🔰', check: (s) => s.unlockedPreConditions.includes('hidden_guard') },
    { id: 'multi_endings', name: '人生不是单选题', desc: '同时解锁3个以上结局前置，选择困难症发作', icon: '🎰', check: (s) => s.unlockedPreConditions.length >= 3 },

    // ===== 生活方式 =====
    { id: 'all_actions', name: '一天比上班还累', desc: '一个月内做完所有行动，你确定裸辞了？', icon: '⚡', check: (s) => s.monthPhase >= 4 },
    { id: 'anxiety_80', name: '裸辞了还在内耗', desc: '内耗度超过80，辞了个寂寞', icon: '🌀', check: (s) => s.attrs.anxiety >= 80 },
    { id: 'workhabit_high', name: '辞了职没辞掉班味', desc: '裸辞3个月班味儿还在70以上，DNA动了', icon: '👔', check: (s) => s.attrs.workHabit >= 70 && s.month >= 3 },
    { id: 'health_low', name: '熬夜冠军', desc: '健康度跌破20，你比上班时还能熬', icon: '💀', check: (s) => s.attrs.health < 20 },
    { id: 'balance_king', name: '六边形战士', desc: '正向属性全≥60 + 负向属性全≤30', icon: '🏅', check: (s) => s.attrs.health >= 60 && s.attrs.control >= 60 && s.attrs.toughness >= 60 && s.attrs.anxiety <= 30 && s.attrs.workHabit <= 30 },
    { id: 'stage4', name: '打工人的觉醒', desc: '成功进入终局通关期，你比90%的人走得远', icon: '🔥', check: (s) => s.currentStage === 4 },
];

class AchievementManager {
    constructor(sfx, notifier) {
        this.sfx = sfx;
        this.notifier = notifier;
        this.unlocked = this._load();
    }
    check(state) {
        ACHIEVEMENTS.forEach(a => {
            if (this.unlocked.includes(a.id)) return;
            if (a.check(state)) {
                this.unlocked.push(a.id);
                this._save();
                this._showPopup(a);
            }
        });
    }
    _showPopup(a) {
        this.sfx.play('achievement');
        const el = document.createElement('div');
        el.className = 'achievement-popup';
        el.innerHTML = `<div class="achievement-inner">
            <span class="text-2xl">${a.icon}</span>
            <div>
                <div class="text-xs text-amber-600 font-bold">🏅 成就解锁</div>
                <div class="text-sm font-bold text-gray-800">${a.name}</div>
                <div class="text-xs text-gray-500">${a.desc}</div>
            </div>
        </div>`;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 4200);
    }
    _load() {
        try { return JSON.parse(localStorage.getItem('naoci_achievements') || '[]'); }
        catch { return []; }
    }
    _save() {
        localStorage.setItem('naoci_achievements', JSON.stringify(this.unlocked));
    }
    getAll() { return ACHIEVEMENTS; }
    getUnlocked() { return this.unlocked; }
}

export class GameUI {
    constructor(engine) {
        this.engine = engine;
        this.currentEvent = null;
        this.sfx = new SoundFX();
        this.typewriter = new TypewriterEngine(this.sfx);
        this.notifier = new NotificationManager(this.sfx);
        this.achievements = new AchievementManager(this.sfx, this.notifier);
        this.isTyping = false;
        this.pendingAdvancePhase = false;
        this.pendingWeekDone = false;
        this.actionPanelCollapsed = false;
        this.pixelChar = null; // 像素小人实例
        this.currentActionId = null; // 当前周执行的固定行动ID（用于角色页面配图切换）
        this.bindEngineEvents();
        this.initMobileFeatures();
        // 初始化音效（需要用户交互后）
        document.addEventListener('click', () => this.sfx.ensure(), { once: true });
    }

    get playerGender() {
        return this.engine.state?.playerGender ?? 'female';
    }

    // ========== 移动端特性初始化 ==========
    initMobileFeatures() {
        // 方案2：底部面板已移除，无需折叠逻辑
    }

    toggleActionPanel(forceState) {
        // 方案2：底部面板已移除，空操作兼容
    }

    // 滚动游戏主区域到顶部
    scrollGameToTop() {
        const area = document.getElementById('game-scroll-area');
        if (area) area.scrollTo({ top: 0, behavior: 'smooth' });
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        const el = document.getElementById(`screen-${screenId}`);
        if (el) el.classList.add('active');
        // 游戏界面隐藏页脚（避免遮挡底部行动面板）
        const footer = document.getElementById('app-footer');
        if (footer) footer.style.display = (screenId === 'game') ? 'none' : '';
    }

    bindEngineEvents() {
        this.engine.on('gameStart', () => {
            this.currentActionId = null;
            this.showScreen('game');
            this.renderAttrBars();
            this.renderActionPanel();
        });

        this.engine.on('monthPhaseUpdate', (data) => {
            // 月阶段更新（进入固定行动阶段）
            this.updateHeader(data);
            this.renderActionPanel();
            this.renderGamePanel({ ...data, stage: this.engine.getCurrentStage(), monthPhase: data.phase });
            this.scrollGameToTop();
        });

        // [v35.0] 本月所有行动完成，直接结束本月（取消手动结算环节）
        this.engine.on('monthAllActionsDone', () => {
            this.pendingMonthDone = true;
        });

        // [v36.0] 原固定事件已转为随机事件，统一通过showEvent触发
        // 所有事件统一使用普通弹窗UI，不再区分增强样式
        this.engine.on('showEvent', (event) => {
            this.currentEvent = event;
            const useEnhancedStyle = false;
            this.showEventModal(event, useEnhancedStyle);
        });

        // [v39.0] 三选一事件候选卡牌展示
        this.engine.on('showEventCandidates', (candidates) => {
            this.showEventCandidatesPanel(candidates);
        });

        // [v7.0] 属性阈值奖惩事件弹窗
        this.engine.on('showThresholdEvent', (event) => {
            this.currentEvent = event;
            this.showEventModal(event, false, true);
        });

        // [v16.0] 花呗借钱事件弹窗
        this.engine.on('showHuabeiEvent', (event) => {
            this.currentEvent = event;
            this.showEventModal(event, false, false, true);
        });

        // [v16.0] 花呗事件选择完毕后的处理
        this.engine.on('huabeiEventResolved', ({ event, choiceIndex, choice }) => {
            // 复用选择结果反馈的UI逻辑
            this.showHuabeiChoiceResultFeedback(event, choiceIndex, choice);
        });

        // [v7.0] 阈值事件完成后，恢复保存的流程标志并继续正常游戏流程
        this.engine.on('thresholdEventDone', () => {
            // 恢复保存的 pending 标志
            if (this._savedPendingMonthDone !== undefined) {
                this.pendingMonthDone = this._savedPendingMonthDone;
                this._savedPendingMonthDone = undefined;
            }
            // [BUG FIX] 阈值事件处理完后，继续检查是否还有其他阈值事件需要触发
            const state = this.engine.getState();
            if (!state.gameOver && this.engine.checkThresholdEvents()) {
                // 还有更多阈值事件，保存当前流程标志继续处理
                this._savedPendingMonthDone = this.pendingMonthDone;
                return;
            }
            // [BUG FIX v8.1] 没有更多阈值事件了，showChoiceResultFeedback 的延迟回调
            // 会自动检测到 pending 标志已恢复，并调用 _continueGameFlow 继续游戏流程
        });

        // [v36.0] fixedEventDone 监听器已移除（原固定事件已转为随机事件）

        this.engine.on('attrChange', (changes) => {
            this.animateAttrChanges(changes);
            this.showFloatingNumbers(changes);
            // 判断正负播放音效
            let hasPositive = false, hasNegative = false;
            for (const [attr, delta] of Object.entries(changes)) {
                const cfg = ATTR_CONFIG[attr];
                if (!cfg) continue;
                const isGood = cfg.isNegative ? delta < 0 : delta > 0;
                if (isGood) hasPositive = true; else hasNegative = true;
            }
            if (hasNegative) this.sfx.play('negative');
            else if (hasPositive) this.sfx.play('positive');
        });

        this.engine.on('actionsUpdate', (left) => {
            this.updateActionsLeft(left);
            // 检查成就
            this.achievements.check(this.engine.getState());
        });

        this.engine.on('eventResolved', ({ event, choiceIndex, choice }) => {
            this.showChoiceResultFeedback(event, choiceIndex, choice);
        });

        this.engine.on('actionDone', ({ action }) => {
            this.updateAttrBars();
            this.renderSurvivalCountdown();
            this.renderActionPanel();
            this.notifier.push('⚡', '行动完成', action.name);
            this.achievements.check(this.engine.getState());
            this._checkDangerousAttrs();
            // [v34.0] 固定行动完成后，engine会自动进入随机事件阶段
            // 更新主面板显示
            const state = this.engine.getState();
            if (!state.gameOver) {
                this.renderGamePanel({
                    month: state.month,
                    stage: this.engine.getCurrentStage(),
                    monthPhase: state.monthPhase
                });
            }
        });

        // [v35.0] 月度结算弹窗已取消，仅更新属性显示
        this.engine.on('monthlySettlement', (data) => {
            this.updateAttrBars();
        });

        this.engine.on('logUpdate', (entry) => {
            this.addLogEntry(entry);
            // 结局解锁通知气泡
            if (entry.text && entry.text.includes('🔓 解锁前置条件')) {
                const title = entry.text.replace('🔓 解锁前置条件：', '');
                this.notifier.push('🔓', '结局路线解锁', title, 'rgba(245,158,11,0.12)');
            }
        });

        this.engine.on('gameEnd', (data) => {
            // [BUG FIX v5] 延迟1300ms，与事件弹窗hideModal(1200ms)无缝衔接
            setTimeout(() => {
                // 隐藏所有可能打开的弹窗
                this.hideModal('modal-event');
                this.hideModal('modal-settlement');
                this.showEndingScreen(data);
            }, 1300);
        });

        // [v34.0] 季度复盘弹窗
        this.engine.on('showQuarterlyReview', (data) => {
            this.showReviewModal(data);
        });
    }

    // [体验优化 v5] 检查属性是否接近危险区域并发出警告
    _checkDangerousAttrs() {
        const state = this.engine.getState();
        if (state.gameOver) return;
        const warnings = [];
        if (state.attrs.savings > 0 && state.attrs.savings <= 8000) warnings.push('💸 存款即将耗尽！');
        if (state.attrs.health > 0 && state.attrs.health <= 15) warnings.push('🏥 健康度危险！');
        if (state.attrs.toughness > 0 && state.attrs.toughness <= 10) warnings.push('😭 钝感力接近归零！');
        if (state.attrs.anxiety >= 85 && state.attrs.anxiety < 100) warnings.push('🌀 内耗接近爆表！');
        if (state.attrs.control > 0 && state.attrs.control <= 10) warnings.push('🫠 掌控力接近归零！');
        if (state.attrs.workHabit >= 85 && state.attrs.workHabit < 100) warnings.push('👔 班味儿接近拉满！');
        if (warnings.length > 0) {
            this.sfx.play('warning');
            this.notifier.push('⚠️', '属性危险警告', warnings[0], 'rgba(239,68,68,0.12)');
        }
    }

    // ========== 选择结果反馈（直接弹出结果弹窗，替换事件内容） ==========
    showChoiceResultFeedback(event, choiceIndex, choice) {
        const content = document.getElementById('event-content');
        if (!content) { this.hideModal('modal-event'); this.updateAttrBars(); return; }

        this.sfx.play('select');

        // 条件惩罚触发提示（内联到结果中）
        const penaltyInline = choice._conditionPenaltyTriggered
            ? `<div class="mt-2 pt-2" style="border-top:1px dashed rgba(239,68,68,0.3)">
                <p class="text-red-500 text-xs">⚠️ ${choice._conditionPenaltyMessage}</p>
                <div class="mt-1">${this.renderEffects(choice.conditionPenalty.extraEffects)}</div>
            </div>` : '';
        // 特殊提示消息（内联到结果中）——故事卡片样式
        const specialMsgInline = choice._specialMessageTriggered
            ? `<div class="event-result-story">
                <div class="event-result-story-label"><span>✨</span>后续发展</div>
                <p class="text-sm leading-relaxed">${choice.specialMessage}</p>
            </div>` : '';

        // 直接替换弹窗内容为精简结果面板
        content.innerHTML = `
            <div class="text-center mb-3 animate-scale-in">
                <span class="text-3xl block mb-2">✅</span>
                <h3 class="text-base font-bold text-gray-800">选择结果</h3>
            </div>
            <div class="glass-card p-3 mb-3 animate-scale-in" style="animation-delay:0.05s">
                <p class="text-sm text-violet-700 font-bold mb-2">${escapeHtml(choice.text)}</p>
                <div class="flex flex-wrap gap-1.5 justify-center">${this.renderEffects(choice.effects)}</div>
                ${choice.special ? `<p class="text-xs text-amber-600 mt-2 text-center">✨ ${choice.special}</p>` : ''}
                ${penaltyInline}${specialMsgInline}
            </div>
            <div class="mt-4 text-center animate-pulse">
                <p class="text-xs text-violet-400 font-bold">👆 点击任意地方继续</p>
            </div>`;

        // 延迟一小段时间后才开始监听点击，防止选项点击事件穿透
        const modal = document.getElementById('modal-event');
        setTimeout(() => {
            const onTapContinue = (e) => {
                // 移除监听器，防止重复触发
                modal.removeEventListener('click', onTapContinue);
                this.hideModal('modal-event');
                this.updateAttrBars();
                // [BUG FIX v8.1] 必须等 hideModal 动画完成(300ms)后再检查阈值事件/继续流程
                setTimeout(() => {
                    const state = this.engine.getState();
                    if (!state.gameOver) {
                        // [v7.0] 先检查是否有阈值奖惩事件需要触发
                        if (this.engine.checkThresholdEvents()) {
                            this._savedPendingAdvancePhase = this.pendingAdvancePhase;
                            this._savedPendingWeekDone = this.pendingWeekDone;
                            return;
                        }
                        this._continueGameFlow(state);
                    }
                }, 300);
            };
            modal.addEventListener('click', onTapContinue);
        }, 400);
    }

    // [v16.0] 花呗事件选择结果反馈（直接弹出结果弹窗）
    showHuabeiChoiceResultFeedback(event, choiceIndex, choice) {
        const content = document.getElementById('event-content');
        if (!content) { this.hideModal('modal-event'); this.updateAttrBars(); return; }

        this.sfx.play('select');

        let resultBodyHtml = '';
        if (choice.huabeiAction === 'borrow') {
            const { huabeiDebt, huabeiMonthsLeft, huabeiMonthlyPayment } = this.engine.getState();
            resultBodyHtml = `
                <div class="glass-card p-3 mb-3 animate-scale-in" style="border-color:rgba(239,68,68,0.2)">
                    <p class="text-xs text-red-600 font-bold mb-1">💳 花呗借款成功</p>
                    <p class="text-xs text-gray-600 mb-2">到账 ¥${huabeiDebt.toLocaleString()} | 分${huabeiMonthsLeft}期还款 | 每月约 ¥${huabeiMonthlyPayment.toLocaleString()}</p>
                    <div class="flex flex-wrap gap-1.5 justify-center">${this.renderEffects(choice.effects)}</div>
                    <p class="text-xs text-red-500 mt-2 italic">⚠️ 从下个月开始，每月将自动扣除花呗还款</p>
                </div>`;
        } else {
            resultBodyHtml = `
                <div class="glass-card p-3 mb-3 animate-scale-in" style="border-color:rgba(16,185,129,0.2)">
                    <p class="text-xs text-emerald-600 font-bold mb-1">🚫 拒绝了花呗的诱惑</p>
                    <div class="flex flex-wrap gap-1.5 justify-center">${this.renderEffects(choice.effects)}</div>
                    <p class="text-xs text-gray-500 mt-1">虽然穷但不欠债，值得尊敬</p>
                </div>`;
        }

        // 直接替换弹窗内容为结果面板
        content.innerHTML = `
            <div class="text-center mb-3 animate-scale-in">
                <span class="text-3xl block mb-2">${choice.huabeiAction === 'borrow' ? '💳' : '🚫'}</span>
                <h3 class="text-base font-bold text-gray-800">选择结果</h3>
            </div>
            <div class="glass-card p-3 mb-3 animate-scale-in" style="animation-delay:0.05s">
                <p class="text-xs text-gray-400 mb-1.5">📌 你的选择：</p>
                <p class="text-sm text-violet-700 font-bold">${escapeHtml(choice.text)}</p>
            </div>
            ${resultBodyHtml}
            <div class="mt-4 text-center animate-pulse">
                <p class="text-xs text-violet-400 font-bold">👆 点击任意地方继续</p>
            </div>`;

        // 延迟一小段时间后才开始监听点击，防止选项点击事件穿透
        const modal = document.getElementById('modal-event');
        setTimeout(() => {
            const onTapContinue = (e) => {
                modal.removeEventListener('click', onTapContinue);
                this.hideModal('modal-event');
                this.updateAttrBars();
                // 花呗弹窗关闭后，继续月度结算流程
                setTimeout(() => {
                    const state = this.engine.getState();
                    if (!state.gameOver && state.pendingHuabeiSettlement) {
                        this.engine.continueAfterHuabei();
                    }
                }, 300);
            };
            modal.addEventListener('click', onTapContinue);
        }, 400);
    }

    // [v7.0] 继续正常游戏流程（从阈值事件或普通事件结束后调用）
    _continueGameFlow(state) {
        if (!state) state = this.engine.getState();
        if (state.gameOver) return;

        // 刷新生存倒计时
        const stageData = this.engine.getCurrentStage();
        this.renderSurvivalCountdown({
            month: state.month,
            stage: stageData
        });

        // [v36.0] 固定事件已转为随机事件，不再需要pendingStartWeek分支
        if (this.pendingMonthDone) {
            // [v35.0] 本月所有行动完成，直接结束本月（取消手动结算环节）
            this.pendingMonthDone = false;
            this.engine.endMonth();
        } else {
            // 兜底：刷新面板
            this.renderActionPanel();
            this.renderGamePanel({
                month: state.month,
                stage: this.engine.getCurrentStage(),
                monthPhase: state.monthPhase
            });
        }
    }

    // ========== 头部状态栏（生存倒计时驱动） ==========
    updateHeader(data) {
        // [v37.0] 头部不再显示 playerName · stageName，全部整合进倒计时
        const stageEl = document.getElementById('header-stage');
        if (stageEl) stageEl.textContent = '';
        const actionsEl = document.getElementById('header-actions');
        if (actionsEl) actionsEl.innerHTML = '';
        // 渲染生存倒计时
        this.renderSurvivalCountdown(data);
    }

    _renderMonthlyBill(savings) {
        const expense = this.engine.getCurrentMonthExpense();
        const shortfall = Math.max(0, expense - savings);
        return `<div class="monthly-bill${shortfall > 0 ? ' monthly-bill-short' : ''}">
            <span>本月生活费 <strong>¥${expense.toLocaleString()}</strong></span>
            ${shortfall > 0 ? `<strong>预计还差 ¥${shortfall.toLocaleString()}</strong>` : ''}
        </div>`;
    }

    // [v38.0] 生存倒计时 — 卡片式双指标 + 迷你进度条
    renderSurvivalCountdown(data) {
        const container = document.getElementById('survival-countdown');
        if (!container) return;
        const state = this.engine.getState();
        const totalMonths = 12;
        const currentMonth = state.month;
        const remainingMonths = Math.max(0, totalMonths - currentMonth);
        const progressPct = Math.min(100, (currentMonth / totalMonths) * 100);

        // 存款燃烧速率（余粮计算）
        const savings = state.attrs.savings;
        const actualExpense = this.engine.getMonthlyExpense();
        const runwayMonths = savings > 0 ? Math.floor(savings / actualExpense) : 0;

        // 余粮 vs 剩余月数 状态判断
        const runwayEnough = runwayMonths >= remainingMonths;
        const runwayStatusClass = runwayEnough ? 'st-safe' : 'st-danger';
        const runwayIcon = '💰';
        const runwayLabel = runwayEnough ? '存款充足' : '存款仅剩';

        // 进度条颜色
        const barClass = progressPct < 50 ? 'st-bar-early' : progressPct < 83 ? 'st-bar-mid' : 'st-bar-final';

        container.innerHTML = `
            <div class="st-panel">
                <div class="st-cards">
                    <div class="st-card st-time st-card-oneline st-card-shrink">
                        <span class="st-card-icon">🗓️</span>
                        <span class="st-card-text">裸辞第${currentMonth}月</span>
                    </div>
                    <div class="st-card ${runwayStatusClass} st-card-oneline st-card-grow">
                        <span class="st-card-icon">${runwayIcon}</span>
                        <span class="st-card-text">${runwayLabel} ¥${savings.toLocaleString()}</span>
                    </div>
                </div>
                ${this._renderMonthlyBill(savings)}
                <div class="st-progress-wrap">
                    <div class="st-progress-track">
                        <div class="st-progress-fill ${barClass}" style="width:${progressPct}%"></div>
                        <div class="st-progress-thumb" style="left:${progressPct}%"></div>
                    </div>
                    <div class="st-progress-labels">
                        <span class="st-progress-month">第${currentMonth}月</span>
                        <span class="st-progress-total">共${totalMonths}月</span>
                    </div>
                </div>
            </div>`;
    }

    // 月份标记点（每月一个刻度，仅显示刻度线不显示数字）
    _renderMonthMarkers(currentMonth, totalMonths) {
        let markers = '';
        for (let m = 2; m <= totalMonths; m++) {
            const left = ((m - 1) / (totalMonths - 1)) * 100;
            const passed = currentMonth >= m;
            const isCurrent = currentMonth === m;
            markers += `<div class="survival-marker ${passed ? 'passed' : ''} ${isCurrent ? 'current' : ''}" style="left:${left}%"></div>`;
        }
        return markers;
    }

    updateActionsLeft(left) {
        // [v34.0] 右上角不再显示月份，保留方法避免报错
        const el = document.getElementById('header-actions');
        if (!el) return;
        el.innerHTML = '';
    }

    // ========== 属性条（横排紧凑版 + 直接显示名称） ==========
    renderAttrBars() {
        const container = document.getElementById('attr-bars');
        container.innerHTML = '';
        const state = this.engine.getState();
        for (const [key, config] of Object.entries(ATTR_CONFIG)) {
            const val = state.attrs[key];
            const displayVal = config.isMoney ? `¥${(val / 1000).toFixed(0)}k` : val;
            const percent = config.isMoney ? Math.min(100, (val / 120000) * 100) : val;
            const isWarning = config.isNegative ? val > 70 : val < 30;
            container.innerHTML += `
                <div class="attr-chip ${isWarning ? 'danger' : ''}" id="attr-${key}" title="${config.name}: ${config.isMoney ? '¥' + val.toLocaleString() : val}">
                    <span class="attr-chip-icon">${config.icon}</span>
                    <span class="attr-chip-name">${config.name}</span>
                    <span class="attr-chip-val" id="attr-val-${key}">${displayVal}</span>
                    <div class="attr-chip-bar"><div class="attr-chip-bar-inner bar-${config.color}" style="width:${percent}%"></div></div>
                </div>`;
        }
    }

    animateAttrChanges(changes) {
        for (const [attr, delta] of Object.entries(changes)) {
            if (delta === 0) continue;
            const config = ATTR_CONFIG[attr];
            if (!config) continue;
            const container = document.getElementById(`attr-${attr}`);
            if (!container) continue;

            const val = this.engine.getState().attrs[attr];
            const displayVal = config.isMoney ? `¥${(val / 1000).toFixed(0)}k` : val;
            const percent = config.isMoney ? Math.min(100, (val / 120000) * 100) : val;
            const isWarning = config.isNegative ? val > 70 : val < 30;
            const isGood = config.isNegative ? delta < 0 : delta > 0;

            // 闪光动画
            container.classList.remove('flash-good', 'flash-bad');
            void container.offsetWidth;
            container.classList.add(isGood ? 'flash-good' : 'flash-bad');

            // 更新数值
            const valSpan = document.getElementById(`attr-val-${attr}`);
            if (valSpan) {
                valSpan.textContent = displayVal;
                valSpan.style.transform = 'scale(1.3)';
                valSpan.style.transition = 'transform 0.3s';
                setTimeout(() => { valSpan.style.transform = 'scale(1)'; }, 300);
            }

            // 更新进度条
            const bar = container.querySelector('.attr-chip-bar-inner');
            if (bar) bar.style.width = `${percent}%`;

            // 更新警告状态
            container.className = `attr-chip ${isWarning ? 'danger' : ''}`;
        }
    }

    updateAttrBars() {
        for (const [key, config] of Object.entries(ATTR_CONFIG)) {
            const val = this.engine.getState().attrs[key];
            const container = document.getElementById(`attr-${key}`);
            if (!container) continue;
            const displayVal = config.isMoney ? `¥${(val / 1000).toFixed(0)}k` : val;
            const percent = config.isMoney ? Math.min(100, (val / 120000) * 100) : val;
            const isWarning = config.isNegative ? val > 70 : val < 30;
            const valSpan = document.getElementById(`attr-val-${key}`);
            if (valSpan) valSpan.textContent = displayVal;
            const bar = container.querySelector('.attr-chip-bar-inner');
            if (bar) bar.style.width = `${percent}%`;
            container.className = `attr-chip ${isWarning ? 'danger' : ''}`;
        }
    }

    showFloatingNumbers(changes) {
        let hasAbsorbedChange = false;
        for (const [attr, delta] of Object.entries(changes)) {
            if (delta === 0) {
                // [BUG FIX v5] 检查是否有被边界吸收的变化（实际delta=0但原始effects不为0）
                hasAbsorbedChange = true;
                continue;
            }
            const config = ATTR_CONFIG[attr];
            if (!config) continue;
            const el = document.createElement('div');
            el.className = 'float-number';
            const isGood = config.isNegative ? delta < 0 : delta > 0;
            el.style.color = isGood ? '#34d399' : '#f87171';
            const sign = delta > 0 ? '+' : '';
            el.textContent = `${config.icon}${sign}${config.isMoney ? delta.toLocaleString() : delta}`;
            // 移动端居中分布，避免超出屏幕
            el.style.left = `${30 + Math.random() * 40}%`;
            el.style.top = `${15 + Math.random() * 15}%`;
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 1500);
        }
        // [BUG FIX v5] 属性触达边界时给予提示
        if (hasAbsorbedChange) {
            this.notifier.push('📊', '属性已达极限', '部分属性变化因达到上/下限而未生效', 'rgba(245,158,11,0.12)');
        }
    }

    // ========== 主游戏面板（目标驱动设计 v2：极简聚焦） ==========
    renderGamePanel(data) {
        const panel = document.getElementById('game-main-panel');
        const state = this.engine.getState();
        const monthPhase = data.monthPhase || state.monthPhase || 1;

        // 渲染考核告警条 - 已移除
        const alertBar = document.getElementById('exam-alert-bar');
        if (alertBar) { alertBar.classList.add('hidden'); alertBar.innerHTML = ''; }

        let contentHtml = '';

        // 角色面板共享变量（Phase 1 和 Phase 3 都需要用到）
        const genderM = this.playerGender === 'male';
        const charImg = this._getCharacterImage();

        // 计算存款余粮
        const actualExpense = this.engine.getMonthlyExpense();
        const runwayMonths = state.attrs.savings > 0 ? Math.floor(state.attrs.savings / actualExpense) : 0;

        // 生成6个属性条HTML（含属性名称）— 警告状态关联季度复盘目标
        const nearestQuarter = [3, 6, 9].find(m => m >= state.month);
        const reviewForBar = nearestQuarter ? MONTHLY_REVIEW.find(r => r.month === nearestQuarter) : null;
        const unmetAttrs = new Set(); // 未达标的属性集合
        if (reviewForBar) {
            reviewForBar.targets.forEach(t => {
                const v = state.attrs[t.attr];
                const passed = t.op === '>=' ? v >= t.value : v <= t.value;
                if (!passed) unmetAttrs.add(t.attr);
            });
        }
        const attrBarItems = Object.entries(ATTR_CONFIG).map(([key, config]) => {
            if (config.isMoney) return ''; // 存款单独展示
            const val = state.attrs[key];
            const percent = val;
            // 优先根据月度复盘目标判断：未达标属性显示警告
            const isUnmet = unmetAttrs.has(key);
            const isWarning = isUnmet || (config.isNegative ? val > 70 : val < 30);
            const isDanger = isUnmet && (config.isNegative ? val > 85 : val < 15);
            const stateClass = isDanger ? 'stat-danger' : isWarning ? 'stat-warn' : '';
            // 未达标时在属性名后加提示
            const unmetTip = isUnmet ? ' ⚠️' : '';
            // 根据数值确定等级文本
            const levelText = isDanger ? '危险' : isWarning ? '注意' : (percent >= 70 ? '优秀' : (percent >= 50 ? '良好' : '一般'));
            const levelClass = isDanger ? 'level-danger' : isWarning ? 'level-warn' : (percent >= 70 ? 'level-great' : (percent >= 50 ? 'level-good' : 'level-normal'));
            return `<div class="char-stat-item ${stateClass}" data-attr="${key}">
                <div class="stat-icon-badge bar-glow-${config.color}">
                    <span class="char-stat-icon">${config.icon}</span>
                </div>
                <div class="stat-content">
                    <div class="stat-header">
                        <span class="char-stat-name">${config.name}${unmetTip}</span>
                        <span class="char-stat-val">${val}</span>
                    </div>
                    <div class="char-stat-bar-bg">
                        <div class="char-stat-bar-fill bar-${config.color}" style="width:${percent}%"></div>
                        <div class="stat-bar-shimmer"></div>
                    </div>
                </div>
            </div>`;
        }).join('');

        // 生成属性条折叠摘要（极简横排：图标+数值，危险属性高亮）
        const attrSummaryItems = Object.entries(ATTR_CONFIG).map(([key, config]) => {
            if (config.isMoney) return ''; // 存款在倒计时区域展示
            const val = state.attrs[key];
            const isUnmet = unmetAttrs.has(key);
            const isWarning = isUnmet || (config.isNegative ? val > 70 : val < 30);
            const isDanger = isUnmet && (config.isNegative ? val > 85 : val < 15);
            const cls = isDanger ? 'summary-danger' : isWarning ? 'summary-warn' : '';
            return `<span class="attr-summary-chip ${cls}" title="${config.name}: ${val}">
                <span class="attr-summary-icon">${config.icon}</span>
                <span class="attr-summary-val">${val}</span>
            </span>`;
        }).join('');
        const savingsDisplay = `¥${state.attrs.savings.toLocaleString()}`;
        const attrSummaryHtml = `
            <div class="attr-summary-row" data-toggle-stats>
                <div class="attr-summary-chips">
                    ${attrSummaryItems}
                    <span class="attr-summary-chip summary-savings" title="存款: ¥${state.attrs.savings.toLocaleString()}">
                        <span class="attr-summary-icon">💰</span>
                        <span class="attr-summary-val">${savingsDisplay}</span>
                    </span>
                </div>
                <span class="attr-summary-toggle">▶ 展开</span>
            </div>`;

        // 组合属性条可折叠HTML
        const statsCollapsibleHtml = `
            <div class="char-stats-collapsible collapsed" id="char-stats-collapsible">
                ${attrSummaryHtml}
                <div class="char-stats-full">
                    ${attrBarItems}
                </div>
            </div>`;

        // [已移除] 需要关注一栏
        const warningsHtml = '';
        const { health, anxiety, toughness, control, workHabit, savings } = state.attrs;

        // ========== 角色状态气泡生成 ==========
        const _getMoodBubble = () => {
            // 根据属性综合判定角色心情和状态文案
            const bubbles = [];
            // 心情等级：从好到差
            const avgPositive = (health + toughness + control) / 3;
            const avgNegative = (anxiety + workHabit) / 2;
            
            // 特殊状态优先
            if (health >= 80 && anxiety <= 20) {
                bubbles.push({ emoji: '✨', text: '状态超好~', mood: 'great' });
            } else if (anxiety >= 70) {
                bubbles.push({ emoji: '😵‍💫', text: '好焦虑...', mood: 'bad' });
            } else if (health <= 25) {
                bubbles.push({ emoji: '🤒', text: '身体不舒服', mood: 'bad' });
            } else if (workHabit >= 70) {
                bubbles.push({ emoji: '😩', text: '班味好重啊', mood: 'warn' });
            } else if (control >= 75 && toughness >= 75) {
                bubbles.push({ emoji: '💪', text: '感觉超棒！', mood: 'great' });
            } else if (savings <= 5000) {
                bubbles.push({ emoji: '💸', text: '钱包在哭泣', mood: 'bad' });
            } else if (toughness <= 25) {
                bubbles.push({ emoji: '🥺', text: '好脆弱...', mood: 'bad' });
            } else if (avgPositive >= 65 && avgNegative <= 35) {
                bubbles.push({ emoji: '😊', text: '心情不错~', mood: 'good' });
            } else if (avgPositive >= 50) {
                bubbles.push({ emoji: '🙂', text: '还行吧', mood: 'ok' });
            } else {
                bubbles.push({ emoji: '😐', text: '有点迷茫', mood: 'ok' });
            }

            // 随机加一个小tips（增加趣味性）
            const funTips = [
                { cond: () => health >= 70, emoji: '🌿', text: '今天适合散步' },
                { cond: () => anxiety <= 30 && control >= 60, emoji: '☕', text: '泡杯茶吧' },
                { cond: () => toughness >= 60, emoji: '🎧', text: '听首歌放松~' },
                { cond: () => workHabit <= 30, emoji: '🦋', text: '自由的感觉~' },
                { cond: () => savings >= 30000, emoji: '🛍️', text: '可以小奖励自己' },
                { cond: () => control >= 50, emoji: '📖', text: '想看本书' },
                { cond: () => health >= 50 && anxiety <= 50, emoji: '🌸', text: '今天天气真好' },
            ];
            const validTips = funTips.filter(t => t.cond());
            if (validTips.length > 0) {
                const tip = validTips[Math.floor(Math.random() * validTips.length)];
                bubbles.push({ emoji: tip.emoji, text: tip.text, mood: 'tip' });
            }

            return bubbles[0]; // 主气泡
        };
        const moodBubble = _getMoodBubble();
        const moodBubbleHtml = moodBubble ? `
            <div class="char-mood-bubble mood-${moodBubble.mood}">
                <span class="mood-emoji">${moodBubble.emoji}</span>
                <span class="mood-text">${moodBubble.text}</span>
                <div class="mood-bubble-tail"></div>
            </div>` : '';

        // [v34.0] 季度复盘目标预览（显示当前月对应的季度复盘目标）
        // 找到下一个即将到来的季度复盘
        const quarterMonths = [3, 6, 9];
        const nextQuarterMonth = quarterMonths.find(m => m >= state.month);
        const currentReview = nextQuarterMonth ? MONTHLY_REVIEW.find(r => r.month === nextQuarterMonth) : null;
        // 季度名称映射：3月→第一季度，6月→第二季度，9月→第三季度
        const quarterNameMap = { 3: '第一季度', 6: '第二季度', 9: '第三季度' };
        let monthlyTargetHtml = '';
        if (currentReview) {
            const quarterName = quarterNameMap[nextQuarterMonth] || `第${Math.ceil(nextQuarterMonth / 3)}季度`;
            const targetItems = currentReview.targets.map(t => {
                const cfg = ATTR_CONFIG[t.attr];
                const icon = cfg ? cfg.icon : '📊';
                const val = state.attrs[t.attr];
                const isMoney = cfg?.isMoney;
                const displayVal = isMoney ? `¥${val.toLocaleString()}` : val;
                let passed = false;
                if (t.op === '>=') passed = val >= t.value;
                else if (t.op === '<=') passed = val <= t.value;
                const statusCls = passed ? 'target-met' : 'target-unmet';
                return `<div class="monthly-target-tag ${statusCls}">
                    <span>${icon}</span>
                    <span class="monthly-target-label">${t.label}</span>
                    <span class="monthly-target-val">${displayVal}</span>
                    <span class="monthly-target-check">${passed ? '✅' : '⚠️'}</span>
                </div>`;
            }).join('');
            const passCount = currentReview.targets.filter(t => {
                const val = state.attrs[t.attr];
                if (t.op === '>=') return val >= t.value;
                if (t.op === '<=') return val <= t.value;
                return false;
            }).length;
            const allMet = passCount === currentReview.targets.length;
            monthlyTargetHtml = `
                <div class="monthly-target-panel collapsed ${allMet ? 'all-met' : ''}">
                    <div class="monthly-target-header" data-toggle-target>
                        <span class="monthly-target-title">📋 ${quarterName}目标</span>
                        <span class="monthly-target-header-right">
                            <span class="monthly-target-count ${allMet ? 'count-pass' : 'count-warn'}">${passCount}/${currentReview.targets.length}</span>
                            <span class="monthly-target-toggle">▶</span>
                        </span>
                    </div>
                    <div class="monthly-target-body">
                        <div class="monthly-target-list">${targetItems}</div>
                        <div class="monthly-target-reward">
                            <span>${allMet ? '✅ 达标可得' : '🎯 达标奖励'}：${currentReview.rewardText}</span>
                            ${!allMet ? '<span class="monthly-target-danger">❌ 不达标将直接结束游戏！</span>' : ''}
                        </div>
                    </div>
                </div>`;
        }

        if (monthPhase === 2) {
            // Phase 2: 角色状态面板 - 角色头像与属性条并排（默认展开），行动按钮放大
            contentHtml = `
                <div class="hero-action-prompt char-status-panel">
                    <div class="char-profile-section">
                        <div class="char-avatar-area">
                            <div class="char-avatar-scene">
                                <div class="avatar-deco avatar-deco-star">✦</div>
                                <div class="avatar-deco avatar-deco-dot"></div>
                                <div class="avatar-deco avatar-deco-ring"></div>
                                ${moodBubbleHtml}
                                <div class="char-avatar-wrapper" id="char-avatar-box">
                                    <img src="${charImg}" alt="角色" class="char-avatar-img" id="char-avatar-img">
                                </div>
                            </div>
                            <div class="char-gender-toggle">
                                <button class="gender-btn ${genderM ? 'active' : ''}" data-gender="male" title="男生"><span>🧑</span></button>
                                <button class="gender-btn ${!genderM ? 'active' : ''}" data-gender="female" title="女生"><span>👩</span></button>
                            </div>
                        </div>
                        <div class="char-stats-area">
                            <div class="char-stats-full">
                                ${attrBarItems}
                            </div>
                        </div>
                    </div>
                    ${warningsHtml}
                    <div class="char-action-hint" id="char-action-hint-area">
                        <div class="start-action-circle-wrap start-action-circle-xl">
                            <button class="start-action-circle-btn start-action-circle-btn-xl touch-btn" id="btn-start-action" type="button">
                                <span class="start-action-circle-icon">🚀</span>
                                <span class="start-action-circle-text">开始<br>本月行动</span>
                            </button>
                            <div class="start-action-ring start-action-ring-xl"></div>
                        </div>
                    </div>
                    ${monthlyTargetHtml}
                </div>`;
        } else if (monthPhase === 3) {
            // Phase 3: 随机事件三选一
            contentHtml = `
                <div class="hero-action-prompt event-phase">
                    <div class="hero-action-title">🎲 命运抽牌</div>
                    <div class="hero-action-sub">3张命运牌已翻开，请选择1张面对...</div>
                </div>`;
        } else {
            // Phase 4+: 本月完成 — 角色居中，属性条在下方，底部结束本月按钮
            contentHtml = `
                <div class="hero-action-prompt char-status-panel char-layout-vertical">
                    <div class="char-profile-section char-profile-center">
                        <div class="char-avatar-area char-avatar-center">
                            <div class="char-avatar-scene">
                                <div class="avatar-deco avatar-deco-star">✦</div>
                                <div class="avatar-deco avatar-deco-dot"></div>
                                <div class="avatar-deco avatar-deco-ring"></div>
                                ${moodBubbleHtml}
                                <div class="char-avatar-wrapper" id="char-avatar-box">
                                    <img src="${charImg}" alt="角色" class="char-avatar-img" id="char-avatar-img">
                                </div>
                            </div>
                            <div class="char-gender-toggle">
                                <button class="gender-btn ${genderM ? 'active' : ''}" data-gender="male" title="男生"><span>🧑</span></button>
                                <button class="gender-btn ${!genderM ? 'active' : ''}" data-gender="female" title="女生"><span>👩</span></button>
                            </div>
                        </div>
                    </div>
                    ${warningsHtml}
                    <div class="char-action-hint done-phase-hint" id="char-action-hint-area">
                        <div class="hero-action-title">✅ 本月行动完成</div>
                        <button id="btn-end-month-inline" class="hero-end-week-btn touch-btn active:scale-95">
                            结束本月，进入结算 →
                        </button>
                    </div>
                    <div class="char-stats-area char-stats-bottom">
                        ${statsCollapsibleHtml}
                    </div>
                    ${monthlyTargetHtml}
                </div>`;
        }

        // 已解锁结局路线（Stage 4时用通知气泡样式展示）
        let endingBubbleHtml = '';
        if (data.stage.id === 4 && state.unlockedPreConditions.length > 0) {
            endingBubbleHtml = `
                <div class="ending-bubble">
                    <span class="text-xs">🎯 已解锁 <b>${state.unlockedPreConditions.length}</b> 条结局路线</span>
                    <span class="text-xs text-gray-400 ml-1">· 第9月后自动判定</span>
                </div>`;
        }

        panel.innerHTML = `${endingBubbleHtml}${contentHtml}`;

        // 绑定季度目标折叠/展开
        const targetToggle = panel.querySelector('[data-toggle-target]');
        if (targetToggle) {
            targetToggle.addEventListener('click', () => {
                const targetPanel = targetToggle.closest('.monthly-target-panel');
                if (targetPanel) {
                    targetPanel.classList.toggle('collapsed');
                }
            });
        }

        // 绑定属性条折叠/展开
        const statsToggle = panel.querySelector('[data-toggle-stats]');
        if (statsToggle) {
            statsToggle.addEventListener('click', () => {
                this.sfx.play('click');
                const collapsible = document.getElementById('char-stats-collapsible');
                if (collapsible) {
                    const isCollapsed = collapsible.classList.contains('collapsed');
                    collapsible.classList.toggle('collapsed');
                    const toggleLabel = statsToggle.querySelector('.attr-summary-toggle');
                    if (toggleLabel) {
                        toggleLabel.textContent = isCollapsed ? '▼ 收起' : '▶ 展开';
                    }
                }
            });
        }

        // Phase 1/2和Phase 4时隐藏header中重复的属性条（人物旁边已有完整属性条）
        const headerAttrBars = document.getElementById('attr-bars');
        if (headerAttrBars) {
            headerAttrBars.parentElement.style.display = (monthPhase === 2 || monthPhase >= 4) ? 'none' : '';
        }

        // 初始化角色图片（Phase 2和Phase 4时都需要绑定性别切换）
        if (monthPhase === 2 || monthPhase >= 4) {
            // 绑定性别切换
            panel.querySelectorAll('.gender-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    this.sfx.play('click');
                    this.engine.state.playerGender = btn.dataset.gender;
                    // 更新按钮状态
                    panel.querySelectorAll('.gender-btn').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    // 更新角色图片（如果有当前行动，切换到该行动对应性别的配图）
                    const avatarImg = document.getElementById('char-avatar-img');
                    if (avatarImg) avatarImg.src = this._getCharacterImage();
                });
            });
        }

        // 绑定结束月按钮
        const endMonthInlineBtn = document.getElementById('btn-end-month-inline');
        if (endMonthInlineBtn) {
            endMonthInlineBtn.addEventListener('click', () => {
                this.sfx.play('endweek');
                this.engine.endMonth();
            });
        }

        // 绑定圆形"开始本月行动"按钮（Phase 2时渲染）
        const circleBtn = document.getElementById('btn-start-action');
        if (circleBtn) {
            circleBtn.addEventListener('click', () => {
                this.sfx.play('click');
                const actions = this.engine.getAvailableActions();
                this._showActionPopup(actions);
            });
        }
    }

    // 紧凑危险提示（最多显示2个最紧急的）
    _renderDangerTagsCompact(state) {
        const dangers = [];
        const { health, anxiety, toughness, control, workHabit, savings } = state.attrs;
        // 只显示真正危险的属性（阈值更高）
        if (health <= 25) dangers.push({ icon: '❤️', label: '健康危险', cls: 'danger' });
        if (toughness <= 25) dangers.push({ icon: '🛡️', label: '钝感力低', cls: 'danger' });
        if (control <= 25) dangers.push({ icon: '🎯', label: '掌控力低', cls: 'danger' });
        if (anxiety >= 75) dangers.push({ icon: '🌀', label: '内耗爆表', cls: 'danger' });
        if (workHabit >= 75) dangers.push({ icon: '👔', label: '班味儿高', cls: 'danger' });
        // 存款余粮
        const actualExpense = this.engine.getMonthlyExpense();
        const runway = savings > 0 ? Math.floor(savings / actualExpense) : 0;
        if (runway <= 2) dangers.push({ icon: '💸', label: `余粮${runway}月`, cls: 'danger' });

        if (dangers.length === 0) return '';
        // 最多显示2个
        const show = dangers.slice(0, 2);
        return `<div class="hero-danger-row">${show.map(d =>
            `<span class="hero-danger-tag">${d.icon} ${d.label}</span>`
        ).join('')}</div>`;
    }

    // 阶段小目标（简洁一行提示）
    _renderStageGoalBrief(stage) {
        if (!stage) return '';
        if (stage.id >= 4) {
            return `<div class="stage-goal-brief stage-goal-final">
                <span class="text-xs">🏁 <b>终局阶段</b> — 积累结局前置条件，9月后自动判定结局</span>
            </div>`;
        }
        return `<div class="stage-goal-brief stage-goal-ok">
            <span class="text-xs">🎯 <b>${stage.name}</b> — ${stage.description}</span>
        </div>`;
    }

    // 行动提示：属性安全状态 + 存款余粮
    _renderActionHints(stage, state) {
        const hints = [];
        // 属性安全预警
        if (state.attrs.health < 30) hints.push(`<span class="action-hint-tag danger">❤️ 健康偏低</span>`);
        if (state.attrs.toughness < 30) hints.push(`<span class="action-hint-tag danger">🛡️ 钝感力偏低</span>`);
        if (state.attrs.control < 30) hints.push(`<span class="action-hint-tag danger">🎯 掌控力偏低</span>`);
        if (state.attrs.anxiety > 70) hints.push(`<span class="action-hint-tag danger">🌀 内耗偏高</span>`);
        if (state.attrs.workHabit > 70) hints.push(`<span class="action-hint-tag danger">👔 班味儿偏高</span>`);
        
        // 存款余粮计算
        const savings = state.attrs.savings;
        const actualExpense = this.engine.getMonthlyExpense();
        const runwayMonths = savings > 0 ? Math.floor(savings / actualExpense) : 0;
        const runwayCls = runwayMonths <= 2 ? 'danger' : runwayMonths <= 4 ? 'warn' : 'safe';
        const runwayIcon = runwayMonths <= 2 ? '🚨' : runwayMonths <= 4 ? '⚠️' : '💰';

        if (hints.length === 0 && runwayCls === 'safe') {
            return `<div class="action-hints-bar mt-2">
                <span class="action-hint-tag safe">✅ 属性全部安全</span>
                <span class="action-hint-tag ${runwayCls}">${runwayIcon} 余粮${runwayMonths}月</span>
            </div>`;
        }

        return `<div class="action-hints-bar mt-2">
            ${hints.join('')}
            <span class="action-hint-tag ${runwayCls}">${runwayIcon} 余粮${runwayMonths}月</span>
        </div>`;
    }

    // 增强版行动提示：属性安全状态 + 距离12月 + 存款余粮
    _renderActionHintsEnhanced(stage, state) {
        const hints = [];
        // 基于属性安全区间，提示需要关注的属性
        const { health, anxiety, toughness, control, workHabit } = state.attrs;
        
        // 正向属性低于安全线（30）预警
        if (health < 30) hints.push(`<span class="action-hint-tag danger">❤️ 健康偏低(${health})，注意休息</span>`);
        else if (health < 50) hints.push(`<span class="action-hint-tag warn">❤️ 健康一般(${health})</span>`);
        
        if (toughness < 30) hints.push(`<span class="action-hint-tag danger">🛡️ 钝感力偏低(${toughness})，注意社交</span>`);
        else if (toughness < 50) hints.push(`<span class="action-hint-tag warn">🛡️ 钝感力一般(${toughness})</span>`);
        
        if (control < 30) hints.push(`<span class="action-hint-tag danger">🎯 掌控力偏低(${control})，注意充电</span>`);
        else if (control < 50) hints.push(`<span class="action-hint-tag warn">🎯 掌控力一般(${control})</span>`);
        
        // 负向属性高于危险线预警
        if (anxiety > 70) hints.push(`<span class="action-hint-tag danger">🌀 内耗偏高(${anxiety})，注意放松</span>`);
        else if (anxiety > 50) hints.push(`<span class="action-hint-tag warn">🌀 内耗偏高(${anxiety})</span>`);
        
        if (workHabit > 70) hints.push(`<span class="action-hint-tag danger">👔 班味儿偏高(${workHabit})，注意放空</span>`);
        else if (workHabit > 50) hints.push(`<span class="action-hint-tag warn">👔 班味儿偏高(${workHabit})</span>`);

        // 3. 存款余粮计算
        const savings = state.attrs.savings;
        const actualExpense = this.engine.getMonthlyExpense();
        const runwayMonths = savings > 0 ? Math.floor(savings / actualExpense) : 0;
        const runwayCls = runwayMonths <= 2 ? 'danger' : runwayMonths <= 4 ? 'warn' : 'safe';
        const runwayIcon = runwayMonths <= 2 ? '🚨' : runwayMonths <= 4 ? '⚠️' : '💰';
        // 4. 距离12月还有多少个月
        const remainingMonths = Math.max(0, 12 - state.month);

        if (hints.length === 0) {
            hints.push(`<span class="action-hint-tag safe">✅ 全部属性安全，继续保持！</span>`);
        }

        return `
            <div class="action-hints-bar mt-1 mb-1">
                ${hints.join('')}
            </div>
            <div class="flex items-center justify-between mt-2 text-xs">
                <span class="action-hint-tag ${runwayCls}">${runwayIcon} 存款余粮：够用${runwayMonths}个月</span>
                <span class="action-hint-tag ${remainingMonths <= 3 ? 'danger' : 'safe'}">🏁 距离活过12月：还剩${remainingMonths}个月</span>
            </div>`;
    }

    // 考核告警条 - 已移除（生存模式无考核）
    _renderExamAlert(stage) {
        const alertBar = document.getElementById('exam-alert-bar');
        if (alertBar) {
            alertBar.classList.add('hidden');
            alertBar.innerHTML = '';
        }
    }

    getStageProgress() {
        const state = this.engine.getState();
        const stage = STAGES.find(s => s.months.includes(state.month));
        if (!stage) return 100;
        const idx = stage.months.indexOf(state.month);
        return ((idx + 1) / stage.months.length) * 100;
    }

    // ========== 行动面板（圆形按钮 + 弹出6行动） ==========
    renderActionPanel() {
        const container = document.getElementById('action-list');
        if (!container) return;
        const actions = this.engine.getAvailableActions();
        const state = this.engine.getState();

        // 本月行动完成时，行动面板隐藏
        if (state.monthPhase > 2 && !state.gameOver) {
            container.innerHTML = '';
            return;
        }

        // 非 monthPhase 2 时，行动面板隐藏（圆形按钮已集成到主面板中）
        if (state.monthPhase !== 2 || state.gameOver) {
            container.innerHTML = '';
            return;
        }

        // Phase 2: 隐藏旧的action-list容器（行动由圆形按钮弹出，事件绑定在renderGamePanel中完成）
        container.innerHTML = '';
    }

    // ========== 弹出6个固定行动的弹窗 ==========
    _showActionPopup(actions) {
        const actionEmojis = { rest: '💤', freelance: '💸', exercise: '🏃‍♀️', study: '📖', chill: '🌸', social: '💕' };
        const actionNames = { rest: '休息', freelance: '搞钱', exercise: '运动', study: '充电', chill: '放空', social: '社交' };

        const gridHtml = actions.map((action) => {
            const emoji = actionEmojis[action.id] || '⚡';
            const shortName = actionNames[action.id] || action.name;
            const topEffects = Object.entries(action.effects || {})
                .sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))
                .slice(0, 3)
                .map(([attr, delta]) => {
                    const config = ATTR_CONFIG[attr];
                    if (!config) return '';
                    const isGood = config.isNegative ? delta < 0 : delta > 0;
                    const sign = delta > 0 ? '+' : '';
                    const val = config.isMoney ? `${delta < 0 ? '−' : '+'}¥${Math.abs(delta).toLocaleString()}` : `${sign}${delta}`;
                    return `<span class="action-fx ${isGood ? 'good' : 'bad'}">${config.icon}${val}</span>`;
                }).join('');
            return `<button class="action-card-v2 touch-btn" data-action="${action.id}">
                <span class="action-card-emoji">${emoji}</span>
                <span class="action-card-name">${shortName}</span>
                <div class="action-card-fx">${topEffects}</div>
            </button>`;
        }).join('');

        // 创建全屏弹出层
        let overlay = document.getElementById('action-popup-overlay');
        if (overlay) overlay.remove();
        overlay = document.createElement('div');
        overlay.id = 'action-popup-overlay';
        overlay.className = 'action-popup-overlay';
        overlay.innerHTML = `
            <div class="action-popup-container">
                <div class="action-popup-header">
                    <span class="action-popup-title">🎯 选择本月行动</span>
                    <button class="action-popup-close touch-btn" id="action-popup-close">✕</button>
                </div>
                <div class="action-popup-hint">选择1个行动，消耗1次行动力</div>
                <div class="action-grid-v2" id="action-popup-grid">
                    ${gridHtml}
                </div>
            </div>`;
        document.body.appendChild(overlay);

        // 入场动画
        requestAnimationFrame(() => overlay.classList.add('show'));

        // 关闭按钮
        document.getElementById('action-popup-close').addEventListener('click', () => {
            this.sfx.play('click');
            overlay.classList.remove('show');
            setTimeout(() => overlay.remove(), 300);
        });

        // 点击蒙层关闭
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                this.sfx.play('click');
                overlay.classList.remove('show');
                setTimeout(() => overlay.remove(), 300);
            }
        });

        // 绑定行动卡片点击
        overlay.querySelectorAll('.action-card-v2').forEach(btn => {
            btn.addEventListener('click', () => {
                this.sfx.play('click');
                const actionId = btn.dataset.action;
                const action = FIXED_ACTIONS.find(a => a.id === actionId);
                if (!action) return;
                // 关闭弹出层
                overlay.classList.remove('show');
                setTimeout(() => overlay.remove(), 300);
                // 弹出行动确认弹窗
                this.showActionModal(action);
            });
        });
    }

    _getCharacterImage() {
        const actionImage = this.currentActionId && this._getActionCharImages()[this.currentActionId];
        return actionImage || `assets/optimized/char_${this.playerGender}.webp`;
    }

    // ========== 获取当前性别对应的行动角色图片映射 ==========
    _getActionCharImages() {
        const isFemale = this.playerGender === 'female';
        return {
            freelance: isFemale
                ? 'assets/optimized/action_freelance_f.webp'
                : 'assets/images/action_freelance_m.jpg',
            study: isFemale
                ? 'assets/images/action_study_f.jpg'
                : 'assets/images/action_study_m.jpg',
            chill: isFemale
                ? 'assets/images/action_chill_f.jpg'
                : 'assets/images/action_chill_m.jpg',
            social: isFemale
                ? 'assets/images/action_social_f.jpg'
                : 'assets/optimized/action_social_m.webp',
            exercise: isFemale
                ? 'assets/images/action_exercise_f.jpg'
                : 'assets/images/action_exercise_m.jpg',
            rest: isFemale
                ? 'assets/optimized/action_rest_f.webp'
                : 'assets/optimized/action_rest_m.webp'
        };
    }

    // ========== 固定行动弹窗（确认执行 + 效果预览） ==========
    showActionModal(action) {
        const modal = document.getElementById('modal-action');
        const content = document.getElementById('action-modal-content');
        if (!modal || !content) return;

        const state = this.engine.getState();
        const title = action.actionTitle || action.name;
        const flavor = action.flavorText || '';
        const img = this._getActionCharImages()[action.id] || action.sceneImg || '';

        // 生成效果预览
        const fxHtml = Object.entries(action.effects || {}).map(([attr, delta]) => {
            const config = ATTR_CONFIG[attr];
            if (!config) return '';
            const isGood = config.isNegative ? delta < 0 : delta > 0;
            const sign = delta > 0 ? '+' : '';
            const val = config.isMoney ? `${delta < 0 ? '−' : '+'}¥${Math.abs(delta).toLocaleString()}` : `${sign}${delta}`;
            return `<div class="act-modal-fx-item ${isGood ? 'good' : 'bad'}">
                <span class="act-modal-fx-icon">${config.icon}</span>
                <span class="act-modal-fx-name">${config.name}</span>
                <span class="act-modal-fx-val">${val}</span>
            </div>`;
        }).join('');

        content.innerHTML = `
            <div class="act-modal-container">
                <div class="act-modal-hero">
                    <img src="${img}" alt="${title}" class="act-modal-img" />
                    <div class="act-modal-hero-overlay">
                        <h3 class="act-modal-title">${title}</h3>
                    </div>
                </div>
                <div class="act-modal-badge">
                    <span class="act-modal-badge-dot"></span>
                    <span>本月行动 · 消耗1次行动力</span>
                </div>
                ${flavor ? `<p class="act-modal-flavor">${flavor}</p>` : ''}
                <div class="act-modal-fx-section">
                    <p class="act-modal-fx-label">📊 预计效果</p>
                    <div class="act-modal-fx-grid">${fxHtml}</div>
                    ${this._renderMonthlyBill(Math.max(0, state.attrs.savings + (action.effects?.savings ?? 0)))}
                </div>
                <div class="act-modal-btns">
                    <button class="act-modal-btn-confirm touch-btn" id="act-confirm-btn">✅ 确认执行</button>
                    <button class="act-modal-btn-cancel touch-btn" id="act-cancel-btn">返回</button>
                </div>
            </div>`;

        modal.classList.remove('hidden');

        // 确认执行
        document.getElementById('act-confirm-btn').addEventListener('click', () => {
            this.sfx.play('select');
            // 记录当前执行的行动ID（用于角色页面持久化显示行动配图）
            this.currentActionId = action.id;
            // 切换角色图片
            const avatarImg = document.getElementById('char-avatar-img');
            if (avatarImg) {
                avatarImg.style.transition = 'opacity 0.3s ease';
                avatarImg.style.opacity = '0';
                setTimeout(() => {
                    avatarImg.src = this._getCharacterImage();
                    avatarImg.style.opacity = '1';
                }, 300);
            }
            // 角色弹跳动画
            const avatarBox = document.getElementById('char-avatar-box');
            if (avatarBox) {
                avatarBox.classList.add('avatar-bounce');
                setTimeout(() => avatarBox.classList.remove('avatar-bounce'), 600);
            }
            // 高亮选中的行动卡片
            const container = document.getElementById('action-list');
            if (container) {
                const selectedBtn = container.querySelector(`[data-action="${action.id}"]`);
                if (selectedBtn) {
                    selectedBtn.classList.add('action-card-active');
                    container.querySelectorAll('.action-card-v2').forEach(b => {
                        if (b !== selectedBtn) b.classList.add('action-card-dimmed');
                        b.disabled = true;
                    });
                }
            }
            // 关闭弹窗并执行行动
            this.hideModal('modal-action');
            setTimeout(() => {
                this.engine.doFixedAction(action.id);
            }, 300);
        });

        // 取消返回
        document.getElementById('act-cancel-btn').addEventListener('click', () => {
            this.sfx.play('click');
            this.hideModal('modal-action');
        });
    }

    // ========== [v39.0] 三选一事件候选卡牌展示 ==========
    showEventCandidatesPanel(candidates) {
        const modal = document.getElementById('modal-event');
        const content = document.getElementById('event-content');

        // [BUG FIX] 防止竞态条件：重置弹窗状态，确保动画定时器已清理
        if (this._eventCardAnimations) {
            this._eventCardAnimations.forEach(id => clearTimeout(id));
        }
        this._eventCardAnimations = [];
        // 强制重置弹窗为可见状态
        modal.classList.remove('hidden');
        modal.style.opacity = '';
        modal.style.transition = '';

        this.sfx.play('click');

        // 事件链结局事件的所有前缀列表（与 gameEngine 中 CHAIN_EVENT_PREFIXES 保持一致）
        const CHAIN_EVENT_PREFIXES = ['tc','tb','ob','cm','stk','rk','nm','su','ml','grad','civil','ps','rel','pet','gb'];

        // 检测某个事件是否与结局相关
        const isEndingRelated = (evt) => {
            // 1. 事件ID前缀匹配事件链前缀
            if (evt.id && CHAIN_EVENT_PREFIXES.some(prefix => evt.id.startsWith(prefix))) return true;
            // 2. 事件选项中包含 triggerPre / triggerVictory / triggerFail
            if (evt.choices && evt.choices.some(c => c.triggerPre || c.triggerVictory || c.triggerFail)) return true;
            return false;
        };

        // 提取每个事件的摘要信息用于卡牌展示
        const cardEmojis = ['🃏', '🎴', '🀄'];
        const cardColors = [
            'event-card-violet',
            'event-card-amber',
            'event-card-emerald'
        ];

        const cardsHtml = candidates.map((evt, i) => {
            // 优先显示 eventTitle，没有则显示"命运牌"
            const title = evt.eventTitle || '未知命运';
            const endingRelated = isEndingRelated(evt);
            const endingClass = endingRelated ? ' event-candidate-ending' : '';
            const endingBadge = endingRelated
                ? '<span class="event-candidate-ending-badge">🔮 结局相关</span>'
                : '';
            
            return `
                <div class="event-candidate-card ${cardColors[i]}${endingClass} touch-btn" data-candidate="${i}">
                    <div class="event-candidate-header">
                        <span class="event-candidate-emoji">${cardEmojis[i]}</span>
                        <span class="event-candidate-num">命运牌 ${['1️⃣', '2️⃣', '3️⃣'][i]}</span>
                        ${endingBadge}
                    </div>
                    <div class="event-candidate-preview">
                        <p class="event-candidate-title" style="font-size:1.05rem;font-weight:600;text-align:center;margin:0.5rem 0;">${title}</p>
                    </div>
                    <div class="event-candidate-action">
                        <span>${endingRelated ? '✨ 点击选择 →' : '点击选择 →'}</span>
                    </div>
                </div>`;
        }).join('');

        content.innerHTML = `
            <div class="event-candidates-container">
                <div class="event-candidates-header">
                    <span class="event-candidates-icon">🎲</span>
                    <h3 class="event-candidates-title">命运抽牌</h3>
                    <p class="event-candidates-sub">命运为你翻开了${candidates.length}张牌，请选择1张面对</p>
                </div>
                <div class="event-candidates-cards">
                    ${cardsHtml}
                </div>
                <div class="event-candidates-tip">
                    <span>💡 未选择的事件不会消失，后续月份可能再次出现</span>
                </div>
            </div>`;

        modal.classList.remove('hidden');

        // 卡牌入场动画：依次延迟出现
        const cards = content.querySelectorAll('.event-candidate-card');
        cards.forEach((card, i) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px) scale(0.9)';
            const animId = setTimeout(() => {
                card.style.transition = 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0) scale(1)';
            }, 200 + i * 150);
            this._eventCardAnimations.push(animId);
        });

        // 绑定点击事件
        cards.forEach(card => {
            card.addEventListener('click', () => {
                this.sfx.play('select');
                const idx = parseInt(card.dataset.candidate);

                // 选中动画：选中的卡牌放大高亮，其他缩小淡出
                cards.forEach((c, ci) => {
                    if (ci === idx) {
                        c.classList.add('event-candidate-selected');
                        c.style.transform = 'scale(1.05)';
                    } else {
                        c.classList.add('event-candidate-dimmed');
                        c.style.transform = 'scale(0.85)';
                        c.style.opacity = '0.3';
                    }
                    c.style.pointerEvents = 'none'; // 禁止重复点击
                });

                // 延迟后关闭卡牌面板，触发引擎选择
                setTimeout(() => {
                    modal.classList.add('hidden');
                    this.engine.selectEventCandidate(idx);
                }, 600);
            });
        });
    }

    // ========== 事件弹窗（打字机+手机消息风格+悬停预览） ==========
    async showEventModal(event, isFixed, isThreshold = false, isHuabei = false) {
        const modal = document.getElementById('modal-event');
        const content = document.getElementById('event-content');

        let badgeColor, badgeIcon, badgeText;
        if (isHuabei) {
            badgeColor = 'bg-red-100 text-red-700';
            badgeIcon = '💳';
            badgeText = '紧急事件 · 花呗借钱（不消耗行动）';
        } else if (isThreshold) {
            const isReward = event.isReward;
            badgeColor = isReward ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700';
            badgeIcon = isReward ? '🏆' : '⚠️';
            const attrLabel = event.triggerAttrIcon && event.triggerAttrName
                ? `${event.triggerAttrIcon}${event.triggerAttrName}` : '属性';
            // 根据属性方向生成准确的动词：正向属性(>=)用"达到/跌至"，反向属性(<=)用"降至/飙升至"
            const isNegativeAttr = event.triggerOp === '<=' && isReward || event.triggerOp === '>=' && !isReward;
            badgeText = isReward
                ? (isNegativeAttr
                    ? `${attrLabel}降至${event.triggerThreshold || ''}以下！奖励事件（不消耗行动）`
                    : `${attrLabel}达到${event.triggerThreshold || ''}！奖励事件（不消耗行动）`)
                : (isNegativeAttr
                    ? `${attrLabel}飙升至${event.triggerThreshold || ''}！惩罚事件（不消耗行动）`
                    : `${attrLabel}跌至${event.triggerAttrValue || ''}！惩罚事件（不消耗行动）`);
        } else if (isFixed) {
            badgeColor = 'bg-amber-100 text-amber-700';
            badgeIcon = '📢';
            badgeText = '特殊事件';
        } else if (event.isFirstDayEvent) {
            badgeColor = 'bg-gradient-to-r from-violet-100 to-pink-100 text-violet-700';
            badgeIcon = '🎬';
            badgeText = '裸辞第一天 · 随机事件（不消耗行动）';
        } else {
            badgeColor = 'bg-violet-100 text-violet-700';
            badgeIcon = '🎲';
            badgeText = '随机事件';
        }

        // ========== 固定事件增强弹窗 ==========
        if (isFixed && event.sceneImg) {
            const state = this.engine.getState();
            const monthLabel = `第${state.month}个月`;
            const eventTitle = event.eventTitle || '📢 月度事件';
            const flavorText = event.flavorText || '';

            // 生成选项效果预览HTML（随机顺序展示）
            const fixedIndices = event.choices.map((_, i) => i);
            if (fixedIndices.length === 2 && Math.random() < 0.5) {
                fixedIndices.reverse();
            } else if (fixedIndices.length > 2) {
                for (let k = fixedIndices.length - 1; k > 0; k--) {
                    const j = Math.floor(Math.random() * (k + 1));
                    [fixedIndices[k], fixedIndices[j]] = [fixedIndices[j], fixedIndices[k]];
                }
            }
            const choicesWithPreview = fixedIndices.map((origIdx, displayIdx) => {
                const choice = event.choices[origIdx];
                const fxHtml = Object.entries(choice.effects || {}).map(([attr, delta]) => {
                    const config = ATTR_CONFIG[attr];
                    if (!config) return '';
                    const isGood = config.isNegative ? delta < 0 : delta > 0;
                    const sign = delta > 0 ? '+' : '';
                    const val = config.isMoney ? `${sign}${delta.toLocaleString()}` : `${sign}${delta}`;
                    return `<span class="fixed-fx-tag ${isGood ? 'good' : 'bad'}">${config.icon}${val}</span>`;
                }).join('');
                const specialHtml = choice.special ? `<div class="fixed-choice-special">✨ ${choice.special}</div>` : '';
                return `<button class="fixed-choice-btn touch-btn" data-choice="${origIdx}">
                    <div class="fixed-choice-text"><span class="fixed-choice-num">${displayIdx + 1}</span>${escapeHtml(choice.text)}</div>
                    <div class="fixed-choice-fx">${fxHtml}</div>
                    ${specialHtml}
                </button>`;
            }).join('');

            content.innerHTML = `
                <div class="fixed-event-container">
                    <div class="fixed-event-hero">
                        <img src="${event.sceneImg}" alt="场景" class="fixed-event-img" onerror="this.parentElement.style.display='none'" />
                        <div class="fixed-event-overlay">
                            <span class="fixed-event-month">${monthLabel}</span>
                            <h3 class="fixed-event-title">${eventTitle}</h3>
                        </div>
                    </div>
                    <div class="fixed-event-badge">
                        <span class="fixed-badge-dot"></span>
                        <span>特殊事件</span>
                    </div>
                    ${flavorText ? `<p class="fixed-event-flavor">${flavorText}</p>` : ''}
                    <div class="event-scene-card" style="margin:0 0.75rem">
                        <div class="event-scene-label"><span class="event-scene-icon">📖</span>当前场景</div>
                        <p class="text-sm leading-relaxed" id="event-bg-text"></p>
                    </div>
                    <div class="event-dialog-card" style="margin:0 0.75rem">
                        <div class="event-dialog-header">
                            <span class="event-dialog-avatar">${event.dialog.speaker === '内心OS' ? '💭' : '🗣️'}</span>
                            <span class="event-dialog-speaker">${event.dialog.speaker}</span>
                        </div>
                        <div class="event-dialog-bubble">
                            <p class="text-sm leading-relaxed" id="event-dialog-text"></p>
                        </div>
                    </div>
                    <div class="fixed-event-choices" id="event-choices-area" style="opacity:0;transition:opacity 0.4s">
                        <p class="fixed-choices-label">【请选择应对方式】</p>
                        ${choicesWithPreview}
                    </div>
                </div>`;
        } else {
            // ========== 原有弹窗逻辑（随机事件/阈值事件/花呗事件） ==========
            content.innerHTML = `
                <span class="inline-block px-2.5 py-1 ${badgeColor} text-xs rounded-full mb-2 font-bold">${badgeIcon} ${badgeText}</span>
                ${isThreshold ? `<div class="p-2.5 mb-2 rounded-xl text-center" style="background:${event.isReward ? 'linear-gradient(135deg, rgba(245,158,11,0.08), rgba(234,179,8,0.12))' : 'linear-gradient(135deg, rgba(239,68,68,0.08), rgba(220,38,38,0.12))'};border:1px solid ${event.isReward ? 'rgba(245,158,11,0.25)' : 'rgba(239,68,68,0.25)'}">
                    <span class="text-2xl block mb-1">${event.isReward ? '🏆' : '⚠️'}</span>
                    <p class="text-xs font-bold ${event.isReward ? 'text-amber-600' : 'text-red-600'}">${event.isReward
                        ? (event.triggerOp === '<='
                            ? `${event.triggerAttrIcon || ''} ${event.triggerAttrName || '属性'}降至 ${event.triggerThreshold || ''} 以下！当前：${event.triggerAttrValue || ''}`
                            : `${event.triggerAttrIcon || ''} ${event.triggerAttrName || '属性'}达到 ${event.triggerThreshold || ''}！当前：${event.triggerAttrValue || ''}`)
                        : (event.triggerOp === '>='
                            ? `${event.triggerAttrIcon || ''} ${event.triggerAttrName || '属性'}飙升至 ${event.triggerAttrValue || ''}！（危险阈值：${event.triggerThreshold || ''}）`
                            : `${event.triggerAttrIcon || ''} ${event.triggerAttrName || '属性'}跌至 ${event.triggerAttrValue || ''}！（危险阈值：${event.triggerThreshold || ''}）`)}</p>
                    <p class="text-xs mt-1 ${event.isReward ? 'text-amber-500' : 'text-red-500'}" style="opacity:0.8">${event.isReward ? '因为你的出色表现，触发了特殊奖励事件！' : '你的状态亮起了红灯，触发了警告事件！'}</p>
                </div>` : ''}
                ${event.eventTitle ? `<div style="text-align:center;margin:0.4rem 0 0.2rem;font-size:1.05rem;font-weight:700;color:#374151;">${event.eventTitle}</div>` : ''}
                <div class="pixel-art-container" id="pixel-art-slot"></div>
                <div class="event-scene-card"${isThreshold && !event.isReward ? ' style="border-color:rgba(239,68,68,0.2)"' : ''}>
                    <div class="event-scene-label"><span class="event-scene-icon">📖</span>当前场景</div>
                    <p class="text-sm leading-relaxed" id="event-bg-text"></p>
                </div>
                <div class="event-dialog-card">
                    <div class="event-dialog-header">
                        <span class="event-dialog-avatar">${event.dialog.speaker === '内心OS' ? '💭' : '🗣️'}</span>
                        <span class="event-dialog-speaker">${event.dialog.speaker}</span>
                    </div>
                    <div class="event-dialog-bubble">
                        <p class="text-sm leading-relaxed" id="event-dialog-text"></p>
                    </div>
                </div>
                <div class="mt-3 mb-1" id="event-choices-area" style="opacity:0;transition:opacity 0.4s">
                    <p class="text-sm font-bold text-gray-600 mb-2">【请选择应对方式】</p>
                    <div class="space-y-2.5" id="event-choices-list">
                        ${(() => {
                            const indices = event.choices.map((_, i) => i);
                            if (indices.length === 2 && Math.random() < 0.5) {
                                indices.reverse();
                            } else if (indices.length > 2) {
                                for (let k = indices.length - 1; k > 0; k--) {
                                    const j = Math.floor(Math.random() * (k + 1));
                                    [indices[k], indices[j]] = [indices[j], indices[k]];
                                }
                            }
                            return indices.map((origIdx, displayIdx) => `
                                <button class="choice-btn touch-btn" data-choice="${origIdx}">
                                    <div><span class="text-violet-600 font-bold">${displayIdx + 1}.</span> ${event.choices[origIdx].text}</div>
                                </button>
                            `).join('');
                        })()}
                    </div>
                </div>`;
        }

        modal.classList.remove('hidden');

        // 生成场景配图并插入（仅非固定事件增强模式时）
        if (!(isFixed && event.sceneImg)) {
            try {
                const pixelSlot = document.getElementById('pixel-art-slot');
                if (pixelSlot) {
                    const sceneElement = generatePixelArt(event);
                    if (sceneElement) {
                        pixelSlot.appendChild(sceneElement);
                    } else {
                        // 匹配不上场景图时隐藏容器，只显示文字
                        pixelSlot.style.display = 'none';
                    }
                }
            } catch (e) {
                console.warn('场景配图生成失败:', e);
            }
        }

        // 打字机效果 - 背景和对话分段展示
        const bgEl = document.getElementById('event-bg-text');
        const dialogEl = document.getElementById('event-dialog-text');
        const choicesArea = document.getElementById('event-choices-area');

        // 先打背景文字
        await this.typewriter.type(bgEl, event.background, 22);
        // 再打对话文字
        const dialogText = `"${event.dialog.content}"`;
        await this.typewriter.type(dialogEl, dialogText, 22);

        // 显示选项
        choicesArea.style.opacity = '1';

        // 绑定选项点击（支持固定事件和普通事件两种按钮类名）
        content.querySelectorAll('.choice-btn, .fixed-choice-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.sfx.play('select');
                const idx = parseInt(btn.dataset.choice);
                // [v16.0] 花呗事件走专门的处理方法
                if (event.isHuabei) {
                    this.engine.resolveHuabeiEvent(idx);
                } else {
                    this.engine.chooseEventOption(event, idx);
                }
            });
        });
    }

    // ========== 结算弹窗 ==========
    showSettlementModal(data) {
        const modal = document.getElementById('modal-settlement');
        const content = document.getElementById('settlement-content');
        const state = this.engine.getState();
        
        // [BUG FIX] 计算并展示月度固定支出
        const actualExpense = this.engine.getCurrentMonthExpense();
        
        // 计算每个属性的月度总变化（含生活支出+联动变化）
        const totalChanges = {};
        // 先加联动变化
        for (const [attr, delta] of Object.entries(data.changes)) {
            totalChanges[attr] = (totalChanges[attr] || 0) + delta;
        }
        // 存款还要扣月度支出
        totalChanges.savings = (totalChanges.savings || 0) - actualExpense;

        let changesHtml = '';
        for (const [attr, delta] of Object.entries(data.changes)) {
            if (delta === 0) continue;
            const config = ATTR_CONFIG[attr];
            const isGood = config.isNegative ? delta < 0 : delta > 0;
            changesHtml += `<div class="settle-item">
                <span>${config.icon} ${config.name}</span>
                <span class="${isGood ? 'text-emerald-600' : 'text-red-500'} font-bold">${delta > 0 ? '+' : ''}${config.isMoney ? delta.toLocaleString() : delta}</span>
            </div>`;
        }

        // 构建属性总览（带变化量）
        const attrOverviewHtml = Object.entries(ATTR_CONFIG).map(([key, config]) => {
            const val = state.attrs[key];
            const change = totalChanges[key] || 0;
            const isWarning = config.isNegative ? val > 70 : val < 30;
            
            // 变化量显示
            const changeSign = change > 0 ? '+' : '';
            const changeDisplay = change !== 0 
                ? `<span class="text-xs font-bold ${(config.isNegative ? change < 0 : change > 0) ? 'text-emerald-500' : 'text-red-400'}" style="margin-left:4px">${changeSign}${config.isMoney ? change.toLocaleString() : change}</span>` 
                : '';

            // 安全距离提示
            let safetyHtml = '';
            if (!config.isMoney) {
                if (config.isNegative) {
                    // 负向属性：越低越好
                    if (val >= 80) safetyHtml = `<span class="text-xs text-red-500 font-bold" style="font-size:0.6rem">⚠️ 危险区域！</span>`;
                    else if (val >= 60) safetyHtml = `<span class="text-xs text-amber-500" style="font-size:0.6rem">⚠️ 偏高</span>`;
                    else safetyHtml = `<span class="text-xs text-emerald-500" style="font-size:0.6rem">✅ 安全</span>`;
                } else {
                    // 正向属性：越高越好
                    if (val <= 20) safetyHtml = `<span class="text-xs text-red-500 font-bold" style="font-size:0.6rem">⚠️ 危险区域！</span>`;
                    else if (val <= 40) safetyHtml = `<span class="text-xs text-amber-500" style="font-size:0.6rem">⚠️ 偏低</span>`;
                    else safetyHtml = `<span class="text-xs text-emerald-500" style="font-size:0.6rem">✅ 安全</span>`;
                }
            }

            return `<div class="settle-item" style="flex-wrap:wrap;gap:2px">
                <div class="flex items-center gap-1">
                    <span class="text-sm">${config.icon} ${config.name}</span>
                    ${changeDisplay}
                </div>
                <div class="flex flex-col items-end">
                    <span class="text-sm font-bold ${isWarning ? 'text-red-500' : 'text-gray-800'}">${config.isMoney ? '¥' + val.toLocaleString() : val}</span>
                    ${safetyHtml}
                </div>
            </div>`;
        }).join('');

        // 存款余粮计算
        const savings = state.attrs.savings;
        const runwayMonths = savings > 0 ? Math.floor(savings / actualExpense) : 0;
        const runwayColor = runwayMonths <= 2 ? 'text-red-500' : runwayMonths <= 4 ? 'text-amber-500' : 'text-emerald-600';

        content.innerHTML = `
            <div class="text-center mb-4">
                <span class="text-4xl">📊</span>
                <h3 class="text-xl font-bold mt-2">月度结算报告</h3>
                <p class="text-xs text-gray-400 mb-2">第${state.month}个月自动结算</p>
            </div>
            <div class="glass-card p-4 mb-4" style="border-color:rgba(245,158,11,0.2)">
                <p class="text-xs text-amber-600 mb-2">💸 月度固定生活支出：</p>
                <div class="settle-item">
                    <span class="text-sm">🏠 房租+水电+社保+饮食</span>
                    <span class="text-sm font-bold text-red-500">-¥${actualExpense.toLocaleString()}</span>
                </div>
                ${modifier > 0 ? `<p class="text-xs text-emerald-600 mt-1">✨ 已通过省钱技能节省${modifier}%支出</p>` : ''}
                <div class="settle-item mt-1" style="border-top:1px dashed rgba(200,195,220,0.3);padding-top:6px">
                    <span class="text-xs text-gray-500">💰 存款状况</span>
                    <span class="text-xs font-bold ${runwayColor}">还能撑约${runwayMonths}个月</span>
                </div>
            </div>
            ${changesHtml ? `
                <div class="glass-card p-4 mb-4">
                    <p class="text-xs text-gray-400 mb-2">📉 联动增减效果：</p>
                    ${changesHtml}
                </div>` : '<p class="text-sm text-emerald-600 text-center mb-4">✅ 本月无联动扣减，状态良好！</p>'}
            <div class="glass-card p-4 mb-4">
                <p class="text-xs text-gray-400 mb-2">📋 属性总览 <span class="text-violet-400">（含本月变化）</span></p>
                ${attrOverviewHtml}
            </div>
            ${this._renderReviewWarningInSettlement(state)}
            <button class="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold transition-all glow-btn touch-btn active:scale-95" id="btn-close-settlement">
                确认，继续前进 →
            </button>`;

        // [体验优化 v5] 检测致命属性，在弹窗中显示警告
        const dangerAttrs = [];
        if (state.attrs.savings <= 0) dangerAttrs.push('💸 存款已归零');
        if (state.attrs.health <= 0) dangerAttrs.push('🏥 健康度已归零');
        if (state.attrs.toughness <= 0) dangerAttrs.push('😭 钝感力已归零');
        if (state.attrs.anxiety >= 100) dangerAttrs.push('🌀 精神内耗已爆表');
        if (state.attrs.control <= 0) dangerAttrs.push('🫠 掌控力已归零');
        if (state.attrs.workHabit >= 100) dangerAttrs.push('👔 班味儿已拉满');
        
        if (dangerAttrs.length > 0) {
            const warningDiv = document.createElement('div');
            warningDiv.className = 'glass-card p-3 mb-4 text-center';
            warningDiv.style.borderColor = 'rgba(239,68,68,0.3)';
            warningDiv.style.animation = 'shake 0.5s ease-in-out';
            warningDiv.innerHTML = `
                <p class="text-sm font-bold text-red-500 mb-1">⚠️ 危险警告</p>
                ${dangerAttrs.map(d => `<p class="text-xs text-red-500">${d}</p>`).join('')}
                <p class="text-xs text-red-400 mt-2 font-bold">继续将触发游戏结束！</p>`;
            const btn = document.getElementById('btn-close-settlement');
            btn.parentNode.insertBefore(warningDiv, btn);
            btn.textContent = '😰 硬着头皮继续...';
            btn.className = btn.className.replace('from-purple-600 to-pink-600', 'from-red-600 to-orange-600');
        }
        modal.classList.remove('hidden');
        this.sfx.play('endweek');
        document.getElementById('btn-close-settlement').addEventListener('click', () => {
            this.sfx.play('click');
            this.hideModal('modal-settlement');
            // [BUG FIX] 结算弹窗关闭后继续后续流程（进入下月）
            setTimeout(() => {
                this.engine.continueAfterSettlement();
            }, 300);
        });
    }

    // [v34.0] 在结算弹窗中渲染季度复盘预警
    _renderReviewWarningInSettlement(state) {
        const review = MONTHLY_REVIEW.find(r => r.month === state.month);
        if (!review) return '';

        const failedTargets = review.targets.filter(t => {
            const val = state.attrs[t.attr];
            if (t.op === '>=') return val < t.value;
            if (t.op === '<=') return val > t.value;
            return false;
        });
        const passCount = review.targets.length - failedTargets.length;
        const allPassed = failedTargets.length === 0;

        if (allPassed) {
            return `<div class="glass-card p-3 mb-4" style="border-color:rgba(16,185,129,0.3);background:linear-gradient(135deg,rgba(16,185,129,0.05),rgba(52,211,153,0.08))">
                <p class="text-xs font-bold text-emerald-600 mb-1">📋 季度复盘预览</p>
                <p class="text-xs text-emerald-600">✅ 所有指标达标！关闭结算后将进入季度复盘领取奖励 🎁</p>
            </div>`;
        }

        const failedHtml = failedTargets.map(t => {
            const cfg = ATTR_CONFIG[t.attr];
            const icon = cfg ? cfg.icon : '📊';
            const val = state.attrs[t.attr];
            const isMoney = cfg?.isMoney;
            const displayVal = isMoney ? `¥${val.toLocaleString()}` : val;
            return `<div class="flex items-center justify-between text-xs py-1">
                <span>${icon} ${t.label}</span>
                <span class="font-bold text-red-500">当前：${displayVal} ❌</span>
            </div>`;
        }).join('');

        return `<div class="glass-card p-3 mb-4" style="border-color:rgba(239,68,68,0.3);background:linear-gradient(135deg,rgba(239,68,68,0.05),rgba(220,38,38,0.08));animation:shake 0.5s ease-in-out">
            <p class="text-xs font-bold text-red-600 mb-1">⚠️ 季度复盘预警 — ${passCount}/${review.targets.length} 项达标</p>
            <p class="text-xs text-red-500 mb-2">关闭结算后将进入季度复盘，以下指标<b>不达标将直接结束游戏</b>！</p>
            ${failedHtml}
        </div>`;
    }

    // ========== 季度复盘弹窗（v34.0 改版） ==========
    showReviewModal(data) {
        const modal = document.getElementById('modal-review');
        const content = document.getElementById('review-content');
        if (!modal || !content) return;

        const { review, results, allPassed, month } = data;
        const passCount = results.filter(r => r.passed).length;
        const totalCount = results.length;

        // 通过/不通过的整体状态
        const statusIcon = allPassed ? '✅' : '❌';
        const statusText = allPassed ? '全部达标！' : '未达标';
        const statusColor = allPassed ? 'text-emerald-600' : 'text-red-500';
        const statusBg = allPassed
            ? 'linear-gradient(135deg, rgba(16,185,129,0.08), rgba(52,211,153,0.12))'
            : 'linear-gradient(135deg, rgba(239,68,68,0.08), rgba(220,38,38,0.12))';
        const statusBorder = allPassed ? 'rgba(16,185,129,0.25)' : 'rgba(239,68,68,0.25)';

        // 渲染每个目标的检查结果
        const targetResultsHtml = results.map(r => {
            const config = ATTR_CONFIG[r.attr];
            const icon = config ? config.icon : '📊';
            const name = config ? config.name : r.attr;
            const isMoney = config?.isMoney;
            const displayVal = isMoney ? `¥${r.currentValue.toLocaleString()}` : r.currentValue;
            const targetVal = isMoney ? `¥${r.value.toLocaleString()}` : r.value;
            const passIcon = r.passed ? '✅' : '❌';
            const passClass = r.passed ? 'review-target-pass' : 'review-target-fail';

            // 计算差距
            let gapText = '';
            if (!r.passed) {
                if (r.op === '>=' || r.op === '>') {
                    const gap = r.value - r.currentValue;
                    gapText = `<span class="review-target-gap">差 ${isMoney ? '¥' + gap.toLocaleString() : gap}</span>`;
                } else {
                    const gap = r.currentValue - r.value;
                    gapText = `<span class="review-target-gap">超出 ${isMoney ? '¥' + gap.toLocaleString() : gap}</span>`;
                }
            }

            return `<div class="review-target-item ${passClass}">
                <div class="review-target-left">
                    <span class="review-target-icon">${icon}</span>
                    <span class="review-target-name">${name}</span>
                </div>
                <div class="review-target-right">
                    <span class="review-target-current">${displayVal}</span>
                    <span class="review-target-separator">/</span>
                    <span class="review-target-goal">${r.label}</span>
                    <span class="review-target-status">${passIcon}</span>
                </div>
                ${gapText}
            </div>`;
        }).join('');

        // 下一季度预告（如果达标了）
        let nextMonthPreview = '';
        if (allPassed) {
            const quarterMonths = [3, 6, 9];
            const nextQuarter = quarterMonths.find(m => m > month);
            const nextReview = nextQuarter ? MONTHLY_REVIEW.find(r => r.month === nextQuarter) : null;
            if (nextReview) {
                const nextQuarterNameMap = { 3: '第一季度', 6: '第二季度', 9: '第三季度' };
                const nextQuarterName = nextQuarterNameMap[nextQuarter] || `第${Math.ceil(nextQuarter / 3)}季度`;
                nextMonthPreview = `
                    <div class="review-next-month">
                        <div class="review-next-title">📋 ${nextQuarterName}目标</div>
                        <div class="review-next-subtitle">${nextReview.subtitle}</div>
                        <div class="review-next-targets">
                            ${nextReview.targets.map(t => {
                                const cfg = ATTR_CONFIG[t.attr];
                                return `<span class="review-next-tag">${cfg ? cfg.icon : ''} ${t.label}</span>`;
                            }).join('')}
                        </div>
                    </div>`;
            }
        }

        content.innerHTML = `
            <div class="review-container">
                <div class="review-header">
                    <span class="review-header-emoji">${allPassed ? '🎉' : '💀'}</span>
                    <h3 class="review-header-title">${review.title}</h3>
                    <p class="review-header-subtitle">${review.subtitle}</p>
                </div>

                <div class="review-status-banner" style="background:${statusBg};border-color:${statusBorder}">
                    <span class="review-status-icon">${statusIcon}</span>
                    <div class="review-status-text">
                        <span class="review-status-main ${statusColor}">${statusText}</span>
                        <span class="review-status-sub">${passCount}/${totalCount} 项达标</span>
                    </div>
                    <div class="review-status-progress">
                        <div class="review-status-progress-inner ${allPassed ? 'bg-emerald-500' : 'bg-red-500'}" style="width:${(passCount / totalCount) * 100}%"></div>
                    </div>
                </div>

                <p class="review-description">${review.description}</p>

                <div class="review-targets-section">
                    <p class="review-targets-label">📊 属性考核项</p>
                    ${targetResultsHtml}
                </div>

                ${allPassed ? `
                    <div class="review-reward-section">
                        <span class="review-reward-icon">🎁</span>
                        <div class="review-reward-text">
                            <span class="review-reward-title">达标奖励</span>
                            <span class="review-reward-detail">${review.rewardText}</span>
                        </div>
                    </div>
                    ${nextMonthPreview}
                ` : `
                    <div class="review-fail-section">
                        <span class="review-fail-icon">💀</span>
                        <p class="review-fail-text">${review.failText}</p>
                        <p class="review-fail-hint">季度复盘不达标，游戏结束！</p>
                    </div>
                `}

                <button class="review-btn touch-btn ${allPassed ? 'review-btn-pass' : 'review-btn-fail'}" id="btn-close-review">
                    ${allPassed ? '🎉 领取奖励，继续前进 →' : '😢 接受现实...'}
                </button>
            </div>`;

        modal.classList.remove('hidden');

        if (allPassed) {
            this.sfx.play('achievement');
        } else {
            this.sfx.play('warning');
        }

        document.getElementById('btn-close-review').addEventListener('click', () => {
            this.sfx.play('click');
            this.hideModal('modal-review');
            setTimeout(() => {
                this.engine.continueAfterReview(allPassed);
            }, 300);
        });
    }

    // ========== 结束月按钮（方案2：通过刷新主面板展示） ==========
    showEndMonthButton() {
        // 新方案中结束月按钮已集成在 renderGamePanel 中（phase >= 4 时自动展示）
        const state = this.engine.getState();
        const stageData = this.engine.getCurrentStage();
        this.renderGamePanel({
            stage: stageData,
            month: state.month,
            monthPhase: state.monthPhase
        });
        this.renderActionPanel();
        this.notifier.push('⏰', '行动完成', '本月行动已完成，请结束本月');
    }

    // ========== 结局画面（带统计面板+优化动画） ==========
    showEndingScreen(data) {
        this.showScreen('ending');

        // 关闭BGM，播放结局音乐
        const bgmAudio = document.getElementById('bgm-audio');
        const endingAudio = document.getElementById('ending-audio');
        const bgmToggle = document.getElementById('bgm-toggle');
        if (bgmAudio) {
            bgmAudio.pause();
            bgmAudio.currentTime = 0;
            console.log('[EndingScreen] BGM已停止');
        }
        if (bgmToggle) bgmToggle.style.display = 'none'; // 隐藏BGM开关按钮
        if (endingAudio) {
            endingAudio.volume = 0.18;
            endingAudio.currentTime = 0;
            endingAudio.play().then(() => {
                console.log('[EndingScreen] 结局音乐播放成功');
            }).catch((e) => {
                console.log('[EndingScreen] 结局音乐播放失败:', e.message);
                // 如果自动播放失败，在用户下次点击时重试
                const retryPlay = () => {
                    endingAudio.play().catch(() => {});
                    document.removeEventListener('click', retryPlay, true);
                    document.removeEventListener('touchstart', retryPlay, true);
                };
                document.addEventListener('click', retryPlay, true);
                document.addEventListener('touchstart', retryPlay, true);
            });
        }

        const card = document.getElementById('ending-card');
        const typeClass = data.ending.type === 'victory' ? 'victory' : data.ending.type === 'hidden' ? 'hidden-ending' : 'failure';
        const typeIcon = data.ending.type === 'victory' ? '🏆' : data.ending.type === 'hidden' ? '🔮' : '💀';
        const typeText = data.ending.type === 'victory' ? '胜利通关' : data.ending.type === 'hidden' ? '隐藏结局' : '裸辞终局';
        const rarityHtml = data.ending.rarity ? `<span class="ending-rarity-tag rarity-${data.ending.rarity}">${data.ending.rarity}</span>` : '';
        const state = this.engine.getState();
        const playerName = escapeHtml(state.playerName || '打工人');

        if (data.ending.type === 'victory' || data.ending.type === 'hidden') this.sfx.play('victory');
        else this.sfx.play('failure');

        const endingCharImg = this._getCharacterImage();

        card.innerHTML = `
            <article id="ending-screenshot-area" class="ending-card-bg ${typeClass}" aria-labelledby="ending-title">
                <header class="ending-header">
                    <span class="ending-emoji" aria-hidden="true">${data.ending.emoji}</span>
                    <p class="ending-type">${typeIcon} ${typeText} ${rarityHtml}</p>
                    <h2 id="ending-title" class="ending-title-main">${data.ending.title}</h2>
                    <p class="ending-title-player">${playerName} 达成</p>
                    <p class="ending-title-subtitle">「${data.ending.subtitle}」</p>
                </header>

                <dl class="ending-summary">
                    <div>
                        <dt>生存月数</dt>
                        <dd>${data.totalMonths || Math.floor(data.totalDays / 30)}<span class="ending-month-unit"> 个月</span></dd>
                    </div>
                    <div>
                        <dt>最终存款</dt>
                        <dd>¥${(data.attrs.savings || 0).toLocaleString()}</dd>
                    </div>
                </dl>

                <p class="ending-story"><strong>${playerName}</strong>，${data.ending.text}</p>

                <div class="ending-profile">
                    <img class="ending-avatar" src="${endingCharImg}" alt="角色" />
                    <div class="ending-attributes">
                        ${Object.entries(ATTR_CONFIG).filter(([key]) => key !== 'savings').map(([key, config]) => {
                            const val = data.attrs[key];
                            const isWarning = config.isNegative ? val > 70 : val < 30;
                            const isGood = config.isNegative ? val < 30 : val > 70;
                            const valueClass = isWarning ? 'is-warning' : isGood ? 'is-good' : '';
                            return `<div class="ending-attribute">
                                <span>${config.icon} ${config.name}</span>
                                <strong class="${valueClass}">${val}</strong>
                                <div class="ending-attribute-track" aria-hidden="true">
                                    <div class="bar-${config.color}" style="width:${val}%"></div>
                                </div>
                            </div>`;
                        }).join('')}
                    </div>
                </div>

                <footer class="ending-signature"><span>裸辞模拟器</span></footer>
            </article>

            <div class="ending-actions">
                <button id="btn-share" class="ending-share touch-btn" style="display:none">
                    <i class="fas fa-camera" aria-hidden="true"></i> 一键截图
                </button>
                <button id="btn-replay" class="ending-replay touch-btn">
                    <i class="fas fa-rotate-right" aria-hidden="true"></i> 再来一局
                </button>
                <button id="btn-back-home" class="ending-home touch-btn">
                    <i class="fas fa-home" aria-hidden="true"></i> 返回主页
                </button>
            </div>
        `;

        document.getElementById('btn-share').addEventListener('click', () => {
            this.sfx.play('click');
            this.shareEnding(data);
        });
        document.getElementById('btn-replay').addEventListener('click', () => {
            this.sfx.play('click');
            // 标记为"再来一局"，刷新后自动进入多周目快速开始
            localStorage.setItem('naoci_replay', '1');
            window.location.reload();
        });
        document.getElementById('btn-back-home').addEventListener('click', () => {
            this.sfx.play('click');
            window.location.reload();
        });

    }

    shareEnding(data) {
        const btn = document.getElementById('btn-share');
        const originalText = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>截图生成中...';
        btn.style.pointerEvents = 'none';
        btn.style.opacity = '0.6';

        const screenshotArea = document.getElementById('ending-screenshot-area');
        if (!screenshotArea) {
            this.notifier.push('❌', '截图失败', '未找到结局卡片', 'rgba(239,68,68,0.12)');
            btn.disabled = false;
            btn.innerHTML = originalText;
            btn.style.pointerEvents = '';
            btn.style.opacity = '';
            return;
        }

        loadScreenshotRenderer().then(render => render(screenshotArea, {
            scale: 2,
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#F8F6FF',
            logging: false
        })).then(canvas => {
            // 尝试用 Web Share API（移动端优先）
            canvas.toBlob(blob => {
                if (navigator.share && blob) {
                    const file = new File([blob], '裸辞模拟器结局.png', { type: 'image/png' });
                    navigator.share({
                        title: '裸辞模拟器 - 我的结局',
                        text: `🎮 我在「裸辞模拟器」中达成了【${data.ending.title}】结局！`,
                        files: [file]
                    }).then(() => {
                        this.notifier.push('✅', '分享成功', '截图已分享！', 'rgba(16,185,129,0.12)');
                    }).catch(() => {
                        // 用户取消分享或不支持files，降级到下载
                        this._downloadScreenshot(canvas);
                    });
                } else {
                    // 桌面端或不支持 share 的浏览器，直接下载
                    this._downloadScreenshot(canvas);
                }
            }, 'image/png');
        }).catch(err => {
            console.error('截图失败:', err);
            this.notifier.push('❌', '截图失败', '请尝试手动截屏', 'rgba(239,68,68,0.12)');
        }).finally(() => {
            btn.disabled = false;
            btn.innerHTML = originalText;
            btn.style.pointerEvents = '';
            btn.style.opacity = '';
        });
    }

    _downloadScreenshot(canvas) {
        const link = document.createElement('a');
        link.download = '裸辞模拟器结局.png';
        link.href = canvas.toDataURL('image/png');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        this.notifier.push('📸', '截图已保存', '结局截图已下载到相册，快去分享吧～', 'rgba(16,185,129,0.12)');
    }

    // ========== 图鉴画面（整合结局+成就） ==========
    renderCollection() {
        this.showScreen('collection');
        this._collectionActiveTab = this._collectionActiveTab || 'endings';
        this._renderCollectionTabs();
        this._renderCollectionContent();
    }

    _renderCollectionTabs() {
        const tabs = document.querySelectorAll('.collection-tab');
        tabs.forEach(tab => {
            const isActive = tab.dataset.tab === this._collectionActiveTab;
            tab.classList.toggle('active', isActive);
            tab.onclick = () => {
                this._collectionActiveTab = tab.dataset.tab;
                this._renderCollectionTabs();
                this._renderCollectionContent();
                this.sfx.play('click');
            };
        });
    }

    _renderCollectionContent() {
        const endingsTab = document.getElementById('tab-endings');
        const achievementsTab = document.getElementById('tab-achievements');
        const progressArea = document.getElementById('collection-progress-area');

        if (this._collectionActiveTab === 'endings') {
            endingsTab.classList.remove('hidden');
            achievementsTab.classList.add('hidden');
            this._renderEndingsList(progressArea);
        } else {
            endingsTab.classList.add('hidden');
            achievementsTab.classList.remove('hidden');
            this._renderAchievementsList(progressArea);
        }
    }

    _renderEndingsList(progressArea) {
        const grid = document.getElementById('collection-grid');
        const unlocked = this.engine.loadUnlockedEndings();
        const all = this.engine.getAllEndings();

        // 按类型分组：胜利 → 隐藏 → 失败
        const groups = [
            { key: 'victory', label: '✨ 逆袭结局', entries: [] },
            { key: 'hidden', label: '🔮 隐藏结局', entries: [] },
            { key: 'failure', label: '💀 翻车结局', entries: [] }
        ];
        Object.entries(all).forEach(([id, ending]) => {
            const g = groups.find(g => g.key === ending.type) || groups[2];
            g.entries.push({ id, ...ending, isUnlocked: unlocked.includes(id) });
        });

        // 按稀有度排序：SSR → SR → R
        const rarityOrder = { 'SSR': 0, 'SR': 1, 'R': 2 };
        groups.forEach(group => {
            group.entries.sort((a, b) => (rarityOrder[a.rarity] ?? 99) - (rarityOrder[b.rarity] ?? 99));
        });

        let html = '';
        groups.forEach(group => {
            if (group.entries.length === 0) return;
            const unlockedCount = group.entries.filter(e => e.isUnlocked).length;
            html += `<div class="collection-category">${group.label} · ${unlockedCount}/${group.entries.length}</div>`;
            group.entries.forEach(e => {
                const badgeClass = e.isUnlocked ? `badge-${e.type}` : 'badge-locked';
                const badgeText = e.isUnlocked ? (e.type === 'victory' ? '逆袭' : e.type === 'hidden' ? '隐藏' : '翻车') : '未解锁';
                const rarityTag = e.rarity ? `<span class="rarity-tag rarity-${e.rarity}">${e.rarity}</span>` : '';
                const rarityHtml = e.isUnlocked ? `<span class="item-rarity">${rarityTag}</span>` : '';
                html += `<div class="collection-list-item ${e.isUnlocked ? 'unlocked' : 'locked'}">
                    <div class="item-icon">${e.isUnlocked ? e.emoji : '❓'}</div>
                    <div class="item-info">
                        <div class="item-title">${e.isUnlocked ? e.title : '???'} ${e.isUnlocked ? rarityTag : ''}</div>
                        <div class="item-desc">${e.isUnlocked ? e.subtitle : '继续探索以解锁'}</div>
                    </div>
                    <div class="item-badge ${badgeClass}">${e.isUnlocked ? '✅' : '🔒'} ${badgeText}</div>
                </div>`;
            });
        });
        grid.innerHTML = html;

        // 进度条
        const total = Object.keys(all).length;
        const count = unlocked.length;
        progressArea.innerHTML = `
            <div class="mb-4">
                <div class="flex items-center justify-between text-sm text-gray-500 mb-2">
                    <span>已解锁 ${count}/${total}</span>
                    <span>完成度 ${Math.floor(count / total * 100)}%</span>
                </div>
                <div class="stage-progress">
                    <div class="stage-progress-inner" style="width:${count / total * 100}%"></div>
                </div>
            </div>`;
    }

    _renderAchievementsList(progressArea) {
        const grid = document.getElementById('achievement-grid');
        const allAchievements = this.achievements.getAll();
        const unlockedIds = this.achievements.getUnlocked();

        // 按类别分组
        const categories = [
            { label: '📅 裸辞里程碑', ids: ['first_event', 'month3', 'month6', 'month9', 'month12'] },
            { label: '💪 属性极限', ids: ['zero_anxiety', 'zero_workhabit', 'max_tough', 'max_control', 'max_health'] },
            { label: '💰 搞钱成就', ids: ['rich', 'broke_survive', 'frugal_master'] },
            { label: '🛤️ 路线与结局', ids: ['freedom_route', 'stable_route', 'unlock_offer', 'unlock_monk', 'unlock_guard', 'multi_endings'] },
            { label: '🎭 生活方式', ids: ['all_actions', 'anxiety_80', 'workhabit_high', 'health_low', 'balance_king', 'stage4'] }
        ];

        let html = '';
        categories.forEach(cat => {
            const items = cat.ids.map(id => allAchievements.find(a => a.id === id)).filter(Boolean);
            if (items.length === 0) return;
            const unlockedCount = items.filter(a => unlockedIds.includes(a.id)).length;
            html += `<div class="collection-category">${cat.label} · ${unlockedCount}/${items.length}</div>`;
            items.forEach(a => {
                const isUnlocked = unlockedIds.includes(a.id);
                html += `<div class="collection-list-item ${isUnlocked ? 'unlocked' : 'locked'}">
                    <div class="item-icon">${isUnlocked ? a.icon : '❓'}</div>
                    <div class="item-info">
                        <div class="item-title">${isUnlocked ? a.name : '???'}</div>
                        <div class="item-desc">${isUnlocked ? a.desc : '继续探索以解锁'}</div>
                    </div>
                    <div class="item-badge ${isUnlocked ? 'badge-achievement' : 'badge-locked'}">${isUnlocked ? '✅ 达成' : '🔒 未达成'}</div>
                </div>`;
            });
        });
        grid.innerHTML = html;

        // 进度条
        const total = allAchievements.length;
        const count = unlockedIds.length;
        progressArea.innerHTML = `
            <div class="mb-4">
                <div class="flex items-center justify-between text-sm text-gray-500 mb-2">
                    <span>已达成 ${count}/${total}</span>
                    <span>完成度 ${Math.floor(count / total * 100)}%</span>
                </div>
                <div class="stage-progress">
                    <div class="stage-progress-inner" style="width:${count / total * 100}%"></div>
                </div>
            </div>`;
    }

    // ========== 工具方法 ==========
    renderEffects(effects) {
        if (!effects || Object.keys(effects).length === 0) return '<span class="text-xs text-gray-400">直接触发结局判定</span>';
        return Object.entries(effects).map(([attr, delta]) => {
            const config = ATTR_CONFIG[attr];
            if (!config) return '';
            const isGood = config.isNegative ? delta < 0 : delta > 0;
            const cls = isGood ? 'positive' : 'negative';
            const sign = delta > 0 ? '+' : '';
            const val = config.isMoney ? `${sign}${delta.toLocaleString()}` : `${sign}${delta}`;
            return `<span class="attr-change ${cls}">${config.icon}${config.name}${val}</span>`;
        }).join(' ');
    }

    renderEffectsInline(effects) {
        return Object.entries(effects).map(([attr, delta]) => {
            const config = ATTR_CONFIG[attr];
            if (!config) return '';
            const isGood = config.isNegative ? delta < 0 : delta > 0;
            const sign = delta > 0 ? '+' : '';
            return `<span class="text-xs ${isGood ? 'text-emerald-600' : 'text-red-500'}">${config.icon}${sign}${config.isMoney ? delta.toLocaleString() : delta}</span>`;
        }).join(' ');
    }

    addLogEntry(entry) {
        const container = document.getElementById('event-log');
        if (!container) return;
        const el = document.createElement('div');
        el.className = 'text-xs text-gray-400 py-1.5 border-b border-violet-100/30';
        el.style.animation = 'slideInRight 0.3s ease-out';
        el.innerHTML = `<span class="text-gray-500 font-mono">[${entry.month}月]</span> ${escapeHtml(entry.text)}`;
        container.prepend(el);
        if (container.children.length > 30) container.lastChild.remove();
    }

    hideModal(id) {
        const modal = document.getElementById(id);
        if (modal) {
            modal.style.opacity = '0';
            modal.style.transition = 'opacity 0.25s';
            setTimeout(() => {
                modal.classList.add('hidden');
                modal.style.opacity = '';
                modal.style.transition = '';
            }, 250);
        }
    }

    // 获取成就管理器（供外部使用）
    getAchievements() { return this.achievements; }
    getSfx() { return this.sfx; }
}
