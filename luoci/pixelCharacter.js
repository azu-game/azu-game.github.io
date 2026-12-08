// pixelCharacter.js - 像素小人角色系统
// 支持男/女切换、待机动画、6种行为动画（休息、搞钱、运动、充电、放空、社交）

const PIXEL = 3; // 每个像素块大小
const CHAR_W = 16; // 角色宽度（像素格数）
const CHAR_H = 24; // 角色高度（像素格数）
const CANVAS_W = CHAR_W * PIXEL + 40; // canvas宽度留边距
const CANVAS_H = CHAR_H * PIXEL + 30; // canvas高度留边距

// 调色板
const COLORS = {
    // 皮肤
    skin: '#FFDAB9',
    skinShadow: '#E8B88A',
    // 男性配色
    maleHair: '#4A3728',
    maleShirt: '#4A90D9',
    maleShirtShadow: '#3570B0',
    malePants: '#2C3E50',
    malePantsShadow: '#1A252F',
    // 女性配色
    femaleHair: '#6B3FA0',
    femaleHairLight: '#8B5FCC',
    femaleShirt: '#FF6B9D',
    femaleShirtShadow: '#D44A7A',
    femalePants: '#5B6BBF',
    femalePantsShadow: '#4555A0',
    femaleSkirt: '#FF6B9D',
    // 通用
    eye: '#2C1810',
    mouth: '#D46A6A',
    shoe: '#3C2415',
    shoeShadow: '#2A1A0F',
    outline: '#1A1A2E',
    white: '#FFFFFF',
    blush: '#FFB3B3',
    // 道具颜色
    laptop: '#555555',
    laptopScreen: '#6BE0F0',
    book: '#E8443A',
    bookPage: '#FFF8DC',
    dumbbell: '#888888',
    dumbbellWeight: '#555555',
    zzz: '#9B9ECF',
    leaf: '#4CAF50',
    leafDark: '#2E7D32',
    heart: '#FF6B9D',
    coffee: '#8B6914',
    steam: '#DDDDDD',
    musicNote: '#FF9800',
    sweat: '#87CEEB',
};

// ======= 像素矩阵定义 =======
// 0=透明, 字母=颜色代码

// 颜色映射：根据性别动态映射
function getColorMap(gender) {
    const isM = gender === 'male';
    return {
        'O': COLORS.outline,
        'S': COLORS.skin,
        's': COLORS.skinShadow,
        'H': isM ? COLORS.maleHair : COLORS.femaleHair,
        'h': isM ? COLORS.maleHair : COLORS.femaleHairLight,
        'T': isM ? COLORS.maleShirt : COLORS.femaleShirt,
        't': isM ? COLORS.maleShirtShadow : COLORS.femaleShirtShadow,
        'P': isM ? COLORS.malePants : COLORS.femalePants,
        'p': isM ? COLORS.malePantsShadow : COLORS.femalePantsShadow,
        'E': COLORS.eye,
        'M': COLORS.mouth,
        'B': COLORS.shoe,
        'b': COLORS.shoeShadow,
        'W': COLORS.white,
        'R': COLORS.blush,
        'K': isM ? COLORS.femalePants : COLORS.femaleSkirt,
    };
}

// 男性待机帧1（正面朝前，双手自然下垂）
const MALE_IDLE_1 = [
    '0000000000000000',
    '00000HHHHHH00000',
    '0000HHHHHHHH0000',
    '0000HHHHHHH00000',
    '0000HHHHHHHH0000',
    '0000SSSSSSSS0000',
    '000SSESWWSES0000',
    '000SSSSMSSS00000',
    '0000SSSSSS000000',
    '00000TTTT0000000',
    '0000TTTTTT000000',
    '000TTTTTTTT00000',
    '000TSTTTTST00000',
    '000TSTTTTST00000',
    '0000STTTTS000000',
    '00000TTTT0000000',
    '00000PPPP0000000',
    '0000PPPPPP000000',
    '0000PP00PP000000',
    '0000PP00PP000000',
    '0000PP00PP000000',
    '0000Bb00Bb000000',
    '0000BB00BB000000',
    '0000000000000000',
];

// 男性待机帧2（微微呼吸/晃动）
const MALE_IDLE_2 = [
    '0000000000000000',
    '00000HHHHHH00000',
    '0000HHHHHHHH0000',
    '0000HHHHHHH00000',
    '0000HHHHHHHH0000',
    '0000SSSSSSSS0000',
    '000SSESWWSES0000',
    '000SSSSMSSS00000',
    '0000SSSSSS000000',
    '00000TTTT0000000',
    '0000TTTTTT000000',
    '000TTTTTTTT00000',
    '000TSTTTTST00000',
    '000TSTTTTST00000',
    '0000STTTTS000000',
    '00000TTTT0000000',
    '00000PPPP0000000',
    '0000PPPPPP000000',
    '0000PP00PP000000',
    '0000PP00PP000000',
    '0000PP00PP000000',
    '0000bB00bB000000',
    '0000BB00BB000000',
    '0000000000000000',
];

// 女性待机帧1
const FEMALE_IDLE_1 = [
    '0000000000000000',
    '0000hHHHHHh00000',
    '000HHHHHHHHHH000',
    '000HHHHHHHHHH000',
    '000HHHHHHHHH0000',
    '000HSSSSSSSH0000',
    '000SSESWWSESH000',
    '000SSSRMSRSS0000',
    '0000SSSSSS000000',
    '00000TTTT0000000',
    '0000TTTTTK000000',
    '000TTTTTTTT00000',
    '000TSTTTTST00000',
    '000TSTTTTST00000',
    '0000SKKKKS000000',
    '0000KKKKKK000000',
    '00000KKKK0000000',
    '00000PP0PP000000',
    '00000PP0PP000000',
    '00000PP0PP000000',
    '00000PP0PP000000',
    '00000Bb0Bb000000',
    '00000BB0BB000000',
    '0000000000000000',
];

// 女性待机帧2
const FEMALE_IDLE_2 = [
    '0000000000000000',
    '0000hHHHHHh00000',
    '000HHHHHHHHHH000',
    '000HHHHHHHHHH000',
    '000HHHHHHHHH0000',
    '000HSSSSSSSH0000',
    '000SSESWWSESH000',
    '000SSSRMSRSS0000',
    '0000SSSSSS000000',
    '00000TTTT0000000',
    '0000TTTTTK000000',
    '000TTTTTTTT00000',
    '000TSTTTTST00000',
    '000TSTTTTST00000',
    '0000SKKKKS000000',
    '0000KKKKKK000000',
    '00000KKKK0000000',
    '00000PP0PP000000',
    '00000PP0PP000000',
    '00000PP0PP000000',
    '00000PP0PP000000',
    '00000bB0bB000000',
    '00000BB0BB000000',
    '0000000000000000',
];

// 休息动画帧（躺着+ZZZ）
const REST_FRAME_1 = [
    '0000000000000000',
    '0000000000000000',
    '0000000000000000',
    '0000000000000000',
    '0000000000000000',
    '0000000000000000',
    '0000000000000000',
    '0000000000000000',
    '0000000000000000',
    '0000000000000000',
    '0000000000000000',
    '0000000000000000',
    'PPPPPPTTTTTTSSSS',
    'PPPPPPTTTTTTSSSH',
    'PPPPPPTTTTTSESSH',
    'BBBBPPtTTTSESSHH',
    '0000000000SSSHH0',
    '0000000000000000',
    '0000000000000000',
    '0000000000000000',
    '0000000000000000',
    '0000000000000000',
    '0000000000000000',
    '0000000000000000',
];

// 运动动画帧1（跑步姿势1 - 左脚前）
const EXERCISE_FRAME_1 = [
    '0000000000000000',
    '00000HHHHHH00000',
    '0000HHHHHHHH0000',
    '0000HHHHHHH00000',
    '0000HHHHHHHH0000',
    '0000SSSSSSSS0000',
    '000SSESWWSES0000',
    '000SSSSMSSS00000',
    '0000SSSSSS000000',
    '00000TTTT0000000',
    '0000TTTTTT000000',
    '00STTTTTTTTS0000',
    '00S0TTTTTT0S0000',
    '0000STTTTS000000',
    '00000TTTT0000000',
    '00000PPPP0000000',
    '0000PP00PP000000',
    '000PP0000PP00000',
    '00PP000000PP0000',
    '0PP00000000P0000',
    '0Bb0000000Bb0000',
    '0BB0000000BB0000',
    '0000000000000000',
    '0000000000000000',
];

// 运动动画帧2（跑步姿势2 - 右脚前）
const EXERCISE_FRAME_2 = [
    '0000000000000000',
    '00000HHHHHH00000',
    '0000HHHHHHHH0000',
    '0000HHHHHHH00000',
    '0000HHHHHHHH0000',
    '0000SSSSSSSS0000',
    '000SSESWWSES0000',
    '000SSSSMSSS00000',
    '0000SSSSSS000000',
    '00000TTTT0000000',
    '0000TTTTTT000000',
    '00STTTTTTTTS0000',
    '00S0TTTTTT0S0000',
    '0000STTTTS000000',
    '00000TTTT0000000',
    '00000PPPP0000000',
    '00000PP0PP000000',
    '00000PP00PP00000',
    '0000PP0000PP0000',
    '0000P00000PP0000',
    '0000Bb0000Bb0000',
    '0000BB0000BB0000',
    '0000000000000000',
    '0000000000000000',
];

// 搞钱动画帧1（坐着打电脑）
const FREELANCE_FRAME_1 = [
    '0000000000000000',
    '00000HHHHHH00000',
    '0000HHHHHHHH0000',
    '0000HHHHHHH00000',
    '0000HHHHHHHH0000',
    '0000SSSSSSSS0000',
    '000SSESWWSES0000',
    '000SSSSMSSS00000',
    '0000SSSSSS000000',
    '00000TTTT0000000',
    '0000TTTTTT000000',
    '000STTTTTTS00000',
    '000S0TTTT0S00000',
    '0000STTTTS000000',
    '00000TTTT0000000',
    '00000PPPP0000000',
    '0000PPPPPP000000',
    '0000PPPPPP000000',
    '0000PP00PP000000',
    '0000BB00BB000000',
    '0000000000000000',
    '0000000000000000',
    '0000000000000000',
    '0000000000000000',
];

// 充电动画帧1（看书姿势）
const STUDY_FRAME_1 = [
    '0000000000000000',
    '00000HHHHHH00000',
    '0000HHHHHHHH0000',
    '0000HHHHHHH00000',
    '0000HHHHHHHH0000',
    '0000SSSSSSSS0000',
    '000SSESWWSES0000',
    '000SSSSMSSS00000',
    '0000SSSSSSS00000',
    '00000TTTT0000000',
    '0000TTTTTT000000',
    '000TTTTTTTT00000',
    '000TSTTTTST00000',
    '000TST00TST00000',
    '0000ST00TS000000',
    '00000TTTT0000000',
    '00000PPPP0000000',
    '0000PPPPPP000000',
    '0000PP00PP000000',
    '0000PP00PP000000',
    '0000PP00PP000000',
    '0000Bb00Bb000000',
    '0000BB00BB000000',
    '0000000000000000',
];

// 放空动画帧1（坐地上发呆）
const CHILL_FRAME_1 = [
    '0000000000000000',
    '0000000000000000',
    '0000000000000000',
    '0000000000000000',
    '00000HHHHHH00000',
    '0000HHHHHHHH0000',
    '0000HHHHHHH00000',
    '0000HHHHHHHH0000',
    '0000SSSSSSSS0000',
    '000SSESWWSES0000',
    '000SSSSMSSS00000',
    '0000SSSSSS000000',
    '00000TTTT0000000',
    '0000TTTTTT000000',
    '000TTTTTTTT00000',
    '00STTTTTTTTS0000',
    '00S00TTTT00S0000',
    '0000PPPPPP000000',
    '0000PPPPPP000000',
    '000PPPPPPPP00000',
    '000BB0000BB00000',
    '0000000000000000',
    '0000000000000000',
    '0000000000000000',
];

// 社交动画帧1（挥手打招呼）
const SOCIAL_FRAME_1 = [
    '0000000000000000',
    '00000HHHHHH00000',
    '0000HHHHHHHH0000',
    '0000HHHHHHH00000',
    '0000HHHHHHHH0000',
    '0000SSSSSSSS0000',
    '000SSESWWSES0000',
    '000SSSSMSSSS0000',
    '0000SSSSSS000000',
    '00000TTTT0000000',
    '0000TTTTTT000000',
    '000TTTTTTTTS0000',
    '000TSTTTTSS00000',
    '000TSTTTT0S00000',
    '0000STTTTS000000',
    '00000TTTT0000000',
    '00000PPPP0000000',
    '0000PPPPPP000000',
    '0000PP00PP000000',
    '0000PP00PP000000',
    '0000PP00PP000000',
    '0000Bb00Bb000000',
    '0000BB00BB000000',
    '0000000000000000',
];

// 社交动画帧2（另一个挥手姿势）
const SOCIAL_FRAME_2 = [
    '0000000000000000',
    '00000HHHHHH00000',
    '0000HHHHHHHH0000',
    '0000HHHHHHH00000',
    '0000HHHHHHHH0000',
    '0000SSSSSSSS0000',
    '000SSESWWSES0000',
    '000SSSSMSSSS0000',
    '0000SSSSSS000000',
    '00000TTTT00S0000',
    '0000TTTTTTS00000',
    '000TTTTTTTS00000',
    '000TSTTTT0000000',
    '000TSTTTT0000000',
    '0000STTTTS000000',
    '00000TTTT0000000',
    '00000PPPP0000000',
    '0000PPPPPP000000',
    '0000PP00PP000000',
    '0000PP00PP000000',
    '0000PP00PP000000',
    '0000Bb00Bb000000',
    '0000BB00BB000000',
    '0000000000000000',
];

// ======= 绘制引擎 =======
function drawFrame(ctx, frame, colorMap, offsetX = 0, offsetY = 0) {
    for (let y = 0; y < frame.length; y++) {
        const row = frame[y];
        for (let x = 0; x < row.length; x++) {
            const ch = row[x];
            if (ch === '0') continue;
            const color = colorMap[ch];
            if (!color) continue;
            ctx.fillStyle = color;
            ctx.fillRect(offsetX + x * PIXEL, offsetY + y * PIXEL, PIXEL, PIXEL);
        }
    }
}

// 绘制浮动ZZZ
function drawZzz(ctx, tick, offsetX, offsetY) {
    const t = (tick % 120) / 120;
    ctx.font = `bold ${10 + Math.sin(t * Math.PI * 2) * 2}px monospace`;
    ctx.fillStyle = COLORS.zzz;
    ctx.globalAlpha = 0.6 + Math.sin(t * Math.PI) * 0.4;
    ctx.fillText('Z', offsetX + 55 + Math.sin(t * Math.PI * 4) * 3, offsetY + 20 - t * 15);
    ctx.font = `bold ${8}px monospace`;
    ctx.fillText('z', offsetX + 62 + Math.cos(t * Math.PI * 3) * 4, offsetY + 12 - t * 12);
    ctx.font = `bold ${6}px monospace`;
    ctx.fillText('z', offsetX + 68 + Math.sin(t * Math.PI * 5) * 2, offsetY + 6 - t * 10);
    ctx.globalAlpha = 1;
}

// 绘制汗滴（运动）
function drawSweat(ctx, tick, offsetX, offsetY) {
    const t = (tick % 60) / 60;
    ctx.fillStyle = COLORS.sweat;
    ctx.globalAlpha = 1 - t;
    const sz = 2 + t;
    ctx.beginPath();
    ctx.arc(offsetX + 18 + Math.random() * 2, offsetY + 12 + t * 20, sz, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(offsetX + 52 + Math.random() * 2, offsetY + 14 + t * 18, sz * 0.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
}

// 绘制音符（社交）
function drawMusicNote(ctx, tick, offsetX, offsetY) {
    const t = (tick % 90) / 90;
    ctx.font = `${12 + Math.sin(t * Math.PI * 2) * 2}px serif`;
    ctx.fillStyle = COLORS.musicNote;
    ctx.globalAlpha = 0.7 + Math.sin(t * Math.PI) * 0.3;
    ctx.fillText('♪', offsetX + 58 + Math.sin(t * Math.PI * 3) * 5, offsetY + 8 - t * 18);
    ctx.font = '10px serif';
    ctx.fillText('♫', offsetX + 50 + Math.cos(t * Math.PI * 2) * 4, offsetY + 15 - t * 12);
    ctx.globalAlpha = 1;
}

// 绘制电脑屏幕闪烁（搞钱）
function drawLaptopGlow(ctx, tick, offsetX, offsetY) {
    const t = (tick % 40) / 40;
    const brightness = 0.3 + Math.sin(t * Math.PI * 2) * 0.15;
    // 小电脑图标在手前
    ctx.fillStyle = COLORS.laptop;
    ctx.fillRect(offsetX + 22, offsetY + 42, 18, 12);
    ctx.fillStyle = COLORS.laptopScreen;
    ctx.globalAlpha = 0.7 + brightness;
    ctx.fillRect(offsetX + 24, offsetY + 44, 14, 8);
    // 键盘
    ctx.globalAlpha = 1;
    ctx.fillStyle = COLORS.laptop;
    ctx.fillRect(offsetX + 20, offsetY + 54, 22, 3);
    // 代码行
    ctx.fillStyle = '#FFFFFF';
    ctx.globalAlpha = 0.8;
    const lines = [0, 3, 6];
    lines.forEach((ly, i) => {
        const w = 4 + ((tick + i * 7) % 8);
        ctx.fillRect(offsetX + 25, offsetY + 45 + ly, w, 1);
    });
    ctx.globalAlpha = 1;
}

// 绘制书本（充电）
function drawBook(ctx, tick, offsetX, offsetY) {
    const t = (tick % 80) / 80;
    // 书本
    ctx.fillStyle = COLORS.book;
    ctx.fillRect(offsetX + 24, offsetY + 36, 14, 18);
    ctx.fillStyle = COLORS.bookPage;
    ctx.fillRect(offsetX + 26, offsetY + 38, 10, 14);
    // 翻页效果
    ctx.fillStyle = COLORS.bookPage;
    ctx.globalAlpha = 0.6 + Math.sin(t * Math.PI * 2) * 0.4;
    ctx.fillRect(offsetX + 26 + Math.sin(t * Math.PI) * 3, offsetY + 38, 5, 14);
    ctx.globalAlpha = 1;
    // 文字行
    ctx.fillStyle = '#999';
    for (let i = 0; i < 4; i++) {
        ctx.fillRect(offsetX + 28, offsetY + 40 + i * 3, 6, 1);
    }
    // 💡灵感特效
    const sparkle = (tick % 120) / 120;
    if (sparkle > 0.7) {
        ctx.font = '10px serif';
        ctx.fillStyle = '#FFD700';
        ctx.globalAlpha = (sparkle - 0.7) / 0.3;
        ctx.fillText('💡', offsetX + 45, offsetY + 10);
        ctx.globalAlpha = 1;
    }
}

// 绘制叶子漂浮（放空）
function drawLeaves(ctx, tick, offsetX, offsetY) {
    const count = 3;
    for (let i = 0; i < count; i++) {
        const t = ((tick + i * 40) % 120) / 120;
        ctx.fillStyle = i % 2 === 0 ? COLORS.leaf : COLORS.leafDark;
        ctx.globalAlpha = 0.5 + Math.sin(t * Math.PI) * 0.4;
        const lx = offsetX + 10 + i * 20 + Math.sin(t * Math.PI * 2 + i) * 8;
        const ly = offsetY + 5 + t * 55;
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(t * Math.PI * 2 + i);
        ctx.fillRect(-2, -1, 4, 2);
        ctx.fillRect(-1, -2, 2, 4);
        ctx.restore();
    }
    ctx.globalAlpha = 1;
}

// 绘制爱心（社交）
function drawHearts(ctx, tick, offsetX, offsetY) {
    const t = (tick % 100) / 100;
    ctx.font = `${8 + Math.sin(t * Math.PI * 2) * 2}px serif`;
    ctx.fillStyle = COLORS.heart;
    ctx.globalAlpha = 0.5 + Math.sin(t * Math.PI) * 0.5;
    ctx.fillText('❤', offsetX + 55, offsetY + 12 - t * 10);
    ctx.globalAlpha = 1;
}

// 绘制咖啡蒸汽（放空额外特效）
function drawSteam(ctx, tick, offsetX, offsetY) {
    for (let i = 0; i < 3; i++) {
        const t = ((tick + i * 25) % 80) / 80;
        ctx.fillStyle = COLORS.steam;
        ctx.globalAlpha = 0.3 - t * 0.3;
        const sx = offsetX + 5 + i * 4 + Math.sin(t * Math.PI * 3 + i) * 2;
        const sy = offsetY + 55 - t * 15;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.5 + t, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.globalAlpha = 1;
}

// ======= 动画管理器类 =======
export class PixelCharacter {
    constructor(canvasElement) {
        this.canvas = canvasElement;
        this.ctx = canvasElement.getContext('2d');
        this.gender = 'male'; // 'male' | 'female'
        this.currentAction = 'idle'; // 'idle' | 'rest' | 'freelance' | 'exercise' | 'study' | 'chill' | 'social'
        this.tick = 0;
        this.animFrame = 0;
        this.animTimer = null;
        this.actionAnimTimer = null;
        this.actionAnimDone = false;

        // Canvas尺寸
        this.canvas.width = CANVAS_W;
        this.canvas.height = CANVAS_H;
        this.canvas.style.imageRendering = 'pixelated';

        // 开始待机动画
        this.startIdleLoop();
    }

    setGender(gender) {
        this.gender = gender;
        // 如果当前是待机状态，立即重绘
        if (this.currentAction === 'idle') {
            this.drawCurrentFrame();
        }
    }

    // 播放行为动画，完成后回调
    playActionAnimation(actionId, onComplete) {
        this.currentAction = actionId;
        this.actionAnimDone = false;
        this.tick = 0;
        this.animFrame = 0;

        // 停止待机循环
        if (this.animTimer) {
            cancelAnimationFrame(this.animTimer);
            this.animTimer = null;
        }

        // 行为动画持续时间（帧数）
        const duration = 90; // 约1.5秒
        let frameCount = 0;

        const animate = () => {
            this.tick++;
            frameCount++;
            this.drawCurrentFrame();

            if (frameCount < duration) {
                this.actionAnimTimer = requestAnimationFrame(animate);
            } else {
                // 动画结束，恢复待机
                this.actionAnimDone = true;
                this.currentAction = 'idle';
                this.startIdleLoop();
                if (onComplete) onComplete();
            }
        };

        this.actionAnimTimer = requestAnimationFrame(animate);
    }

    // 开始待机循环
    startIdleLoop() {
        if (this.animTimer) cancelAnimationFrame(this.animTimer);
        const loop = () => {
            this.tick++;
            this.drawCurrentFrame();
            this.animTimer = requestAnimationFrame(loop);
        };
        this.animTimer = requestAnimationFrame(loop);
    }

    // 绘制当前帧
    drawCurrentFrame() {
        const ctx = this.ctx;
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        const colorMap = getColorMap(this.gender);
        const ox = 5; // X偏移
        const oy = 3; // Y偏移

        switch (this.currentAction) {
            case 'idle':
                this._drawIdle(ctx, colorMap, ox, oy);
                break;
            case 'rest':
                this._drawRest(ctx, colorMap, ox, oy);
                break;
            case 'exercise':
                this._drawExercise(ctx, colorMap, ox, oy);
                break;
            case 'freelance':
                this._drawFreelance(ctx, colorMap, ox, oy);
                break;
            case 'study':
                this._drawStudy(ctx, colorMap, ox, oy);
                break;
            case 'chill':
                this._drawChill(ctx, colorMap, ox, oy);
                break;
            case 'social':
                this._drawSocial(ctx, colorMap, ox, oy);
                break;
        }

        // 绘制地面阴影
        if (this.currentAction !== 'rest') {
            ctx.fillStyle = 'rgba(0,0,0,0.08)';
            ctx.beginPath();
            ctx.ellipse(ox + CHAR_W * PIXEL / 2, oy + CHAR_H * PIXEL - 2, 18, 4, 0, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    _drawIdle(ctx, colorMap, ox, oy) {
        // 呼吸动效：微小Y偏移
        const breathOffset = Math.sin(this.tick * 0.06) * 1.2;
        const frame = this.gender === 'male'
            ? (this.tick % 80 < 40 ? MALE_IDLE_1 : MALE_IDLE_2)
            : (this.tick % 80 < 40 ? FEMALE_IDLE_1 : FEMALE_IDLE_2);
        drawFrame(ctx, frame, colorMap, ox, oy + breathOffset);

        // 待机时偶尔眨眼效果
        const blinkCycle = this.tick % 200;
        if (blinkCycle > 190 && blinkCycle < 198) {
            // 用皮肤色覆盖眼睛区域模拟眨眼
            ctx.fillStyle = COLORS.skin;
            const eyeY = oy + breathOffset + 6 * PIXEL;
            ctx.fillRect(ox + 3 * PIXEL, eyeY, PIXEL, PIXEL);
            ctx.fillRect(ox + 7 * PIXEL, eyeY, PIXEL, PIXEL);
        }
    }

    _drawRest(ctx, colorMap, ox, oy) {
        // 躺下的角色 + ZZZ
        const breathOffset = Math.sin(this.tick * 0.04) * 0.8;
        drawFrame(ctx, REST_FRAME_1, colorMap, ox - 5, oy + 4 + breathOffset);
        drawZzz(ctx, this.tick, ox, oy);

        // 枕头
        ctx.fillStyle = '#E8E0FF';
        ctx.fillRect(ox + 42, oy + 44 + breathOffset, 12, 8);
        ctx.fillStyle = '#D4C8F0';
        ctx.fillRect(ox + 43, oy + 45 + breathOffset, 10, 6);
    }

    _drawExercise(ctx, colorMap, ox, oy) {
        // 跑步 + 汗滴
        const bounce = Math.abs(Math.sin(this.tick * 0.15)) * 3;
        const frame = this.tick % 20 < 10 ? EXERCISE_FRAME_1 : EXERCISE_FRAME_2;
        drawFrame(ctx, frame, colorMap, ox, oy - bounce);
        drawSweat(ctx, this.tick, ox, oy - bounce);

        // 地面跑动灰尘
        if (this.tick % 15 < 8) {
            ctx.fillStyle = 'rgba(180,170,160,0.3)';
            const dx = (this.tick % 30) * 1.5;
            ctx.beginPath();
            ctx.arc(ox + 20 - dx, oy + CHAR_H * PIXEL - 5, 2 + Math.random() * 2, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    _drawFreelance(ctx, colorMap, ox, oy) {
        // 坐着打字 + 电脑屏幕
        const typeOffset = Math.sin(this.tick * 0.2) * 0.5;
        drawFrame(ctx, FREELANCE_FRAME_1, colorMap, ox, oy + typeOffset);
        drawLaptopGlow(ctx, this.tick, ox, oy + typeOffset);

        // 金币特效（搞钱嘛）
        const coinT = (this.tick % 100) / 100;
        if (coinT > 0.6) {
            ctx.font = '10px serif';
            ctx.fillStyle = '#FFD700';
            ctx.globalAlpha = 1 - (coinT - 0.6) / 0.4;
            ctx.fillText('$', ox + 50 + Math.sin(coinT * Math.PI * 3) * 5, oy + 15 - (coinT - 0.6) * 25);
            ctx.globalAlpha = 1;
        }
    }

    _drawStudy(ctx, colorMap, ox, oy) {
        // 站着看书
        const readOffset = Math.sin(this.tick * 0.05) * 0.8;
        drawFrame(ctx, STUDY_FRAME_1, colorMap, ox, oy + readOffset);
        drawBook(ctx, this.tick, ox, oy + readOffset);
    }

    _drawChill(ctx, colorMap, ox, oy) {
        // 坐着发呆 + 叶子飘落
        const chillOffset = Math.sin(this.tick * 0.03) * 1;
        drawFrame(ctx, CHILL_FRAME_1, colorMap, ox, oy + chillOffset);
        drawLeaves(ctx, this.tick, ox, oy);
        drawSteam(ctx, this.tick, ox, oy + chillOffset);

        // 思考泡泡
        const bubbleT = (this.tick % 150) / 150;
        if (bubbleT > 0.3 && bubbleT < 0.8) {
            const ba = (bubbleT - 0.3) / 0.5;
            ctx.globalAlpha = Math.sin(ba * Math.PI) * 0.6;
            ctx.fillStyle = '#FFF';
            ctx.strokeStyle = '#CCC';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(ox + 55, oy + 10, 8, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            // 小圆点
            ctx.beginPath();
            ctx.arc(ox + 50, oy + 20, 2.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(ox + 47, oy + 25, 1.5, 0, Math.PI * 2);
            ctx.fill();
            // 泡泡里的省略号
            ctx.fillStyle = '#AAA';
            ctx.font = '7px monospace';
            ctx.fillText('...', ox + 50, oy + 13);
            ctx.globalAlpha = 1;
        }
    }

    _drawSocial(ctx, colorMap, ox, oy) {
        // 挥手 + 音符 + 爱心
        const waveOffset = Math.sin(this.tick * 0.08) * 1;
        const frame = this.tick % 30 < 15 ? SOCIAL_FRAME_1 : SOCIAL_FRAME_2;
        drawFrame(ctx, frame, colorMap, ox, oy + waveOffset);
        drawMusicNote(ctx, this.tick, ox, oy);
        drawHearts(ctx, this.tick, ox, oy);
    }

    // 销毁
    destroy() {
        if (this.animTimer) cancelAnimationFrame(this.animTimer);
        if (this.actionAnimTimer) cancelAnimationFrame(this.actionAnimTimer);
    }
}

// ======= 创建函数（方便UI层调用）=======
export function createPixelCharacter(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return null;

    // 清空容器
    container.innerHTML = '';

    // 创建canvas
    const canvas = document.createElement('canvas');
    canvas.className = 'pixel-character-canvas';
    container.appendChild(canvas);

    return new PixelCharacter(canvas);
}
