// pixelArt.js - 像素风配图生成器
// 使用Canvas API动态生成像素风场景插图，根据事件背景文本自动匹配场景

const PX = 4; // 基础像素大小
const W = 320; // canvas宽度
const H = 160; // canvas高度

// ========== 场景真实图片映射 ==========
// 支持 day/night 两种变体，匹配时根据 isNight 选择
const SCENE_IMAGES = {
    bedroom: {
        day: 'assets/scenes/bedroom_day.png',
        night: 'assets/scenes/bedroom_night.png',
    },
    livingRoom: {
        day: 'assets/scenes/livingroom_day.png',
    },
    office: {
        day: 'assets/scenes/office_day.png',
    },
    street: {
        day: 'assets/scenes/street_day.png',
        night: 'assets/scenes/street_night.png',
    },
    cafe: {
        day: 'assets/scenes/cafe_day.png',
    },
    park: {
        day: 'assets/scenes/park_day.png',
    },
    supermarket: {
        day: 'assets/scenes/supermarket_day.png',
    },
    gym: {
        day: 'assets/scenes/gym_day.png',
    },
    restaurant: {
        day: 'assets/scenes/restaurant_day.png',
    },
    beach: {
        day: 'assets/scenes/beach_day.png',
    },
    library: {
        day: 'assets/scenes/library_day.png',
    },
    kitchen: {
        day: 'assets/scenes/kitchen_day.png',
    },
    tennis: {
        day: 'assets/scenes/tennis_day.png',
    },
    hospital: {
        day: 'assets/scenes/hospital_day.png',
    },
    finance: {
        day: 'assets/scenes/finance_day.png',
    },
    phone: {
        day: 'assets/scenes/phone_day.png',
    },
};

// 图片预加载缓存
const IMAGE_CACHE = {};
function preloadImage(url) {
    if (IMAGE_CACHE[url]) return IMAGE_CACHE[url];
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = url;
    IMAGE_CACHE[url] = img;
    return img;
}
// 启动时预加载所有场景图片
Object.values(SCENE_IMAGES).forEach(variants => {
    Object.values(variants).forEach(url => preloadImage(url));
});

// ========== 调色板 ==========
const PALETTE = {
    // 天空
    sky_day: '#87CEEB', sky_sunset: '#FF7E5F', sky_night: '#1a1a2e',
    sky_dawn: '#FFB88C', sky_cloudy: '#b0b8c8',
    // 自然
    grass: '#4ade80', grass_dark: '#22c55e', tree_trunk: '#8B6914',
    tree_leaf: '#2d8a4e', tree_leaf2: '#22c55e', flower_red: '#ef4444',
    flower_yellow: '#fbbf24', water: '#38bdf8', water_dark: '#0284c7',
    sand: '#fbbf24', mountain: '#6b7280', mountain_snow: '#f0f0f0',
    // 建筑
    wall: '#e5e7eb', wall2: '#d1d5db', wall_warm: '#fef3c7',
    roof: '#ef4444', roof2: '#dc2626', window_frame: '#60a5fa',
    window_glass: '#93c5fd', door: '#92400e', floor: '#d4a76a',
    floor_tile: '#e2e8f0', brick: '#c2410c', concrete: '#9ca3af',
    // 室内
    desk: '#92400e', screen_on: '#60a5fa', screen_glow: '#93c5fd',
    chair: '#374151', bed_frame: '#78350f', bed_sheet: '#ede9fe',
    pillow: '#fef3c7', lamp_on: '#fef08a', lamp_off: '#6b7280',
    bookshelf: '#78350f', book1: '#ef4444', book2: '#3b82f6',
    book3: '#22c55e', sofa: '#7c3aed', table: '#92400e',
    fridge: '#f0f0f0', kitchen: '#d97706',
    // 人物
    skin: '#FDBCB4', hair_black: '#1f2937', hair_brown: '#92400e',
    shirt: '#7c3aed', pants: '#1f2937', shoes: '#111827',
    // 其他
    phone: '#1f2937', phone_screen: '#60a5fa', money: '#22c55e',
    coin: '#fbbf24', heart: '#ef4444', star: '#fbbf24',
    cloud: '#f0f9ff', sun: '#fbbf24', moon: '#fef3c7',
};

// ========== 核心绘制工具 ==========
function px(ctx, x, y, color, size = 1) {
    ctx.fillStyle = color;
    ctx.fillRect(x * PX, y * PX, PX * size, PX * size);
}

function rect(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x * PX, y * PX, w * PX, h * PX);
}

function line(ctx, x1, y1, x2, y2, color) {
    const dx = Math.abs(x2 - x1), dy = Math.abs(y2 - y1);
    const sx = x1 < x2 ? 1 : -1, sy = y1 < y2 ? 1 : -1;
    let err = dx - dy, cx = x1, cy = y1;
    while (true) {
        px(ctx, cx, cy, color);
        if (cx === x2 && cy === y2) break;
        const e2 = 2 * err;
        if (e2 > -dy) { err -= dy; cx += sx; }
        if (e2 < dx) { err += dx; cy += sy; }
    }
}

// 绘制小人（通用像素人物）
function drawPerson(ctx, x, y, opts = {}) {
    const { hair = PALETTE.hair_black, shirt = PALETTE.shirt, facing = 'right', sitting = false } = opts;
    // 头
    rect(ctx, x + 1, y, 3, 3, PALETTE.skin);
    rect(ctx, x + 1, y - 1, 3, 1, hair);
    px(ctx, x, y - 1, hair);
    px(ctx, x + 4, y - 1, hair);
    // 眼睛
    px(ctx, x + 1, y + 1, '#1f2937');
    px(ctx, x + 3, y + 1, '#1f2937');
    if (sitting) {
        // 坐姿：身体+腿
        rect(ctx, x, y + 3, 5, 3, shirt);
        rect(ctx, x, y + 6, 2, 2, PALETTE.pants);
        rect(ctx, x + 3, y + 6, 2, 2, PALETTE.pants);
    } else {
        // 站姿
        rect(ctx, x + 1, y + 3, 3, 4, shirt);
        rect(ctx, x + 1, y + 7, 1, 3, PALETTE.pants);
        rect(ctx, x + 3, y + 7, 1, 3, PALETTE.pants);
        px(ctx, x + 1, y + 10, PALETTE.shoes);
        px(ctx, x + 3, y + 10, PALETTE.shoes);
    }
}

// 绘制云朵
function drawCloud(ctx, x, y) {
    rect(ctx, x + 2, y, 4, 1, '#fff');
    rect(ctx, x + 1, y + 1, 6, 1, '#fff');
    rect(ctx, x, y + 2, 8, 1, '#fff');
    rect(ctx, x + 1, y + 3, 6, 1, '#f8fafc');
}

// 绘制太阳
function drawSun(ctx, x, y) {
    rect(ctx, x, y, 3, 3, PALETTE.sun);
    px(ctx, x + 1, y - 1, PALETTE.sun);
    px(ctx, x - 1, y + 1, PALETTE.sun);
    px(ctx, x + 3, y + 1, PALETTE.sun);
    px(ctx, x + 1, y + 3, PALETTE.sun);
}

// 绘制月亮
function drawMoon(ctx, x, y) {
    rect(ctx, x, y, 3, 3, PALETTE.moon);
    px(ctx, x + 2, y, PALETTE.sky_night);
    px(ctx, x + 2, y + 2, PALETTE.sky_night);
}

// 绘制星星
function drawStars(ctx, count = 8) {
    const maxX = W / PX, maxY = 12;
    for (let i = 0; i < count; i++) {
        const sx = Math.floor((i * 37 + 13) % maxX);
        const sy = Math.floor((i * 23 + 7) % maxY);
        px(ctx, sx, sy, i % 3 === 0 ? '#fef3c7' : '#fff');
    }
}

// 绘制树
function drawTree(ctx, x, y) {
    // 树干
    rect(ctx, x + 2, y + 4, 2, 4, PALETTE.tree_trunk);
    // 树冠
    rect(ctx, x + 1, y + 1, 4, 3, PALETTE.tree_leaf);
    rect(ctx, x, y + 2, 6, 2, PALETTE.tree_leaf2);
    rect(ctx, x + 2, y, 2, 1, PALETTE.tree_leaf);
}

// 绘制窗户
function drawWindow(ctx, x, y, lit = false) {
    rect(ctx, x, y, 4, 4, PALETTE.window_frame);
    rect(ctx, x + 1, y + 1, 2, 2, lit ? PALETTE.lamp_on : PALETTE.window_glass);
}

// ========== 场景绘制函数 ==========

// 场景1: 卧室/家里（躺床、刷手机、失眠）
function drawBedroom(ctx, opts = {}) {
    const isNight = opts.night || false;
    // 天空/背景
    rect(ctx, 0, 0, 80, 40, isNight ? PALETTE.sky_night : PALETTE.sky_day);
    if (isNight) { drawMoon(ctx, 65, 3); drawStars(ctx, 12); }
    else { drawSun(ctx, 68, 3); drawCloud(ctx, 10, 5); }
    // 墙壁
    rect(ctx, 0, 10, 80, 30, PALETTE.wall_warm);
    // 窗户
    drawWindow(ctx, 8, 12, isNight);
    // 地板
    rect(ctx, 0, 30, 80, 10, PALETTE.floor);
    // 床
    rect(ctx, 30, 24, 22, 3, PALETTE.bed_frame);
    rect(ctx, 30, 21, 22, 3, PALETTE.bed_sheet);
    rect(ctx, 30, 20, 5, 2, PALETTE.pillow);
    // 人物（躺床上）
    rect(ctx, 33, 19, 3, 2, PALETTE.skin);
    px(ctx, 34, 19, PALETTE.hair_black);
    rect(ctx, 36, 20, 10, 2, PALETTE.bed_sheet);
    // 床头柜 + 台灯
    rect(ctx, 54, 22, 5, 5, PALETTE.desk);
    rect(ctx, 55, 19, 3, 3, PALETTE.lamp_on);
    // 手机光芒
    if (opts.phone) {
        rect(ctx, 38, 18, 2, 3, PALETTE.phone);
        px(ctx, 38, 18, PALETTE.phone_screen);
        px(ctx, 39, 18, PALETTE.phone_screen);
    }
}

// 场景2: 客厅/沙发（看电视、发呆、哭泣）
function drawLivingRoom(ctx, opts = {}) {
    rect(ctx, 0, 0, 80, 40, PALETTE.wall_warm);
    // 挂画
    rect(ctx, 10, 5, 10, 7, '#7c3aed');
    rect(ctx, 11, 6, 8, 5, '#c4b5fd');
    // 窗户
    drawWindow(ctx, 55, 4, true);
    // 地板
    rect(ctx, 0, 28, 80, 12, PALETTE.floor_tile);
    // 沙发
    rect(ctx, 15, 22, 20, 6, PALETTE.sofa);
    rect(ctx, 13, 19, 3, 9, PALETTE.sofa);
    rect(ctx, 35, 19, 3, 9, PALETTE.sofa);
    // 人坐在沙发上
    drawPerson(ctx, 22, 14, { sitting: true, shirt: '#7c3aed' });
    // 茶几
    rect(ctx, 40, 25, 12, 2, PALETTE.table);
    rect(ctx, 42, 27, 2, 4, PALETTE.table);
    rect(ctx, 48, 27, 2, 4, PALETTE.table);
    // 杯子
    rect(ctx, 44, 23, 2, 2, '#fef3c7');
    // 电视
    rect(ctx, 58, 14, 14, 10, '#1f2937');
    rect(ctx, 59, 15, 12, 8, opts.tvOn ? '#60a5fa' : '#374151');
}

// 场景3: 办公室/工位（上班回忆、面试）
function drawOffice(ctx, opts = {}) {
    rect(ctx, 0, 0, 80, 40, '#f0f0f0');
    // 天花板灯
    rect(ctx, 20, 0, 2, 3, '#d1d5db');
    rect(ctx, 18, 3, 6, 1, PALETTE.lamp_on);
    rect(ctx, 50, 0, 2, 3, '#d1d5db');
    rect(ctx, 48, 3, 6, 1, PALETTE.lamp_on);
    // 地板
    rect(ctx, 0, 30, 80, 10, PALETTE.floor_tile);
    // 工位1
    rect(ctx, 5, 22, 16, 2, PALETTE.desk);
    rect(ctx, 8, 24, 2, 6, PALETTE.desk);
    rect(ctx, 17, 24, 2, 6, PALETTE.desk);
    // 电脑
    rect(ctx, 8, 17, 10, 5, '#374151');
    rect(ctx, 9, 18, 8, 3, PALETTE.screen_on);
    // 人物坐在工位
    drawPerson(ctx, 10, 13, { sitting: true, shirt: '#60a5fa' });
    // 工位2
    rect(ctx, 35, 22, 16, 2, PALETTE.desk);
    rect(ctx, 38, 17, 10, 5, '#374151');
    rect(ctx, 39, 18, 8, 3, PALETTE.screen_on);
    // 工位隔板
    rect(ctx, 28, 15, 1, 15, '#d1d5db');
    // 植物
    rect(ctx, 60, 25, 4, 5, '#92400e');
    rect(ctx, 59, 22, 6, 3, PALETTE.tree_leaf);
    rect(ctx, 60, 20, 4, 2, PALETTE.tree_leaf2);
}

// 场景4: 街道/城市（散步、逛街、外出）
function drawStreet(ctx, opts = {}) {
    const isNight = opts.night || false;
    rect(ctx, 0, 0, 80, 40, isNight ? PALETTE.sky_night : PALETTE.sky_day);
    if (isNight) { drawStars(ctx, 10); drawMoon(ctx, 65, 2); }
    else { drawSun(ctx, 68, 3); drawCloud(ctx, 15, 4); drawCloud(ctx, 45, 6); }
    // 远处建筑轮廓
    rect(ctx, 0, 16, 12, 14, '#9ca3af');
    rect(ctx, 14, 12, 10, 18, '#6b7280');
    rect(ctx, 26, 18, 8, 12, '#9ca3af');
    rect(ctx, 36, 10, 12, 20, '#6b7280');
    rect(ctx, 50, 14, 10, 16, '#9ca3af');
    rect(ctx, 62, 16, 18, 14, '#6b7280');
    // 窗户（亮灯）
    for (let b = 0; b < 6; b++) {
        const bx = [2, 16, 28, 38, 52, 64][b];
        const by = [18, 14, 20, 12, 16, 18][b];
        for (let wy = 0; wy < 3; wy++) {
            for (let wx = 0; wx < 2; wx++) {
                px(ctx, bx + wx * 4 + 1, by + wy * 3, isNight ? PALETTE.lamp_on : PALETTE.window_glass);
                px(ctx, bx + wx * 4 + 2, by + wy * 3, isNight ? PALETTE.lamp_on : PALETTE.window_glass);
            }
        }
    }
    // 马路
    rect(ctx, 0, 30, 80, 10, '#374151');
    // 斑马线
    for (let i = 0; i < 5; i++) rect(ctx, 35 + i * 3, 31, 2, 8, '#fff');
    // 人行道
    rect(ctx, 0, 29, 80, 2, '#d1d5db');
    // 人物
    drawPerson(ctx, 20, 19, { shirt: '#ef4444' });
    // 路灯
    rect(ctx, 55, 18, 1, 12, '#6b7280');
    rect(ctx, 53, 17, 5, 1, '#6b7280');
    if (isNight) px(ctx, 55, 16, PALETTE.lamp_on);
}

// 场景5: 咖啡馆（喝咖啡、读书、思考）
function drawCafe(ctx) {
    rect(ctx, 0, 0, 80, 40, '#fef3c7');
    // 门口窗户
    rect(ctx, 0, 5, 80, 2, '#92400e');
    rect(ctx, 5, 8, 12, 10, PALETTE.window_glass);
    rect(ctx, 60, 8, 12, 10, PALETTE.window_glass);
    // 招牌
    rect(ctx, 25, 1, 30, 5, '#92400e');
    rect(ctx, 27, 2, 26, 3, '#fef3c7');
    // 地板
    rect(ctx, 0, 28, 80, 12, '#d4a76a');
    // 吧台
    rect(ctx, 50, 20, 20, 2, '#78350f');
    rect(ctx, 52, 22, 2, 8, '#78350f');
    rect(ctx, 66, 22, 2, 8, '#78350f');
    // 咖啡机
    rect(ctx, 55, 16, 6, 4, '#6b7280');
    rect(ctx, 56, 14, 4, 2, '#9ca3af');
    // 桌椅
    rect(ctx, 10, 24, 10, 1, PALETTE.table);
    rect(ctx, 14, 25, 2, 5, PALETTE.table);
    rect(ctx, 30, 24, 10, 1, PALETTE.table);
    rect(ctx, 34, 25, 2, 5, PALETTE.table);
    // 人物坐着喝咖啡
    drawPerson(ctx, 12, 16, { sitting: true, shirt: '#7c3aed' });
    // 杯子
    rect(ctx, 17, 22, 2, 2, '#fef3c7');
    // 笔记本
    rect(ctx, 32, 22, 4, 2, '#374151');
    px(ctx, 33, 22, PALETTE.screen_on);
    px(ctx, 34, 22, PALETTE.screen_on);
    // 绿植
    rect(ctx, 74, 22, 3, 6, '#92400e');
    rect(ctx, 73, 19, 5, 3, PALETTE.tree_leaf);
}

// 场景6: 公园/户外（运动、散步、放空）
function drawPark(ctx) {
    rect(ctx, 0, 0, 80, 40, PALETTE.sky_day);
    drawSun(ctx, 65, 3);
    drawCloud(ctx, 10, 4);
    drawCloud(ctx, 40, 7);
    // 远山
    for (let i = 0; i < 80; i++) {
        const h = Math.sin(i * 0.08) * 5 + 18;
        rect(ctx, i, Math.floor(h), 1, 30 - Math.floor(h), '#86efac');
    }
    // 草地
    rect(ctx, 0, 25, 80, 15, PALETTE.grass);
    rect(ctx, 0, 28, 80, 12, PALETTE.grass_dark);
    // 树
    drawTree(ctx, 5, 16);
    drawTree(ctx, 60, 18);
    drawTree(ctx, 72, 16);
    // 小路
    for (let i = 25; i < 38; i++) {
        rect(ctx, 30 + (i - 25) * 0.3, i, 8, 1, '#d4a76a');
    }
    // 人物散步
    drawPerson(ctx, 35, 17, { shirt: '#22c55e' });
    // 花
    px(ctx, 15, 26, PALETTE.flower_red);
    px(ctx, 18, 27, PALETTE.flower_yellow);
    px(ctx, 50, 25, PALETTE.flower_red);
    px(ctx, 53, 26, PALETTE.flower_yellow);
    // 长椅
    rect(ctx, 45, 24, 8, 1, '#78350f');
    rect(ctx, 45, 25, 1, 3, '#78350f');
    rect(ctx, 52, 25, 1, 3, '#78350f');
}

// 场景7: 超市/商场（购物、逛街）
function drawSupermarket(ctx) {
    rect(ctx, 0, 0, 80, 40, '#f0f0f0');
    // 天花板
    rect(ctx, 0, 0, 80, 5, '#e5e7eb');
    // 灯管
    rect(ctx, 10, 3, 20, 1, PALETTE.lamp_on);
    rect(ctx, 50, 3, 20, 1, PALETTE.lamp_on);
    // 地板
    rect(ctx, 0, 32, 80, 8, PALETTE.floor_tile);
    // 货架1
    rect(ctx, 5, 8, 15, 20, '#d4a76a');
    for (let i = 0; i < 4; i++) {
        rect(ctx, 6, 9 + i * 5, 13, 1, '#92400e');
        for (let j = 0; j < 4; j++) {
            rect(ctx, 7 + j * 3, 10 + i * 5, 2, 3, ['#ef4444', '#3b82f6', '#22c55e', '#fbbf24'][j]);
        }
    }
    // 货架2
    rect(ctx, 35, 8, 15, 20, '#d4a76a');
    for (let i = 0; i < 4; i++) {
        rect(ctx, 36, 9 + i * 5, 13, 1, '#92400e');
        for (let j = 0; j < 4; j++) {
            rect(ctx, 37 + j * 3, 10 + i * 5, 2, 3, ['#f97316', '#8b5cf6', '#06b6d4', '#ec4899'][j]);
        }
    }
    // 收银台
    rect(ctx, 60, 22, 12, 4, '#78350f');
    rect(ctx, 62, 20, 4, 2, '#374151'); // 收银机
    // 人物推购物车
    drawPerson(ctx, 26, 22, { shirt: '#f97316' });
    // 购物车
    rect(ctx, 22, 28, 6, 4, '#9ca3af');
    rect(ctx, 22, 26, 6, 2, '#d1d5db');
}

// 场景8: 健身房/运动场（跑步、健身）
function drawGym(ctx) {
    rect(ctx, 0, 0, 80, 40, '#e5e7eb');
    // 镜子
    rect(ctx, 5, 5, 30, 15, '#bfdbfe');
    rect(ctx, 4, 4, 32, 1, '#9ca3af');
    rect(ctx, 4, 20, 32, 1, '#9ca3af');
    // 地板
    rect(ctx, 0, 28, 80, 12, '#374151');
    // 跑步机
    rect(ctx, 45, 20, 14, 8, '#6b7280');
    rect(ctx, 47, 15, 2, 5, '#6b7280');
    rect(ctx, 48, 14, 6, 3, '#374151');
    px(ctx, 49, 14, PALETTE.screen_on);
    px(ctx, 50, 14, PALETTE.screen_on);
    // 哑铃
    rect(ctx, 68, 26, 2, 2, '#374151');
    rect(ctx, 66, 27, 6, 1, '#374151');
    rect(ctx, 65, 26, 2, 3, '#1f2937');
    rect(ctx, 72, 26, 2, 3, '#1f2937');
    // 人物跑步
    drawPerson(ctx, 47, 10, { shirt: '#ef4444' });
    // 水瓶
    rect(ctx, 40, 26, 2, 3, '#38bdf8');
}

// 场景9: 餐厅/吃饭（聚餐、外卖）
function drawRestaurant(ctx) {
    rect(ctx, 0, 0, 80, 40, '#fef3c7');
    // 灯
    rect(ctx, 30, 2, 2, 5, '#6b7280');
    rect(ctx, 26, 7, 10, 3, '#fef08a');
    // 地板
    rect(ctx, 0, 30, 80, 10, '#d4a76a');
    // 餐桌
    rect(ctx, 18, 22, 20, 2, PALETTE.table);
    rect(ctx, 22, 24, 2, 6, PALETTE.table);
    rect(ctx, 32, 24, 2, 6, PALETTE.table);
    // 盘子和食物
    rect(ctx, 22, 20, 4, 2, '#f0f0f0'); // 盘子
    rect(ctx, 23, 19, 2, 1, '#ef4444'); // 食物
    rect(ctx, 28, 20, 4, 2, '#f0f0f0');
    rect(ctx, 29, 19, 2, 1, '#22c55e');
    // 椅子
    rect(ctx, 20, 24, 3, 3, '#78350f');
    rect(ctx, 33, 24, 3, 3, '#78350f');
    // 人物
    drawPerson(ctx, 21, 14, { sitting: true, shirt: '#7c3aed' });
    drawPerson(ctx, 32, 14, { sitting: true, shirt: '#22c55e' });
    // 墙上装饰
    rect(ctx, 55, 8, 10, 8, '#c4b5fd');
    rect(ctx, 56, 9, 8, 6, '#ede9fe');
    // 绿植
    rect(ctx, 68, 24, 3, 6, '#92400e');
    rect(ctx, 67, 21, 5, 3, PALETTE.tree_leaf);
}

// 场景10: 手机/社交媒体（刷手机、朋友圈、招聘）
function drawPhoneScreen(ctx, opts = {}) {
    rect(ctx, 0, 0, 80, 40, '#1f2937');
    // 大手机
    rect(ctx, 22, 3, 36, 34, '#374151');
    rect(ctx, 23, 2, 34, 1, '#374151');
    rect(ctx, 24, 4, 32, 30, '#f8fafc');
    // 状态栏
    rect(ctx, 24, 4, 32, 2, '#7c3aed');
    // 内容区
    if (opts.type === 'chat') {
        // 聊天界面
        rect(ctx, 26, 8, 20, 3, '#ede9fe');
        rect(ctx, 34, 13, 20, 3, '#dcfce7');
        rect(ctx, 26, 18, 18, 3, '#ede9fe');
        rect(ctx, 36, 23, 18, 3, '#dcfce7');
    } else if (opts.type === 'job') {
        // 招聘界面
        for (let i = 0; i < 4; i++) {
            rect(ctx, 26, 8 + i * 6, 28, 4, i % 2 === 0 ? '#eff6ff' : '#f0fdf4');
            rect(ctx, 27, 9 + i * 6, 10, 1, '#3b82f6');
            rect(ctx, 27, 10 + i * 6, 16, 1, '#9ca3af');
        }
    } else {
        // 社交媒体/朋友圈
        rect(ctx, 26, 8, 28, 8, '#fef3c7');
        rect(ctx, 27, 16, 8, 1, '#ef4444');
        rect(ctx, 26, 19, 28, 8, '#eff6ff');
        rect(ctx, 27, 27, 8, 1, '#3b82f6');
    }
    // 底部导航
    rect(ctx, 24, 31, 32, 3, '#e5e7eb');
    // 手（握手机）
    rect(ctx, 20, 28, 4, 8, PALETTE.skin);
    rect(ctx, 56, 28, 4, 8, PALETTE.skin);
}

// 场景11: 旅行/海边（旅游、度假）
function drawBeach(ctx) {
    // 渐变天空
    rect(ctx, 0, 0, 80, 8, '#FF7E5F');
    rect(ctx, 0, 8, 80, 6, '#feb47b');
    rect(ctx, 0, 14, 80, 4, '#87CEEB');
    drawSun(ctx, 60, 3);
    drawCloud(ctx, 10, 5);
    // 海
    rect(ctx, 0, 18, 80, 8, PALETTE.water);
    rect(ctx, 0, 22, 80, 4, PALETTE.water_dark);
    // 波浪
    for (let i = 0; i < 80; i += 6) {
        px(ctx, i, 18, '#fff');
        px(ctx, i + 3, 19, '#fff');
    }
    // 沙滩
    rect(ctx, 0, 26, 80, 14, PALETTE.sand);
    rect(ctx, 0, 30, 80, 10, '#e5a000');
    // 遮阳伞
    rect(ctx, 20, 22, 1, 8, '#78350f');
    rect(ctx, 15, 20, 12, 2, '#ef4444');
    rect(ctx, 16, 19, 10, 1, '#ef4444');
    // 沙滩椅
    rect(ctx, 18, 26, 8, 2, '#60a5fa');
    rect(ctx, 17, 25, 2, 4, '#60a5fa');
    // 人物
    drawPerson(ctx, 21, 18, { shirt: '#fbbf24' });
    // 椰子树
    rect(ctx, 60, 18, 2, 12, '#78350f');
    rect(ctx, 55, 16, 4, 2, PALETTE.tree_leaf);
    rect(ctx, 59, 15, 6, 2, PALETTE.tree_leaf2);
    rect(ctx, 62, 16, 4, 2, PALETTE.tree_leaf);
    // 贝壳
    px(ctx, 40, 28, '#ec4899');
    px(ctx, 50, 30, '#fbbf24');
}

// 场景12: 图书馆/学习（考研、看书）
function drawLibrary(ctx) {
    rect(ctx, 0, 0, 80, 40, '#fef3c7');
    // 书架
    rect(ctx, 0, 5, 80, 2, '#78350f');
    for (let i = 0; i < 10; i++) {
        rect(ctx, 2 + i * 8, 7, 3, 8, ['#ef4444', '#3b82f6', '#22c55e', '#fbbf24', '#8b5cf6', '#f97316', '#06b6d4', '#ec4899', '#84cc16', '#a855f7'][i]);
    }
    rect(ctx, 0, 15, 80, 2, '#78350f');
    for (let i = 0; i < 10; i++) {
        rect(ctx, 3 + i * 8, 17, 3, 6, ['#3b82f6', '#ef4444', '#fbbf24', '#22c55e', '#f97316', '#8b5cf6', '#ec4899', '#06b6d4', '#a855f7', '#84cc16'][i]);
    }
    rect(ctx, 0, 23, 80, 1, '#78350f');
    // 地板
    rect(ctx, 0, 32, 80, 8, PALETTE.floor);
    // 桌子
    rect(ctx, 15, 28, 25, 1, PALETTE.desk);
    rect(ctx, 20, 29, 2, 4, PALETTE.desk);
    rect(ctx, 35, 29, 2, 4, PALETTE.desk);
    // 书和笔记本
    rect(ctx, 18, 26, 5, 2, '#ef4444');
    rect(ctx, 25, 26, 4, 2, '#3b82f6');
    // 台灯
    rect(ctx, 32, 24, 1, 4, '#6b7280');
    rect(ctx, 30, 23, 5, 1, PALETTE.lamp_on);
    // 人物看书
    drawPerson(ctx, 22, 19, { sitting: true, shirt: '#3b82f6' });
}

// 场景13: 厨房/做饭
function drawKitchen(ctx) {
    rect(ctx, 0, 0, 80, 40, '#fef3c7');
    // 地板
    rect(ctx, 0, 30, 80, 10, PALETTE.floor_tile);
    // 橱柜
    rect(ctx, 0, 10, 80, 3, '#d97706');
    rect(ctx, 0, 13, 80, 2, '#78350f');
    // 灶台
    rect(ctx, 20, 20, 15, 5, '#9ca3af');
    rect(ctx, 23, 19, 3, 1, '#ef4444'); // 火焰
    rect(ctx, 28, 19, 3, 1, '#ef4444');
    // 锅
    rect(ctx, 22, 16, 6, 3, '#374151');
    rect(ctx, 27, 16, 6, 3, '#374151');
    // 蒸气
    px(ctx, 24, 14, '#e5e7eb');
    px(ctx, 25, 13, '#d1d5db');
    px(ctx, 29, 14, '#e5e7eb');
    // 冰箱
    rect(ctx, 60, 10, 10, 20, PALETTE.fridge);
    rect(ctx, 61, 11, 8, 8, '#e5e7eb');
    rect(ctx, 61, 20, 8, 9, '#e5e7eb');
    rect(ctx, 69, 15, 1, 2, '#9ca3af');
    rect(ctx, 69, 24, 1, 2, '#9ca3af');
    // 人物做饭
    drawPerson(ctx, 24, 10, { shirt: '#f97316' });
    // 食材
    rect(ctx, 42, 23, 3, 2, '#22c55e');
    rect(ctx, 46, 23, 2, 2, '#ef4444');
    rect(ctx, 40, 22, 12, 1, '#78350f'); // 砧板
}

// 场景14: 医院/体检
function drawHospital(ctx) {
    rect(ctx, 0, 0, 80, 40, '#f0f9ff');
    // 墙
    rect(ctx, 0, 5, 80, 25, '#fff');
    // 红十字
    rect(ctx, 35, 7, 10, 3, '#ef4444');
    rect(ctx, 38, 4, 3, 10, '#ef4444');
    // 地板
    rect(ctx, 0, 30, 80, 10, '#e0f2fe');
    // 诊室桌
    rect(ctx, 40, 22, 16, 2, '#d1d5db');
    rect(ctx, 44, 24, 2, 6, '#d1d5db');
    rect(ctx, 52, 24, 2, 6, '#d1d5db');
    // 医生
    drawPerson(ctx, 48, 14, { sitting: true, shirt: '#fff' });
    // 患者
    drawPerson(ctx, 30, 14, { sitting: true, shirt: '#7c3aed' });
    // 椅子
    rect(ctx, 29, 22, 6, 3, '#60a5fa');
    // 药柜
    rect(ctx, 65, 12, 10, 15, '#d1d5db');
    for (let i = 0; i < 3; i++) {
        rect(ctx, 66, 13 + i * 5, 8, 3, '#bfdbfe');
    }
}

// 场景15: 网球场/运动场
function drawTennisCourt(ctx) {
    rect(ctx, 0, 0, 80, 40, PALETTE.sky_day);
    drawSun(ctx, 65, 3);
    drawCloud(ctx, 8, 5);
    // 球场
    rect(ctx, 5, 18, 70, 22, '#22c55e');
    rect(ctx, 8, 20, 64, 18, '#3b82f6');
    // 球网
    rect(ctx, 39, 18, 2, 14, '#fff');
    for (let i = 0; i < 14; i += 2) px(ctx, 39, 18 + i, '#d1d5db');
    // 线
    rect(ctx, 8, 20, 64, 1, '#fff');
    rect(ctx, 8, 37, 64, 1, '#fff');
    rect(ctx, 8, 20, 1, 18, '#fff');
    rect(ctx, 71, 20, 1, 18, '#fff');
    rect(ctx, 8, 28, 30, 1, '#fff');
    rect(ctx, 42, 28, 30, 1, '#fff');
    // 人物打球
    drawPerson(ctx, 20, 22, { shirt: '#fff' });
    // 球拍
    rect(ctx, 26, 25, 2, 4, '#fbbf24');
    px(ctx, 27, 23, '#fbbf24');
    // 网球
    px(ctx, 50, 25, '#84cc16');
    px(ctx, 51, 25, '#84cc16');
}

// 场景16: 金融/炒股
function drawFinance(ctx) {
    rect(ctx, 0, 0, 80, 40, '#1f2937');
    // 屏幕
    rect(ctx, 5, 3, 70, 25, '#0f172a');
    rect(ctx, 6, 4, 68, 23, '#0f172a');
    // K线图
    const prices = [15, 18, 14, 20, 17, 22, 19, 25, 23, 28, 24, 30, 26, 22, 18, 20, 24, 28, 32, 30, 27];
    for (let i = 0; i < prices.length - 1; i++) {
        const x = 8 + i * 3;
        const isUp = prices[i + 1] > prices[i];
        const top = Math.min(prices[i], prices[i + 1]);
        const h = Math.abs(prices[i + 1] - prices[i]);
        rect(ctx, x, 28 - top, 2, Math.max(1, h), isUp ? '#22c55e' : '#ef4444');
    }
    // 数字/标题区
    rect(ctx, 8, 5, 18, 3, '#22c55e');
    // 底部工具栏
    rect(ctx, 0, 30, 80, 10, '#374151');
    rect(ctx, 5, 32, 15, 6, '#22c55e');
    rect(ctx, 25, 32, 15, 6, '#ef4444');
    rect(ctx, 45, 32, 15, 6, '#3b82f6');
}

// ========== 场景关键词映射 ==========
const SCENE_KEYWORDS = [
    { scene: 'bedroom', keywords: ['床', '睡', '失眠', '醒', '闹钟', '被窝', '躺', '枕', '夜', '凌晨', '梦', '半夜', '午觉', '出租屋', '在家待', '熬夜', '家里', '收拾屋', '衣柜', '正装', '邋遢', '在家', '发霉', '不出门', '房东', '房租',
        '窗帘', '起不来', '赖床', '浑浑噩噩', '一点印象都没', '什么都没做', '空白的', '混日子', '屏幕使用时间', '日程记录', '不记得了', '胸口', '蒙头', '关机', '锁房间', '倒头就睡',
        '外卖续命', '躺到', '浑身发软', '电子榨菜', '没下床', '独居', '一个人住', '安全感', '姨妈', '止痛药', '素颜', '同居', '作息差异', '搬', '鼻子一酸'] },
    { scene: 'livingRoom', keywords: ['沙发', '客厅', '电视', '追剧', '发呆', '视频电话', '家具', '茶几', '投影', '看综艺', '改造出租屋', '居家', '香薰', '崩溃', '情绪', '坐在地上哭', '深夜一个人',
        '计划', '规划', '管理', '安排', '执行', '日子', '井井有条', '自律', '把日子过', '把生活过', '人生规划', '收支', '过好', '满分',
        '阶段复盘', '人生方向', '未来', '结婚', '买房', '生娃', '深夜长谈', '阳台', '掏心窝',
        '极简', '断舍离', '月花', '消费观', '纪录片', '需要', '丢掉', '打包',
        '自由职业', '经济自由', '收入翻倍', '稳定收入', '稳定了',
        '寺庙', '出家', '打坐', '念经', '种菜', '悟透', '阿弥陀佛',
        '团聚', '接来', '一起住',
        '闺蜜', '红酒', '薯片', '电影', '投屏',
        '出书', '畅销', '出版社',
        '播客', '平台头部',
        '精神领袖', '影响了很多人'] },
    { scene: 'office', keywords: ['工位', '办公', '公司', '加班', '打工', 'HR', '面试', '简历', '领导', '会议', '需求', '方案', '通知', '项目', '同事晒', '年终奖', '升职', '猎头', '内推', '岗位', '离职', '辞职', '工作群', '钉钉', '周报', 'offer', 'MCN',
        '日报', '复盘', '前同事', '缩水', '同事', 'KPI', '老板', '工作', '上班',
        '年薪', '天使轮', '融资', '创业', '合伙', '盈利', '投资人',
        '年会', '嘉宾', '分享', '登台', '当老板',
        'AI', '龙虾', 'OpenClaw', '部署', '调试', '量化', '策略', 'SaaS', '产品', '顾问',
        '工作室', '品牌方案', '运转', '大客户',
        '私活', '接单', '外包'] },
    { scene: 'street', keywords: ['街', '外面', '路上', '小区', '楼下', '遛弯', '下楼', '城市', '夜景', '路灯', '斑马线', '大爷下棋', '步行', '工作日下午', '附近',
        '地铁站', '地铁', '狂跑', '街上', '跑到', '冲出门', '夜跑',
        '骑车', '自行车', '电驴', '电动车',
        '工作日', '商场', '带娃阿姨', '退休大爷',
        '长沙', '夜市', '摆摊', '小摊',
        '发色', '美甲', '托尼', '染发', '剪头', '理发', '发型', '放飞'] },
    { scene: 'cafe', keywords: ['咖啡', '奶茶', '星巴克', '咖啡馆', '冰美式',
        '端着茶', '喝茶', '围观', '心如止水', '淡定', '冷静',
        '手冲', '拉花', '磨豆', '瑞幸', '茶颜悦色',
        '喝咖啡', '坐下就倒苦水'] },
    { scene: 'park', keywords: ['公园', '户外', '草地', '花', '阳光', '日出', '日落', '天空', '散步', '晒太阳', '湖', '河', '绿化', '大自然', '广场舞', '夕阳', '露营', '徒步', '爬山', '登山', '山顶',
        '鸟叫', '洒进房间', '清晨', '气色', '呼吸新鲜',
        '武功山', '金顶', '云海', '鳌太', '海拔', '格聂', '大环',
        '山野', '营地', '帐篷', '星空', '篝火', '山脊', '冰川',
        '花艺', '攀岩', '拳击',
        '插花', '樱花', '遛狗', '宠物公园',
        '逛展', '宠物', '毛孩子', '遛', '踩脸',
        '橘子洲头', '绿皮火车'] },
    { scene: 'supermarket', keywords: ['超市', '购物', '买东西', '商场', '逛街', '结账', '收银', '特价', '优惠', '打折', '导购', '购物车', '下单', '消费',
        '泡面', '便利店',
        '菜市场', '砍价', '大妈', '烟火气', '特价菜',
        '衣柜大换血', '彩色卫衣', '优衣库', '闲鱼淘'] },
    { scene: 'gym', keywords: ['健身', '跑步', '运动', '游泳', '瑜伽', '拉伸', '体育', '锻炼', '出汗', '马拉松', '球场',
        '心率', '睡眠', '全优', '手环', '面不改色', '年轻', '作息', '早睡早起', '5公里', '10公里', '膝盖',
        '普拉提', '冲浪', '潜水', '沙袋',
        '体力', '水泡', '滑雪', '粉雪'] },
    { scene: 'restaurant', keywords: ['餐厅', '聚餐', '火锅', '烧烤', '吃饭', '同学聚会', '美食', '饭局', '日料', '庆祝', '干杯', '不醉不归', '家庭聚会', '亲戚',
        '朋友来家里', '陶艺课', '兴趣班', '快乐',
        '约会', '在一起', '浪漫', '对方', '生日', '礼物',
        '见家长', '对方爸妈', '爸妈知道',
        '年夜饭', '除夕', '爸妈骄傲',
        '朋友组局', '脱离苦海', '庆功宴', '陪你',
        '爱情', '感情', '陪伴',
        '交友软件', '匹配', '赴约',
        '亲戚围攻', '灵魂拷问', '巴结',
        'Omakase', '寿司'] },
    { scene: 'phone', keywords: ['朋友圈', '短视频', '小红书', '抖音', 'B站', '微信', '飞书', '招聘软件', '红点', '搜索', '评论区', '闲鱼', '二手', '自媒体', '博主', 'vlog', '粉丝', '点赞', '热门', '播放量',
        '手机', '刷到', '帖子', '群', '语音', '消息', '又刷', '刷了', '视频', '知乎', '微博', '弹幕',
        '直播', '直播间', '推送', '弹窗', '充值', '游戏', 'QQ飞车', '王者', '三角洲', '代练', '打游戏', '赛道', '五排', '段位', '英雄', '排位',
        '限定', '皮肤', '电竞', '手游', 'UP池', '漫展', 'cos', '同人', '手办', '二次元', '声优', '番', 'Switch', '塞尔达',
        '脱口秀', '开放麦', '段子', '厂牌', '签约',
        '数字游民', '远程接活', '边走边',
        '账号', '涨粉', '运营', '摄影', '相机',
        '1个赞', '转发',
        '物业', '业主群', '邻居',
        '妈妈', '视频来电', '家族群', '短信', '催'] },
    { scene: 'beach', keywords: ['海', '旅行', '旅游', '度假', '机票', '沙滩', '冲浪', '海边', '三亚', '飞机', '酒店', '民宿', '巴厘岛', '冰岛', '极光', '出发', '携程', '攻略', '摄影团', '签证', '出国', '南美',
        '塞尔维亚', '清迈', '涛岛', '尼泊尔', '格鲁吉亚', '摩洛哥', '撒哈拉', '里斯本', '坎昆', '土耳其', '新西兰', '北海道', '日本',
        '穷游', '自驾', '环游', '背包', '滑翔伞', '热气球', '房车',
        '圣地巡礼', '秋叶原',
        '20城', '说走就走', '旅居'] },
    { scene: 'library', keywords: ['图书', '看书', '学习', '考研', '考公', '考试', '备考', '笔记', '理论', '课程', '教材', '培训', '行测', '申论', '教学', '创业', '计划书',
        '技能班', '投资自己', '读书', '写小红书',
        '自习室', '刷题', '研友', '模拟', '真题', '笔试', '上岸', '复试', '初试', '985', '录取',
        '课本', '字迹', '肖秀荣', '背一个忘一个',
        '教练证', 'CTA', '封闭集训', '教学理论'] },
    { scene: 'kitchen', keywords: ['厨房', '做饭', '炒菜', '煮', '食材', '冰箱', '菜谱', '开火', '早餐',
        '吃土', '泡面都买不起',
        '烘焙', '蛋糕', '戚风', '曲奇', '黄油', '烤箱',
        '做了一桌', '卖相', '灶台',
        '私房菜', '厨艺', '酸菜鱼',
        '泡面', '外卖吃腻', '做饭'] },
    { scene: 'hospital', keywords: ['医院', '医生', '体检', '看病', '检查', '手术', '疾病', '崴脚', '受伤', '体检报告', '异常', '腰突',
        '头晕', '心跳', '血压', '肝功能', '肠胃', '住院', '护士', '心电图', '心理咨询', '咨询师', '120',
        '催收', '逾期', '法律程序',
        '身体警报', '身体发出', '不规律生活',
        '食物中毒', '腹泻', '高反', '高原反应', '中暑', '肺炎',
        '真菌感染', '急诊', '呕吐', '拉血'] },
    { scene: 'tennis', keywords: ['网球', '球拍', '球场', '球馆', '教练证', '发球', '击球', '打球', 'CTA', '私教', '训练营',
        '正手', '反手', '郑钦文', '学生', '执教'] },
    { scene: 'finance', keywords: ['股票', '基金', '理财', '投资', '收益', '亏损', 'K线', '涨', '跌', '利息', '银行', '花呗', '借钱', '债务', '还款',
        '余额', '存款', '积蓄', '兼职', '回血', '归零', '攒', '省钱', '花钱', '账', '钱包',
        '黄金', '金豆', 'ETF', '纸黄金', '定投', '货基', '指基',
        '比特币', '虚拟币', '区块链', 'NFT',
        '茅台', '套利', '打新',
        '彩票', '中签', '刮刮乐',
        '财商', '资产配置', '被动收入',
        '存款翻', '总资产', '翻倍', '翻了',
        '记账', '算账', '房租+水电',
        '社保', '断缴', '医保', '公积金',
        '保安', '月薪', '包吃包住',
        '账单', '余额变动', '蒸发',
        '倒卖', '球鞋', '限量', '绝版'] },
];

// ========== 场景匹配 ==========
function matchScene(text) {
    let bestScene = null;
    let bestScore = 0;
    for (const { scene, keywords } of SCENE_KEYWORDS) {
        let score = 0;
        for (const kw of keywords) {
            if (text.includes(kw)) score += kw.length; // 长关键词权重更高
        }
        if (score > bestScore) {
            bestScore = score;
            bestScene = scene;
        }
    }
    // 没有任何关键词命中时返回 null（不显示场景图）
    return bestScore > 0 ? bestScene : null;
}

// ========== 场景渲染分发 ==========
const SCENE_RENDERERS = {
    bedroom: drawBedroom,
    livingRoom: drawLivingRoom,
    office: drawOffice,
    street: drawStreet,
    cafe: drawCafe,
    park: drawPark,
    supermarket: drawSupermarket,
    gym: drawGym,
    restaurant: drawRestaurant,
    phone: drawPhoneScreen,
    beach: drawBeach,
    library: drawLibrary,
    kitchen: drawKitchen,
    hospital: drawHospital,
    tennis: drawTennisCourt,
    finance: drawFinance,
};

// ========== 主导出函数 ==========
export function generatePixelArt(event) {
    // 分析事件文本匹配场景
    const fullText = `${event.background || ''} ${event.dialog?.content || ''} ${event.dialog?.speaker || ''}`;
    const scene = matchScene(fullText) || 'livingRoom'; // 匹配不到时兜底使用客厅场景

    // 提取选项（判断夜间等特殊参数）
    const isNight = /夜|凌晨|半夜|失眠|深夜|晚上|月亮/.test(fullText);

    // 使用真实场景图片
    const sceneImgs = SCENE_IMAGES[scene];
    if (sceneImgs) {
        const imgUrl = isNight ? (sceneImgs.night || sceneImgs.day) : (sceneImgs.day || sceneImgs.night);
        if (imgUrl) {
            // 创建包装容器，用于控制加载状态
            const wrapper = document.createElement('div');
            wrapper.style.cssText = 'width:100%;position:relative;min-height:80px;';

            const img = document.createElement('img');
            img.alt = scene;
            img.style.width = '100%';
            img.style.height = 'auto';
            img.style.borderRadius = '8px';
            img.style.display = 'none'; // 初始隐藏，加载完再显示
            img.style.imageRendering = 'auto';

            // 辅助函数：显示图片并清除容器背景
            const showImage = () => {
                img.style.display = 'block';
                // 延迟查找父容器，确保已挂载到DOM
                requestAnimationFrame(() => {
                    const slot = img.closest('.pixel-art-container');
                    if (slot) {
                        slot.style.background = 'transparent';
                        slot.style.boxShadow = '0 2px 8px rgba(124,58,237,0.10)';
                    }
                });
            };

            // 辅助函数：隐藏整个配图容器
            const hideContainer = () => {
                const slot = img.closest('.pixel-art-container');
                if (slot) {
                    slot.style.display = 'none';
                }
            };

            // 图片加载成功：显示图片
            img.onload = function() {
                showImage();
            };

            // 图片加载失败：隐藏整个配图容器
            img.onerror = function() {
                hideContainer();
            };

            // 先挂载到wrapper，再设置src（确保DOM就绪后才触发加载事件）
            wrapper.appendChild(img);
            img.src = imgUrl;

            // 设置加载超时（8秒），超时则隐藏
            setTimeout(() => {
                if (!img.complete || img.naturalHeight === 0) {
                    hideContainer();
                }
            }, 8000);

            // 如果图片已经缓存（同步完成加载），直接触发显示
            if (img.complete && img.naturalHeight > 0) {
                showImage();
            }

            return wrapper;
        }
    }

    // 无匹配场景图片，返回 null（只显示文字，不生成像素画）
    return null;
}

// 像素风滤镜
function addPixelFilter(ctx) {
    // 轻微扫描线效果
    ctx.fillStyle = 'rgba(0,0,0,0.03)';
    for (let y = 0; y < H; y += 2) {
        ctx.fillRect(0, y, W, 1);
    }
    // 轻微暗角
    const grad = ctx.createRadialGradient(W / 2, H / 2, W * 0.3, W / 2, H / 2, W * 0.7);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.12)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
}
