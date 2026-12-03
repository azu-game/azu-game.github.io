// main.js - 裸辞模拟器主入口 v3.1
import { GameEngine } from './gameEngine.js';
import { GameUI } from './gameUI.js';
import { RESIGN_STYLES } from './gameData.js';
import { escapeHtml } from './text.js';

class App {
    constructor() {
        this.engine = new GameEngine();
        this.ui = new GameUI(this.engine);
        this.playerName = '打工人'; // 默认名
        this.bgmStarted = false;
        this.bgmMuted = false;
        this.init();
    }

    init() {
        // ========== BGM 初始化 ==========
        this.initBGM();

        document.getElementById('btn-new-game').addEventListener('click', () => {
            this.ui.getSfx().play('click');
            this.showResignLetter();
        });

        // [BUG FIX v3] 添加继续游戏功能
        const continueBtn = document.getElementById('btn-continue');
        const hasSave = localStorage.getItem('naoci_save');
        if (hasSave && continueBtn) {
            continueBtn.classList.remove('hidden');
            continueBtn.addEventListener('click', () => {
                this.ui.getSfx().play('click');
                this.continueGame();
            });
        }

        document.getElementById('btn-collection').addEventListener('click', () => {
            this.ui.getSfx().play('click');
            this.ui.renderCollection();
        });
        document.getElementById('btn-back-from-collection').addEventListener('click', () => {
            this.ui.getSfx().play('click');
            this.ui.showScreen('start');
        });

        // 封面小彩蛋
        const cover = document.getElementById('screen-start');
        const aboutBtn = document.getElementById('btn-about-game');
        const aboutModal = document.getElementById('modal-about-game');
        const closeAboutBtn = document.getElementById('btn-close-about');
        const closeAbout = () => {
            if (aboutModal.classList.contains('fade-out')) return;
            this.ui.getSfx().play('click');
            aboutModal.classList.add('fade-out');
            setTimeout(() => {
                aboutModal.classList.add('hidden');
                aboutModal.classList.remove('fade-out');
                cover.inert = false;
                aboutBtn.setAttribute('aria-expanded', 'false');
                aboutBtn.focus();
            }, 300);
        };
        aboutBtn.addEventListener('click', () => {
            this.ui.getSfx().play('click');
            aboutModal.classList.remove('hidden');
            aboutBtn.setAttribute('aria-expanded', 'true');
            cover.inert = true;
            closeAboutBtn.focus();
        });
        closeAboutBtn.addEventListener('click', closeAbout);
        aboutModal.addEventListener('click', e => {
            if (e.target === aboutModal) closeAbout();
        });
        aboutModal.addEventListener('keydown', e => {
            if (e.key === 'Escape') closeAbout();
        });

        // [v20.0] 多周目快速开始按钮：直接显示，无需通关记录
        const ngPlusBtn = document.getElementById('btn-newgame-plus');
        if (ngPlusBtn) {
            ngPlusBtn.addEventListener('click', () => {
                this.ui.getSfx().play('click');
                this.startNewGamePlus();
            });
        }

        document.getElementById('btn-save').addEventListener('click', () => {
            this.ui.getSfx().play('click');
            this.engine.saveGame();
            this.showToast('💾 存档成功！');
        });

        this.playIntro();

        // [BUG FIX] 再来一局：检测到重玩标记后自动进入多周目快速开始，跳过群聊动画
        const isReplay = localStorage.getItem('naoci_replay');
        if (isReplay) {
            localStorage.removeItem('naoci_replay');
            // 延迟一帧确保页面渲染完成后自动触发多周目
            setTimeout(() => {
                this.startNewGamePlus();
            }, 300);
        }

        // 辞职信输入交互
        const nameInput = document.getElementById('input-player-name');
        const submitBtn = document.getElementById('btn-submit-letter');
        if (nameInput && submitBtn) {
            nameInput.addEventListener('input', () => {
                const val = nameInput.value.trim();
                if (val.length > 0) {
                    submitBtn.classList.remove('opacity-40', 'pointer-events-none');
                } else {
                    submitBtn.classList.add('opacity-40', 'pointer-events-none');
                }
            });
            submitBtn.addEventListener('click', () => {
                const val = nameInput.value.trim();
                if (!val) return;
                this.playerName = val;
                this.ui.getSfx().play('select');
                this.showResignScreen();
            });
        }
    }

    // ========== BGM 背景音乐管理 ==========
    initBGM() {
        const audio = document.getElementById('bgm-audio');
        const toggleBtn = document.getElementById('bgm-toggle');
        const icon = document.getElementById('bgm-icon');
        if (!audio || !toggleBtn) return;

        // 保存引用到实例上，方便其他方法访问
        this.bgmAudio = audio;
        this.endingAudio = document.getElementById('ending-audio');

        // 设置低音量（0.15，比较柔和不影响音效）
        audio.volume = 0.15;

        // 从本地存储恢复BGM状态
        const savedMuted = localStorage.getItem('naoci_bgm_muted');
        if (savedMuted === '1') {
            this.bgmMuted = true;
            toggleBtn.classList.add('muted');
            if (icon) icon.textContent = '🔇';
        }

        // 尝试播放BGM的通用方法
        const tryPlayBGM = () => {
            if (this.bgmMuted) return;
            audio.play().then(() => {
                this.bgmStarted = true;
                toggleBtn.classList.add('playing');
                toggleBtn.classList.remove('muted');
                if (icon) {
                    icon.textContent = '🎵';
                    icon.style.animationPlayState = 'running';
                }
                console.log('[BGM] 播放成功');
            }).catch((e) => {
                console.log('[BGM] 播放失败，等待下次交互:', e.message);
            });
        };

        // BGM 开关按钮
        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.bgmMuted = !this.bgmMuted;
            localStorage.setItem('naoci_bgm_muted', this.bgmMuted ? '1' : '0');

            if (this.bgmMuted) {
                audio.pause();
                toggleBtn.classList.remove('playing');
                toggleBtn.classList.add('muted');
                if (icon) {
                    icon.textContent = '🔇';
                    icon.style.animationPlayState = 'paused';
                }
            } else {
                tryPlayBGM();
            }
        });

        // 用户首次交互后自动播放BGM（浏览器策略要求用户交互后才能播放音频）
        // 使用多种方式确保能捕获到用户首次交互
        const startBGMOnInteraction = () => {
            if (!this.bgmStarted && !this.bgmMuted) {
                tryPlayBGM();
            }
            // 只有成功播放后才移除监听器
            if (this.bgmStarted) {
                document.removeEventListener('click', startBGMOnInteraction, true);
                document.removeEventListener('touchstart', startBGMOnInteraction, true);
                document.removeEventListener('touchend', startBGMOnInteraction, true);
                document.removeEventListener('keydown', startBGMOnInteraction, true);
            }
        };
        // 使用捕获阶段（capture: true），确保即使子元素 stopPropagation 也能捕获到
        document.addEventListener('click', startBGMOnInteraction, true);
        document.addEventListener('touchstart', startBGMOnInteraction, true);
        document.addEventListener('touchend', startBGMOnInteraction, true);
        document.addEventListener('keydown', startBGMOnInteraction, true);

        // 额外保险：页面可见性变化时也尝试播放
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && !this.bgmStarted && !this.bgmMuted) {
                tryPlayBGM();
            }
        });
    }

    // 停止BGM（供结局画面调用）
    stopBGM() {
        const audio = this.bgmAudio || document.getElementById('bgm-audio');
        const toggleBtn = document.getElementById('bgm-toggle');
        if (audio) {
            audio.pause();
            audio.currentTime = 0;
        }
        if (toggleBtn) toggleBtn.style.display = 'none';
    }

    // 播放结局音乐（供结局画面调用）
    playEndingMusic() {
        const endingAudio = this.endingAudio || document.getElementById('ending-audio');
        if (endingAudio) {
            endingAudio.volume = 0.18;
            endingAudio.currentTime = 0;
            endingAudio.play().catch((e) => {
                console.log('[EndingMusic] 播放失败:', e.message);
            });
        }
    }

    showResignLetter() {
        this.ui.showScreen('resign-letter');
        // 重置输入
        const nameInput = document.getElementById('input-player-name');
        const submitBtn = document.getElementById('btn-submit-letter');
        if (nameInput) nameInput.value = '';
        if (submitBtn) submitBtn.classList.add('opacity-40', 'pointer-events-none');
        // 自动聚焦到内联输入框
        setTimeout(() => { if (nameInput) nameInput.focus(); }, 500);
    }

    showResignScreen() {
        // 不再显示静态resign页面，直接启动完整群聊动画流程
        const playerName = escapeHtml(this.playerName);
        const overlay = document.createElement('div');
        overlay.className = 'fixed inset-0 z-[200] flex flex-col';
        overlay.style.background = 'linear-gradient(180deg, #F8F6FF 0%, #EDE9FE 50%, #F8F6FF 100%)';
        overlay.style.opacity = '0';
        overlay.style.transition = 'opacity 0.5s';

        overlay.innerHTML = `
            <div class="w-full max-w-md mx-auto flex flex-col h-full" style="animation:scaleIn 0.5s cubic-bezier(0.16,1,0.3,1)">
                <!-- 群聊顶部栏 -->
                <div class="flex items-center gap-3 px-4 py-3" style="background:rgba(124,58,237,0.06);border-bottom:1px solid rgba(124,58,237,0.1)">
                    <div class="w-9 h-9 rounded-lg flex items-center justify-center text-lg" style="background:rgba(124,58,237,0.12)">💼</div>
                    <div class="flex-1 min-w-0">
                        <div class="text-sm font-bold text-gray-800 truncate">XX公司-项目组工作群(28)</div>
                        <div class="text-xs text-gray-400">企业微信 · 28位成员</div>
                    </div>
                    <div class="flex gap-2 text-gray-400 text-sm">
                        <i class="fas fa-ellipsis"></i>
                    </div>
                </div>
                <!-- 群聊消息区 -->
                <div class="flex-1 overflow-y-auto px-4 py-3" id="chat-scroll-area" style="background:rgba(245,243,255,0.5)">
                    <div class="text-center mb-3">
                        <span class="text-xs text-gray-400 px-3 py-1 rounded-full" style="background:rgba(200,195,220,0.2)">周五 17:55</span>
                    </div>
                    <div id="chat-messages-container" class="space-y-3"></div>
                </div>
                <!-- 底部输入框区域 -->
                <div id="chat-bottom-bar" class="px-4 py-3 flex items-center gap-3" style="background:rgba(255,255,255,0.8);border-top:1px solid rgba(124,58,237,0.08)">
                    <div class="flex-1 py-2 px-3 rounded-full text-xs text-gray-400" style="background:rgba(200,195,220,0.15)">在此输入消息...</div>
                    <div class="text-gray-300 text-lg">😊</div>
                    <div class="text-gray-300 text-lg">➕</div>
                </div>
            </div>`;
        document.body.appendChild(overlay);
        requestAnimationFrame(() => { overlay.style.opacity = '1'; });

        const container = overlay.querySelector('#chat-messages-container');
        const scrollArea = overlay.querySelector('#chat-scroll-area');
        const bottomBar = overlay.querySelector('#chat-bottom-bar');

        const self = this;

        // ======== 第一阶段：老板PUA群聊 ========
        const puaMessages = [
            { sender: '领导·张总', avatar: '👨‍💼', text: '@所有人 客户刚推翻了全版方案，周一早上8点要终稿，大家周末辛苦加个班！', type: 'left', delay: 800 },
            { sender: '同事·小王', avatar: '🧑‍💻', text: '......', type: 'left', delay: 2200 },
            { sender: '同事·Lisa', avatar: '👩‍💻', text: '好的收到 [微笑]', type: 'left', delay: 3200 },
            { sender: '领导·张总', avatar: '👨‍💼', text: `@${playerName} 你那部分是重点，周六上午先出个初稿给我看看`, type: 'left', delay: 4500 },
            { sender: '领导·张总', avatar: '👨‍💼', text: '年轻人要多拼一拼，吃苦是福，当年我也是这么过来的', type: 'left', delay: 6000 },
            { sender: '同事·阿杰', avatar: '🧔', text: '收到～', type: 'left', delay: 7200 },
            { sender: '领导·张总', avatar: '👨‍💼', text: '能力是在压力中成长的，大家格局打开，不要只盯着眼前的得失', type: 'left', delay: 8500 },
            { sender: playerName, avatar: '🙋', text: '（你摸了摸快掉光的发际线，看了眼银行卡里的积蓄，脑子里只剩一个念头...）', type: 'narration', delay: 10200 },
        ];

        // 渲染单条群聊消息的通用函数
        function renderChatMessage(msg) {
            const msgEl = document.createElement('div');
            if (msg.type === 'system') {
                msgEl.className = 'text-center';
                msgEl.innerHTML = `<span class="text-xs px-3 py-1 rounded-full text-gray-400" style="background:rgba(200,195,220,0.2)">${msg.text}</span>`;
            } else if (msg.type === 'narration') {
                // 旁白/内心独白
                msgEl.className = 'text-center my-2';
                msgEl.innerHTML = `<span class="text-xs text-gray-500 italic leading-relaxed inline-block px-4 py-2 rounded-xl" style="background:rgba(124,58,237,0.06);border:1px dashed rgba(124,58,237,0.15)">${msg.text}</span>`;
            } else if (msg.type === 'right') {
                msgEl.className = 'flex justify-end items-start gap-2';
                const bubbleStyle = msg.isImage
                    ? 'background:transparent;padding:0.25rem'
                    : 'background:linear-gradient(135deg,#7C3AED,#a855f7)';
                const textClass = msg.isImage ? '' : 'text-white';
                msgEl.innerHTML = `
                    <div class="max-w-[75%]">
                        <div class="text-xs text-gray-400 text-right mb-0.5">${msg.sender}</div>
                        <div class="px-3 py-2 rounded-2xl rounded-tr-sm text-sm ${textClass} leading-relaxed" style="${bubbleStyle}">${msg.text}</div>
                    </div>
                    <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0" style="background:rgba(124,58,237,0.12)">${msg.avatar}</div>`;
            } else {
                msgEl.className = 'flex items-start gap-2';
                msgEl.innerHTML = `
                    <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0" style="background:rgba(200,195,220,0.25)">${msg.avatar}</div>
                    <div class="max-w-[75%]">
                        <div class="text-xs text-gray-400 mb-0.5">${msg.sender}</div>
                        <div class="px-3 py-2 rounded-2xl rounded-tl-sm text-sm text-gray-700 leading-relaxed" style="background:rgba(255,255,255,0.85);border:1px solid rgba(200,195,220,0.2)">${msg.text}</div>
                    </div>`;
            }
            msgEl.style.animation = 'slideUp 0.35s cubic-bezier(0.16,1,0.3,1)';
            container.appendChild(msgEl);
            scrollArea.scrollTop = scrollArea.scrollHeight;
        }

        // 点击逐条播放PUA消息
        let puaMsgIndex = 0;
        const showNextPuaMsg = () => {
            if (puaMsgIndex < puaMessages.length) {
                const msg = puaMessages[puaMsgIndex];
                renderChatMessage(msg);
                if (msg.type !== 'narration' && msg.type !== 'system') self.ui.getSfx().play('notify');
                puaMsgIndex++;
            } else {
                // 所有PUA消息播放完毕，进入第二阶段
                scrollArea.removeEventListener('click', handlePuaClick);
                showResignChoices();
            }
        };
        const handlePuaClick = () => { showNextPuaMsg(); };
        // 先自动显示第一条，后续需要点击
        showNextPuaMsg();
        // 添加点击提示
        const tapHint = document.createElement('div');
        tapHint.className = 'text-center mt-2';
        tapHint.id = 'tap-hint';
        tapHint.innerHTML = `<span class="text-xs text-gray-400 animate-pulse">👆 点击屏幕继续</span>`;
        container.appendChild(tapHint);
        scrollArea.addEventListener('click', handlePuaClick);

        // ======== 第二阶段：弹出辞职姿势选项 ========
        const showResignChoices = () => {
            // 移除点击提示
            const hint = document.getElementById('tap-hint');
            if (hint) hint.remove();

            // 将之前的聊天消息淡出收起，为选项腾出空间
            const existingMessages = container.querySelectorAll(':scope > *');
            existingMessages.forEach(el => {
                el.style.transition = 'opacity 0.4s, max-height 0.5s, margin 0.5s, padding 0.5s';
                el.style.opacity = '0';
                el.style.maxHeight = '0';
                el.style.overflow = 'hidden';
                el.style.marginTop = '0';
                el.style.marginBottom = '0';
                el.style.paddingTop = '0';
                el.style.paddingBottom = '0';
            });

            // 等消息收起动画完成后再显示选项
            setTimeout(() => {
                // 清除旧消息DOM
                container.innerHTML = '';
                scrollArea.scrollTop = 0;

                // 在聊天区域插入选项区域，使用flex居中布局确保4个选项全部可见
                const choiceEl = document.createElement('div');
                choiceEl.className = 'flex flex-col items-center justify-center w-full';
                choiceEl.style.minHeight = '100%';
                choiceEl.style.animation = 'scaleIn 0.5s cubic-bezier(0.16,1,0.3,1)';
                choiceEl.innerHTML = `
                    <div class="text-center mb-3">
                        <span class="text-lg font-black text-red-500" style="text-shadow:0 0 15px rgba(239,68,68,0.2)">去他妈的，老子不干了。</span>
                    </div>
                    <div class="text-center mb-3">
                        <span class="text-xs font-bold text-violet-500 px-3 py-1 rounded-full" style="background:rgba(124,58,237,0.08);border:1px solid rgba(124,58,237,0.15)">👇 选择你的裸辞姿势</span>
                    </div>
                    <div id="chat-resign-choices" class="space-y-2 w-full"></div>`;
                container.appendChild(choiceEl);

                // 隐藏底部虚拟输入栏
                bottomBar.style.display = 'none';

                // 逐个渲染选项
                const choicesContainer = overlay.querySelector('#chat-resign-choices');
                const flavorIcons = ['💢', '🎭', '🤪', '🎩'];

                RESIGN_STYLES.forEach((style, idx) => {
                    setTimeout(() => {
                        const btn = document.createElement('button');
                        btn.className = 'choice-btn resign-style-btn touch-btn w-full';
                        btn.style.animation = `slideUp 0.3s cubic-bezier(0.16,1,0.3,1) both`;
                        btn.dataset.style = style.id;
                        const dialogContent = style.dialogImage
                            ? `<img src="${style.dialogImage}" alt="${style.dialog}" style="max-width:120px;border-radius:8px;display:inline-block;vertical-align:middle;">`
                            : `"${style.dialog}"`;
                        btn.innerHTML = `
                            <div class="flex items-center gap-2 mb-1.5">
                                <span class="text-lg">${flavorIcons[idx]}</span>
                                <span class="text-sm font-bold bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">${style.name}</span>
                            </div>
                            <div class="text-xs text-gray-600 leading-relaxed pl-7">${dialogContent}</div>`;
                        choicesContainer.appendChild(btn);

                        // 最后一个选项渲染完成后，确保滚动到底部让所有选项可见
                        if (idx === RESIGN_STYLES.length - 1) {
                            requestAnimationFrame(() => {
                                scrollArea.scrollTop = scrollArea.scrollHeight;
                            });
                        }

                        // 绑定点击事件
                        btn.addEventListener('click', () => {
                            self.ui.getSfx().play('select');
                            // 禁用所有选项
                            choicesContainer.querySelectorAll('button').forEach(b => {
                                b.disabled = true;
                                b.style.opacity = '0.3';
                                b.style.pointerEvents = 'none';
                            });
                            // 高亮选中项
                            btn.style.opacity = '1';
                            btn.style.borderColor = 'rgba(124,58,237,0.5)';
                            btn.style.background = 'rgba(124,58,237,0.08)';
                            // 开始第三阶段：离职群聊
                            self.playResignChat(overlay, container, scrollArea, style, playerName);
                        });
                    }, idx * 120);
                });
            }, 500);
        };
    }

    playResignChat(overlay, container, scrollArea, style, playerName) {
        // ======== 第三阶段：离职群聊动画（老板震惊） ========
        const firstMsgContent = style.dialogImage
            ? `<img src="${style.dialogImage}" alt="${style.dialog}" style="max-width:140px;border-radius:8px;display:block;">`
            : style.dialog;
        const resignMessages = [
            { sender: playerName, avatar: '🙋', text: firstMsgContent, type: 'right', isImage: !!style.dialogImage, delay: 800 },
            { sender: '领导·张总', avatar: '👨‍💼', text: '？？？', type: 'left', delay: 2000 },
            { sender: '领导·张总', avatar: '👨‍💼', text: `@${playerName} 你认真的？！`, type: 'left', delay: 3200 },
            { sender: '同事·小王', avatar: '🧑‍💻', text: '卧槽……真走啊？？？😱', type: 'left', delay: 4200 },
            { sender: '领导·张总', avatar: '👨‍💼', text: '你冷静一下，冲动辞职你以后会后悔的', type: 'left', delay: 5400 },
            { sender: '同事·Lisa', avatar: '👩‍💻', text: '我先敬你是条好汉 🫡', type: 'left', delay: 6500 },
            { sender: '领导·张总', avatar: '👨‍💼', text: '现在就业环境你不知道吗？你出去能找到比这更好的？', type: 'left', delay: 7800 },
            { sender: '同事·阿杰', avatar: '🧔', text: '走之前把零食柜里的辣条给我留着啊 😭', type: 'left', delay: 9000 },
            { sender: playerName, avatar: '🙋', text: '各位保重，江湖再见 ✌️', type: 'right', delay: 10200 },
            { sender: '领导·张总', avatar: '👨‍💼', text: '哎……你再想想，真不考虑了？', type: 'left', delay: 11300 },
            { sender: '系统通知', avatar: '🔔', text: `${playerName} 已退出群聊`, type: 'system', delay: 12500 },
        ];

        const self = this;

        function renderChatMessage(msg) {
            const msgEl = document.createElement('div');
            if (msg.type === 'system') {
                msgEl.className = 'text-center';
                msgEl.innerHTML = `<span class="text-xs px-3 py-1 rounded-full text-gray-400" style="background:rgba(200,195,220,0.2)">${msg.text}</span>`;
            } else if (msg.type === 'right') {
                msgEl.className = 'flex justify-end items-start gap-2';
                const bubbleStyle = msg.isImage
                    ? 'background:transparent;padding:0.25rem'
                    : 'background:linear-gradient(135deg,#7C3AED,#a855f7)';
                const textClass = msg.isImage ? '' : 'text-white';
                msgEl.innerHTML = `
                    <div class="max-w-[75%]">
                        <div class="text-xs text-gray-400 text-right mb-0.5">${msg.sender}</div>
                        <div class="px-3 py-2 rounded-2xl rounded-tr-sm text-sm ${textClass} leading-relaxed" style="${bubbleStyle}">${msg.text}</div>
                    </div>
                    <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0" style="background:rgba(124,58,237,0.12)">${msg.avatar}</div>`;
            } else {
                msgEl.className = 'flex items-start gap-2';
                msgEl.innerHTML = `
                    <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0" style="background:rgba(200,195,220,0.25)">${msg.avatar}</div>
                    <div class="max-w-[75%]">
                        <div class="text-xs text-gray-400 mb-0.5">${msg.sender}</div>
                        <div class="px-3 py-2 rounded-2xl rounded-tl-sm text-sm text-gray-700 leading-relaxed" style="background:rgba(255,255,255,0.85);border:1px solid rgba(200,195,220,0.2)">${msg.text}</div>
                    </div>`;
            }
            msgEl.style.animation = 'slideUp 0.35s cubic-bezier(0.16,1,0.3,1)';
            container.appendChild(msgEl);
            scrollArea.scrollTop = scrollArea.scrollHeight;
        }

        // 点击逐条播放离职群聊消息
        let resignMsgIndex = 0;

        // 添加点击提示
        const tapHint2 = document.createElement('div');
        tapHint2.className = 'text-center mt-2';
        tapHint2.id = 'tap-hint-2';
        tapHint2.innerHTML = `<span class="text-xs text-gray-400 animate-pulse">👆 点击屏幕继续</span>`;
        container.appendChild(tapHint2);

        const showNextResignMsg = () => {
            if (resignMsgIndex < resignMessages.length) {
                // 点击前先移除提示，显示消息后再添加
                const hint = document.getElementById('tap-hint-2');
                if (hint) hint.remove();
                const msg = resignMessages[resignMsgIndex];
                renderChatMessage(msg);
                if (msg.type !== 'system') self.ui.getSfx().play('notify');
                resignMsgIndex++;
                // 如果还有下一条消息，重新添加点击提示
                if (resignMsgIndex < resignMessages.length) {
                    const newHint = document.createElement('div');
                    newHint.className = 'text-center mt-2';
                    newHint.id = 'tap-hint-2';
                    newHint.innerHTML = `<span class="text-xs text-gray-400 animate-pulse">👆 点击屏幕继续</span>`;
                    container.appendChild(newHint);
                    scrollArea.scrollTop = scrollArea.scrollHeight;
                }
            } else {
                // 所有消息播放完毕
                scrollArea.removeEventListener('click', handleResignClick);
                const hint = document.getElementById('tap-hint-2');
                if (hint) hint.remove();
                // 显示"自由了"过渡动画
                showFreedomTransition();
            }
        };
        const handleResignClick = () => { showNextResignMsg(); };
        // 先自动显示第一条
        showNextResignMsg();
        scrollArea.addEventListener('click', handleResignClick);

        const showFreedomTransition = () => {
            const freedomEl = document.createElement('div');
            freedomEl.className = 'text-center mt-6';
            freedomEl.style.animation = 'scaleIn 0.6s cubic-bezier(0.16,1,0.3,1)';
            freedomEl.innerHTML = `
                <span class="text-4xl block mb-2 animate-bounce-slow">🕊️</span>
                <p class="text-lg font-black bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">${playerName}，你自由了</p>
                <p class="text-xs text-gray-400 mt-1">裸辞之旅即将开始...</p>`;
            container.appendChild(freedomEl);
            scrollArea.scrollTop = scrollArea.scrollHeight;

            // 延迟后淡出进入"裸辞第一件事"选择界面
            setTimeout(() => {
                // [BUG FIX] 在overlay淡出前先切换底层屏幕到first-thing，
                // 避免淡出过程中短暂露出辞职信页面
                self.ui.showScreen('first-thing');
                self.selectedResignStyle = style.id;
                // 预先渲染选项内容（此时被overlay遮挡，用户不可见）
                const hasSeenGuide = localStorage.getItem('naoci_guide_seen');
                if (hasSeenGuide) {
                    self.renderFirstThingOptions();
                }
                overlay.style.opacity = '0';
                setTimeout(() => {
                    overlay.remove();
                    // 如果需要新手引导，在overlay完全移除后再显示
                    if (!hasSeenGuide) {
                        self.showNewbieGuide(() => {
                            self.renderFirstThingOptions();
                        });
                        localStorage.setItem('naoci_guide_seen', '1');
                    }
                }, 500);
            }, 2000);
        };
    }

    // ========== 裸辞第一件事选择界面 ==========
    showFirstThingScreen(resignStyleId) {
        this.ui.showScreen('first-thing');
        this.selectedResignStyle = resignStyleId;

        // [v18.0] 新手引导：首次游戏时显示
        const hasSeenGuide = localStorage.getItem('naoci_guide_seen');
        if (!hasSeenGuide) {
            this.showNewbieGuide(() => {
                this.renderFirstThingOptions();
            });
        } else {
            this.renderFirstThingOptions();
        }
    }

    // ========== 新手引导 ==========
    showNewbieGuide(onComplete) {
        const overlay = document.createElement('div');
        overlay.className = 'fixed inset-0 z-[300] flex items-center justify-center';
        overlay.style.background = 'rgba(30, 27, 58, 0.5)';
        overlay.style.backdropFilter = 'blur(8px)';
        overlay.style.webkitBackdropFilter = 'blur(8px)';
        overlay.style.opacity = '0';
        overlay.style.transition = 'opacity 0.3s';

        overlay.innerHTML = `
            <div class="guide-card" style="animation:scaleIn 0.4s cubic-bezier(0.16,1,0.3,1)">
                <!-- 内容 -->
                <div class="text-center mb-3">
                    <span class="text-3xl block mb-1">🎯</span>
                    <h3 class="text-lg font-black text-gray-800 mb-1">裸辞活过12个月</h3>
                    <p class="text-xs text-gray-500 leading-relaxed">管好存款、健康和心态，别崩溃、别破产，撑到最后解锁专属结局！</p>
                </div>
                <div class="guide-tips">
                    <div class="guide-tip-item" style="animation:slideUp 0.3s 0s both">
                        <span class="text-xs text-gray-700 leading-relaxed">⏱ 每月 <b>1次行动 + 1次随机事件</b>，共12个月</span>
                    </div>
                    <div class="guide-tip-item" style="animation:slideUp 0.3s 0.06s both">
                        <span class="text-xs text-gray-700 leading-relaxed">📊 关注6项指标：💰存款 ❤️健康 🎯掌控力 🛡️钝感力 🌀内耗 👔班味</span>
                    </div>
                    <div class="guide-tip-item" style="animation:slideUp 0.3s 0.12s both">
                        <span class="text-xs text-gray-700 leading-relaxed">💀 任何属性归零或爆表 → 游戏结束</span>
                    </div>
                    <div class="guide-tip-item" style="animation:slideUp 0.3s 0.18s both">
                        <span class="text-xs text-gray-700 leading-relaxed">📋 每3个月季度复盘，不达标也会结束</span>
                    </div>
                    <div class="guide-tip-item" style="animation:slideUp 0.3s 0.24s both">
                        <span class="text-xs text-gray-700 leading-relaxed">🕊️ 接下来选一个裸辞方向，影响事件和结局走向</span>
                    </div>
                </div>
                <!-- 按钮 -->
                <div class="flex gap-2 mt-4">
                    <button id="guide-next" class="w-full py-2.5 bg-gradient-to-r from-violet-600 to-pink-600 text-white rounded-xl text-sm font-bold transition-all active:scale-95 glow-btn">
                        知道了，开始选择 →
                    </button>
                </div>
            </div>
        `;

        // 绑定按钮
        const nextBtn = overlay.querySelector('#guide-next');
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                this.ui.getSfx().play('click');
                localStorage.setItem('naoci_guide_seen', '1');
                overlay.style.opacity = '0';
                setTimeout(() => {
                    overlay.remove();
                    onComplete();
                }, 300);
            });
        }

        document.body.appendChild(overlay);
        requestAnimationFrame(() => {
            overlay.style.opacity = '1';
        });
    }

    // ========== 渲染裸辞第一件事选项 ==========
    renderFirstThingOptions() {
        const FIRST_THING_OPTIONS = [
            {
                id: 'goout',
                emoji: '🌍',
                title: '出去浪一圈',
                desc: '旅行、爬山、打球……总之先出门！在家待着是不可能的',
                flavor: '↑ 旅行/户外/运动类结局概率',
                color: 'from-cyan-500 to-blue-500',
                flags: { hasTraveled: true, hasOutdoor: true, hasTennis: true },
                boostEvents: ['tb', 'ob', 'tc', 'sp001', 'sp007', 'sp011']
            },
            {
                id: 'hustle',
                emoji: '💰',
                title: '搞钱搞事业',
                desc: '理财、考证、充电……裸辞不是躺平，是换个姿势搞钱',
                flavor: '↑ 投资/考公/考研类结局概率',
                color: 'from-amber-500 to-orange-500',
                flags: {},
                boostEvents: ['fin', 'stk', 'grad', 'civil']
            },
            {
                id: 'fun',
                emoji: '🎉',
                title: '找点乐子',
                desc: '撸猫、看脱口秀、拍vlog……快乐才是裸辞的意义',
                flavor: '↑ 脱口秀/宠物/博主类结局概率',
                color: 'from-pink-500 to-rose-500',
                flags: { hasPet: true, hasComedy: true },
                boostEvents: ['cm', 'ps', 'pet', 'tb', 'ob']
            },
            {
                id: 'chill',
                emoji: '😴',
                title: '先躺为敬',
                desc: '睡到自然醒、回家陪爸妈……班先不上了，觉先补上',
                flavor: '↑ 隐藏/自由类结局概率',
                color: 'from-purple-500 to-indigo-500',
                flags: { familyBondInit: 2 },
                boostEvents: ['rk', 'minimalism', 'freedom']
            }
        ];

        const container = document.getElementById('first-thing-options');
        container.innerHTML = '';

        FIRST_THING_OPTIONS.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'first-thing-card touch-btn';
            btn.style.animation = `slideUp 0.4s ${idx * 0.08}s cubic-bezier(0.16,1,0.3,1) both`;
            btn.innerHTML = `
                <div class="text-3xl mb-2">${opt.emoji}</div>
                <div class="text-base font-black text-gray-800 mb-1 leading-snug">${opt.title}</div>
                <div class="text-xs text-gray-500 mb-2 leading-relaxed">${opt.desc}</div>`;

            btn.addEventListener('click', () => {
                this.ui.getSfx().play('select');
                // 禁用所有选项
                container.querySelectorAll('.first-thing-card').forEach(b => {
                    b.disabled = true;
                    b.style.opacity = '0.3';
                    b.style.pointerEvents = 'none';
                    b.style.transform = 'scale(0.95)';
                });
                // 高亮选中
                btn.style.opacity = '1';
                btn.style.transform = 'scale(1.03)';
                btn.style.borderColor = 'rgba(124,58,237,0.5)';
                btn.style.boxShadow = '0 0 20px rgba(124,58,237,0.15)';

                // 保存选择，延迟后开始游戏
                this.firstThingChoice = opt;
                setTimeout(() => {
                    this.startGameWithDirection(opt);
                }, 800);
            });

            container.appendChild(btn);
        });
    }

    startGameWithDirection(choice) {
        // 初始化游戏，直接进入固定行动选择页（v36.0取消月初固定事件）
        this.engine.initGame(this.selectedResignStyle, this.playerName);

        // 应用方向选择的 flags
        if (choice.flags) {
            for (const [key, val] of Object.entries(choice.flags)) {
                if (key === 'familyBondInit') {
                    this.engine.state.familyBond = val;
                } else {
                    this.engine.state[key] = val;
                }
            }
        }

        // 保存方向选择到 state，供 pickStageEvent 加权使用
        this.engine.state.firstThingDirection = choice.id;
        this.engine.state.boostEventPrefixes = choice.boostEvents || [];

        // [v19.0] 将"裸辞第一件事"对应的入门事件标记为已使用，避免重复触发
        const DIRECTION_GATEWAY_EVENTS = {
            goout:   ['sp001', 'sp002', 'sp021'],        // 旅行/户外/网球入口事件
            hustle:  [],                                  // 理财入门事件（fin003已删除）
            fun:     ['sp003', 'sp037'],                  // 宠物店/脱口秀入口事件
            chill:   [],                                  // 躺平类无需跳过入口事件
        };
        const gatewayEvents = DIRECTION_GATEWAY_EVENTS[choice.id] || [];
        gatewayEvents.forEach(evtId => {
            this.engine.state.usedEventIds.add(evtId);
        });

        // 添加日志提示
        const directionNames = {
            goout: '出去浪一圈 🌍',
            hustle: '搞钱搞事业 💰',
            fun: '找点乐子 🎉',
            chill: '先躺为敬 😴'
        };
        this.engine.addLog(`🎯 裸辞第一件事：${directionNames[choice.id] || choice.title}`);
        this.engine.addLog(`💡 方向已确认，祝你好运！`);

        // [v44.0] 开局随机事件：选完方向后立即弹出，不在行动页停留
        setTimeout(() => {
            this.engine.triggerFirstDayEvent(choice.id);
        }, 100);
    }

    // [BUG FIX v3] 继续存档游戏
    continueGame() {
        const loaded = this.engine.loadGame();
        if (!loaded) {
            this.showToast('❌ 存档加载失败！');
            return;
        }
        const state = this.engine.getState();
        this.playerName = state.playerName || '打工人';
        if (state.gameOver) {
            this.showToast('⚠️ 存档已结束，请开始新游戏');
            return;
        }
        // 显示游戏界面并恢复状态
        this.ui.showScreen('game');
        this.ui.renderAttrBars();
        this.ui.renderActionPanel();
        // 恢复当前月的状态
        const stage = this.engine.getCurrentStage();
        this.ui.renderGamePanel({
            month: state.month,
            stage,
            monthPhase: state.monthPhase || 1
        });
        this.ui.updateHeader({
            month: state.month,
            stage,
            monthPhase: state.monthPhase || 1
        });
        // [BUG FIX v5] 恢复日志（eventLog是最新在前，addLogEntry用prepend，需要反向遍历才能保持顺序）
        [...state.eventLog].reverse().forEach(entry => this.ui.addLogEntry(entry));

        // 恢复存档里的待处理事件或结算
        if (state.waitingForHuabei) {
            this.ui.currentEvent = state.pendingEvent;
            this.ui.showEventModal(state.pendingEvent, false, false, true);
        } else if (state.pendingHuabeiSettlement) {
            this.engine.continueAfterHuabei();
        } else if (state.waitingForSettlement) {
            this.engine.state.waitingForSettlement = false;
            this.engine.continueAfterSettlement();
        } else if (state.waitingForReview) {
            this.engine.doQuarterlyReview();
        } else if (state.pendingThresholdEvent) {
            this.ui.currentEvent = state.pendingThresholdEvent;
            this.ui.pendingMonthDone = state.monthPhase === 3 && !state.pendingEvent;
            this.ui.showEventModal(state.pendingThresholdEvent, false, true);
        } else if (state.pendingEventCandidates?.length) {
            this.ui.showEventCandidatesPanel(state.pendingEventCandidates);
        } else if (state.pendingEvent) {
            this.ui.currentEvent = state.pendingEvent;
            this.ui.showEventModal(state.pendingEvent);
        }

        this.showToast('✅ 存档加载成功！');
    }

    // [v20.0] 多周目快速开始：跳过辞职动画，直接从"裸辞第一件事"开始
    startNewGamePlus() {
        // 弹出一个轻量级名字输入弹窗
        const overlay = document.createElement('div');
        overlay.className = 'fixed inset-0 z-[300] flex items-center justify-center';
        overlay.style.background = 'rgba(30, 27, 58, 0.5)';
        overlay.style.backdropFilter = 'blur(8px)';
        overlay.style.webkitBackdropFilter = 'blur(8px)';
        overlay.style.opacity = '0';
        overlay.style.transition = 'opacity 0.3s';

        // 尝试获取上次存档中的玩家名
        let lastPlayerName = '裸辞的神';
        try {
            const saveData = localStorage.getItem('naoci_save');
            if (saveData) {
                const parsed = JSON.parse(saveData);
                if (parsed.playerName) lastPlayerName = parsed.playerName;
            }
        } catch(e) {}

        overlay.innerHTML = `
            <div class="glass-card p-6 w-full max-w-xs mx-4" style="animation:scaleIn 0.4s cubic-bezier(0.16,1,0.3,1)">
                <div class="text-center mb-4">
                    <span class="text-3xl block mb-2">⚡</span>
                    <h3 class="text-lg font-black bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">多周目快速开始</h3>
                    <p class="text-xs text-gray-400 mt-1">跳过辞职动画，直奔裸辞生活</p>
                </div>
                <div class="mb-4">
                    <label class="text-xs text-gray-500 font-bold mb-1 block">你的名字</label>
                    <input type="text" id="ngplus-name-input" maxlength="8" placeholder="填写名字" value="${escapeHtml(lastPlayerName)}" 
                        class="w-full px-3 py-2.5 rounded-xl text-sm text-gray-800 font-medium border-2 border-violet-200 focus:border-violet-500 focus:outline-none transition-all"
                        style="background:rgba(255,255,255,0.8)" autocomplete="off">
                </div>
                <div class="flex gap-2">
                    <button id="ngplus-cancel" class="flex-1 py-2.5 rounded-xl text-sm font-bold text-gray-500 transition-all active:scale-95" style="background:rgba(200,195,220,0.2);border:1px solid rgba(200,195,220,0.3)">
                        取消
                    </button>
                    <button id="ngplus-confirm" class="flex-1 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl text-sm font-bold transition-all active:scale-95 glow-btn">
                        开始！
                    </button>
                </div>
            </div>`;

        document.body.appendChild(overlay);
        requestAnimationFrame(() => { overlay.style.opacity = '1'; });

        const nameInput = overlay.querySelector('#ngplus-name-input');
        const confirmBtn = overlay.querySelector('#ngplus-confirm');
        const cancelBtn = overlay.querySelector('#ngplus-cancel');

        // 自动选中输入框文字
        setTimeout(() => { nameInput.focus(); nameInput.select(); }, 300);

        cancelBtn.addEventListener('click', () => {
            this.ui.getSfx().play('click');
            overlay.style.opacity = '0';
            setTimeout(() => overlay.remove(), 300);
        });

        confirmBtn.addEventListener('click', () => {
            const name = nameInput.value.trim();
            if (!name) {
                nameInput.style.borderColor = '#ef4444';
                nameInput.style.animation = 'none';
                requestAnimationFrame(() => { nameInput.style.animation = 'shake 0.3s'; });
                return;
            }
            this.ui.getSfx().play('select');
            this.playerName = name;
            // 随机选一个裸辞姿势（多周目不需要再选）
            const randomStyleIdx = Math.floor(Math.random() * RESIGN_STYLES.length);
            this.selectedResignStyle = RESIGN_STYLES[randomStyleIdx].id;

            // 淡出弹窗
            overlay.style.opacity = '0';
            setTimeout(() => {
                overlay.remove();
                // 直接跳到"裸辞第一件事"选择页面
                this.ui.showScreen('first-thing');
                this.renderFirstThingOptions();
            }, 300);
        });

        // 回车确认
        nameInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') confirmBtn.click();
        });
    }

    showToast(text) {
        const toast = document.createElement('div');
        toast.className = 'notification-toast';
        toast.innerHTML = `<div class="notification-inner">
            <div class="notification-icon" style="background:rgba(16,185,129,0.12)">💾</div>
            <div class="notification-body">
                <div class="notification-title">系统提示</div>
                <div class="notification-text">${text}</div>
            </div>
        </div>`;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3600);
    }

    playIntro() {
        // 开场标题渐入效果
        const title = document.querySelector('#screen-start h1');
        const subtitle = document.querySelector('#screen-start .text-xl');
        const buttons = document.querySelectorAll('#screen-start button');

        if (title) {
            title.style.opacity = '0';
            title.style.transform = 'translateY(20px)';
            setTimeout(() => {
                title.style.transition = 'opacity 0.8s, transform 0.8s cubic-bezier(0.16,1,0.3,1)';
                title.style.opacity = '1';
                title.style.transform = 'translateY(0)';
            }, 200);
        }
        if (subtitle) {
            subtitle.style.opacity = '0';
            setTimeout(() => {
                subtitle.style.transition = 'opacity 0.6s';
                subtitle.style.opacity = '1';
            }, 600);
        }
        buttons.forEach((btn, i) => {
            btn.style.opacity = '0';
            btn.style.transform = 'translateY(15px)';
            setTimeout(() => {
                btn.style.transition = 'opacity 0.5s, transform 0.5s cubic-bezier(0.16,1,0.3,1)';
                btn.style.opacity = '1';
                btn.style.transform = 'translateY(0)';
            }, 800 + i * 150);
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new App();
});
